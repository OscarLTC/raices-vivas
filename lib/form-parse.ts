import type { Localized } from "@/lib/i18n";

export type FormState = { error?: string };

// Lee un par de campos ES/EN de un FormData. Si el inglés queda vacío, cae al
// español (y viceversa), para que el sitio siempre muestre algo.
export function loc(fd: FormData, key: string): Localized | null {
  const es = String(fd.get(`${key}_es`) ?? "").trim();
  const en = String(fd.get(`${key}_en`) ?? "").trim();
  if (!es && !en) return null;
  return { es: es || en, en: en || es };
}

export function palette(fd: FormData): string[] {
  return [
    String(fd.get("pal0") || "#2A1A12"),
    String(fd.get("pal1") || "#5A4636"),
    String(fd.get("pal2") || "#E8B23A"),
  ];
}

// Fotos de una pieza: [principal, en uso]. Se descartan las vacías.
export function productImages(fd: FormData): string[] {
  const main = String(fd.get("image") ?? "").trim();
  const inUse = String(fd.get("image_use") ?? "").trim();
  return [main, inUse].filter(Boolean);
}
