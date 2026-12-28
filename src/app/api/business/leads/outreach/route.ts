import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { generateOutreachAndStaticCreative } from "@/lib/ai/business-assistant";
import { requireCertifiedGraduate } from "@/lib/business-server";
import { getAdminAuth, getAdminDb } from "@/lib/firebase/admin";
import { redactSecrets } from "@/lib/security";

const outreachSchema = z.object({
  leadId: z.string().min(1),
  approveAndSave: z.boolean().default(false),
});

export async function POST(request: NextRequest) {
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

    const rawBody = await request.json();
    const parsed = outreachSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid outreach payload" }, { status: 400 });
    }

    const db = getAdminDb();
    const leadRef = db.collection("leads").doc(parsed.data.leadId);
    const leadSnap = await leadRef.get();
    if (!leadSnap.exists || leadSnap.data()!.user_id !== decoded.uid) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    const userSnap = await db.collection("users").doc(decoded.uid).get();
    const graduateName = userSnap.exists
      ? userSnap.data()!.full_name
      : gate.portfolio.username;

    const generated = await generateOutreachAndStaticCreative({
      businessName: leadSnap.data()!.business_name,
      skillTitle: gate.roadmap.skill_title,
      graduateName,
      certificateCode: gate.portfolio.certificate_code,
      portfolioUrl: `https://zidd4you.com/u/${gate.portfolio.username}`,
    });

    // Human-approval gate (Paperclip pattern): only persist stage transition when approved
    if (parsed.data.approveAndSave) {
      await leadRef.update({
        pipeline_stage: "drafted",
        ai_outreach_draft: generated.pitchDraft,
        ai_static_creative_url: generated.staticCreative.dataUrl,
        updated_at: new Date().toISOString(),
      });
    }

    return NextResponse.json({
      ok: true,
      saved: parsed.data.approveAndSave,
      pitchDraft: generated.pitchDraft,
      staticCreative: generated.staticCreative,
    });
  } catch (err) {
    console.error("Outreach error:", redactSecrets({ message: (err as Error).message }));
    return NextResponse.json({ error: "Outreach generation failed" }, { status: 500 });
  }
}
