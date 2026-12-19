/**
 * Seeds Firestore with the sample products and categories from
 * src/lib/mock-data.ts, so a fresh Firebase project has something to look
 * at immediately instead of an empty database.
 *
 * Requires FIREBASE_ADMIN_* env vars to be set (see .env.local.example and
 * README.md > Firebase setup). Run with:
 *
 *   npm run seed
 *
 * Safe to re-run: it upserts by document id (product.id / category.id)
 * rather than appending duplicates.
 */
import "dotenv/config";
import { adminDb } from "../src/lib/firebase-admin";
import { products, categories } from "../src/lib/mock-data";

async function seed() {
  const db = adminDb();

  console.log(`Seeding ${categories.length} categories...`);
  const categoryBatch = db.batch();
  for (const category of categories) {
    const ref = db.collection("categories").doc(category.id);
    categoryBatch.set(ref, category, { merge: true });
  }
  await categoryBatch.commit();

  console.log(`Seeding ${products.length} products...`);
  const productBatch = db.batch();
  for (const product of products) {
    const ref = db.collection("products").doc(product.id);
    productBatch.set(ref, product, { merge: true });
  }
  await productBatch.commit();

  console.log("Done. Check the Firestore console for /products and /categories.");
}

seed().catch((err) => {
  console.error("Seed failed:", err.message);
  console.error(
    "Make sure FIREBASE_ADMIN_PROJECT_ID, FIREBASE_ADMIN_CLIENT_EMAIL and " +
      "FIREBASE_ADMIN_PRIVATE_KEY are set in .env.local (see README.md)."
  );
  process.exit(1);
});
