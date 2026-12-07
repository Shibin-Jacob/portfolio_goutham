import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  disciplines?: string[];
  brief?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const brief = body.brief?.trim() ?? "";
    const disciplines = Array.isArray(body.disciplines) ? body.disciplines : [];

    if (!name || !email || !brief) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and project brief." },
        { status: 400 }
      );
    }

    console.info("[Contact Brief]", {
      name,
      email,
      disciplines,
      briefLength: brief.length,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        ok: true,
        message:
          "Got it — thanks for reaching out! Goutham will get back to you soon.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
