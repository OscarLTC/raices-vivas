import { getCategories, getProducts } from "@/lib/catalog";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { HomeView } from "@/components/home-view";

export default async function Home() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <>
      <SiteHeader />
      <HomeView products={products} categories={categories} />
      <SiteFooter />
    </>
  );
}
