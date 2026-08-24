import { NextResponse } from "next/server";

const APPSCRIPT_URL = process.env.APPSCRIPT_URL!;

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    // 1. Verify credentials against local .env
    if (
      email !== process.env.ADMIN_EMAIL ||
      password !== process.env.ADMIN_PASSWORD
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid credentials" },
        { status: 401 }
      );
    }

    // 2. Request token from Google Apps Script
    const appscriptRes = await fetch(APPSCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "getAdminToken",
        adminSecret: process.env.ADMIN_SECRET_KEY,
      }),
    });

    const data = await appscriptRes.json();

    if (data.status !== "success" || !data.token) {
      return NextResponse.json(
        { success: false, message: "Failed to generate access token" },
        { status: 500 }
      );
    }

    // 3. Save token in an HTTP-only cookie valid for 24 hours
    const response = NextResponse.json({ success: true });
    response.cookies.set("admin_token", data.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60, // 24 hours
      path: "/",
    });

    return response;
  } catch (err) {
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}