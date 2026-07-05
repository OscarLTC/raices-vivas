"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { imgStyle } from "@/lib/motif";

const label: React.CSSProperties = {
  display: "block",
  fontSize: 12,
  fontWeight: 700,
  letterSpacing: "0.3px",
  color: "#7A6A5C",
  marginBottom: 6,
  textTransform: "uppercase",
};

const input: React.CSSProperties = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: 10,
  border: "1px solid rgba(42,26,18,0.18)",
  background: "#fff",
  fontFamily: "inherit",
  fontSize: 15,
  color: "#2A1A12",
};

export const fieldWrap: React.CSSProperties = { marginBottom: 18 };

export function Field({
  label: text,
  name,
  defaultValue,
  placeholder,
  textarea,
  required,
}: {
  label: string;
  name: string;
  defaultValue?: string | null;
  placeholder?: string;
  textarea?: boolean;
  required?: boolean;
}) {
  return (
    <div style={fieldWrap}>
      <label style={label} htmlFor={name}>
        {text}
        {required ? " *" : ""}
      </label>
      {textarea ? (
        <textarea
          id={name}
          name={name}
          defaultValue={defaultValue ?? ""}
          placeholder={placeholder}
          rows={3}
          style={{ ...input, resize: "vertical" }}
        />
      ) : (
        <input
          id={name}
          name={name}
          defaultValue={defaultValue ?? ""}
          placeholder={placeholder}
          style={input}
        />
      )}
    </div>
  );
}

// Par de campos ES / EN para contenido bilingüe.
const MOTIFS = [
  { value: "rombos", label: "Rombos" },
  { value: "olas", label: "Olas" },
  { value: "greca", label: "Greca" },
];

// Selector de paleta (3 colores) + motivo, con vista previa en vivo.
export function MotifPicker({
  initialPalette = ["#7a3b22", "#b56a3d", "#EADBC6"],
  initialMotif = "rombos",
  aspect = "4 / 5",
}: {
  initialPalette?: string[];
  initialMotif?: string;
  aspect?: string;
}) {
  const [pal, setPal] = useState<string[]>([
    initialPalette[0] ?? "#7a3b22",
    initialPalette[1] ?? "#b56a3d",
    initialPalette[2] ?? "#EADBC6",
  ]);
  const [motif, setMotif] = useState(initialMotif);

  return (
    <div style={fieldWrap}>
      <label style={label}>Apariencia (paleta y motivo)</label>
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
            ...imgStyle(pal, motif, aspect, "48px 48px"),
            width: 120,
            borderRadius: 12,
            border: "4px solid #fff",
            boxShadow: "0 8px 20px -10px rgba(0,0,0,0.4)",
          }}
        />
        <div>
          <div style={{ display: "flex", gap: 12, marginBottom: 14 }}>
            {pal.map((c, i) => (
              <label
                key={i}
                style={{ fontSize: 11, color: "#7A6A5C", textAlign: "center" }}
              >
                <input
                  type="color"
                  name={`pal${i}`}
                  value={c}
                  onChange={(e) => {
                    const next = [...pal];
                    next[i] = e.target.value;
                    setPal(next);
                  }}
                  style={{
                    display: "block",
                    width: 44,
                    height: 36,
                    border: "none",
                    background: "none",
                    cursor: "pointer",
                  }}
                />
                {i === 0 ? "Fondo" : i === 1 ? "Trazo" : "Detalle"}
              </label>
            ))}
          </div>
          <select
            name="motif"
            value={motif}
            onChange={(e) => setMotif(e.target.value)}
            style={{ ...input, maxWidth: 220 }}
          >
            {MOTIFS.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export function Submit({ label: text }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        background: "var(--accent)",
        color: "#fff",
        border: "none",
        padding: "13px 28px",
        borderRadius: 999,
        fontFamily: "inherit",
        fontSize: 15,
        fontWeight: 700,
        cursor: pending ? "default" : "pointer",
        opacity: pending ? 0.6 : 1,
      }}
    >
      {pending ? "Guardando…" : text}
    </button>
  );
}

export function ErrorNote({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p
      style={{
        background: "#FBE3E1",
        color: "#8A2018",
        padding: "10px 14px",
        borderRadius: 10,
        fontSize: 14,
        margin: "0 0 18px",
      }}
    >
      {message}
    </p>
  );
}

// Encabezado de sección dentro de un formulario.
export function SectionTitle({
  title,
  subtitle,
  first,
}: {
  title: string;
  subtitle?: string;
  first?: boolean;
}) {
  return (
    <div
      style={{
        marginBottom: 18,
        paddingTop: first ? 0 : 22,
        marginTop: first ? 0 : 14,
        borderTop: first ? "none" : "1px solid rgba(42,26,18,0.1)",
      }}
    >
      <h2
        style={{
          fontSize: 12,
          fontWeight: 800,
          letterSpacing: "1.5px",
          textTransform: "uppercase",
          color: "var(--accent)",
          margin: "0 0 4px",
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p style={{ fontSize: 14, color: "#7A6A5C", margin: 0, lineHeight: 1.5 }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

// Campo bilingüe ES/EN con traducción automática (Translator API nativa).
// Campo con español (principal) e inglés opcional. Si el inglés queda vacío,
// al guardar se rellena con el español, así el sitio siempre muestra algo.
export function BilingualField({
  label: text,
  name,
  defaultEs,
  defaultEn,
  textarea,
  hint,
  placeholderEs,
  placeholderEn,
}: {
  label: string;
  name: string;
  defaultEs?: string | null;
  defaultEn?: string | null;
  textarea?: boolean;
  hint?: string;
  placeholderEs?: string;
  placeholderEn?: string;
}) {
  const esName = `${name}_es`;
  const enName = `${name}_en`;
  const enPlaceholder = placeholderEn ?? "Déjalo vacío y mostraremos el español";
  const enInput: React.CSSProperties = { ...input, background: "#FBF7EF" };

  return (
    <div style={fieldWrap}>
      <label style={label} htmlFor={esName}>
        {text}
      </label>
      {hint && (
        <p style={{ fontSize: 13, color: "#7A6A5C", margin: "-2px 0 8px" }}>
          {hint}
        </p>
      )}

      {textarea ? (
        <textarea
          id={esName}
          name={esName}
          defaultValue={defaultEs ?? ""}
          placeholder={placeholderEs}
          rows={3}
          style={{ ...input, resize: "vertical" }}
        />
      ) : (
        <input
          id={esName}
          name={esName}
          defaultValue={defaultEs ?? ""}
          placeholder={placeholderEs}
          style={input}
        />
      )}

      <div style={{ marginTop: 8 }}>
        <label
          htmlFor={enName}
          style={{
            display: "block",
            fontSize: 11,
            fontWeight: 600,
            color: "#9A6A4A",
            marginBottom: 4,
          }}
        >
          En inglés (opcional)
        </label>
        {textarea ? (
          <textarea
            id={enName}
            name={enName}
            defaultValue={defaultEn ?? ""}
            placeholder={enPlaceholder}
            rows={2}
            style={{ ...enInput, resize: "vertical" }}
          />
        ) : (
          <input
            id={enName}
            name={enName}
            defaultValue={defaultEn ?? ""}
            placeholder={enPlaceholder}
            style={enInput}
          />
        )}
      </div>
    </div>
  );
}

export const sectionCard: React.CSSProperties = {
  background: "#fff",
  borderRadius: 16,
  padding: "clamp(20px,3vw,30px)",
  border: "1px solid rgba(42,26,18,0.08)",
  boxShadow: "0 12px 30px -22px rgba(42,26,18,0.4)",
};
