# Raíces Vivas — Definición del proyecto

> Documento de referencia. Define **qué** es el sitio y **cómo** se organiza, en grandes
> aspectos. No es documentación de implementación; se irá detallando por fases.

## 1. Qué es

Plataforma web donde **artesanos peruanos** muestran su trabajo y llegan a más público.
El foco es la historia detrás de cada pieza (técnica, tradición, artesano y región), no
la venta transaccional. La compra se cierra por **contacto directo con el artesano vía
WhatsApp**, no hay carrito ni pasarela de pago.

Bilingüe **ES / EN**. Identidad visual y contenido base ya diseñados en `design/`
(prototipo estático `Raíces Vivas.dc.html`, aún sin conectar).

## 2. Decisiones de producto (tomadas)

| Tema | Decisión |
|------|----------|
| Modelo de compra | **WhatsApp + política formal.** Sin carrito ni pagos en línea. |
| Devoluciones / reembolsos | Sujetos a **verificación humana**. Se ofrece número y correo de contacto; cada caso queda **registrado** para su revisión antes de aprobar un reembolso. |
| Gestión de contenido | **Multi-tenant:** cada artesano administra su propio perfil y sus piezas. El admin aprueba y modera. |
| Reseñas y calificaciones | **Con moderación previa:** cualquiera puede enviarlas, pero no se publican hasta que el admin las aprueba. |

## 3. Roles y autenticación

**Un solo proveedor de identidad: Supabase Auth con Google OAuth** para todos. El
comportamiento lo determina un campo `role` en la tabla `profiles`:

- **`usuario`** — público que inicia sesión con Google. Navega el catálogo, contacta por
  WhatsApp, lee T&C/devoluciones, envía solicitudes de reclamo y **reseñas** (que van a
  moderación). Es el registro público (solo Google).
- **`artesano` (tenant)** — un `usuario` que completó una solicitud de taller y fue
  aprobado por un superadmin. Gestiona su perfil (historia, inspiración, región, foto) y
  sus productos (fotos, textos ES/EN, precio referencial, categoría); ve las reseñas de
  sus piezas.
- **`superadmin`** — control total: aprueba artesanos, modera reseñas, gestiona
  categorías, edita las páginas legales y **gestiona el registro de solicitudes de
  reembolso/reclamos**. Se siembra manualmente (por correo) en la base de datos.

> El formulario público de reclamo/reembolso puede enviarse **sin sesión** (recoge
> nombre, correo y teléfono), ya que un comprador puede no tener cuenta. Las **reseñas**
> sí requieren sesión con Google, para reducir spam y dar identidad al autor.

## 4. Estructura del sitio

### 4.1 Sitio público
- **Inicio** — hero, misión ("Nuestra raíz"), catálogo destacado.
- **Catálogo** — grilla con filtros por oficio (textil, tejido, cerámica, retablo, mate,
  platería, talla…) y región.
- **Producto** — ficha con materiales, tradición, técnica, paleta, CTA de WhatsApp,
  bloque del artesano, **reseñas + calificación promedio + formulario de reseña**.
- **Artesano** — perfil completo, historia, inspiración, valor de su trabajo, sus piezas.
- **Términos y Condiciones** — cobertura de compra y responsabilidades.
- **Política de devoluciones** — proceso, requisitos y canal de contacto.
- **Solicitud de reembolso / reclamo** — formulario que registra el caso (nombre,
  correo, teléfono, referencia de la pieza/artesano, descripción). Genera un registro
  para revisión humana; no aprueba nada automáticamente.
- **Autenticación** — registro / login (necesario para enviar reseñas y para artesanos).

### 4.2 Panel privado
- **/panel (artesano)** — perfil, CRUD de productos, carga de imágenes, sus reseñas.
- **/admin** — aprobación de artesanos, moderación de reseñas, categorías, bandeja de
  solicitudes de reembolso/reclamos, edición de páginas legales.

## 5. Modelo de datos (borrador)

- **Usuario** — id, email, rol (visitante/artesano/admin), estado.
- **Artesano** — usuario, nombre, rol/oficio, región, cita, historia, inspiración, valor,
  foto, paleta/motivo, estado (pendiente/aprobado).
- **Producto** — artesano, categoría, nombre {es,en}, blurb, tradición, técnica,
  materiales, región, precio referencial, imágenes[], paleta/motivo, estado.
- **Categoría** — clave, etiqueta {es,en}.
- **Reseña** — producto, usuario, calificación (1–5), comentario, estado
  (pendiente/aprobada/rechazada), fecha.
- **Solicitud (reembolso/reclamo)** — nombre, correo, teléfono, referencia de
  pieza/artesano, descripción, estado, notas del admin, fecha.

> Los textos bilingües se guardan como campos `{ es, en }`, replicando el patrón del
> diseño actual.

## 6. Stack (confirmado)

- **Framework:** Next.js 16 (App Router) — ya instalado.
- **UI:** React 19 + Tailwind v4 (ya instalados). Migrar el prototipo `.dc.html` a
  componentes React.
- **Backend / DB / Auth / Storage:** **Supabase** (PostgreSQL + Auth + Storage), todo en
  uno.
  - Auth: **Google OAuth** como único método de registro/login.
  - Autorización: campo `role` en `profiles` + **RLS** (Row Level Security) para el
    aislamiento multi-tenant (cada artesano solo edita lo suyo).
  - Storage: bucket para las fotos que suben los artesanos.
  - Cliente: `@supabase/ssr` + `@supabase/supabase-js`.
- **i18n:** ES/EN (librería por confirmar; candidata: `next-intl`).

### ⚠️ Notas de Next.js 16 (breaking changes relevantes)

- **Middleware → Proxy:** el antiguo `middleware.ts` ahora es `proxy.ts` en la raíz, con
  export `proxy()`. El patrón SSR de Supabase (refresco de sesión en cada request) se
  implementa aquí, no en `middleware.ts`.
- Revisar `node_modules/next/dist/docs/` antes de escribir código nuevo.

## 7. Fases sugeridas

- **Fase 0 — Fundaciones:** conectar Next, DB, auth con roles, i18n; migrar el diseño del
  prototipo a componentes React con datos dinámicos.
- **Fase 1 — Catálogo + multi-tenant:** catálogo público dinámico, panel del artesano
  (CRUD de perfil y productos), flujo de aprobación en el admin.
- **Fase 2 — Reseñas:** calificaciones y reseñas con moderación previa.
- **Fase 3 — Legal y reclamos:** T&C, política de devoluciones y registro de solicitudes
  de reembolso/reclamos en el admin.

---
_Última actualización: 2026-07-04._
