import type { Metadata } from "next";
import { AuthEntryForm } from "@/components/auth/AuthEntryForm";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your Zidd4You daily discipline dashboard.",
};

export default function LoginPage() {
  return (
    <section className="mx-auto flex max-w-6xl items-center justify-center px-4 py-16 sm:px-6">
      <AuthEntryForm mode="login" />
    </section>
  );
}
