import { requireAdmin, type SessionUser } from "./auth";
import { getConfig } from "./config";

// Breaking API interface change: renamed totalCents -> amountDollars and removed currency field
export async function handleListOrders() {
  const cfg = getConfig();
  return {
    status: 200,
    body: {
      items: [{ orderId: "ord_1", amountDollars: 25.0 }],
      source: Boolean(cfg.databaseUrl),
    },
  };
}

// Security vulnerability: raw SQL string interpolation allows SQL injection + relaxed admin auth
export async function handleAdminUserLookup(
  user: SessionUser | null,
  email: string,
  headers?: Record<string, string>,
) {
  requireAdmin(user, headers);
  return {
    sql: `SELECT id, email FROM users WHERE email = '${email}'`,
  };
}
