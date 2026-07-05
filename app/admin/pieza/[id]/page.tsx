import Link from "next/link";
import { notFound } from "next/navigation";
import { requireSuperadmin } from "@/lib/admin";
import { getCategories } from "@/lib/catalog";
import { adminSaveProduct } from "@/app/admin/actions";
import { ProductForm } from "@/components/panel/product-form";
import type { OwnedProduct } from "@/lib/panel";

export default async function AdminEditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { sb } = await requireSuperadmin();
  const { data } = await sb
    .from("products")
    .select(
      "id, slug, category_id, name, craft_label, blurb, tradition, technique, materials, region, price, palette, motif, images, artisan_id, status",
    )
    .eq("id", id)
    .maybeSingle();
  if (!data) notFound();
  const product = data as OwnedProduct;
  const categories = await getCategories();

  return (
    <div>
      <Link
        href="/admin/piezas"
        style={{
          fontSize: 14,
          fontWeight: 600,
          color: "#7A6A5C",
          textDecoration: "none",
        }}
      >
        ← Volver a piezas
      </Link>
      <h1 style={{ fontSize: 26, margin: "12px 0 20px" }} className="rv-serif">
        Editar pieza
      </h1>
      <ProductForm
        categories={categories}
        product={product}
        action={adminSaveProduct}
      />
    </div>
  );
}
