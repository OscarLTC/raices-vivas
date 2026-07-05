-- Raíces Vivas — Número de WhatsApp por taller.
-- Ejecutar en Supabase: SQL Editor → New query → pegar y Run.
-- Cada artesano registra su propio WhatsApp; el contacto va directo a él.
-- Si un taller no tiene número, el sitio cae al número de la plataforma.

alter table public.artisans add column if not exists whatsapp text;
