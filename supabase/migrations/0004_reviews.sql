-- Raíces Vivas — Reseñas y calificaciones (con moderación previa).
-- Ejecutar en Supabase: SQL Editor → New query → pegar y Run.
-- Requiere 0001–0003.

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  author_name text not null,
  rating int not null check (rating between 1 and 5),
  comment text,
  status public.content_status not null default 'pending',
  created_at timestamptz not null default now(),
  unique (product_id, user_id)
);
alter table public.reviews enable row level security;

-- El público ve solo las aprobadas.
create policy "reviews_select_public"
  on public.reviews for select using (status = 'approved');
-- El autor ve la suya (para conocer su estado).
create policy "reviews_select_own"
  on public.reviews for select using (auth.uid() = user_id);
-- El autor crea la suya; se fuerza estado 'pending' (no puede autopublicarse).
create policy "reviews_insert_own"
  on public.reviews for insert
  with check (auth.uid() = user_id and status = 'pending');
-- El autor puede borrar la suya.
create policy "reviews_delete_own"
  on public.reviews for delete using (auth.uid() = user_id);
-- El superadmin modera todo.
create policy "reviews_admin_all"
  on public.reviews for all
  using (public.current_user_role() = 'superadmin')
  with check (public.current_user_role() = 'superadmin');

create index reviews_product_idx on public.reviews (product_id);

grant select on public.reviews to anon, authenticated;
grant insert, delete on public.reviews to authenticated;
