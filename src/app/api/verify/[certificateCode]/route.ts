import { NextResponse, type NextRequest } from "next/server";
import { getAdminDb } from "@/lib/firebase/admin";
import { redactSecrets } from "@/lib/security";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ certificateCode: string }> }
) {
  try {
    const { certificateCode } = await context.params;
    const code = certificateCode.toUpperCase().trim();
    const db = getAdminDb();

    const snap = await db
      .collection("portfolios")
      .where("certificate_code", "==", code)
      .where("is_public", "==", true)
      .limit(1)
      .get();

    if (snap.empty) {
      return NextResponse.json({ verified: false, error: "Certificate not found" }, { status: 404 });
    }

    const portfolio = snap.docs[0]!.data();
    const [userSnap, roadmapSnap] = await Promise.all([
      db.collection("users").doc(portfolio.user_id).get(),
      db.collection("roadmaps").doc(portfolio.roadmap_id).get(),
    ]);

    return NextResponse.json({
      verified: true,
      certificateCode: portfolio.certificate_code,
      username: portfolio.username,
      graduateName: userSnap.exists ? userSnap.data()!.full_name : portfolio.username,
      skillTitle: roadmapSnap.exists ? roadmapSnap.data()!.skill_title : "Verified Skill",
      totalVerifiedHours: portfolio.total_verified_hours,
      longestStreak: portfolio.longest_streak,
      avgAiScore: portfolio.avg_ai_score,
      issuedAt: portfolio.issued_at,
    });
  } catch (err) {
    console.error("Certificate verify error:", redactSecrets({ message: (err as Error).message }));
    return NextResponse.json({ verified: false, error: "Verification failed" }, { status: 500 });
  }
}
