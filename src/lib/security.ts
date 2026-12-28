const SENSITIVE_KEYS = new Set([
  "password",
  "token",
  "access_token",
  "refresh_token",
  "service_role",
  "api_key",
  "apikey",
  "secret",
  "authorization",
  "supabase_service_role_key",
  "razorpay_key_secret",
  "stripe_secret_key",
]);

/**
 * Recursively redacts sensitive keys before logging objects to stdout/telemetry.
 */
export function redactSecrets<T>(input: T): T {
  if (input === null || typeof input !== "object") {
    return input;
  }

  if (Array.isArray(input)) {
    return input.map((item) => redactSecrets(item)) as unknown as T;
  }

  const output: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(input as Record<string, unknown>)) {
    if (SENSITIVE_KEYS.has(key.toLowerCase())) {
      output[key] = "[REDACTED]";
    } else {
      output[key] = redactSecrets(value);
    }
  }

  return output as T;
}
