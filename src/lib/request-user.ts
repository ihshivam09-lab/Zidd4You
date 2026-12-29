import type { NextRequest } from "next/server";
import { getAdminAuth } from "@/lib/firebase/admin";

export interface ResolvedRequestUser {
  uid: string;
  email: string;
  picture: string | null;
}

/**
 * Resolves the active user from either a Firebase Bearer ID token (if provided)
 * or the open-access guest header (`x-zidd-user`) when no login is required.
 */
export async function resolveRequestUser(
  request: NextRequest
): Promise<ResolvedRequestUser> {
  const authHeader = request.headers.get("authorization");
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (token) {
    const decoded = await getAdminAuth().verifyIdToken(token);
    return {
      uid: decoded.uid,
      email: decoded.email ?? "",
      picture: decoded.picture ?? null,
    };
  }

  const rawGuest = request.headers.get("x-zidd-user")?.trim() ?? "";
  const uid = /^[a-zA-Z0-9_-]{4,64}$/.test(rawGuest) ? rawGuest : "guest_default";

  return {
    uid,
    email: `${uid}@zidd4you.local`,
    picture: null,
  };
}
