import { describe, expect, it } from "vitest";
import { resolveSubdomainPortfolioRewrite } from "@/lib/subdomain-router";

describe("subdomain-router", () => {
  it("rewrites [username].zidd4you.com to /u/[username]", () => {
    expect(resolveSubdomainPortfolioRewrite("shivam_dev.zidd4you.com", "/")).toBe(
      "/u/shivam_dev"
    );
    expect(resolveSubdomainPortfolioRewrite("shivam_dev.zidd4you.com:443", "/projects")).toBe(
      "/u/shivam_dev/projects"
    );
  });

  it("ignores reserved subdomains and apex/localhost hosts", () => {
    expect(resolveSubdomainPortfolioRewrite("www.zidd4you.com", "/")).toBeNull();
    expect(resolveSubdomainPortfolioRewrite("app.zidd4you.com", "/")).toBeNull();
    expect(resolveSubdomainPortfolioRewrite("api.zidd4you.com", "/")).toBeNull();
    expect(resolveSubdomainPortfolioRewrite("zidd4you.com", "/")).toBeNull();
    expect(resolveSubdomainPortfolioRewrite("localhost:3000", "/")).toBeNull();
  });
});
