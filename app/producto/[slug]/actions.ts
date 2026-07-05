"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type ReviewState = { ok?: boolean; error?: string };

export async function submitReview(
  _prev: ReviewState,
  fd: FormData,
): Promise<ReviewState> {
  const sb = await createClient();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) return { error: "Debes iniciar sesión para dejar una reseña." };

  const productId = String(fd.get("product_id") ?? "");
  const slug = String(fd.get("slug") ?? "");
  const rating = Number(fd.get("rating") ?? 0);
  const comment = String(fd.get("comment") ?? "").trim();

  if (!productId) return { error: "No se encontró la pieza." };
  if (!(rating >= 1 && rating <= 5)) {
    return { error: "Selecciona una calificación de 1 a 5 estrellas." };
  }

  const { data: profile } = await sb
    .from("profiles")
    .select("full_name, email")
    .eq("id", user.id)
    .maybeSingle();
  const p = profile as { full_name: string | null; email: string | null } | null;
  const author =
    (p?.full_name && p.full_name.trim()) ||
    p?.email?.split("@")[0] ||
    "Anónimo";

  const { error } = await sb.from("reviews").insert({
    product_id: productId,
    user_id: user.id,
    author_name: author,
    rating,
    comment: comment || null,
    status: "pending",
  });

  if (error) {
    if (error.code === "23505") {
      return { error: "Ya enviaste una reseña para esta pieza." };
    }
    return { error: error.message };
  }

  if (slug) revalidatePath(`/producto/${slug}`);
  return { ok: true };
}
