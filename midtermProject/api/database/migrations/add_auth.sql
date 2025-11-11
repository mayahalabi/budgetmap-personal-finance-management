-- 🔹 Update your users table to support authentication and roles
ALTER TABLE users
  ADD COLUMN IF NOT EXISTS password_hash TEXT,
  ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'user';

-- 🔹 Ensure unique case-insensitive emails
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes
    WHERE schemaname = 'public'
      AND indexname = 'ux_users_email'
  ) THEN
    CREATE UNIQUE INDEX ux_users_email ON users (lower(email));
  END IF;
END$$;
