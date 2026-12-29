import { NextResponse, type NextRequest } from "next/server";
import { demoGetDashboard } from "@/lib/demo-store";
import { getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { resolveRequestUser } from "@/lib/request-user";
import { formatLocalDate } from "@/lib/roadmap-generator";
import { ensureTodayDailyLog } from "@/lib/rollover-service";
import { redactSecrets } from "@/lib/security";

export async function POST(request: NextRequest) {
  try {
    const { uid } = await resolveRequestUser(request);

    if (!isFirebaseAdminConfigured()) {
      const dash = demoGetDashboard(uid);
      return NextResponse.json({
        ok: true,
        rolledOver: false,
        todayLog: dash.needsOnboarding ? null : dash.todayLog,
      });
    }

    const db = getAdminDb();

    const userSnap = await db.collection("users").doc(uid).get();
    if (!userSnap.exists) {
      return NextResponse.json({ error: "Onboarding incomplete" }, { status: 404 });
    }
    const user = userSnap.data()!;

    const roadmapsSnap = await db
      .collection("roadmaps")
      .where("user_id", "==", uid)
      .where("status", "==", "active")
      .limit(1)
      .get();

    if (roadmapsSnap.empty) {
      return NextResponse.json({ error: "No active roadmap" }, { status: 404 });
    }

    const roadmap = roadmapsSnap.docs[0]!.data();
    const lessonSnap = await db
      .collection("roadmap_lessons")
      .where("roadmap_id", "==", roadmap.id)
      .where("day_index", "==", roadmap.current_day_index)
      .limit(1)
      .get();

    if (lessonSnap.empty) {
      return NextResponse.json({ error: "Current lesson not found" }, { status: 404 });
    }

    const todayDate = formatLocalDate(new Date(), user.timezone || "UTC");
    const result = await ensureTodayDailyLog({
      uid,
      roadmapId: roadmap.id,
      lessonId: lessonSnap.docs[0]!.id,
      todayDate,
    });

    return NextResponse.json({
      ok: true,
      rolledOver: result.rolledOver,
      todayLog: result.todayLog,
    });
  } catch (err) {
    console.error("Rollover error:", redactSecrets({ message: (err as Error).message }));
    return NextResponse.json({ error: "Rollover check failed" }, { status: 500 });
  }
}
