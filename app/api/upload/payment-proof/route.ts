import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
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
    let fileUrl = "";

    const fileExt = file.name.split('.').pop() || 'png';
    const cleanFileName = `proof_${registrationId}_${Date.now()}.${fileExt}`;
    const fileBuffer = Buffer.from(await file.arrayBuffer());

    // 1. Try uploading to Supabase Storage 'payment_proofs' bucket
    if (supabase) {
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('payment_proofs')
        .upload(cleanFileName, fileBuffer, {
          contentType: file.type,
          upsert: true,
        });

      if (!uploadError && uploadData) {
        const { data: publicUrlData } = supabase.storage
          .from('payment_proofs')
          .getPublicUrl(cleanFileName);

        fileUrl = publicUrlData?.publicUrl || "";
      }
    }

    // 2. Fallback to local public upload folder if Supabase bucket isn't initialized yet
    if (!fileUrl) {
      const uploadDir = path.join(process.cwd(), "public", "uploads", "proofs");
      await mkdir(uploadDir, { recursive: true });
      const filePath = path.join(uploadDir, cleanFileName);
      await writeFile(filePath, fileBuffer);
      fileUrl = `/uploads/proofs/${cleanFileName}`;
    }

    // 3. Save payment_screenshot_url in the registrations table
    if (supabase) {
      await supabase
        .from("registrations")
        .update({ payment_screenshot_url: fileUrl })
        .eq("id", registrationId);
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
