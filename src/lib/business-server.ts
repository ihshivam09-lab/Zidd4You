import { assertGraduateEligibility } from "@/lib/business-guard";
import { getAdminDb } from "@/lib/firebase/admin";

/**
 * Strictly server-side certification guard verifying both completed roadmap and issued portfolio.
 */
export async function requireCertifiedGraduate(uid: string) {
  const db = getAdminDb();
  const [portfolioSnap, roadmapSnap] = await Promise.all([
    db.collection("portfolios").doc(uid).get(),
    db
      .collection("roadmaps")
      .where("user_id", "==", uid)
      .where("status", "==", "completed")
      .limit(1)
      .get(),
  ]);

  const roadmapStatus = roadmapSnap.empty ? "active" : "completed";
  const check = assertGraduateEligibility({
    roadmapStatus,
    hasPortfolio: portfolioSnap.exists,
  });

  if (!check.eligible) {
    return { ok: false as const, status: check.status, error: check.reason };
  }

  return {
    ok: true as const,
    portfolio: portfolioSnap.data()!,
    roadmap: roadmapSnap.docs[0]!.data(),
  };
}
