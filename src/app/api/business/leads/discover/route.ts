import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { discoverLeadsWithAI } from "@/lib/ai/business-assistant";
import { requireCertifiedGraduate } from "@/lib/business-server";
import { demoSaveLeads } from "@/lib/demo-store";
import { getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { resolveRequestUser } from "@/lib/request-user";
import { redactSecrets } from "@/lib/security";

const discoverSchema = z.object({
  niche: z.string().min(2).max(80).trim(),
});

export async function POST(request: NextRequest) {
  try {
    const { uid } = await resolveRequestUser(request);
    const gate = await requireCertifiedGraduate(uid);
    if (!gate.ok) {
      return NextResponse.json({ error: gate.error }, { status: gate.status });
    }

    const rawBody = await request.json();
    const parsed = discoverSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid niche" }, { status: 400 });
    }

    const prospects = await discoverLeadsWithAI({
      niche: parsed.data.niche,
      skillTitle: String(gate.roadmap.skill_title),
    });

    const nowIso = new Date().toISOString();
    if (!isFirebaseAdminConfigured()) {
      const docs = prospects.map((prospect) => ({
        business_name: prospect.business_name,
        contact_info: prospect.contact_info,
        source: "ai_discovery",
        pipeline_stage: "discovered",
        ai_outreach_draft: null,
        ai_static_creative_url: null,
        notes: prospect.notes,
        next_follow_up_at: null,
        created_at: nowIso,
        updated_at: nowIso,
      }));
      const saved = demoSaveLeads(uid, String(gate.roadmap.id), docs);
      return NextResponse.json({ ok: true, leads: saved }, { status: 201 });
    }

    const db = getAdminDb();
    const batch = db.batch();
    const createdLeads: Record<string, unknown>[] = [];

    for (const prospect of prospects) {
      const leadRef = db.collection("leads").doc();
      const doc = {
        id: leadRef.id,
        user_id: uid,
        roadmap_id: gate.roadmap.id,
        business_name: prospect.business_name,
        contact_info: prospect.contact_info,
        source: "ai_discovery",
        pipeline_stage: "discovered",
        ai_outreach_draft: null,
        ai_static_creative_url: null,
        notes: prospect.notes,
        next_follow_up_at: null,
        created_at: nowIso,
        updated_at: nowIso,
      };
      batch.set(leadRef, doc);
      createdLeads.push(doc);
    }

    await batch.commit();

    return NextResponse.json({ ok: true, leads: createdLeads }, { status: 201 });
  } catch (err) {
    console.error("Lead discover error:", redactSecrets({ message: (err as Error).message }));
    return NextResponse.json({ error: "Lead discovery failed" }, { status: 500 });
  }
}
