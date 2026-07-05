import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/catalog";
import { getApprovedReviews, getMyReviewFor } from "@/lib/reviews";
import { createClient } from "@/lib/supabase/server";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ProductView } from "@/components/product-view";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getProductBySlug(slug);
  if (!data) notFound();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const [reviews, myReview] = await Promise.all([
    getApprovedReviews(data.product.id),
    getMyReviewFor(data.product.id),
  ]);

  return (
    <>
      <SiteHeader />
      <ProductView
        product={data.product}
        artisan={data.artisan}
        reviews={reviews}
        isLoggedIn={!!user}
        myReview={myReview}
      />
      <SiteFooter />
    </>
  );
}
