-- Raíces Vivas — Migración inicial: roles y perfiles.
-- Ejecutar en Supabase: Dashboard → SQL Editor → New query → pegar y Run.

-- ─────────────────────────────────────────────────────────────
-- Roles
-- ─────────────────────────────────────────────────────────────
create type public.user_role as enum ('usuario', 'artesano', 'superadmin');

-- Pre-asignación de roles por correo (para sembrar superadmins).
-- Cuando alguien inicia sesión por primera vez, si su correo está aquí,
-- toma ese rol; si no, será 'usuario'.
create table public.role_grants (
  email text primary key,
  role public.user_role not null default 'usuario'
);
alter table public.role_grants enable row level security;
-- Sin políticas: nadie accede directamente; solo el trigger (SECURITY DEFINER).

-- ─────────────────────────────────────────────────────────────
-- Perfiles (1:1 con auth.users)
-- ─────────────────────────────────────────────────────────────
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text,
  avatar_url text,
  role public.user_role not null default 'usuario',
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;

-- Devuelve el rol del usuario actual sin recursión de RLS (SECURITY DEFINER
-- ignora las políticas de la tabla).
create or replace function public.current_user_role()
returns public.user_role
language sql
stable
security definer
set search_path = public
as $$
  select role from public.profiles where id = auth.uid()
$$;

-- Cada quien ve su propio perfil; los superadmin ven todos.
create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

create policy "profiles_select_admin"
  on public.profiles for select
  using (public.current_user_role() = 'superadmin');

-- Solo los superadmin modifican perfiles (p. ej. cambiar roles / aprobar).
create policy "profiles_update_admin"
  on public.profiles for update
  using (public.current_user_role() = 'superadmin')
  with check (public.current_user_role() = 'superadmin');

-- ─────────────────────────────────────────────────────────────
-- Crear el perfil automáticamente al registrarse (Google OAuth)
-- ─────────────────────────────────────────────────────────────
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name'),
    coalesce(new.raw_user_meta_data->>'avatar_url', new.raw_user_meta_data->>'picture'),
    coalesce((select role from public.role_grants where email = new.email), 'usuario')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ─────────────────────────────────────────────────────────────
-- Semilla: superadmin(s)
-- ─────────────────────────────────────────────────────────────
insert into public.role_grants (email, role)
values ('oscartazacordero@gmail.com', 'superadmin')
on conflict (email) do update set role = excluded.role;
