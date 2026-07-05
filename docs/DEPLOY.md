# Despliegue — Raíces Vivas

**Stack de producción:** Next.js 16 en **Vercel** + **Supabase** (se reutiliza el
proyecto actual, con las migraciones 0001–0008 ya aplicadas) + subdominio gratis
`*.vercel.app`.

No hay secretos de runtime: la app solo usa 5 variables públicas (`NEXT_PUBLIC_*`).
La `SUPABASE_SERVICE_ROLE_KEY` es solo para scripts locales; **no** se sube a Vercel.

---

## Pasos

### 1. Código a GitHub
El remoto ya existe (`OscarLTC/reices-vivas`). Commitear todo y pushear a `main`:

```bash
git add -A
git commit -m "Raíces Vivas: app completa (catálogo, panel, admin)"
git push origin main
```

### 2. Importar en Vercel
1. [vercel.com](https://vercel.com) → **Add New… → Project** → importa `OscarLTC/reices-vivas`.
2. Vercel detecta **Next.js** solo. Deja Build Command (`next build`) y Output por defecto.
3. (Opcional) nombra el proyecto `raices-vivas` para obtener `raices-vivas.vercel.app`.

### 3. Variables de entorno (en Vercel → Settings → Environment Variables)
Marca las cinco para **Production** y **Preview**. Todas son públicas:

| Variable | De dónde |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Project Settings → API (anon) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | número de la plataforma (respaldo) |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | correo de soporte/reclamos |
| `NEXT_PUBLIC_SUPPORT_PHONE` | teléfono de soporte |

> Son las mismas de tu `.env.local` (sin la `SUPABASE_SERVICE_ROLE_KEY`).
> Al ser `NEXT_PUBLIC_*` se incrustan en el build, así que deben estar antes del deploy.

### 4. Deploy
Vercel construye y publica. Anota la URL final (ej. `https://raices-vivas.vercel.app`).
A partir de aquí, cada `push` a `main` re-despliega producción; cada PR crea un preview.

### 5. Configurar el login en Supabase
Supabase → **Authentication → URL Configuration**:
- **Site URL:** `https://raices-vivas.vercel.app`
- **Redirect URLs:** agrega `https://raices-vivas.vercel.app/**`
  (mantén `http://localhost:3000/**` para desarrollo).

> En **Google Cloud no hay que tocar nada**: su redirect apunta al callback de
> Supabase (`https://<ref>.supabase.co/auth/v1/callback`), que no cambia por dominio.
> Si tu app de Google OAuth está en modo *Testing*, publícala o agrega a los usuarios
> como *Test users*.

### 6. Probar en producción
- Abre la URL, navega el catálogo, entra a una pieza y a un artesano.
- Inicia sesión con Google → `/panel` y `/admin`.
- Envía un reclamo de prueba y modéralo en `/admin/reclamos`.

---

## Notas

- **Migraciones:** ya aplicadas en el proyecto reutilizado; no hay que correr nada.
- **Storage:** el bucket `media` (público) ya existe.
- **`.env.local`** está en `.gitignore` (no se sube); solo se versiona `.env.local.example`.
- **Redeploy:** push a `main`.

## A futuro (opcional)
- **Dominio propio:** agrégalo en Vercel → Domains y también en Supabase Auth URL
  Configuration (Site URL + Redirect URLs).
- **Separar prod/dev:** crear un proyecto Supabase aparte para producción (correr las
  8 migraciones, reconfigurar Google OAuth y URL config, re-sembrar, y cambiar las
  llaves en Vercel).
