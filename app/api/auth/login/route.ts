import { NextResponse } from "next/server";

const AUTH_TOKEN_COOKIE = "rca_auth_token";

function authServiceUrl(path: string) {
  const baseUrl = (process.env.AUTH_SERVICE_URL || "http://localhost:8081").replace(/\/$/, "");
  return `${baseUrl}${path}`;
}

export async function POST(request: Request) {
  let credentials: { email?: unknown; password?: unknown };

  try {
    credentials = await request.json();
  } catch {
    return NextResponse.json({ message: "A valid email and password are required." }, { status: 400 });
  }

  if (typeof credentials.email !== "string" || typeof credentials.password !== "string") {
    return NextResponse.json({ message: "A valid email and password are required." }, { status: 400 });
  }

  try {
    const upstream = await fetch(authServiceUrl("/api/auth/login"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: credentials.email, password: credentials.password }),
      cache: "no-store",
    });

    if (upstream.status === 401) {
      return NextResponse.json({ message: "Incorrect email or password." }, { status: 401 });
    }

    if (!upstream.ok) {
      return NextResponse.json({ message: "Unable to sign in right now. Please try again." }, { status: 502 });
    }

    const result: { token?: unknown; mustChangePassword?: unknown; challengeId?: unknown } = await upstream.json();
    if (typeof result.challengeId === "string") {
      return NextResponse.json({ otpChallengeId: result.challengeId });
    }
    if (typeof result.token !== "string") {
      return NextResponse.json({ message: "Authentication service returned an invalid response." }, { status: 502 });
    }

    const response = NextResponse.json({ mustChangePassword: result.mustChangePassword === true });
    response.cookies.set(AUTH_TOKEN_COOKIE, result.token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60,
    });
    return response;
  } catch {
    return NextResponse.json({ message: "Authentication service is unavailable." }, { status: 503 });
  }
}
