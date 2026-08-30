import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
  try {
    const limiter = rateLimit(req, { limit: 10, windowMs: 10 * 60 * 1000 });
    if (!limiter.success) {
      return NextResponse.json({ error: "Too many upload attempts. Please wait a few minutes." }, { status: 429 });
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const registrationId = formData.get("registrationId") as string | null;

    if (!file || !registrationId) {
      return NextResponse.json({ error: "File and Registration ID are required" }, { status: 400 });
    }

    // registrationId is interpolated into a storage path — it MUST be a strict UUID,
    // otherwise values containing "../" enable path traversal on any filesystem write.
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(registrationId)) {
      return NextResponse.json({ error: "Invalid Registration ID format" }, { status: 400 });
    }

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/jpg", "application/pdf"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: "Invalid file format. Please upload a JPG, PNG, WEBP, or PDF screenshot." }, { status: 400 });
    }

    // Max 10MB limit
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: "File size exceeds maximum allowed size (10MB)" }, { status: 400 });
    }

    const supabase = await createAdminClient();
    if (!supabase) {
      return NextResponse.json({ error: "Storage service is currently unavailable. Please try again later." }, { status: 503 });
    }

    let fileUrl = "";

    const fileExt = (file.name.split('.').pop() || 'png').replace(/[^a-zA-Z0-9]/g, '').slice(0, 5) || 'png';
    const cleanFileName = `proof_${registrationId}_${Date.now()}.${fileExt}`;
    const fileBuffer = Buffer.from(await file.arrayBuffer());

    // 1. Upload to Supabase Storage 'payment_proofs' bucket.
    // (No local-disk fallback — on serverless filesystems it either throws or the
    // file silently disappears on the next deploy, breaking the proof of payment.)
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('payment_proofs')
      .upload(cleanFileName, fileBuffer, {
        contentType: file.type,
        upsert: true,
      });

    if (uploadError || !uploadData) {
      console.error("Supabase storage upload error:", uploadError);
      return NextResponse.json({ error: "Failed to store the uploaded file. Please try again." }, { status: 500 });
    }

    const { data: publicUrlData } = supabase.storage
      .from('payment_proofs')
      .getPublicUrl(cleanFileName);

    fileUrl = publicUrlData?.publicUrl || "";

    // 2. Save payment_screenshot_url in the registrations table.
    // .select() so we actually know whether a row matched — a dangling file URL with
    // no registration row must not report success.
    const { data: updatedRows, error: updateError } = await supabase
      .from("registrations")
      .update({ payment_screenshot_url: fileUrl })
      .eq("id", registrationId)
      .select("id");

    if (updateError) {
      console.error("Failed to link payment proof to registration:", updateError);
      return NextResponse.json({ error: "Failed to save the proof against your registration." }, { status: 500 });
    }
    if (!updatedRows || updatedRows.length === 0) {
      return NextResponse.json({ error: "No registration found with that ID." }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      url: fileUrl,
      fileName: cleanFileName,
    });

  } catch (err: any) {
    console.error("Payment proof upload error:", err);
    return NextResponse.json({ error: err.message || "Failed to upload screenshot" }, { status: 500 });
  }
}
