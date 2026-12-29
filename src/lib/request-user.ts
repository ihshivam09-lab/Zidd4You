import type { NextRequest } from "next/server";
import { getAdminAuth, isFirebaseAdminConfigured } from "@/lib/firebase/admin";

export interface ResolvedRequestUser {
  uid: string;
  email: string;
  displayName: string;
  username: string;
  timezone: string;
  isPaid: boolean;
  picture: string | null;
}

export const DEFAULT_GUEST_USER: ResolvedRequestUser = {
  uid: "guest_shivam_01",
  email: "shivam@zidd4you.local",
  displayName: "Shivam",
  username: "shivam",
  timezone: "Asia/Kolkata",
  isPaid: true,
  picture: null,
};

export async function resolveRequestUser(
  request: NextRequest
): Promise<ResolvedRequestUser> {
  const authHeader = request.headers.get("authorization");
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (token && isFirebaseAdminConfigured()) {
    try {
      const decoded = await getAdminAuth().verifyIdToken(token);
      return {
        uid: decoded.uid,
        email: decoded.email ?? "",
        displayName: decoded.name ?? "Learner",
        username: (decoded.email ?? decoded.uid).split("@")[0]?.toLowerCase() || "learner",
        timezone: "Asia/Kolkata",
        isPaid: true,
        picture: decoded.picture ?? null,
      };
    } catch {
      // Fall back to instant guest profile
    }
  }

  return DEFAULT_GUEST_USER;
}
