import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Digital SaaS Refund & Cancellation Policy for Zidd4You.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <div className="zidd-card rounded-3xl p-8">
        <h1 className="text-3xl font-black text-[#14151F]">Refund &amp; Cancellation Policy</h1>
        <p className="mt-4 text-base leading-relaxed text-[#5A5E72]">
          All Zidd4You subscriptions grant immediate digital SaaS access. You may cancel renewal at
          any time before the next billing cycle. Refund requests for accidental duplicate charges or
          verified technical billing errors are processed within 5–7 business days via{" "}
          <a href="mailto:support@zidd4you.com" className="font-semibold text-[#6D5DFB] underline">
            support@zidd4you.com
          </a>
          .
        </p>
      </div>
    </section>
  );
}
