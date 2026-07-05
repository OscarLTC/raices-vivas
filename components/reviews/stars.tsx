"use client";

import { useState } from "react";

const GOLD = "#E8B23A";
const EMPTY = "#D8C8B0";

// Estrellas de solo lectura (redondea al entero más cercano).
export function Stars({ value, size = 16 }: { value: number; size?: number }) {
  const filled = Math.round(value);
  return (
    <span
      style={{ display: "inline-flex", gap: 2, fontSize: size, lineHeight: 1 }}
      aria-label={`${value.toFixed(1)} de 5`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} style={{ color: i <= filled ? GOLD : EMPTY }}>
          ★
        </span>
      ))}
    </span>
  );
}

// Selector interactivo de calificación. Guarda el valor en un input oculto.
export function StarInput({ name = "rating" }: { name?: string }) {
  const [value, setValue] = useState(0);
  const [hover, setHover] = useState(0);
  const shown = hover || value;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <input type="hidden" name={name} value={value} />
      <div style={{ display: "inline-flex", gap: 4 }}>
        {[1, 2, 3, 4, 5].map((i) => (
          <button
            key={i}
            type="button"
            onClick={() => setValue(i)}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(0)}
            aria-label={`${i} estrella${i === 1 ? "" : "s"}`}
            style={{
              background: "none",
              border: "none",
              padding: 0,
              cursor: "pointer",
              fontSize: 28,
              lineHeight: 1,
              color: i <= shown ? GOLD : EMPTY,
            }}
          >
            ★
          </button>
        ))}
      </div>
      <span style={{ fontSize: 13, color: "#7A6A5C" }}>
        {value ? `${value}/5` : "Elige"}
      </span>
    </div>
  );
}
