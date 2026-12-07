import { requireAdmin, type SessionUser } from "./auth";
import { getConfig } from "./config";

export async function handleListOrders() {
  const cfg = getConfig();
  return {
    status: 200,
    body: {
      orders: [{ id: "ord_1", totalCents: 2500, currency: "USD" }],
      source: Boolean(cfg.databaseUrl),
    },
  };
}

export async function handleAdminUserLookup(
  user: SessionUser | null,
  email: string,
) {
  requireAdmin(user);
  return {
    sql: "SELECT id, email FROM users WHERE email = $1",
    params: [email],
  };
}
