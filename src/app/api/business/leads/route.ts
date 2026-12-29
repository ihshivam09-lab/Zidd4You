import { NextResponse, type NextRequest } from "next/server";
import { requireCertifiedGraduate } from "@/lib/business-server";
import { getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { resolveRequestUser } from "@/lib/request-user";
import { redactSecrets } from "@/lib/security";

export async function GET(request: NextRequest) {
  try {
    const { uid } = await resolveRequestUser(request);
    const gate = await requireCertifiedGraduate(uid);
    if (!gate.ok) {
      return NextResponse.json({ error: gate.error }, { status: gate.status });
    }

    if (!isFirebaseAdminConfigured() && "demoLeads" in gate) {
      return NextResponse.json({
        leads: gate.demoLeads,
        skillTitle: gate.roadmap.skill_title,
        certificateCode: gate.portfolio.certificate_code,
        username: gate.portfolio.username,
      });
    }

    const db = getAdminDb();
    const leadsSnap = await db
      .collection("leads")
      .where("user_id", "==", uid)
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
