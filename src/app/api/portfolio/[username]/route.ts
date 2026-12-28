import { NextResponse, type NextRequest } from "next/server";
import { getAdminDb } from "@/lib/firebase/admin";
import { redactSecrets } from "@/lib/security";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ username: string }> }
) {
  try {
    const { username } = await context.params;
    const handle = username.toLowerCase().trim();
    const db = getAdminDb();

    const snap = await db
      .collection("portfolios")
      .where("username", "==", handle)
      .where("is_public", "==", true)
      .limit(1)
      .get();

    if (snap.empty) {
      return NextResponse.json({ error: "Portfolio not found" }, { status: 404 });
    }

    const portfolio = snap.docs[0]!.data();
    const [userSnap, roadmapSnap] = await Promise.all([
      db.collection("users").doc(portfolio.user_id).get(),
      db.collection("roadmaps").doc(portfolio.roadmap_id).get(),
    ]);

    return NextResponse.json({
      portfolio,
      graduateName: userSnap.exists ? userSnap.data()!.full_name : portfolio.username,
      skillTitle: roadmapSnap.exists ? roadmapSnap.data()!.skill_title : "Verified Skill",
      level: roadmapSnap.exists ? roadmapSnap.data()!.level : "master",
    });
  } catch (err) {
    console.error("Public portfolio error:", redactSecrets({ message: (err as Error).message }));
    return NextResponse.json({ error: "Failed to load portfolio" }, { status: 500 });
  }
}
