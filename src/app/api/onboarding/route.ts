import { NextResponse, type NextRequest } from "next/server";
import { demoOnboard } from "@/lib/demo-store";
import { getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { resolveRequestUser } from "@/lib/request-user";
import { buildInitialRoadmapPayload } from "@/lib/roadmap-generator";
import { redactSecrets } from "@/lib/security";
import { onboardingSchema } from "@/lib/validators";

export async function POST(request: NextRequest) {
  try {
    const { uid, email, picture } = await resolveRequestUser(request);

    const rawBody = await request.json();
    const parsed = onboardingSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid onboarding payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { username, fullName, skillSlug, level, timezone } = parsed.data;

    if (!isFirebaseAdminConfigured()) {
      const demo = demoOnboard({
        uid,
        username,
        fullName,
        skillSlug,
        level,
        timezone,
      });
      return NextResponse.json({ ok: true, ...demo }, { status: 201 });
    }

    const db = getAdminDb();

    // Check username uniqueness
    const existingUsername = await db
      .collection("users")
      .where("username", "==", username)
      .limit(1)
      .get();

    if (!existingUsername.empty && existingUsername.docs[0]?.id !== uid) {
      return NextResponse.json({ error: "Username is already taken" }, { status: 409 });
    }

    const payload = buildInitialRoadmapPayload({
      userId: uid,
      skillSlug,
      level,
      timezone,
    });

    const userRef = db.collection("users").doc(uid);
    const roadmapRef = db.collection("roadmaps").doc();
    const lessonRef = db.collection("roadmap_lessons").doc();
    const dailyLogRef = db
      .collection("daily_logs")
      .doc(`${roadmapRef.id}_${payload.dayOneLog.log_date}`);

    const nowIso = new Date().toISOString();

    await db.runTransaction(async (tx) => {
      tx.set(
        userRef,
        {
          id: uid,
          username,
          full_name: fullName,
          email,
          avatar_url: picture,
          timezone,
          current_streak: 0,
          longest_streak: 0,
          total_focus_minutes: 0,
          is_paid: false,
          plan: "free",
          plan_expires_at: null,
          payment_id: null,
          order_id: null,
          payment_gateway: null,
          paid_at: null,
          created_at: nowIso,
          updated_at: nowIso,
        },
        { merge: true }
      );

      tx.set(roadmapRef, {
        id: roadmapRef.id,
        ...payload.roadmap,
      });

      tx.set(lessonRef, {
        id: lessonRef.id,
        roadmap_id: roadmapRef.id,
        ...payload.dayOneLesson,
      });

      tx.set(dailyLogRef, {
        id: dailyLogRef.id,
        roadmap_id: roadmapRef.id,
        lesson_id: lessonRef.id,
        ...payload.dayOneLog,
      });
    });

    return NextResponse.json(
      {
        ok: true,
        roadmapId: roadmapRef.id,
        dailyLogId: dailyLogRef.id,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Onboarding error:", redactSecrets({ message: (err as Error).message }));
    return NextResponse.json({ error: "Failed to initialize roadmap" }, { status: 500 });
  }
}
