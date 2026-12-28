import type { Metadata } from "next";
import { CheckCircle2, ExternalLink, Share2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CertificateBadge3D } from "@/components/portfolio/CertificateBadge3D";
import { fetchCertificateByCode } from "@/lib/portfolio-queries";

export const dynamic = "force-dynamic";

export async function generateMetadata(props: {
  params: Promise<{ certificateCode: string }>;
}): Promise<Metadata> {
  const { certificateCode } = await props.params;
  const data = await fetchCertificateByCode(certificateCode);
  if (!data) {
    return { title: "Certificate Not Found" };
  }

  return {
    title: `Verified Certificate ${data.certificateCode} — ${data.graduateName}`,
    description: `Official Zidd4You Mastery Certificate awarded to ${data.graduateName} for ${data.skillTitle}.`,
    alternates: { canonical: `/verify/${data.certificateCode}` },
    openGraph: {
      title: `Verified Certificate ${data.certificateCode}`,
      description: `${data.graduateName} mastered ${data.skillTitle} with ${data.totalVerifiedHours}h verified Focus Lock and ${data.avgAiScore}% AI score.`,
    },
  };
}

export default async function VerifyCertificatePage(props: {
  params: Promise<{ certificateCode: string }>;
}) {
  const { certificateCode } = await props.params;
  const data = await fetchCertificateByCode(certificateCode);
  if (!data) {
    notFound();
  }

  const verifyUrl = `https://zidd4you.com/verify/${data.certificateCode}`;
  const linkedInShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(verifyUrl)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOccupationalCredential",
    name: `Zidd4You Mastery Certificate — ${data.skillTitle}`,
    identifier: data.certificateCode,
    url: verifyUrl,
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="rounded-3xl border border-emerald-500/40 bg-zinc-950 p-6 sm:p-10">
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-emerald-400">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Authentic Zidd4You Credential
          </span>

          <h1 className="mt-5 text-3xl font-black text-white sm:text-4xl">
            {data.graduateName}
          </h1>
          <p className="mt-2 text-base text-zinc-300">
            Mastered <strong>{data.skillTitle}</strong> ({data.level})
          </p>

          <div className="my-8">
            <CertificateBadge3D certificateCode={data.certificateCode} />
          </div>

          <dl className="grid w-full gap-4 rounded-2xl border border-zinc-800 bg-[#09090B] p-5 text-left sm:grid-cols-3">
            <div>
              <dt className="text-xs text-zinc-400">Verified Hours</dt>
              <dd className="mt-1 text-lg font-bold text-white">{data.totalVerifiedHours}h</dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-400">Avg AI Score</dt>
              <dd className="mt-1 text-lg font-bold text-emerald-400">{data.avgAiScore}%</dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-400">Issued Date</dt>
              <dd className="mt-1 text-lg font-bold text-white">
                {new Date(data.issuedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href={`/u/${data.username}`}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-6 text-sm font-bold text-white hover:bg-emerald-500"
            >
              View Public Portfolio
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={linkedInShareUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-zinc-700 px-6 text-sm font-bold text-zinc-100 hover:border-zinc-500"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              Share on LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
