import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getMyArtisan, getMyProduct } from "@/lib/panel";
import { getCategories } from "@/lib/catalog";
import { ProductForm } from "@/components/panel/product-form";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const artisan = await getMyArtisan();
  if (!artisan) redirect("/panel");
  const product = await getMyProduct(id);
  if (!product) notFound();
  const categories = await getCategories();

  return (
    <div>
      <Link
        href="/panel"
        style={{
          fontSize: 14,
          fontWeight: 600,
          color: "#7A6A5C",
          textDecoration: "none",
        }}
      >
        ← Volver al panel
      </Link>
      <h1 style={{ fontSize: 28, margin: "12px 0 20px" }} className="rv-serif">
        Editar pieza
      </h1>
      <ProductForm categories={categories} product={product} />
    </div>
  );
}
