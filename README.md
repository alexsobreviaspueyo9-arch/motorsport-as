# Motorsport AS

Web privada del curso de telemetría. Vite + React + Supabase, en local (http://localhost:5173).
Las vueltas vienen del simulador `librecorsa-telemetry` (contrato en su `TELEMETRY_SCHEMA.md`).

## Arrancar

1. `npm install`
2. Copia `.env.example` a `.env` y pon la URL y la clave anon de Supabase.
3. Ejecuta `supabase/schema.sql` en el SQL Editor de Supabase (una vez).
4. `npm run dev` → http://localhost:5173

## Supabase

- Authentication → URL Configuration → Site URL: `http://localhost:5173`.
- Cuando tengas tu cuenta creada, desactiva los registros nuevos (Authentication → Sign In / Providers → Allow new users to sign up).
- Tablas: `sessions`, `laps` (meta + canales en JSONB), `notes`. RLS: cada usuario solo ve lo suyo.
- Una vuelta ocupa ~1 MB en `laps.channels`; el plan gratis (500 MB) da para unos cientos.
