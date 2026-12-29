import type { Metadata } from "next";
import { Award, CheckCircle2, Clock, Flame, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CertificateBadge3D } from "@/components/portfolio/CertificateBadge3D";
import { fetchPublicPortfolioByUsername } from "@/lib/portfolio-queries";

export const dynamic = "force-dynamic";

export async function generateMetadata(props: {
  params: Promise<{ username: string }>;
}): Promise<Metadata> {
  const { username } = await props.params;
  const data = await fetchPublicPortfolioByUsername(username);
  if (!data) {
    return { title: "Portfolio Preview" };
  }

  const title = `${data.graduateName} (@${data.username}) — Verified ${data.skillTitle} Portfolio`;
  const description = `${data.totalVerifiedHours} verified Focus Lock hours, ${data.longestStreak}-day streak, and ${data.avgAiScore}% average AI Mastery Gate score on Zidd4You.`;

  return {
    title,
    description,
    alternates: { canonical: `/u/${data.username}` },
    openGraph: { title, description, type: "profile", url: `/u/${data.username}` },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function PublicPortfolioPage(props: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await props.params;
  const data = await fetchPublicPortfolioByUsername(username);
  if (!data) {
    if (username.toLowerCase() === "shivam") {
      return (
        <section className="mx-auto max-w-2xl px-4 py-16 text-center">
          <div className="zidd-card rounded-3xl p-8 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#6D5DFB]">
              Portfolio Preview • @shivam
            </p>
            <h1 className="mt-3 text-2xl font-black text-[#14151F] sm:text-3xl">
              Mastery Certificate Pending
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#5A5E72]">
              Your verified portfolio and cryptographic Zidd4You certificate will publish here
              automatically once you complete your active roadmap and pass the final Mastery Gate.
            </p>
            <Link
              href="/dashboard"
              className="mt-6 inline-flex min-h-[44px] items-center rounded-full bg-[#6D5DFB] px-6 text-sm font-bold text-white shadow-md shadow-[#6D5DFB]/25 hover:bg-[#5848E5]"
            >
              Back to Dashboard
            </Link>
          </div>
        </section>
      );
    }
    notFound();
  }

  const credentialJsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOccupationalCredential",
    name: `Zidd4You Mastery Certificate — ${data.skillTitle}`,
    credentialCategory: "certificate",
    identifier: data.certificateCode,
    recognizedBy: {
      "@type": "Organization",
      name: "Zidd4You",
      url: "https://zidd4you.com",
    },
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(credentialJsonLd) }}
      />

      <div className="zidd-card rounded-3xl p-6 sm:p-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#10B981]">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Verified Zidd4You Graduate
            </p>
            <h1 className="mt-4 text-3xl font-black text-[#14151F] sm:text-4xl">
              {data.graduateName}
            </h1>
            <p className="mt-1 text-base font-medium text-[#5A5E72]">
              @{data.username} • {data.skillTitle} ({data.level})
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/verify/${data.certificateCode}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#6D5DFB] px-5 text-sm font-bold text-white shadow-md shadow-[#6D5DFB]/25 hover:bg-[#5848E5]"
              >
                <Award className="h-4 w-4" aria-hidden="true" />
                Verify Certificate ({data.certificateCode})
              </Link>
            </div>
          </div>

          <CertificateBadge3D certificateCode={data.certificateCode} />
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#6D5DFB]/12 bg-[#F8F7FF] p-5">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5A5E72]">
              <Clock className="h-4 w-4 text-[#6D5DFB]" aria-hidden="true" />
              Verified Focus Hours
            </p>
            <p className="mt-2 text-3xl font-black text-[#14151F]">{data.totalVerifiedHours}h</p>
          </div>

          <div className="rounded-2xl border border-[#6D5DFB]/12 bg-[#F8F7FF] p-5">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5A5E72]">
              <Flame className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />
              Longest Streak
            </p>
            <p className="mt-2 text-3xl font-black text-[#14151F]">{data.longestStreak} Days</p>
          </div>

          <div className="rounded-2xl border border-[#6D5DFB]/12 bg-[#F8F7FF] p-5">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5A5E72]">
              <ShieldCheck className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
              Avg AI Mastery Score
            </p>
            <p className="mt-2 text-3xl font-black text-[#10B981]">{data.avgAiScore}%</p>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-bold text-[#14151F]">Verified Proof-of-Work Projects</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {data.featuredProjects.map((project, idx) => (
              <article
                key={`${project.title}-${idx}`}
                className="rounded-2xl border border-[#6D5DFB]/12 bg-[#F8F7FF] p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg border border-[#6D5DFB]/20 bg-white px-2.5 py-1 text-[11px] font-bold uppercase text-[#6D5DFB]">
                    {project.submission_type}
                  </span>
                  <span className="text-sm font-black text-[#10B981]">{project.score}%</span>
                </div>
                <h3 className="mt-3 text-base font-bold text-[#14151F]">{project.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
