import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const APPSCRIPT_URL = process.env.APPSCRIPT_URL!;

export async function GET() {
  try {
    const token = cookies().get("admin_token")?.value;
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const res = await fetch(`${APPSCRIPT_URL}?action=getOrders&token=${token}`, { cache: "no-store" });
    const data = await res.json();

    if (data.status === "error" && data.message?.includes("Unauthorized")) {
      return NextResponse.json({ error: "Session Expired" }, { status: 401 });
    }

    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const res = await fetch(APPSCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: "Failed to place order" }, { status: 500 });
  }
}