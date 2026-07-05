import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/auth/actions";

export default async function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();
  const isAdmin = (profile as { role: string } | null)?.role === "superadmin";

  return (
    <div style={{ minHeight: "100vh", background: "#FBF4E9", color: "#2A1A12" }}>
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          rowGap: 10,
          flexWrap: "wrap",
          padding: "14px clamp(16px,4vw,40px)",
          background: "#fff",
          borderBottom: "1px solid rgba(42,26,18,0.1)",
        }}
      >
        <Link
          href="/panel"
          style={{
            textDecoration: "none",
            color: "inherit",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <svg width="26" height="26" viewBox="0 0 60 60">
            <rect width="60" height="60" rx="6" fill="var(--accent)" />
            <path
              d="M30 9 L51 30 L30 51 L9 30 Z"
              fill="none"
              stroke="#F7D45B"
              strokeWidth="3.5"
            />
          </svg>
          <strong style={{ fontSize: 15 }}>Raíces Vivas · Panel</strong>
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {isAdmin && (
            <Link
              href="/admin"
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: "var(--accent)",
                textDecoration: "none",
              }}
            >
              Admin
            </Link>
          )}
          <span style={{ fontSize: 13, color: "#7A6A5C" }}>{user.email}</span>
          <form action={signOut}>
            <button
              type="submit"
              style={{
                border: "1px solid rgba(42,26,18,0.18)",
                background: "transparent",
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
          maxWidth: 960,
          margin: "0 auto",
          padding: "28px clamp(16px,4vw,40px) 64px",
        }}
      >
        {children}
      </div>
    </div>
  );
}
