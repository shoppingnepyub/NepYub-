import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDb } from "@/lib/firebase-admin";

const orderSchema = z.object({
  userId: z.string(),
  items: z
    .array(
      z.object({
        productId: z.string(),
        title: z.string(),
        image: z.string(),
        price: z.number().positive(),
        quantity: z.number().int().positive(),
        stock: z.number().int().nonnegative(),
      })
    )
    .min(1),
  paymentMethod: z.enum(["cod", "esewa", "khalti", "fonepay", "bank_transfer"]),
  shippingAddress: z.object({
    fullName: z.string().min(1),
    mobile: z.string().min(7),
    province: z.string().min(1),
    district: z.string().min(1),
    municipality: z.string().min(1),
    ward: z.string().min(1),
    streetAddress: z.string().min(1),
    landmark: z.string().optional(),
  }),
});

// POST /api/orders — place a new order.
export async function POST(request: Request) {
  const body = await request.json();
  const parsed = orderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const { items, paymentMethod, shippingAddress, userId } = parsed.data;
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shippingCost = subtotal >= 5000 ? 0 : 150;
  const total = subtotal + shippingCost;

  const order = {
    userId,
    items,
    subtotal,
    shippingCost,
    discount: 0,
    total,
    status: "pending" as const,
    paymentMethod,
    shippingAddress,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  // TODO for gateway payments (esewa/khalti/fonepay): instead of writing the
  // order as "pending" and returning immediately, create it, then call the
  // gateway's initiate-payment API and return a redirect URL. Mark the order
  // "confirmed" only after the gateway's webhook/callback verifies payment —
  // never trust a client-side "payment succeeded" message alone.
  try {
    const db = adminDb();
    const ref = await db.collection("orders").add(order);
    return NextResponse.json({ id: ref.id, ...order }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Firebase Admin isn't configured. Add credentials to .env.local." },
      { status: 500 }
    );
  }
}
