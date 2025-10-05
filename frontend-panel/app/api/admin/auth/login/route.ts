import { type NextRequest, NextResponse } from "next/server"

const BACKEND_URL = process.env.BACKEND_URL || "https://adminpanel.prowident.site/api/"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const backendResponse = await fetch(`${BACKEND_URL}/api/admin/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    })

    const responseBody = await backendResponse.json()

    if (!backendResponse.ok) {
      return NextResponse.json(responseBody, { status: backendResponse.status })
    }

    const response = NextResponse.json(responseBody)

    
    const backendCookie = backendResponse.headers.get("set-cookie")
    if (backendCookie) {
      response.headers.set("set-cookie", backendCookie)
    }

    return response
  } catch (error) {
    console.error("Login API proxy error:", error)
    return NextResponse.json(
      { message: "Wystąpił wewnętrzny błąd serwera" },
      { status: 500 }
    )
  }
}
