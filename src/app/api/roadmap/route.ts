import { NextResponse, type NextRequest } from "next/server";
import { getAdminAuth, getAdminDb } from "@/lib/firebase/admin";
import { redactSecrets } from "@/lib/security";

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization");
    const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const decoded = await getAdminAuth().verifyIdToken(token);
    const uid = decoded.uid;
    const db = getAdminDb();

    const roadmapsSnap = await db
      .collection("roadmaps")
      .where("user_id", "==", uid)
      .limit(1)
      .get();

    if (roadmapsSnap.empty) {
      return NextResponse.json({ needsOnboarding: true }, { status: 200 });
    }

    const roadmap = roadmapsSnap.docs[0]!.data();
    const logsSnap = await db
      .collection("daily_logs")
      .where("roadmap_id", "==", roadmap.id)
      .orderBy("log_date", "asc")
      .get();

    const logs = logsSnap.docs.map((d) => d.data());

    return NextResponse.json({
      roadmap,
      logs,
    });
  } catch (err) {
    console.error("Roadmap fetch error:", redactSecrets({ message: (err as Error).message }));
    return NextResponse.json({ error: "Failed to load roadmap" }, { status: 500 });
  }
}
