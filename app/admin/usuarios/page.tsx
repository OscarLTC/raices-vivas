import { requireSuperadmin } from "@/lib/admin";
import { setUserRole } from "@/app/admin/actions";
import { adminCard } from "@/components/admin/bits";

const ROLE_PILL: Record<string, { bg: string; fg: string; label: string }> = {
  usuario: { bg: "#EDE6DA", fg: "#5A4636", label: "Usuario" },
  artesano: { bg: "#F3E3C6", fg: "#8A5A12", label: "Artesano" },
  superadmin: { bg: "#2A1A12", fg: "#FBF4E9", label: "Superadmin" },
};

function RolePill({ role }: { role: string }) {
  const s = ROLE_PILL[role] ?? ROLE_PILL.usuario;
  return (
    <span
      style={{
        fontSize: 11,
        fontWeight: 700,
        padding: "3px 10px",
        borderRadius: 999,
        textTransform: "uppercase",
        letterSpacing: "0.4px",
        background: s.bg,
        color: s.fg,
      }}
    >
      {s.label}
    </span>
  );
}

type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  role: string;
};

export default async function AdminUsersPage() {
  const { user, sb } = await requireSuperadmin();
  const { data } = await sb
    .from("profiles")
    .select("id, email, full_name, role")
    .order("email");
  const users = (data ?? []) as Profile[];

  return (
    <div>
      <h1 style={{ fontSize: 26, margin: "0 0 4px" }} className="rv-serif">
        Usuarios
      </h1>
      <p style={{ color: "#7A6A5C", margin: "0 0 8px", fontSize: 15 }}>
        {users.length} cuenta{users.length === 1 ? "" : "s"} registrada
        {users.length === 1 ? "" : "s"}. Cambia el rol de cualquiera con el
        selector.
      </p>
      <p style={{ color: "#9A6A4A", margin: "0 0 24px", fontSize: 13 }}>
        Para dar acceso a alguien que aún no ha iniciado sesión, primero debe
        entrar con Google (aparecerá aquí como “Usuario”).
      </p>

      {users.length === 0 ? (
        <p style={{ color: "#7A6A5C" }}>Aún no hay cuentas.</p>
      ) : (
        <div style={{ display: "grid", gap: 12 }}>
          {users.map((u) => {
            const isSelf = u.id === user.id;
            return (
              <div
                key={u.id}
                style={{
                  ...adminCard,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                  flexWrap: "wrap",
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      marginBottom: 2,
                    }}
                  >
                    <strong style={{ fontSize: 15 }}>{u.email}</strong>
                    <RolePill role={u.role} />
                    {isSelf && (
                      <span style={{ fontSize: 12, color: "#9A6A4A" }}>· tú</span>
                    )}
                  </div>
                  {u.full_name && (
                    <div style={{ fontSize: 13, color: "#7A6A5C" }}>
                      {u.full_name}
                    </div>
                  )}
                </div>

                {isSelf ? (
                  <span style={{ fontSize: 13, color: "#9A6A4A" }}>
                    No puedes cambiar tu propio rol
                  </span>
                ) : (
                  <form
                    action={setUserRole}
                    style={{ display: "flex", gap: 8, alignItems: "center" }}
                  >
                    <input type="hidden" name="id" value={u.id} />
                    <select
                      name="role"
                      defaultValue={u.role}
                      style={{
                        padding: "8px 10px",
                        borderRadius: 10,
                        border: "1px solid rgba(42,26,18,0.18)",
                        background: "#fff",
                        fontFamily: "inherit",
                        fontSize: 14,
                      }}
                    >
                      <option value="usuario">Usuario</option>
                      <option value="artesano">Artesano</option>
                      <option value="superadmin">Superadmin</option>
                    </select>
                    <button
                      type="submit"
                      style={{
                        background: "#2A1A12",
                        color: "#fff",
                        border: "none",
                        padding: "8px 16px",
                        borderRadius: 999,
                        fontSize: 14,
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      Guardar
                    </button>
                  </form>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
