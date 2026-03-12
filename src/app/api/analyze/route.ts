import { NextRequest, NextResponse } from "next/server";
import { analyzeMatch } from "@/lib/openai";
import { extractTextFromPDF } from "@/lib/pdfParser";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") ?? "";
    let cvText = "";
    let jdText = "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      jdText = (formData.get("jdText") as string) ?? "";

      const cvFile = formData.get("cvFile") as File | null;
      const cvRawText = formData.get("cvText") as string | null;

      if (cvFile && cvFile.size > 0) {
        const buffer = Buffer.from(await cvFile.arrayBuffer());
        if (cvFile.type === "application/pdf" || cvFile.name.endsWith(".pdf")) {
          cvText = await extractTextFromPDF(buffer);
        } else {
          cvText = buffer.toString("utf-8");
        }
      } else if (cvRawText) {
        cvText = cvRawText;
      }
    } else {
      const body = await request.json();
      cvText = body.cvText ?? "";
      jdText = body.jdText ?? "";
    }

    if (!cvText.trim()) {
      return NextResponse.json(
        { error: "CV content is required." },
        { status: 400 }
      );
    }
    if (!jdText.trim()) {
      return NextResponse.json(
        { error: "Job Description is required." },
        { status: 400 }
      );
    }

    const result = await analyzeMatch(cvText, jdText);
    return NextResponse.json(result);
  } catch (error: unknown) {
    console.error("Analysis error:", error);
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
