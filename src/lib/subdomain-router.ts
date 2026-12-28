const RESERVED_SUBDOMAINS = new Set(["www", "app", "api", "admin"]);

/**
 * Resolves [username].zidd4you.com -> /u/[username] rewrite path, or null if not a portfolio subdomain.
 */
export function resolveSubdomainPortfolioRewrite(
  hostHeader: string,
  pathname: string
): string | null {
  const hostname = hostHeader.split(":")[0]?.toLowerCase().trim() ?? "";
  if (!hostname.endsWith(".zidd4you.com")) {
    return null;
  }

  const subdomain = hostname.slice(0, -".zidd4you.com".length);
  if (!subdomain || RESERVED_SUBDOMAINS.has(subdomain)) {
    return null;
  }

  const suffix = pathname === "/" ? "" : pathname;
  return `/u/${subdomain}${suffix}`;
}
