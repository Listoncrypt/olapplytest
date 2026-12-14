# Section D - Question 2: Handling Failures During a Batch

This question requests a written explanation, so there is no code file.

## Approach

I would persist every intended application before sending it to a job site. When a user submits a batch, one database transaction creates the application records and matching outbox events. A background worker publishes those events to a durable queue. The outbox means a process crash cannot commit an application without also recording that it needs processing.

Each application has a stable internal ID and idempotency key, with a unique database constraint to stop the same request from creating duplicate work. A worker claims one item at a time using a short lease, records each attempt, and changes its state through `pending`, `in_progress`, and `succeeded` or a retry/reconciliation state. If a site goes down, the worker applies bounded exponential backoff with jitter and a circuit breaker, then retries later. The queue retains unacknowledged work, and monitoring alerts on repeated failures or old pending items.

Before retrying a request whose outcome is unknown, the worker checks the destination if it provides a way to look up the prior submission. If the destination supports idempotency keys, the worker sends the same key on every attempt. That lets the destination recognize a retry as the same application. If the destination offers neither idempotent submission nor a way to check whether an application arrived, a timeout after sending is ambiguous: retrying may duplicate it, while not retrying may lose it. I would mark that case for reconciliation and avoid claiming exactly-once delivery. We can guarantee durable, deduplicated work within Olapply, but exactly-once effects at an external site require cooperation or a reliable status check from that site.

## Your thought process

I separated durable recording from external delivery. The database transaction and outbox protect against losing an application if the API or worker crashes. A durable queue and retry policy help the system recover from temporary outages. Stable IDs and idempotency keys address duplicate processing inside Olapply and, when supported, at the destination.

The main edge case is a timeout after the external site may already have accepted the application. That is different from a definite failure before sending. A blind retry in that situation could send twice, so I use reconciliation where possible and make the limitation explicit where the site provides no idempotency or lookup mechanism. With more time, I would define state transitions, retry limits, queue retention, alert thresholds, and per-site adapters based on the actual job sites Olapply supports.
