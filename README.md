# Motorsport AS

Web privada del curso de telemetría. Vite + React + Supabase, en local (http://localhost:5173).
Las vueltas vienen del simulador `librecorsa-telemetry` (contrato en su `TELEMETRY_SCHEMA.md`).

## Arrancar

1. `npm install`
2. Copia `.env.example` a `.env` y pon la URL y la clave anon de Supabase.
3. Ejecuta `supabase/schema.sql` y luego `supabase/002_lap_key.sql` en el SQL Editor de Supabase (una vez cada uno).
4. `npm run dev` → http://localhost:5173

## Supabase

- Authentication → URL Configuration → Site URL: `http://localhost:5173`.
- Cuando tengas tu cuenta creada, desactiva los registros nuevos (Authentication → Sign In / Providers → Allow new users to sign up).
- Tablas: `sessions`, `laps` (meta + canales en JSONB), `notes`. RLS: cada usuario solo ve lo suyo.
- Una vuelta ocupa ~1 MB en `laps.channels`; el plan gratis (500 MB) da para unos cientos.

## Recibir vueltas del simulador

1. Arranca el simulador (`npm run dev` en `librecorsa-telemetry`, puerto 3000).
2. En la web, entra en una sesión y pulsa **Abrir simulador**: abre `/play?telemetry=1` en otra ventana.
3. Cada vuelta completa llega por `postMessage` (`motorsportas:lap`), se valida (origen, `type`, `schemaVersion`, canales) y se guarda en la sesión.
4. **Importar JSON (F9)** sube un archivo descargado con F9. Las vueltas repetidas se ignoran.

## Visor

En una sesión, elige **A** (referencia) y **B** (la vuelta a analizar). Debajo salen:
- Delta B − A frente a distancia y los 3 tramos de 200 m donde B pierde más tiempo.
- Velocidad, acelerador, freno, marcha y volante de las dos vueltas frente a distancia (cursor sincronizado; arrastra para hacer zoom, doble clic para deshacerlo).
- Mapa x/z de A coloreado por velocidad, con un punto que sigue al ratón.

## Túnel de viento 2D

Pestaña **Túnel de viento**: simulación de fluidos Lattice Boltzmann D2Q9 con LES de Smagorinsky (400×200 celdas,
Re ≈ 2.400) en un Web Worker (`src/tunnel/`). Perfil NACA 4 dígitos editable, ángulo de ataque, flap, alerón
invertido y efecto suelo con suelo móvil. Vistas: presión (Cp media), velocidad con partículas, líneas de corriente coloreadas por velocidad (flujo medio) y 3D giratoria (three.js, el flujo 2D repetido a lo largo de la envergadura); CL, CD,
eficiencia y un barrido de ángulos (−4° a 20°) para ver la entrada en pérdida. Es 2D y de Reynolds bajo: tendencias
reales, valores no.

## Ingeniero aero (LC26)

Pestaña **Ingeniero aero**: cambias el paquete aerodinámico, los alerones y la altura del LC26, ves la carga, la resistencia y el balance al momento, y con «Probar en pista» la IA da 2 vueltas en RISE con ese reglaje. Cada prueba se guarda en la sesión «Ingeniero aero · LC26» y se compara en el visor.

Necesita el laboratorio local de `librecorsa-telemetry` en otra terminal:

```
npm run fetch-dev-content   # solo la primera vez (descarga RISE)
npm run as:lab              # http://localhost:3100
```

## Piloto alumno

Pestaña **Piloto alumno**: 10 casos. Cada uno es la IA del LC26 con fallos escondidos en algunas curvas. Empieza el caso (vuelta de referencia y primera vuelta del piloto), mira en «Tiempo perdido por curva» y en el visor dónde y por qué pierde, y dale órdenes por curva («frena más tarde, bastante»). Se resuelve cuando iguala a la referencia con una vuelta válida. Usa el mismo laboratorio (`npm run as:lab`).
