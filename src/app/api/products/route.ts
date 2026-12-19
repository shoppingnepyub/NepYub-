import { NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase-admin";
import { products as mockProducts } from "@/lib/mock-data";

// GET /api/products — list products, optionally filtered by ?category=
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  try {
    const db = adminDb();
    let query = db.collection("products").limit(50);
    if (category) query = query.where("category", "==", category) as typeof query;
    const snapshot = await query.get();
    const items = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    return NextResponse.json({ items, source: "firestore" });
  } catch {
    // Firebase Admin isn't configured yet — fall back to mock data so the
    // API still returns something useful during local development.
    const items = category ? mockProducts.filter((p) => p.category === category) : mockProducts;
    return NextResponse.json({ items, source: "mock" });
  }
}

// POST /api/products — create a product (seller/admin only in production)
export async function POST(request: Request) {
  const body = await request.json();

  // TODO before production:
  // 1. Verify the caller's Firebase ID token (Authorization: Bearer <token>).
  // 2. Confirm the caller's role is "seller" or "admin".
  // 3. Validate `body` against a zod schema before writing to Firestore.
  try {
    const db = adminDb();
    const ref = await db.collection("products").add(body);
    return NextResponse.json({ id: ref.id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Firebase Admin isn't configured. Add credentials to .env.local." },
      { status: 500 }
    );
  }
}
