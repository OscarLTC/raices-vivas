import { createClient } from "@/lib/supabase/server";
import type { Localized } from "@/lib/i18n";

export type Category = {
  id: string;
  label: Localized;
  sort_order: number;
};

export type Artisan = {
  id: string;
  slug: string;
  name: string;
  role: Localized;
  region: string;
  quote: Localized | null;
  story: Localized | null;
  inspiration: Localized | null;
  value: Localized | null;
  photo_url: string | null;
  whatsapp: string | null;
  palette: string[];
  motif: string;
};

export type Product = {
  id: string;
  slug: string;
  category_id: string | null;
  name: Localized;
  craft_label: Localized | null;
  blurb: Localized | null;
  tradition: Localized | null;
  technique: Localized | null;
  materials: Localized | null;
  region: string | null;
  price: string | null;
  palette: string[];
  motif: string;
  images: string[];
  artisan_id: string;
};

const PRODUCT_COLS =
  "id, slug, category_id, name, craft_label, blurb, tradition, technique, materials, region, price, palette, motif, images, artisan_id";
const ARTISAN_COLS =
  "id, slug, name, role, region, quote, story, inspiration, value, photo_url, whatsapp, palette, motif";

export async function getCategories(): Promise<Category[]> {
  const sb = await createClient();
  const { data } = await sb
    .from("categories")
    .select("id, label, sort_order")
    .order("sort_order");
  return (data ?? []) as Category[];
}

export async function getProducts(): Promise<Product[]> {
  const sb = await createClient();
  const { data } = await sb
    .from("products")
    .select(PRODUCT_COLS)
    .order("created_at");
  return (data ?? []) as Product[];
}

export async function getProductBySlug(
  slug: string,
): Promise<{ product: Product; artisan: Artisan } | null> {
  const sb = await createClient();
  const { data } = await sb
    .from("products")
    .select(`${PRODUCT_COLS}, artisan:artisans(${ARTISAN_COLS})`)
    .eq("slug", slug)
    .maybeSingle();
  if (!data) return null;
  const { artisan, ...product } = data as unknown as Product & {
    artisan: Artisan;
  };
  return { product: product as Product, artisan };
}

export async function getArtisanBySlug(
  slug: string,
): Promise<{ artisan: Artisan; products: Product[] } | null> {
  const sb = await createClient();
  const { data: artisan } = await sb
    .from("artisans")
    .select(ARTISAN_COLS)
    .eq("slug", slug)
    .maybeSingle();
  if (!artisan) return null;
  const { data: products } = await sb
    .from("products")
    .select(PRODUCT_COLS)
    .eq("artisan_id", (artisan as Artisan).id)
    .order("created_at");
  return {
    artisan: artisan as Artisan,
    products: (products ?? []) as Product[],
  };
}
