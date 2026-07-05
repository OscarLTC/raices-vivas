"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { imageOrMotif } from "@/lib/motif";
import { fieldWrap } from "@/components/panel/fields";

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: 12,
  fontWeight: 700,
  letterSpacing: "0.3px",
  color: "#7A6A5C",
  marginBottom: 6,
  textTransform: "uppercase",
};

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

// Sube una imagen a Storage ('media', carpeta {uid}/{folder}) y guarda su URL
// pública en un input oculto para que la server action la persista.
export function ImageUpload({
  folder,
  name,
  initialUrl,
  aspect = "4 / 5",
  label = "Foto",
  hint = "Si subes una foto, se mostrará en lugar del patrón de colores. Máx. 5 MB.",
}: {
  folder: string;
  name: string;
  initialUrl?: string | null;
  aspect?: string;
  label?: string;
  hint?: string;
}) {
  const supabase = createClient();
  const [uid, setUid] = useState<string | null>(null);
  const [url, setUrl] = useState(initialUrl ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUid(data.user?.id ?? null));
  }, [supabase]);

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    if (!file.type.startsWith("image/")) {
      setError("El archivo debe ser una imagen.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError("La imagen no puede superar los 5 MB.");
      return;
    }
    if (!uid) {
      setError("Sesión no disponible. Recarga la página.");
      return;
    }
    setBusy(true);
    const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
    const path = `${uid}/${folder}/${crypto.randomUUID()}.${ext}`;
    const { error: upErr } = await supabase.storage
      .from("media")
      .upload(path, file, { cacheControl: "3600", upsert: true });
    if (upErr) {
      setError(upErr.message);
      setBusy(false);
      return;
    }
    const { data } = supabase.storage.from("media").getPublicUrl(path);
    setUrl(data.publicUrl);
    setBusy(false);
  }

  return (
    <div style={fieldWrap}>
      <label style={labelStyle}>{label}</label>
      <input type="hidden" name={name} value={url} />
      <div
        className="rv-stack"
        style={{
          display: "grid",
          gridTemplateColumns: "auto 1fr",
          gap: 18,
          alignItems: "center",
        }}
      >
        <div
          style={{
            ...imageOrMotif(url || null, ["#E7D8C0", "#C9A878", "#9A6A4A"], "rombos", aspect, "40px 40px"),
            width: 120,
            border: "4px solid #fff",
            boxShadow: "0 8px 20px -10px rgba(0,0,0,0.4)",
          }}
        />
        <div>
          <label
            style={{
              display: "inline-block",
              border: "1px solid rgba(42,26,18,0.18)",
              background: "#fff",
              padding: "9px 16px",
              borderRadius: 999,
              fontSize: 14,
              fontWeight: 600,
              cursor: busy ? "default" : "pointer",
              opacity: busy ? 0.6 : 1,
            }}
          >
            {busy ? "Subiendo…" : url ? "Cambiar foto" : "Subir foto"}
            <input
              type="file"
              accept="image/*"
              onChange={onFile}
              disabled={busy}
              style={{ display: "none" }}
            />
          </label>
          {url && (
            <button
              type="button"
              onClick={() => setUrl("")}
              style={{
                marginLeft: 10,
                border: "none",
                background: "none",
                color: "var(--accent)",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Quitar
            </button>
          )}
          <p style={{ fontSize: 12, color: "#9A6A4A", margin: "8px 0 0" }}>
            {hint}
          </p>
          {error && (
            <p style={{ fontSize: 13, color: "#8A2018", margin: "6px 0 0" }}>
              {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
