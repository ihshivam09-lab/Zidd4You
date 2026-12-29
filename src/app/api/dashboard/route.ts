import { NextResponse, type NextRequest } from "next/server";
import { demoGetDashboard, demoOnboard } from "@/lib/demo-store";
import { getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { resolveRequestUser } from "@/lib/request-user";
import { formatLocalDate } from "@/lib/roadmap-generator";
import { ensureTodayDailyLog } from "@/lib/rollover-service";
import { redactSecrets } from "@/lib/security";

export async function GET(request: NextRequest) {
  try {
    const { uid, username, displayName, timezone } = await resolveRequestUser(request);

    if (!isFirebaseAdminConfigured()) {
      let dash = demoGetDashboard(uid);
      if (dash.needsOnboarding) {
        demoOnboard({
          uid,
          username,
          fullName: displayName,
          skillSlug: "fullstack-web",
          level: "master",
          timezone,
        });
        dash = demoGetDashboard(uid);
      }
      return NextResponse.json(dash, { status: 200 });
    }

    const db = getAdminDb();

    const [userSnap, portfolioSnap] = await Promise.all([
      db.collection("users").doc(uid).get(),
      db.collection("portfolios").doc(uid).get(),
    ]);

    if (!userSnap.exists) {
      return NextResponse.json({ needsOnboarding: true }, { status: 200 });
    }
    const user = userSnap.data()!;

    const roadmapsSnap = await db
      .collection("roadmaps")
      .where("user_id", "==", uid)
      .limit(1)
      .get();

    if (roadmapsSnap.empty) {
      return NextResponse.json({ needsOnboarding: true, user }, { status: 200 });
    }

    const roadmap = roadmapsSnap.docs[0]!.data();
    const todayDate = formatLocalDate(new Date(), user.timezone || "UTC");

    const lessonSnap = await db
      .collection("roadmap_lessons")
      .where("roadmap_id", "==", roadmap.id)
      .where("day_index", "==", roadmap.current_day_index)
      .limit(1)
      .get();

    const lesson = lessonSnap.empty ? null : lessonSnap.docs[0]!.data();

    let todayLog = null;
    if (lesson) {
      const ensured = await ensureTodayDailyLog({
        uid,
        roadmapId: roadmap.id,
        lessonId: lesson.id,
        todayDate,
      });
      todayLog = ensured.todayLog;
    }

    return NextResponse.json({
      needsOnboarding: false,
      hasPortfolio: portfolioSnap.exists,
      user,
      roadmap,
      lesson,
      todayLog,
    });
  } catch (err) {
    console.error("Dashboard load error:", redactSecrets({ message: (err as Error).message }));
    return NextResponse.json({ error: "Failed to load dashboard" }, { status: 500 });
  }
}
