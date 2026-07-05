-- Raíces Vivas — Solicitudes de reclamo / reembolso.
-- Ejecutar en Supabase: SQL Editor → New query → pegar y Run. Requiere 0001–0004.

create type public.claim_type as enum ('reclamo', 'reembolso');
create type public.claim_status as enum ('nuevo', 'en_revision', 'resuelto', 'rechazado');

create table public.claims (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  type public.claim_type not null default 'reclamo',
  name text not null,
  email text not null,
  phone text,
  reference text,          -- pieza / artesano / pedido relacionado
  message text not null,
  status public.claim_status not null default 'nuevo',
  admin_notes text
);
alter table public.claims enable row level security;

-- Cualquiera puede registrar una solicitud (formulario público), en estado 'nuevo'.
create policy "claims_insert_public"
  on public.claims for insert with check (status = 'nuevo');
-- Solo el superadmin lee y gestiona.
create policy "claims_admin_all"
  on public.claims for all
  using (public.current_user_role() = 'superadmin')
  with check (public.current_user_role() = 'superadmin');

create index claims_status_idx on public.claims (status, created_at);

grant insert on public.claims to anon, authenticated;
grant select, update on public.claims to authenticated;
