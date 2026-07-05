import Link from "next/link";
import { getMyArtisan, getMyProducts } from "@/lib/panel";
import { imageOrMotif } from "@/lib/motif";
import { deleteProduct } from "@/app/panel/actions";
import { ArtisanForm } from "@/components/panel/artisan-form";
import { sectionCard } from "@/components/panel/fields";

function StatusBadge({ status }: { status: string }) {
  const approved = status === "approved";
  return (
    <span
      style={{
        fontSize: 11,
        fontWeight: 700,
        padding: "3px 10px",
        borderRadius: 999,
        textTransform: "uppercase",
        letterSpacing: "0.4px",
        background: approved ? "#DDEEE3" : "#F3E3C6",
        color: approved ? "#1E6B45" : "#8A5A12",
      }}
    >
      {approved ? "Publicada" : "Borrador"}
    </span>
  );
}

export default async function PanelHome() {
  const artisan = await getMyArtisan();

  // Sin taller aún → formulario de alta.
  if (!artisan) {
    return (
      <div>
        <h1 style={{ fontSize: 28, margin: "0 0 6px" }} className="rv-serif">
          Crea tu taller
        </h1>
        <p style={{ color: "#7A6A5C", margin: "0 0 24px", fontSize: 15 }}>
          Cuéntanos quién eres y qué haces. Un administrador revisará tu taller
          antes de que aparezca en el catálogo público.
        </p>
        <ArtisanForm />
      </div>
    );
  }

  const products = await getMyProducts(artisan.id);
  const approved = artisan.status === "approved";

  return (
    <div>
      {/* Encabezado del taller */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 16,
          flexWrap: "wrap",
          marginBottom: 8,
        }}
      >
        <div>
          <h1 style={{ fontSize: 28, margin: "0 0 4px" }} className="rv-serif">
            {artisan.name}
          </h1>
          <p style={{ color: "#7A6A5C", margin: 0, fontSize: 14 }}>
            {artisan.role?.es} · {artisan.region}
          </p>
        </div>
        <Link
          href="/panel/perfil"
          style={{
            border: "1px solid rgba(42,26,18,0.18)",
            padding: "9px 18px",
            borderRadius: 999,
            fontSize: 14,
            fontWeight: 600,
            textDecoration: "none",
            color: "#2A1A12",
          }}
        >
          Editar taller
        </Link>
      </div>

      {/* Aviso de estado */}
      {!approved && (
        <div
          style={{
            background: "#F3E3C6",
            color: "#7A5212",
            borderRadius: 12,
            padding: "12px 16px",
            fontSize: 14,
            margin: "16px 0 24px",
          }}
        >
          Tu taller está <strong>pendiente de aprobación</strong>. Puedes ir
          cargando tus piezas; no serán visibles al público hasta que un
          administrador apruebe tu taller.
        </div>
      )}

      {/* Piezas */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          margin: "28px 0 14px",
        }}
      >
        <h2 style={{ fontSize: 20, margin: 0 }}>Mis piezas ({products.length})</h2>
        <Link
          href="/panel/pieza/nueva"
          style={{
            background: "var(--accent)",
            color: "#fff",
            padding: "10px 18px",
            borderRadius: 999,
            fontSize: 14,
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          + Nueva pieza
        </Link>
      </div>

      {products.length === 0 ? (
        <p style={{ color: "#7A6A5C", fontSize: 15 }}>
          Aún no has añadido piezas. Empieza con “Nueva pieza”.
        </p>
      ) : (
        <div style={{ display: "grid", gap: 12 }}>
          {products.map((p) => (
            <div
              key={p.id}
              style={{
                ...sectionCard,
                display: "grid",
                gridTemplateColumns: "56px 1fr auto",
                gap: 16,
                alignItems: "center",
                padding: 14,
              }}
            >
              <div
                style={{
                  ...imageOrMotif(p.images?.[0], p.palette, p.motif, "1 / 1", "30px 30px"),
                  width: 56,
                  height: 56,
                  borderRadius: 10,
                }}
              />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>
                  {p.name?.es || p.name?.en}
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontSize: 13,
                    color: "#7A6A5C",
                  }}
                >
                  <StatusBadge status={p.status} />
                  {p.price ? <span>{p.price}</span> : null}
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Link
                  href={`/panel/pieza/${p.id}`}
                  style={{
                    border: "1px solid rgba(42,26,18,0.18)",
                    padding: "7px 14px",
                    borderRadius: 999,
                    fontSize: 13,
                    fontWeight: 600,
                    textDecoration: "none",
                    color: "#2A1A12",
                  }}
                >
                  Editar
                </Link>
                <form action={deleteProduct}>
                  <input type="hidden" name="id" value={p.id} />
                  <button
                    type="submit"
                    style={{
                      border: "1px solid rgba(192,54,44,0.4)",
                      background: "transparent",
                      color: "var(--accent)",
                      padding: "7px 12px",
                      borderRadius: 999,
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Eliminar
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
