import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const AUTH_TOKEN_COOKIE = "rca_auth_token";

function authServiceUrl(path: string) {
  const baseUrl = (process.env.AUTH_SERVICE_URL || "http://localhost:8081").replace(/\/$/, "");
  return `${baseUrl}${path}`;
}

export async function POST(request: Request) {
  const token = (await cookies()).get(AUTH_TOKEN_COOKIE)?.value;
  if (!token) return NextResponse.json({ message: "Not signed in." }, { status: 401 });

  let passwordChange: { currentPassword?: unknown; newPassword?: unknown };
  try {
    passwordChange = await request.json();
  } catch {
    return NextResponse.json({ message: "A valid password change is required." }, { status: 400 });
  }

  if (typeof passwordChange.currentPassword !== "string" || typeof passwordChange.newPassword !== "string") {
    return NextResponse.json({ message: "A valid password change is required." }, { status: 400 });
  }

  try {
    const upstream = await fetch(authServiceUrl("/api/auth/set-password"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(passwordChange),
      cache: "no-store",
    });
    if (upstream.status === 401) return NextResponse.json({ message: "Current password is incorrect." }, { status: 401 });
    if (upstream.status === 400) return NextResponse.json({ message: "Your new password must be at least 12 characters." }, { status: 400 });
    if (!upstream.ok) return NextResponse.json({ message: "Unable to change your password right now." }, { status: 502 });
    return new NextResponse(null, { status: 204 });
  } catch {
    return NextResponse.json({ message: "Authentication service is unavailable." }, { status: 503 });
  }
}
