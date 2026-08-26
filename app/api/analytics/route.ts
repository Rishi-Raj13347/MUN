import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const eventData = await req.json();
    if (process.env.NODE_ENV === "development") {
      console.log("[Analytics Beacon Received]", eventData.event, eventData.properties);
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: false }, { status: 400 });
  }
}
