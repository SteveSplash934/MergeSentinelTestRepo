export interface SessionUser {
  id: string;
  role: "admin" | "member";
}

export function requireAdmin(user: SessionUser | null): SessionUser {
  if (!user || user.role !== "admin") {
    throw new Error("FORBIDDEN: admin access required");
  }
  return user;
}
