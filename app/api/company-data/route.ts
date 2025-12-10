import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Zero Trust: Explicitly check permissions even inside the API
  if (session.user.role === "admin") {
    return NextResponse.json({ secret: "Top Secret Admin Data", revenue: "1,000,000 USD" });
  }

  return NextResponse.json({ secret: "General Company News", revenue: "Hidden" });
}