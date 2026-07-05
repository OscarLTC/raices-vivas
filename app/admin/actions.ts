"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireSuperadmin } from "@/lib/admin";
import { type FormState, loc, palette, productImages } from "@/lib/form-parse";

const VALID = ["pending", "approved", "rejected"];

// ── Edición de contenido por el superadmin (cualquier taller o pieza) ──

export async function adminSaveArtisan(
  _prev: FormState,
  fd: FormData,
): Promise<FormState> {
  const { sb } = await requireSuperadmin();
  const id = String(fd.get("id") ?? "");
  if (!id) return { error: "Falta el identificador del taller." };

  const name = String(fd.get("name") ?? "").trim();
  const region = String(fd.get("region") ?? "").trim();
  if (!name) return { error: "El nombre es obligatorio." };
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

  const { error } = await sb.from("artisans").update(payload).eq("id", id);
  if (error) return { error: error.message };

  revalidatePath("/admin");
  revalidatePath("/");
  redirect("/admin");
}

export async function adminSaveProduct(
  _prev: FormState,
  fd: FormData,
): Promise<FormState> {
  const { sb } = await requireSuperadmin();
  const id = String(fd.get("id") ?? "");
  if (!id) return { error: "Falta el identificador de la pieza." };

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

  const { error } = await sb.from("products").update(payload).eq("id", id);
  if (error) return { error: error.message };

  revalidatePath("/admin/piezas");
  revalidatePath("/");
  redirect("/admin/piezas");
}

export async function setArtisanStatus(fd: FormData): Promise<void> {
  const { sb } = await requireSuperadmin();
  const id = String(fd.get("id") ?? "");
  const status = String(fd.get("status") ?? "");
  if (!id || !VALID.includes(status)) return;

  const { data } = await sb
    .from("artisans")
    .update({ status })
    .eq("id", id)
    .select("owner_id")
    .maybeSingle();

  // Al aprobar, eleva el rol del dueño a 'artesano'.
  // Al aprobar, promueve al dueño a 'artesano' SOLO si aún es 'usuario'.
  // Nunca degrada a un superadmin (ni a un artesano ya existente).
  const ownerId = (data as { owner_id: string | null } | null)?.owner_id;
  if (status === "approved" && ownerId) {
    await sb
      .from("profiles")
      .update({ role: "artesano" })
      .eq("id", ownerId)
      .eq("role", "usuario");
  }

  revalidatePath("/admin");
  revalidatePath("/");
}

export async function setProductStatus(fd: FormData): Promise<void> {
  const { sb } = await requireSuperadmin();
  const id = String(fd.get("id") ?? "");
  const status = String(fd.get("status") ?? "");
  if (!id || !VALID.includes(status)) return;

  await sb.from("products").update({ status }).eq("id", id);

  revalidatePath("/admin/piezas");
  revalidatePath("/");
}

export async function setReviewStatus(fd: FormData): Promise<void> {
  const { sb } = await requireSuperadmin();
  const id = String(fd.get("id") ?? "");
  const status = String(fd.get("status") ?? "");
  if (!id || !VALID.includes(status)) return;

  await sb.from("reviews").update({ status }).eq("id", id);

  revalidatePath("/admin/resenas");
}

const USER_ROLES = ["usuario", "artesano", "superadmin"];

export async function setUserRole(fd: FormData): Promise<void> {
  const { sb, user } = await requireSuperadmin();
  const id = String(fd.get("id") ?? "");
  const role = String(fd.get("role") ?? "");
  if (!id || !USER_ROLES.includes(role)) return;
  // Protección: no puedes cambiar tu propio rol (evita auto-bloqueo).
  if (id === user.id) return;

  await sb.from("profiles").update({ role }).eq("id", id);
  revalidatePath("/admin/usuarios");
}

export async function adminDeleteArtisan(fd: FormData): Promise<void> {
  const { sb } = await requireSuperadmin();
  const id = String(fd.get("id") ?? "");
  if (!id) return;
  // Las piezas y reseñas del taller se borran en cascada.
  await sb.from("artisans").delete().eq("id", id);
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function adminDeleteProduct(fd: FormData): Promise<void> {
  const { sb } = await requireSuperadmin();
  const id = String(fd.get("id") ?? "");
  if (!id) return;
  await sb.from("products").delete().eq("id", id);
  revalidatePath("/admin/piezas");
  revalidatePath("/");
}

const CLAIM_STATUS = ["nuevo", "en_revision", "resuelto", "rechazado"];

export async function updateClaim(fd: FormData): Promise<void> {
  const { sb } = await requireSuperadmin();
  const id = String(fd.get("id") ?? "");
  const status = String(fd.get("status") ?? "");
  const notes = String(fd.get("admin_notes") ?? "").trim();
  if (!id || !CLAIM_STATUS.includes(status)) return;

  await sb
    .from("claims")
    .update({ status, admin_notes: notes || null })
    .eq("id", id);

  revalidatePath("/admin/reclamos");
}
