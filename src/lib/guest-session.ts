export const GUEST_UID = "guest_shivam_01";
export const GUEST_USERNAME = "shivam";
export const GUEST_DISPLAY_NAME = "Shivam";
export const GUEST_TIMEZONE = "Asia/Kolkata";

export function getOrCreateGuestUserId(): string {
  return GUEST_UID;
}

export function getGuestHeaders(): Record<string, string> {
  return {
    "x-zidd-user": GUEST_UID,
  };
}
