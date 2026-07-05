import Link from "next/link";
import { notFound } from "next/navigation";
import { requireSuperadmin } from "@/lib/admin";
import { adminSaveArtisan } from "@/app/admin/actions";
import { ArtisanForm } from "@/components/panel/artisan-form";
import type { OwnedArtisan } from "@/lib/panel";

export default async function AdminEditArtisanPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { sb } = await requireSuperadmin();
  const { data } = await sb
    .from("artisans")
    .select(
      "id, slug, name, role, region, quote, story, inspiration, value, photo_url, whatsapp, palette, motif, status",
    )
    .eq("id", id)
    .maybeSingle();
  if (!data) notFound();
  const artisan = data as OwnedArtisan;

  return (
    <div>
      <Link
        href="/admin"
        style={{
          fontSize: 14,
          fontWeight: 600,
          color: "#7A6A5C",
          textDecoration: "none",
        }}
      >
        ← Volver a talleres
      </Link>
      <h1 style={{ fontSize: 26, margin: "12px 0 4px" }} className="rv-serif">
        Editar taller
      </h1>
      <p style={{ color: "#7A6A5C", margin: "0 0 20px", fontSize: 14 }}>
        Estás editando <strong>{artisan.name}</strong> como administrador.
      </p>
      <ArtisanForm artisan={artisan} action={adminSaveArtisan} id={artisan.id} />
    </div>
  );
}
