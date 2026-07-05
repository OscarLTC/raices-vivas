-- Raíces Vivas — Almacenamiento de imágenes (Supabase Storage).
-- Ejecutar en Supabase: SQL Editor → New query → pegar y Run.
--
-- Crea un bucket público 'media'. Cada usuario sube solo a su propia carpeta
-- ({uid}/...), garantizado por RLS sobre storage.objects.

insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

-- Lectura pública (el catálogo muestra las imágenes).
create policy "media_public_read"
  on storage.objects for select
  using (bucket_id = 'media');

-- Subir / actualizar / borrar solo dentro de la carpeta propia ({uid}/...).
create policy "media_insert_own"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'media'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "media_update_own"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'media'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "media_delete_own"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'media'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
