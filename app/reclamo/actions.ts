"use server";

import { createClient } from "@/lib/supabase/server";

export type ClaimState = { ok?: boolean; error?: string };

export async function submitClaim(
  _prev: ClaimState,
  fd: FormData,
): Promise<ClaimState> {
  const sb = await createClient();

  const type = String(fd.get("type") ?? "reclamo") === "reembolso"
    ? "reembolso"
    : "reclamo";
  const name = String(fd.get("name") ?? "").trim();
  const email = String(fd.get("email") ?? "").trim();
  const phone = String(fd.get("phone") ?? "").trim();
  const reference = String(fd.get("reference") ?? "").trim();
  const message = String(fd.get("message") ?? "").trim();

  if (!name || !email || !message) {
    return { error: "Nombre, correo y descripción son obligatorios." };
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return { error: "Ingresa un correo electrónico válido." };
  }

  const { error } = await sb.from("claims").insert({
    type,
    name,
    email,
    phone: phone || null,
    reference: reference || null,
    message,
    status: "nuevo",
  });

  if (error) return { error: error.message };
  return { ok: true };
}
