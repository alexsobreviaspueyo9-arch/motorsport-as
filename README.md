# Motorsport AS

Curso y laboratorio de ingeniería de telemetría de motorsport, hecho por mí para aprender por mi cuenta: 19 semanas de lecciones de una hora (telemetría, dinámica del vehículo, neumáticos, aerodinámica, mecánica y estrategia), cada concepto practicado sobre datos reales de un simulador.

- **Curso:** lecciones con fórmulas y figuras, vídeo escogido, mini test, tarjetas de repaso (SM-2) y un test semanal.
- **Visor de telemetría:** delta entre vueltas, canales frente a distancia y mapa del circuito (uPlot).
- **Piloto alumno:** una IA con fallos ocultos por curva; como ingeniero los encuentras en la telemetría y le das órdenes hasta que iguala la referencia.
- **Ingeniero aero, mecánica y estrategia:** cambias reglaje, chasis o compuestos y el laboratorio manda la IA a pista (simulación headless determinista).
- **Túnel de viento 2D/3D** en el navegador (Lattice Boltzmann D2Q9 en un Web Worker).

**Demo in English (no account):** https://alexsobreviaspueyo9-arch.github.io/motorsport-as/?demo

Web: https://alexsobreviaspueyo9-arch.github.io/motorsport-as/ (Vite + React + Supabase con RLS). Las vueltas y el laboratorio vienen de mi fork del simulador LibreCorsa, que corre en local (contrato en su `TELEMETRY_SCHEMA.md`).

## Online

- Cada push a `main` publica la web en GitHub Pages (`.github/workflows/pages.yml`).
- `supabase-keepalive.yml` hace una consulta diaria para que el plan gratuito de Supabase no pause el proyecto.
- Las pestañas del laboratorio llaman a `http://localhost:3100` en tu PC. El botón **Arrancar laboratorio** abre `motorsportas://lab`, que lo arranca si registraste el enlace con `scripts/as/windows/instalar-arranque.ps1` (en `librecorsa-telemetry`).

## Arrancar en local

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

## Ingeniero de mecánica (LC26)

Pestaña **Mecánica**: barras estabilizadoras, muelles, reparto de frenada, toma de aire de freno y diferencial (entrada y salida). «Probar en pista» da una vuelta de la IA en RISE; cada prueba entra en la hoja de reglajes (tiempo, subviraje medio, pico de sobreviraje, velocidades mínimas, temperatura de discos) y se guarda en la sesión «Ingeniero de mecánica · LC26». Necesita el laboratorio (`npm run as:lab`).

## Estrategia (LC26)

Pestaña **Estrategia**: tandas largas (un compuesto, 1-30 vueltas) y carreras (hasta 4 tandas, 30 vueltas en total, tiempo de parada ajustable) con desgaste y combustible. Muestra tiempo por vuelta, desgaste, temperaturas y combustible, y la primera frente a la última vuelta en el visor. Cada simulación se guarda en la sesión «Estrategia · LC26». Una carrera de 25 vueltas tarda unos 2 minutos.

## Curso

Pestaña **Curso**: 19 semanas × 5 sesiones de una hora (concepto con fórmulas y figuras, vídeo, práctica, preguntas sobre los datos, mini test y tarjetas de repaso) más un test de 10 preguntas por semana. Contenido en `src/course/weeks/wNN.ts`; figuras generadas con datos reales en `src/course/figs.ts` y `figs2.ts`. El progreso va en Supabase (`supabase/004_course_v2.sql`).
