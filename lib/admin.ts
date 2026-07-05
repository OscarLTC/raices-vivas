import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Localized } from "@/lib/i18n";

// Exige sesión de superadmin. Redirige si no cumple. Devuelve el cliente.
export async function requireSuperadmin() {
  const sb = await createClient();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await sb
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile || (profile as { role: string }).role !== "superadmin") {
    redirect("/panel");
  }
  return { user, sb };
}

export type AdminArtisan = {
  id: string;
  slug: string;
  name: string;
  role: Localized | null;
  region: string;
  status: string;
  owner_id: string | null;
};

export type AdminProduct = {
  id: string;
  slug: string;
  name: Localized | null;
  price: string | null;
  status: string;
  artisan: { name: string; status: string } | null;
};

export async function getAllArtisans(): Promise<AdminArtisan[]> {
  const { sb } = await requireSuperadmin();
  const { data } = await sb
    .from("artisans")
    .select("id, slug, name, role, region, status, owner_id")
    .order("status")
    .order("name");
  return (data ?? []) as AdminArtisan[];
}

export async function getAllProducts(): Promise<AdminProduct[]> {
  const { sb } = await requireSuperadmin();
  const { data } = await sb
    .from("products")
    .select("id, slug, name, price, status, artisan:artisans(name, status)")
    .order("status")
    .order("created_at");
  return (data ?? []) as unknown as AdminProduct[];
}

export type AdminReview = {
  id: string;
  rating: number;
  comment: string | null;
  author_name: string;
  status: string;
  created_at: string;
  product: { slug: string; name: Localized | null } | null;
};

export async function getAllReviews(): Promise<AdminReview[]> {
  const { sb } = await requireSuperadmin();
  const { data } = await sb
    .from("reviews")
    .select(
      "id, rating, comment, author_name, status, created_at, product:products(slug, name)",
    )
    .order("status")
    .order("created_at", { ascending: false });
  return (data ?? []) as unknown as AdminReview[];
}

export type AdminClaim = {
  id: string;
  created_at: string;
  type: string;
  name: string;
  email: string;
  phone: string | null;
  reference: string | null;
  message: string;
  status: string;
  admin_notes: string | null;
};

export async function getAllClaims(): Promise<AdminClaim[]> {
  const { sb } = await requireSuperadmin();
  const { data } = await sb
    .from("claims")
    .select(
      "id, created_at, type, name, email, phone, reference, message, status, admin_notes",
    )
    .order("status")
    .order("created_at", { ascending: false });
  return (data ?? []) as AdminClaim[];
}
