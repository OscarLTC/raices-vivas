import Link from "next/link";
import { requireSuperadmin } from "@/lib/admin";
import { signOut } from "@/app/auth/actions";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = await requireSuperadmin();

  const navLink: React.CSSProperties = {
    fontSize: 14,
    fontWeight: 600,
    color: "#2A1A12",
    textDecoration: "none",
  };

  return (
    <div style={{ minHeight: "100vh", background: "#FBF4E9", color: "#2A1A12" }}>
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          flexWrap: "wrap",
          padding: "14px clamp(16px,4vw,40px)",
          background: "#2A1A12",
          color: "#FBF4E9",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            rowGap: 8,
            flexWrap: "wrap",
          }}
        >
          <strong style={{ fontSize: 15 }}>Raíces Vivas · Admin</strong>
          <Link href="/admin" style={{ ...navLink, color: "#FBF4E9" }}>
            Talleres
          </Link>
          <Link href="/admin/piezas" style={{ ...navLink, color: "#FBF4E9" }}>
            Piezas
          </Link>
          <Link href="/admin/resenas" style={{ ...navLink, color: "#FBF4E9" }}>
            Reseñas
          </Link>
          <Link href="/admin/reclamos" style={{ ...navLink, color: "#FBF4E9" }}>
            Reclamos
          </Link>
          <Link href="/admin/usuarios" style={{ ...navLink, color: "#FBF4E9" }}>
            Usuarios
          </Link>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Link
            href="/"
            style={{ ...navLink, color: "rgba(251,244,233,0.7)", fontSize: 13 }}
          >
            Ver sitio ↗
          </Link>
          <span style={{ fontSize: 13, color: "rgba(251,244,233,0.6)" }}>
            {user.email}
          </span>
          <form action={signOut}>
            <button
              type="submit"
              style={{
                border: "1px solid rgba(251,244,233,0.3)",
                background: "transparent",
                color: "#FBF4E9",
                padding: "7px 14px",
                borderRadius: 999,
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Salir
            </button>
          </form>
        </div>
      </header>

      <div
        style={{
          maxWidth: 1000,
          margin: "0 auto",
          padding: "28px clamp(16px,4vw,40px) 64px",
        }}
      >
        {children}
      </div>
    </div>
  );
}
