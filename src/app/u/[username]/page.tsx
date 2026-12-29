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
    return {
      title: "Portfolio Not Found",
    };
  }

  const title = `${data.graduateName} (@${data.username}) — Verified ${data.skillTitle} Portfolio`;
  const description = `${data.totalVerifiedHours} verified Focus Lock hours, ${data.longestStreak}-day streak, and ${data.avgAiScore}% average AI Mastery Gate score on Zidd4You.`;

  return {
    title,
    description,
    alternates: { canonical: `/u/${data.username}` },
    openGraph: {
      title,
      description,
      type: "profile",
      url: `/u/${data.username}`,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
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
          <div className="rounded-3xl border border-[#D4AF37]/25 bg-[#0F2E20] p-8 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              Portfolio Preview • @shivam
            </p>
            <h1 className="mt-3 text-2xl font-black text-[#F8F7F4] sm:text-3xl">
              Mastery Certificate Pending
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#A3B8AE]">
              Your verified portfolio and cryptographic Zidd4You certificate will publish here
              automatically once you complete your active roadmap and pass the final Mastery Gate.
            </p>
            <Link
              href="/dashboard"
              className="mt-6 inline-flex min-h-[44px] items-center rounded-2xl px-6 text-sm font-bold text-[#071710]"
              style={{
                background: "linear-gradient(135deg, #F3E5AB 0%, #D4AF37 100%)",
              }}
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

      <div className="rounded-3xl border border-zinc-800 bg-zinc-950/90 p-6 backdrop-blur-md sm:p-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Verified Zidd4You Graduate
            </p>
            <h1 className="mt-4 text-3xl font-black text-white sm:text-4xl">
              {data.graduateName}
            </h1>
            <p className="mt-1 text-base font-medium text-zinc-400">
              @{data.username} • {data.skillTitle} ({data.level})
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/verify/${data.certificateCode}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-emerald-600 px-5 text-sm font-bold text-white hover:bg-emerald-500"
              >
                <Award className="h-4 w-4" aria-hidden="true" />
                Verify Certificate ({data.certificateCode})
              </Link>
            </div>
          </div>

          <CertificateBadge3D certificateCode={data.certificateCode} />
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-zinc-800 bg-[#09090B] p-5">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              <Clock className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              Verified Focus Hours
            </p>
            <p className="mt-2 text-3xl font-black text-white">{data.totalVerifiedHours}h</p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-[#09090B] p-5">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              <Flame className="h-4 w-4 text-red-500" aria-hidden="true" />
              Longest Streak
            </p>
            <p className="mt-2 text-3xl font-black text-white">{data.longestStreak} Days</p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-[#09090B] p-5">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              Avg AI Mastery Score
            </p>
            <p className="mt-2 text-3xl font-black text-emerald-400">{data.avgAiScore}%</p>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-bold text-white">Verified Proof-of-Work Projects</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {data.featuredProjects.map((project, idx) => (
              <article
                key={`${project.title}-${idx}`}
                className="rounded-2xl border border-zinc-800 bg-[#09090B] p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg border border-zinc-700 px-2.5 py-1 text-[11px] font-semibold uppercase text-zinc-300">
                    {project.submission_type}
                  </span>
                  <span className="text-sm font-black text-emerald-400">{project.score}%</span>
                </div>
                <h3 className="mt-3 text-base font-bold text-white">{project.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
