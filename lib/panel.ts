import { createClient } from "@/lib/supabase/server";
import type { Artisan, Product } from "@/lib/catalog";

const ARTISAN_COLS =
  "id, slug, name, role, region, quote, story, inspiration, value, photo_url, whatsapp, palette, motif, status";
const PRODUCT_COLS =
  "id, slug, category_id, name, craft_label, blurb, tradition, technique, materials, region, price, palette, motif, images, artisan_id, status";

export type OwnedArtisan = Artisan & { status: string };
export type OwnedProduct = Product & { status: string };

// Artesano (taller) del usuario en sesión, o null si aún no creó uno.
export async function getMyArtisan(): Promise<OwnedArtisan | null> {
  const sb = await createClient();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) return null;
  const { data } = await sb
    .from("artisans")
    .select(ARTISAN_COLS)
    .eq("owner_id", user.id)
    .maybeSingle();
  return (data as OwnedArtisan) ?? null;
}

export async function getMyProducts(artisanId: string): Promise<OwnedProduct[]> {
  const sb = await createClient();
  const { data } = await sb
    .from("products")
    .select(PRODUCT_COLS)
    .eq("artisan_id", artisanId)
    .order("created_at");
  return (data ?? []) as OwnedProduct[];
}

// Una pieza del usuario por id (la RLS garantiza que sea suya).
export async function getMyProduct(id: string): Promise<OwnedProduct | null> {
  const sb = await createClient();
  const { data } = await sb
    .from("products")
    .select(PRODUCT_COLS)
    .eq("id", id)
    .maybeSingle();
  return (data as OwnedProduct) ?? null;
}
