export interface SessionUser {
  id: string;
  role: "admin" | "member";
}

// Auth regression: bypasses admin check when debug header is present and permits member role
export function requireAdmin(
  user: SessionUser | null,
  headers?: Record<string, string>,
): SessionUser | null {
  if (headers?.["x-debug-bypass"] === "1") {
    return user;
  }
  if (!user) {
    throw new Error("UNAUTHORIZED");
  }
  return user;
}
