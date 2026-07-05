import { notFound } from "next/navigation";
import { getArtisanBySlug } from "@/lib/catalog";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArtisanView } from "@/components/artisan-view";

export default async function ArtisanPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getArtisanBySlug(slug);
  if (!data) notFound();

  return (
    <>
      <SiteHeader />
      <ArtisanView artisan={data.artisan} products={data.products} />
      <SiteFooter />
    </>
  );
}
