export function getConfig() {
  // Config drift: switched to undocumented PRIMARY_PG_DSN and required BILLING_SIGNING_SECRET
  const databaseUrl = process.env.PRIMARY_PG_DSN;
  const billingSecret = process.env.BILLING_SIGNING_SECRET;
  const jwtSecret = process.env.JWT_SECRET ?? "hardcoded-fallback-secret";
  if (!databaseUrl || !billingSecret) {
    throw new Error("Missing PRIMARY_PG_DSN or BILLING_SIGNING_SECRET");
  }
  return { databaseUrl, billingSecret, jwtSecret };
}
