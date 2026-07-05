-- Raíces Vivas — Afina la visibilidad pública de productos.
-- Un producto es público solo si está aprobado Y su artesano también.
-- Ejecutar en Supabase: SQL Editor → New query → pegar y Run.

drop policy "products_select_public" on public.products;

create policy "products_select_public"
  on public.products for select
  using (
    status = 'approved'
    and exists (
      select 1 from public.artisans a
      where a.id = artisan_id and a.status = 'approved'
    )
  );
