import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { PIPELINE_STAGES } from "@/lib/business-guard";
import { requireCertifiedGraduate } from "@/lib/business-server";
import { demoUpdateLead } from "@/lib/demo-store";
import { getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { resolveRequestUser } from "@/lib/request-user";
import { redactSecrets } from "@/lib/security";

const patchLeadSchema = z.object({
  pipeline_stage: z.enum(PIPELINE_STAGES as [string, ...string[]]).optional(),
  notes: z.string().max(4000).optional(),
  next_follow_up_at: z.string().nullable().optional(),
});

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ leadId: string }> }
) {
  try {
    const { uid } = await resolveRequestUser(request);
    const gate = await requireCertifiedGraduate(uid);
    if (!gate.ok) {
      return NextResponse.json({ error: gate.error }, { status: gate.status });
    }

    const { leadId } = await context.params;
    const rawBody = await request.json();
    const parsed = patchLeadSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid CRM update payload" }, { status: 400 });
    }

    if (!isFirebaseAdminConfigured()) {
      const updated = demoUpdateLead(uid, leadId, {
        pipeline_stage: parsed.data.pipeline_stage as
          | "discovered"
          | "drafted"
          | "contacted"
          | "replied"
          | "negotiating"
          | "won"
          | "lost"
          | undefined,
        notes: parsed.data.notes,
        next_follow_up_at: parsed.data.next_follow_up_at,
      });
      if (!updated) {
        return NextResponse.json({ error: "Lead not found" }, { status: 404 });
      }
      return NextResponse.json({ ok: true, ...updated });
    }

    const db = getAdminDb();
    const leadRef = db.collection("leads").doc(leadId);
    const leadSnap = await leadRef.get();
    if (!leadSnap.exists || leadSnap.data()!.user_id !== uid) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    const updatePayload: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    };
    if (parsed.data.pipeline_stage !== undefined) {
      updatePayload.pipeline_stage = parsed.data.pipeline_stage;
    }
    if (parsed.data.notes !== undefined) {
      updatePayload.notes = parsed.data.notes;
    }
    if (parsed.data.next_follow_up_at !== undefined) {
      updatePayload.next_follow_up_at = parsed.data.next_follow_up_at;
    }

    await leadRef.update(updatePayload);

    return NextResponse.json({ ok: true, id: leadId, ...updatePayload });
  } catch (err) {
    console.error("Lead PATCH error:", redactSecrets({ message: (err as Error).message }));
    return NextResponse.json({ error: "Failed to update lead" }, { status: 500 });
  }
}
