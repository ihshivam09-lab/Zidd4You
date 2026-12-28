import { NextResponse, type NextRequest } from "next/server";
import { requireCertifiedGraduate } from "@/lib/business-server";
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
    const gate = await requireCertifiedGraduate(decoded.uid);
    if (!gate.ok) {
      return NextResponse.json({ error: gate.error }, { status: gate.status });
    }

    const db = getAdminDb();
    const leadsSnap = await db
      .collection("leads")
      .where("user_id", "==", decoded.uid)
      .get();

    const leads = leadsSnap.docs.map((d) => d.data());

    return NextResponse.json({
      leads,
      skillTitle: gate.roadmap.skill_title,
      certificateCode: gate.portfolio.certificate_code,
      username: gate.portfolio.username,
    });
  } catch (err) {
    console.error("Business leads GET error:", redactSecrets({ message: (err as Error).message }));
    return NextResponse.json({ error: "Failed to load leads" }, { status: 500 });
  }
}
