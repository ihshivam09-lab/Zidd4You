import { NextResponse, type NextRequest } from "next/server";
import { demoCompleteFlowReset } from "@/lib/demo-store";
import { getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { resolveRequestUser } from "@/lib/request-user";
import { redactSecrets } from "@/lib/security";

export async function POST(request: NextRequest) {
  try {
    const { uid } = await resolveRequestUser(request);

    if (!isFirebaseAdminConfigured()) {
      demoCompleteFlowReset(uid);
      return NextResponse.json({ ok: true, mode: "demo" });
    }

    const db = getAdminDb();
    const collections = ["roadmaps", "roadmap_lessons", "daily_logs", "penalties", "homework_submissions", "leads"];
    const batch = db.batch();
    for (const col of collections) {
      const snap = await db.collection(col).where("user_id", "==", uid).get();
      snap.docs.forEach((doc) => batch.delete(doc.ref));
    }
    batch.delete(db.collection("portfolios").doc(uid));
    batch.delete(db.collection("users").doc(uid));
    await batch.commit();

    return NextResponse.json({ ok: true, mode: "firebase" });
  } catch (err) {
    console.error("Demo reset error:", redactSecrets({ message: (err as Error).message }));
    return NextResponse.json({ error: "Reset failed" }, { status: 500 });
  }
}
