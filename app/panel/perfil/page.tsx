import Link from "next/link";
import { redirect } from "next/navigation";
import { getMyArtisan } from "@/lib/panel";
import { ArtisanForm } from "@/components/panel/artisan-form";

export default async function EditProfilePage() {
  const artisan = await getMyArtisan();
  if (!artisan) redirect("/panel");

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
        Editar taller
      </h1>
      <ArtisanForm artisan={artisan} />
    </div>
  );
}
