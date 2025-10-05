import { type NextRequest, NextResponse } from "next/server"

const BACKEND_URL = process.env.BACKEND_URL || "https://adminpanel.prowident.site/api/"

export async function GET(request: NextRequest) {
  // Sprawdź ciasteczko admina
  const authToken = request.cookies.get("admin_auth_token")?.value
  if (!authToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  // Przekaż ciasteczka do backendu w nagłówku Cookie
  const cookieHeader = request.headers.get("cookie") ?? ""

  const backendResponse = await fetch(`${BACKEND_URL}/api/admin/export`, {
    method: "GET",
    headers: {
      // Forward all cookies, szczególnie admin_auth_token
      cookie: cookieHeader,
      // Opcjonalnie: prosimy o plik
      Accept: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Cache-Control": "no-store",
    },
  })

  if (!backendResponse.ok) {
    // Spróbuj przekazać body błędu, jeśli jest JSON
    const contentType = backendResponse.headers.get("content-type") || ""
    if (contentType.includes("application/json")) {
      const errorBody = await backendResponse.json()
      return NextResponse.json(errorBody, { status: backendResponse.status })
    }
    return new NextResponse(null, { status: backendResponse.status })
  }

  // Odbierz binarny plik z backendu
  const arrayBuffer = await backendResponse.arrayBuffer()

  // Przekaż dalej kluczowe nagłówki (typ i nazwa pliku)
  const contentType =
    backendResponse.headers.get("content-type") ||
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  const contentDisposition =
    backendResponse.headers.get("content-disposition") || `attachment; filename="symulator-pelny-raport.xlsx"`

  return new NextResponse(arrayBuffer, {
    headers: {
      "Content-Type": contentType,
      "Content-Disposition": contentDisposition,
      "Cache-Control": "no-store",
    },
  })
}
