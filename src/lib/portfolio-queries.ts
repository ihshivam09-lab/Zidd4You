import { demoGetCertificate, demoGetPublicPortfolio } from "@/lib/demo-store";
import { getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import type { FeaturedProject } from "@/lib/portfolio-generator";

export interface PublicPortfolioView {
  username: string;
  graduateName: string;
  skillTitle: string;
  level: string;
  certificateCode: string;
  totalVerifiedHours: number;
  longestStreak: number;
  avgAiScore: number;
  featuredProjects: FeaturedProject[];
  issuedAt: string;
}

export async function fetchPublicPortfolioByUsername(
  username: string
): Promise<PublicPortfolioView | null> {
  try {
    if (!isFirebaseAdminConfigured()) {
      const demo = demoGetPublicPortfolio(username);
      if (!demo) return null;
      const p = demo.portfolio;
      return {
        username: String(p.username),
        graduateName: demo.graduateName,
        skillTitle: demo.skillTitle,
        level: demo.level,
        certificateCode: String(p.certificate_code),
        totalVerifiedHours: Number(p.total_verified_hours ?? 0),
        longestStreak: Number(p.longest_streak ?? 0),
        avgAiScore: Number(p.avg_ai_score ?? 0),
        featuredProjects: (p.featured_projects as FeaturedProject[]) ?? [],
        issuedAt: String(p.issued_at),
      };
    }
    const db = getAdminDb();
    const snap = await db
      .collection("portfolios")
      .where("username", "==", username.toLowerCase().trim())
      .where("is_public", "==", true)
      .limit(1)
      .get();

    if (snap.empty) return null;
    const p = snap.docs[0]!.data();

    const [userSnap, roadmapSnap] = await Promise.all([
      db.collection("users").doc(p.user_id).get(),
      db.collection("roadmaps").doc(p.roadmap_id).get(),
    ]);

    return {
      username: p.username,
      graduateName: userSnap.exists ? userSnap.data()!.full_name : p.username,
      skillTitle: roadmapSnap.exists ? roadmapSnap.data()!.skill_title : "Verified Skill",
      level: roadmapSnap.exists ? roadmapSnap.data()!.level : "master",
      certificateCode: p.certificate_code,
      totalVerifiedHours: p.total_verified_hours ?? 0,
      longestStreak: p.longest_streak ?? 0,
      avgAiScore: p.avg_ai_score ?? 0,
      featuredProjects: p.featured_projects ?? [],
      issuedAt: p.issued_at,
    };
  } catch {
    return null;
  }
}

export async function fetchCertificateByCode(
  certificateCode: string
): Promise<PublicPortfolioView | null> {
  try {
    if (!isFirebaseAdminConfigured()) {
      const demo = demoGetCertificate(certificateCode);
      if (!demo) return null;
      const p = demo.portfolio;
      return {
        username: String(p.username),
        graduateName: demo.graduateName,
        skillTitle: demo.skillTitle,
        level: demo.level,
        certificateCode: String(p.certificate_code),
        totalVerifiedHours: Number(p.total_verified_hours ?? 0),
        longestStreak: Number(p.longest_streak ?? 0),
        avgAiScore: Number(p.avg_ai_score ?? 0),
        featuredProjects: (p.featured_projects as FeaturedProject[]) ?? [],
        issuedAt: String(p.issued_at),
      };
    }
    const db = getAdminDb();
    const snap = await db
      .collection("portfolios")
      .where("certificate_code", "==", certificateCode.toUpperCase().trim())
      .where("is_public", "==", true)
      .limit(1)
      .get();

    if (snap.empty) return null;
    const p = snap.docs[0]!.data();

    const [userSnap, roadmapSnap] = await Promise.all([
      db.collection("users").doc(p.user_id).get(),
      db.collection("roadmaps").doc(p.roadmap_id).get(),
    ]);

    return {
      username: p.username,
      graduateName: userSnap.exists ? userSnap.data()!.full_name : p.username,
      skillTitle: roadmapSnap.exists ? roadmapSnap.data()!.skill_title : "Verified Skill",
      level: roadmapSnap.exists ? roadmapSnap.data()!.level : "master",
      certificateCode: p.certificate_code,
      totalVerifiedHours: p.total_verified_hours ?? 0,
      longestStreak: p.longest_streak ?? 0,
      avgAiScore: p.avg_ai_score ?? 0,
      featuredProjects: p.featured_projects ?? [],
      issuedAt: p.issued_at,
    };
  } catch {
    return null;
  }
}
