const GUEST_KEY = "z4u_guest_uid";

/**
 * Returns a persistent browser guest user ID so users can use Zidd4You without login/signup.
 */
export function getOrCreateGuestUserId(): string {
  if (typeof window === "undefined") {
    return "guest_default";
  }
  let id = window.localStorage.getItem(GUEST_KEY);
  if (!id || !/^[a-zA-Z0-9_-]{4,64}$/.test(id)) {
    const randomPart =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID().replace(/-/g, "").slice(0, 12)
        : Math.random().toString(36).slice(2, 14);
    id = `guest_${randomPart}`;
    window.localStorage.setItem(GUEST_KEY, id);
  }
  return id;
}

export function getGuestHeaders(): Record<string, string> {
  return {
    "x-zidd-user": getOrCreateGuestUserId(),
  };
}
