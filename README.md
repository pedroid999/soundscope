# SoundScope

Monorepo de SoundScope con:
- `apps/web`: Next.js (frontend)
- `apps/api`: Fastify (backend)
- `packages/contracts`: contratos/esquemas compartidos

## Probar en local con tu cuenta de Spotify

Si, ya puedes probar el flujo OAuth en local con tu cuenta de Spotify.

## Requisitos

- Node.js `>=24`
- pnpm `10.x`

Sugerido:

```bash
node -v
pnpm -v
```

## 1) Configurar app en Spotify Developer

1. Crea (o usa) una app en Spotify Developer Dashboard.
2. En la app, configura esta Redirect URI:
   - `http://127.0.0.1:4000/api/v1/auth/callback`
3. En el campo **Website** de la app puedes poner:
   - `http://127.0.0.1:3000`
   - (mas adelante, tu dominio real de produccion)
4. Copia:
   - `Client ID`
   - `Client Secret`

Nota: si tu app esta en modo desarrollo, asegurate de que tu cuenta pueda autorizarla (usuarios de prueba, permisos, etc., segun la configuracion actual de Spotify).

## 2) Variables de entorno

### API

```bash
cp apps/api/.env.example apps/api/.env
```

Edita `apps/api/.env`:

```env
API_HOST=127.0.0.1
API_PORT=4000
NODE_ENV=development
WEB_APP_ORIGIN=http://127.0.0.1:3000
SPOTIFY_CLIENT_ID=tu_client_id
SPOTIFY_CLIENT_SECRET=tu_client_secret
SPOTIFY_REDIRECT_URI=http://127.0.0.1:4000/api/v1/auth/callback
SESSION_SECRET=una_clave_larga_de_al_menos_16_caracteres
```

### Web

```bash
cp apps/web/.env.example apps/web/.env
```

Edita `apps/web/.env`:

```env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:4000
NODE_ENV=development
```

## 3) Instalar dependencias

```bash
pnpm install
```

## 4) Arrancar en local

Desde la raiz del repo:

```bash
pnpm dev
```

Esto levanta:
- Web en `http://127.0.0.1:3000`
- API en `http://127.0.0.1:4000`

## 5) Flujo de prueba manual

1. Abre `http://127.0.0.1:3000`
2. Te redirigira a `/login`
3. Pulsa **Continue with Spotify**
4. Autoriza en Spotify
5. Debes volver al web autenticado

Endpoints utiles:
- Health: `GET http://127.0.0.1:4000/health`
- Sesion actual: `GET http://127.0.0.1:4000/api/v1/auth/me`
- Logout: `POST http://127.0.0.1:4000/api/v1/auth/logout`

## Validaciones recomendadas

```bash
pnpm check:ci
```

Incluye lint, typecheck, tests, contracts y security checks.

## Problemas comunes

- `INVALID_CLIENT` o error de credenciales:
  - revisa `SPOTIFY_CLIENT_ID` y `SPOTIFY_CLIENT_SECRET`
- `redirect_uri_mismatch`:
  - la Redirect URI en Spotify debe coincidir exactamente con `SPOTIFY_REDIRECT_URI`
- Spotify no acepta `localhost` en redirect URIs:
  - usa `127.0.0.1` en Spotify Dashboard y en tus variables (`WEB_APP_ORIGIN`, `SPOTIFY_REDIRECT_URI`, `NEXT_PUBLIC_API_BASE_URL`)
- `OAUTH_STATE_INVALID`:
  - repite login si tardaste demasiado (el estado OAuth expira)
- Redireccion inesperada tras callback:
  - revisa `WEB_APP_ORIGIN` (`http://127.0.0.1:3000` en local)
