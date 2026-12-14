const RESERVE_DAILY_SLOT_SQL = `
  INSERT INTO application_daily_usage (user_id, usage_date, application_count)
  VALUES ($1, $2::date, 1)
  ON CONFLICT (user_id, usage_date)
  DO UPDATE SET application_count = application_daily_usage.application_count + 1
  WHERE application_daily_usage.application_count < 50
  RETURNING application_count
`;

// Reserve this and the application insert in one transaction.
export async function reserveDailyApplicationSlot(db, userId, now = new Date()) {
  if (!db || typeof db.query !== 'function') {
    throw new TypeError('A database client with a query method is required.');
  }
  if (typeof userId !== 'string' || userId.trim() === '') {
    throw new TypeError('A valid userId is required.');
  }
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new TypeError('now must be a valid Date.');
  }

  const usageDate = now.toISOString().slice(0, 10);
  const result = await db.query(RESERVE_DAILY_SLOT_SQL, [userId, usageDate]);
  const row = result.rows[0];

  if (!row) {
    return {
      allowed: false,
      remaining: 0,
      usageDate,
      error: 'Daily application limit of 50 reached.',
    };
  }

  return {
    allowed: true,
    count: row.application_count,
    remaining: 50 - row.application_count,
    usageDate,
  };
}
