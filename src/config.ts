export function getConfig() {
  const databaseUrl = process.env.DATABASE_URL;
  const jwtSecret = process.env.JWT_SECRET;
  if (!databaseUrl || !jwtSecret) {
    throw new Error("Missing DATABASE_URL or JWT_SECRET");
  }
  return { databaseUrl, jwtSecret };
}
