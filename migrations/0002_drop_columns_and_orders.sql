-- Destructive migration: drops columns without backfill/deprecation and truncates orders
ALTER TABLE users DROP COLUMN email_verified;
ALTER TABLE users DROP COLUMN legacy_role;
DROP TABLE IF EXISTS orders CASCADE;
