import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const authToken = request.cookies.get("admin_auth_token")?.value

  if (!authToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  // In production, verify token against database
  return NextResponse.json({
    id: "demo-admin-id",
    email: "admin@zus.pl",
    twoFactorEnabled: false,
  })
}








