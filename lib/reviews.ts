import { createClient } from "@/lib/supabase/server";

export type Review = {
  id: string;
  author_name: string;
  rating: number;
  comment: string | null;
  created_at: string;
};

export type ReviewSummary = {
  list: Review[];
  count: number;
  average: number;
};

export type MyReview = {
  id: string;
  rating: number;
  comment: string | null;
  status: string;
} | null;

export async function getApprovedReviews(
  productId: string,
): Promise<ReviewSummary> {
  const sb = await createClient();
  const { data } = await sb
    .from("reviews")
    .select("id, author_name, rating, comment, created_at")
    .eq("product_id", productId)
    .eq("status", "approved")
    .order("created_at", { ascending: false });
  const list = (data ?? []) as Review[];
  const count = list.length;
  const average = count
    ? list.reduce((s, r) => s + r.rating, 0) / count
    : 0;
  return { list, count, average };
}

// La reseña del usuario en sesión para esta pieza (o null).
export async function getMyReviewFor(productId: string): Promise<MyReview> {
  const sb = await createClient();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) return null;
  const { data } = await sb
    .from("reviews")
    .select("id, rating, comment, status")
    .eq("product_id", productId)
    .eq("user_id", user.id)
    .maybeSingle();
  return (data as MyReview) ?? null;
}
