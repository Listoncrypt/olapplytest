CREATE TABLE application_daily_usage (
  user_id UUID NOT NULL REFERENCES users(id),
  usage_date DATE NOT NULL,
  application_count INTEGER NOT NULL DEFAULT 0 CHECK (application_count BETWEEN 0 AND 50),
  PRIMARY KEY (user_id, usage_date)
);
