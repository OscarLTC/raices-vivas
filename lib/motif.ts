import type { CSSProperties } from "react";

// Genera un patrón SVG andino (rombos, olas o greca) como background CSS.
// Portado del prototipo de diseño.
export function motif(type: string, pal: string[]): string {
  const [a, b, d] = pal;
  let inner: string;
  if (type === "rombos") {
    inner = `<path d='M30 4 L56 30 L30 56 L4 30 Z' fill='none' stroke='${b}' stroke-width='3'/><path d='M30 14 L46 30 L30 46 L14 30 Z' fill='${b}' opacity='0.42'/><path d='M30 25 L35 30 L30 35 L25 30 Z' fill='${d}'/>`;
  } else if (type === "olas") {
    inner = `<path d='M0 15 L15 3 L30 15 L45 3 L60 15' fill='none' stroke='${b}' stroke-width='3'/><path d='M0 45 L15 33 L30 45 L45 33 L60 45' fill='none' stroke='${d}' stroke-width='3' opacity='0.85'/><circle cx='30' cy='30' r='2.6' fill='${d}'/>`;
  } else {
    inner = `<path d='M7 53 V30 H30 V7' fill='none' stroke='${b}' stroke-width='4'/><path d='M30 53 V42 H42 V30 H53' fill='none' stroke='${d}' stroke-width='4' opacity='0.85'/>`;
  }
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'><rect width='60' height='60' fill='${a}'/>${inner}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

// Fondo de imagen para tarjetas y fichas (aspecto configurable).
export function imgStyle(
  pal: string[],
  motifType: string,
  aspect = "4 / 5",
  size = "58px 58px",
): CSSProperties {
  return {
    position: "relative",
    aspectRatio: aspect,
    backgroundColor: pal[0] ?? "#2A1A12",
    backgroundImage: motif(motifType, pal),
    backgroundSize: size,
    borderRadius: "12px",
  };
}

// Usa la foto subida si existe; si no, el patrón generado.
export function imageOrMotif(
  url: string | null | undefined,
  pal: string[],
  motifType: string,
  aspect = "4 / 5",
  size = "58px 58px",
): CSSProperties {
  if (url) {
    return {
      position: "relative",
      aspectRatio: aspect,
      backgroundColor: pal[0] ?? "#2A1A12",
      backgroundImage: `url("${url}")`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      borderRadius: "12px",
    };
  }
  return imgStyle(pal, motifType, aspect, size);
}

// Fondo de trama tenue para el hero.
export const WEAVE_BG = motif("rombos", ["#FBF4E9", "#C9A878", "#9A6A4A"]);
