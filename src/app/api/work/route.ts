import { NextResponse } from "next/server";
import { loadWorkCarousels } from "@/lib/contents";

export async function GET() {
  try {
    const data = await loadWorkCarousels();
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch (error) {
    console.error("Failed to load contents/meta.json:", error);
    return NextResponse.json(
      { error: "Failed to load work metadata" },
      { status: 500 }
    );
  }
}
