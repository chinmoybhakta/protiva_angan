import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const APPSCRIPT_URL = process.env.APPSCRIPT_URL!;

export async function GET() {
  try {
    const res = await fetch(`${APPSCRIPT_URL}?action=getProducts`, { cache: "no-store" });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const token = cookies().get("admin_token")?.value;

    // Attach token for protected write actions (create, update, delete)
    const payload = { ...body, token };

    const res = await fetch(APPSCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (data.status === "error" && data.message?.includes("Unauthorized")) {
      return NextResponse.json({ error: "Session Expired" }, { status: 401 });
    }

    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: "Failed to execute product action" }, { status: 500 });
  }
}