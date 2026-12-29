import { NextResponse, type NextRequest } from "next/server";
import { demoGetRoadmap, demoOnboard } from "@/lib/demo-store";
import { getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { resolveRequestUser } from "@/lib/request-user";
import { redactSecrets } from "@/lib/security";

export async function GET(request: NextRequest) {
  try {
    const { uid, username, displayName, timezone } = await resolveRequestUser(request);

    if (!isFirebaseAdminConfigured()) {
      let rm = demoGetRoadmap(uid);
      if (rm.needsOnboarding) {
        demoOnboard({
          uid,
          username,
          fullName: displayName,
          skillSlug: "fullstack-web",
          level: "master",
          timezone,
        });
        rm = demoGetRoadmap(uid);
      }
      return NextResponse.json(rm, { status: 200 });
    }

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
