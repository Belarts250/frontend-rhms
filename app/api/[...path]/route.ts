import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const publicActions = new Set([
  "/api/auth/verify-otp", "/api/auth/resend-otp", "/api/auth/forgot-password",
  "/api/auth/setup-password", "/api/auth/reset-password",
]);

async function forward(request: Request) {
  const url = new URL(request.url);
  if (request.method !== "GET" && request.method !== "HEAD") {
    const origin = request.headers.get("origin");
    if (origin && origin !== url.origin) {
      return NextResponse.json({ message: "Request origin is not allowed." }, { status: 403 });
    }
  }
  const token = (await cookies()).get("rca_auth_token")?.value;
  if (!token && !(request.method === "POST" && publicActions.has(url.pathname))) {
    return NextResponse.json({ message: "Not signed in." }, { status: 401 });
  }
  const base = (process.env.GATEWAY_URL || "http://localhost:8080").replace(/\/$/, "");
  const headers = new Headers();
  for (const name of ["content-type", "accept", "last-event-id"]) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  if (token) headers.set("Authorization", `Bearer ${token}`);
  try {
    const upstream = await fetch(`${base}${url.pathname}${url.search}`, {
      method: request.method, headers, cache: "no-store", redirect: "manual",
      body: ["GET", "HEAD"].includes(request.method) ? undefined : await request.arrayBuffer(),
      signal: request.signal,
    });
    if (url.pathname === "/api/auth/verify-otp" && upstream.ok) {
      const payload = await upstream.json();
      if (typeof payload.token !== "string") throw new Error("Invalid authentication response");
      const response = NextResponse.json({ mustChangePassword: payload.mustChangePassword === true });
      response.cookies.set("rca_auth_token", payload.token, {
        httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 3600,
      });
      return response;
    }
    const responseHeaders = new Headers({ "Cache-Control": "no-store" });
    for (const name of ["content-type", "content-disposition"]) {
      const value = upstream.headers.get(name);
      if (value) responseHeaders.set(name, value);
    }
    return new Response(upstream.body, { status: upstream.status, headers: responseHeaders });
  } catch {
    return NextResponse.json({ message: "The backend service is unavailable." }, { status: 503 });
  }
}

export { forward as GET, forward as POST, forward as PUT, forward as PATCH, forward as DELETE, forward as HEAD };
