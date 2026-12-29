import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Zidd4You digital platform support.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <div className="zidd-card rounded-3xl p-8">
        <h1 className="text-3xl font-black text-[#14151F]">Contact Zidd4You</h1>
        <p className="mt-4 text-base text-[#5A5E72]">
          For SaaS billing, technical support, or certificate verification inquiries, reach us at{" "}
          <a href="mailto:support@zidd4you.com" className="font-semibold text-[#6D5DFB] underline">
            support@zidd4you.com
          </a>
          .
        </p>
      </div>
    </section>
  );
}
