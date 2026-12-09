import { NextResponse } from "next/server";

const SHEET_ID = "1rmAB0ck2wKtqLtIiL278BVL0UgmdRQzR1okhJKqK7Z4";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      name?: string;
      bhav?: string;
      message?: string;
    };

    const payload = {
      timestamp: new Date().toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
      }),
      name: (body.name || "").trim() || "एक भावुक भक्त",
      bhav: (body.bhav || "").trim() || "🌹 श्री राधे नाम स्मरण",
      message:
        (body.message || "").trim() ||
        "श्री राधा गोपाल प्रभु के चरणों में कोटि-कोटि वंदन एवं सादर प्रणाम।",
      sheetId: SHEET_ID,
    };

    const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL?.trim();
    if (!webhookUrl) {
      return NextResponse.json(
        {
          ok: true,
          syncedToSheet: false,
          reason: "GOOGLE_SHEET_WEBHOOK_URL not configured yet",
        },
        { status: 200 }
      );
    }

    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "follow",
    });

    if (!res.ok) {
      return NextResponse.json(
        { ok: false, syncedToSheet: false, status: res.status },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, syncedToSheet: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      { ok: false, syncedToSheet: false },
      { status: 400 }
    );
  }
}
