import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const AUTH_TOKEN_COOKIE = "rca_auth_token";

function authServiceUrl(path: string) {
  const baseUrl = (process.env.AUTH_SERVICE_URL || "http://localhost:8081").replace(/\/$/, "");
  return `${baseUrl}${path}`;
}

export async function GET() {
  const token = (await cookies()).get(AUTH_TOKEN_COOKIE)?.value;
  if (!token) return NextResponse.json({ message: "Not signed in." }, { status: 401 });

  try {
    const upstream = await fetch(authServiceUrl("/api/auth/me"), {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!upstream.ok) {
      const response = NextResponse.json({ message: "Your session has expired." }, { status: 401 });
      response.cookies.delete(AUTH_TOKEN_COOKIE);
      return response;
    }
    return NextResponse.json(await upstream.json());
  } catch {
    return NextResponse.json({ message: "Authentication service is unavailable." }, { status: 503 });
  }
}
