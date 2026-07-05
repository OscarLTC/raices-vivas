"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { type FormState, loc, palette, productImages } from "@/lib/form-parse";

// ── helpers ──────────────────────────────────────────────
function slugify(s: string): string {
  return (
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 56) || "item"
  );
}

type Sb = Awaited<ReturnType<typeof createClient>>;

// Inserta reintentando con sufijo si el slug ya existe (unique_violation).
async function insertUnique(
  sb: Sb,
  table: "artisans" | "products",
  base: string,
  row: Record<string, unknown>,
): Promise<{ error?: { message: string } }> {
  let slug = base;
  for (let i = 0; i < 5; i++) {
    const { error } = await sb.from(table).insert({ ...row, slug });
    if (!error) return {};
    if (error.code === "23505") {
      slug = `${base}-${Math.random().toString(36).slice(2, 6)}`;
      continue;
    }
    return { error: { message: error.message } };
  }
  return { error: { message: "No se pudo generar un identificador único." } };
}

// ── perfil del artesano (crear o actualizar) ─────────────
export async function saveArtisanProfile(
  _prev: FormState,
  fd: FormData,
): Promise<FormState> {
  const sb = await createClient();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) redirect("/login");

  const name = String(fd.get("name") ?? "").trim();
  const region = String(fd.get("region") ?? "").trim();
  if (!name) return { error: "El nombre del taller o artesano es obligatorio." };
  if (!region) return { error: "La región es obligatoria." };

  const payload = {
    name,
    region,
    role: loc(fd, "role") ?? { es: "Artesano", en: "Artisan" },
    quote: loc(fd, "quote"),
    story: loc(fd, "story"),
    inspiration: loc(fd, "inspiration"),
    value: loc(fd, "value"),
    photo_url: String(fd.get("photo_url") ?? "").trim() || null,
    whatsapp: String(fd.get("whatsapp") ?? "").trim() || null,
    palette: palette(fd),
    motif: String(fd.get("motif") || "rombos"),
  };

  const { data: existing } = await sb
    .from("artisans")
    .select("id")
    .eq("owner_id", user.id)
    .maybeSingle();

  if (existing) {
    const { error } = await sb
      .from("artisans")
      .update(payload)
      .eq("id", (existing as { id: string }).id);
    if (error) return { error: error.message };
  } else {
    const { error } = await insertUnique(sb, "artisans", slugify(name), {
      ...payload,
      owner_id: user.id,
      status: "pending",
    });
    if (error) return { error: error.message };
  }

  revalidatePath("/panel");
  redirect("/panel");
}

// ── piezas (crear o actualizar) ──────────────────────────
export async function saveProduct(
  _prev: FormState,
  fd: FormData,
): Promise<FormState> {
  const sb = await createClient();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) redirect("/login");

  const { data: artisan } = await sb
    .from("artisans")
    .select("id")
    .eq("owner_id", user.id)
    .maybeSingle();
  if (!artisan) redirect("/panel");

  const name = loc(fd, "name");
  if (!name) return { error: "El nombre de la pieza es obligatorio." };

  const payload = {
    category_id: String(fd.get("category_id") || "") || null,
    name,
    craft_label: loc(fd, "craft_label"),
    blurb: loc(fd, "blurb"),
    tradition: loc(fd, "tradition"),
    technique: loc(fd, "technique"),
    materials: loc(fd, "materials"),
    region: String(fd.get("region") ?? "").trim() || null,
    price: String(fd.get("price") ?? "").trim() || null,
    palette: palette(fd),
    motif: String(fd.get("motif") || "rombos"),
    images: productImages(fd),
    status: fd.get("published") ? "approved" : "pending",
  };

  const id = String(fd.get("id") ?? "").trim();
  if (id) {
    const { error } = await sb.from("products").update(payload).eq("id", id);
    if (error) return { error: error.message };
  } else {
    const base = slugify(name.es || name.en || "pieza");
    const { error } = await insertUnique(sb, "products", base, {
      ...payload,
      artisan_id: (artisan as { id: string }).id,
    });
    if (error) return { error: error.message };
  }

  revalidatePath("/panel");
  redirect("/panel");
}

// ── eliminar pieza (acción de formulario) ────────────────
export async function deleteProduct(fd: FormData): Promise<void> {
  const sb = await createClient();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) redirect("/login");
  const id = String(fd.get("id") ?? "");
  if (id) await sb.from("products").delete().eq("id", id);
  revalidatePath("/panel");
}
