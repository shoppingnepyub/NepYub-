import { NextResponse } from "next/server";

// Development bootstrap only: validates against ADMIN_EMAIL / ADMIN_PASSWORD
// env vars so you have a way in before any real admin account exists.
//
// Before production:
// 1. Create a real admin user in Firebase Authentication.
// 2. Set a custom claim { role: "admin" } on that user (via firebase-admin,
//    see README.md > Admin panel security).
// 3. Replace the check below with adminAuth().verifyIdToken() and confirm
//    decodedToken.role === "admin", then set a secure, httpOnly session
//    cookie instead of trusting a plaintext password comparison here.
export async function POST(request: Request) {
  const { email, password } = await request.json();

  const expectedEmail = process.env.ADMIN_EMAIL;
  const expectedPassword = process.env.ADMIN_PASSWORD;

  if (!expectedEmail || !expectedPassword) {
    return NextResponse.json(
      { error: "Admin credentials are not configured on the server." },
      { status: 500 }
    );
  }

  if (email !== expectedEmail || password !== expectedPassword) {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
  }

  // TODO: set a real session cookie here (e.g. via Firebase session cookies)
  // instead of just returning ok — this placeholder has no session at all.
  return NextResponse.json({ ok: true });
}
