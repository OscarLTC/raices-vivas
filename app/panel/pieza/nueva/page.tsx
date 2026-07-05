import Link from "next/link";
import { redirect } from "next/navigation";
import { getMyArtisan } from "@/lib/panel";
import { getCategories } from "@/lib/catalog";
import { ProductForm } from "@/components/panel/product-form";

export default async function NewProductPage() {
  const artisan = await getMyArtisan();
  if (!artisan) redirect("/panel");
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
        Nueva pieza
      </h1>
      <ProductForm categories={categories} />
    </div>
  );
}
