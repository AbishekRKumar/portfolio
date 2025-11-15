import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { name, email, message } = await request.json();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  // Placeholder for future email or database integration.
  console.info("Contact form submission:", { name, email, message });

  return NextResponse.json({ success: true });
}
