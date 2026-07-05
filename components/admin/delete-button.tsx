"use client";

// Botón de eliminación con confirmación del navegador. Envía (id) a una
// server action. Cancela el submit si el usuario no confirma.
export function DeleteButton({
  action,
  id,
  confirm,
  label = "Eliminar",
}: {
  action: (fd: FormData) => void | Promise<void>;
  id: string;
  confirm: string;
  label?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm(confirm)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        style={{
          border: "1px solid rgba(192,54,44,0.4)",
          background: "transparent",
          color: "var(--accent)",
          padding: "7px 14px",
          borderRadius: 999,
          fontSize: 13,
          fontWeight: 600,
          fontFamily: "inherit",
          cursor: "pointer",
        }}
      >
        {label}
      </button>
    </form>
  );
}
