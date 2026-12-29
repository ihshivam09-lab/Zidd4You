import type { Metadata } from "next";
import { AuthEntryForm } from "@/components/auth/AuthEntryForm";

export const metadata: Metadata = {
  title: "Free Sign Up",
  description: "Create your Zidd4You account and lock in your skill roadmap.",
};

export default function SignupPage() {
  return (
    <section className="mx-auto flex max-w-6xl items-center justify-center px-4 py-16 sm:px-6">
      <AuthEntryForm mode="signup" />
    </section>
  );
}
