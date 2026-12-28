import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Zidd4You digital platform support.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-black text-white">Contact Zidd4You</h1>
      <p className="mt-4 text-base text-zinc-300">
        For SaaS billing, technical support, or certificate verification inquiries, reach us at{" "}
        <a href="mailto:support@zidd4you.com" className="text-red-400 underline">
          support@zidd4you.com
        </a>
        .
      </p>
    </section>
  );
}
