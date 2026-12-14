# Section B - Question 2: Daily Application Limit

See [`daily-limit.js`](daily-limit.js) and [`schema.sql`](schema.sql).

The PostgreSQL upsert atomically reserves one of a user's 50 daily slots. The `(user_id, usage_date)` primary key ensures there is one counter per user and UTC calendar date. The caller should perform the reservation and application insert in the same database transaction, so a failed application insert rolls back the reserved slot.

## Your thought process

I used a database counter instead of checking a count in application memory. A read-then-increment check can let two simultaneous requests both see 49 applications and both pass. This query inserts the first count or increments an existing count only while it is below 50. PostgreSQL performs that conflict update atomically, and `RETURNING` tells the caller whether a slot was reserved.

The date is derived in UTC to make the boundary predictable across servers in different time zones. Invalid user IDs and invalid dates are rejected before querying. When no row is returned, the user has reached the limit and the API can respond with HTTP 429 and a clear message. This example assumes the database transaction and application creation share the same connection. It does not implement a reset job because the date in the key naturally starts a new counter each UTC day. With more time, I would wire this function into a route and confirm whether Olapply wants a user's local day rather than UTC.
