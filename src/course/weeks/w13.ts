import type { WeekContent } from "../types";
import { FIG_GEARS } from "../figs";

/** Curva del motor de combustión del LC26 (par atmosférico × (1 + presión de turbo)), de los datos del coche */
const ICE: [number, number][] = [[5000, 0], [6000, 0], [7000, 0], [8000, 0], [9000, 0], [10000, 0], [10500, 0], [11000, 0], [11500, 0], [12000, 0], [12500, 0], [13000, 0]];
const NA: [number, number][] = [[4500, 115.3], [5296, 128.5], [6359, 129.4], [6961, 132], [7453, 133.8], [8024, 134.6], [8500, 137.3], [9166, 139], [11528, 140.8], [11972, 139.9], [12500, 140.8], [13082, 136.4], [13558, 140.8]];
const BOOST: [number, number][] = [[4500, 0.9], [5500, 1.6], [6000, 1.8], [7000, 2.2], [10500, 2.2], [12000, 2], [13000, 1.5]];
const lut = (t: [number, number][], x: number) => {
  if (x <= t[0][0]) return t[0][1];
  for (let i = 1; i < t.length; i++) if (x <= t[i][0]) return t[i - 1][1] + ((x - t[i - 1][0]) / (t[i][0] - t[i - 1][0])) * (t[i][1] - t[i - 1][1]);
  return t[t.length - 1][1];
};
for (const p of ICE) p[1] = lut(NA, p[0]) * (1 + lut(BOOST, p[0]));

function engineFig(): string {
  const X0 = 60, X1 = 596, Y0 = 20, Y1 = 200;
  const x = (r: number) => X0 + ((r - 5000) / 8000) * (X1 - X0);
  const yT = (t: number) => Y1 - (t / 500) * (Y1 - Y0);
  const yP = (p: number) => Y1 - (p / 600) * (Y1 - Y0);
  const torque = ICE.map(([r, t]) => `${x(r).toFixed(1)},${yT(t).toFixed(1)}`).join(" ");
  const power = ICE.map(([r, t]) => `${x(r).toFixed(1)},${yP((t * r * 2 * Math.PI) / 60 / 1000).toFixed(1)}`).join(" ");
  const xt = [5000, 7000, 9000, 11000, 13000].map((r) => `<text x="${x(r)}" y="216" fill="#6d7079" font-size="10" text-anchor="middle">${r / 1000}k</text>`).join("");
  const grid = [0, 200, 400].map((t) => `<line x1="${X0}" y1="${yT(t)}" x2="${X1}" y2="${yT(t)}" stroke="#2a2d35"/><text x="${X0 - 6}" y="${yT(t) + 4}" fill="#6d7079" font-size="10" text-anchor="end">${t}</text>`).join("");
  return `<figure><svg viewBox="0 0 640 232" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">${grid}${xt}
<polyline points="${torque}" fill="none" stroke="#338ced" stroke-width="2"/><polyline points="${power}" fill="none" stroke="#e76624" stroke-width="2"/>
<line x1="${x(12000)}" y1="20" x2="${x(12000)}" y2="200" stroke="#3a3e48" stroke-dasharray="3 3"/><text x="${x(12000) - 4}" y="196" fill="#e8e9ec" font-size="11" text-anchor="end">cambio ≈ 12 000 rpm</text>
${[0, 200, 400, 600].map((p) => `<text x="${X1 + 6}" y="${yP(p) + 4}" fill="#e76624" font-size="10">${p}</text>`).join("")}
<text x="8" y="14" fill="#338ced" font-size="11">Par (N·m), escala izquierda</text><text x="636" y="14" fill="#e76624" font-size="11" text-anchor="end">Potencia (kW), escala derecha</text>
<text x="330" y="230" fill="#9a9ca5" font-size="10" text-anchor="middle">rpm</text></svg>
<figcaption>Motor de combustión del LC26 (sin la parte eléctrica), calculado con las tablas del coche: par atmosférico multiplicado por (1 + presión del turbo). El par es casi plano entre 7000 y 10 500 rpm; la potencia sigue subiendo hasta su máximo, unos 527 kW, hacia las 12 000 rpm.</figcaption></figure>`;
}
const FIG_ENGINE = engineFig();

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w13-s1",
      title: "Par, potencia y curva del motor",
      concept: `
Hasta ahora has mirado sobre todo frenadas y curvas. Esta semana miras lo que empuja el coche: el **motor**, las **marchas** y la **energía eléctrica**. En 2026 la mitad de la potencia de un F1 es eléctrica, así que la gestión de la energía es un trabajo de ingeniería en sí mismo.

## Par y potencia

- **Par** (*torque*, N·m): la fuerza de giro que da el motor. Es lo que se nota como "empuje".
- **Potencia** (W): el par por la velocidad de giro. Es lo que decide la aceleración a alta velocidad y la velocidad punta.

$$P = T \\cdot \\omega = T \\cdot \\frac{2\\pi\\, n}{60}$$

con $n$ en rpm. Un motor con mucho par a pocas rpm empuja fuerte al salir de las curvas lentas; un motor con mucha potencia arriba gana en las rectas.

## La curva del motor del LC26

${FIG_ENGINE}

<div class="example">

**Potencia a 12 000 rpm.** El par atmosférico es 139,9 N·m y la presión de turbo 2,0 bar, así que el par es $139{,}9 \\times (1 + 2{,}0) = 420$ N·m.

$$P = 420 \\times \\frac{2\\pi \\times 12\\,000}{60} = 420 \\times 1257 = 527\\ \\text{kW}\\ (\\approx 717\\ \\text{CV})$$

A 10 500 rpm: 448 N·m pero solo 493 kW. **Por eso el coche cambia de marcha hacia las 12 000 rpm**: ahí está el máximo de potencia. Pasado ese punto, el turbo sopla menos y la potencia baja.

</div>

## La potencia y la aceleración

En recta, toda la potencia que llega a las ruedas se reparte en acelerar el coche y vencer el aire:

$$P_{\\text{ruedas}} = m\\, a\\, v + F_{\\text{aire}}\\, v + F_{\\text{rodadura}}\\, v$$

A baja velocidad casi toda la potencia acelera el coche (pero el límite suele ser el **agarre**: patinan las ruedas). A alta velocidad casi toda se la come el aire. En la semana 6 viste que el LC26 deja de estar limitado por tracción hacia los **190 km/h**: a partir de ahí, el límite es la potencia.

## Lo que se ve en la telemetría

- **rpm**: dientes de sierra en cada recta, de unas 9000-10 000 rpm después de cada cambio hasta unas 12 000.
- **Marcha**: escalones.
- **Gas al 100 %** y aceleración longitudinal que va bajando según sube la velocidad: menos aceleración con la misma potencia, porque $a \\approx P/(m v)$ y el aire frena más.
`,
      video: {
        query: "torque vs horsepower explained engineering",
        why: "Busca una explicación clara de la diferencia entre par y potencia (Engineering Explained o similar).",
        watch: ["La fórmula P = T·ω.", "Por qué se cambia de marcha cerca del máximo de potencia y no del de par.", "Qué es una curva de motor."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1**, vuelta **A**, y mira la recta entre la T3 y la T4 (1350-2190 m).",
          "En el grupo **Pilotaje**, mira las **rpm** y la **marcha**: ¿a cuántas rpm cambia de marcha? ¿A cuántas cae después del cambio?",
          "Mira la **aceleración longitudinal**: ¿cómo cambia al subir la velocidad?",
          "Calcula la potencia del motor de combustión a 9000 rpm con un par de 139 × (1 + 2,2) N·m.",
        ],
      },
      checks: [
        { q: "Potencia con 420 N·m a 12 000 rpm:", kind: "number", answer: 527, tol: 8, unit: "kW", why: "420 × 2π × 12 000 / 60 = 527 kW." },
        { q: "Potencia a 9000 rpm con un par de 139 × (1 + 2,2) N·m:", kind: "number", answer: 419, tol: 8, unit: "kW", why: "445 N·m × 942 rad/s = 419 kW." },
        { q: "¿A cuántas rpm cambia de marcha el LC26 (aproximadamente)?", kind: "number", answer: 12000, tol: 400, unit: "rpm", why: "Hacia las 12 000 rpm, donde la potencia es máxima." },
        { q: "¿Por qué cae la aceleración al subir la velocidad con el gas a fondo?", kind: "choice", options: ["El motor se rompe", "a ≈ P/(m·v) y el aire frena más", "El piloto levanta"], answer: 1, why: "Con la misma potencia, más velocidad significa menos fuerza." },
      ],
      quiz: [
        { q: "P = ...", options: ["T/ω", "T·ω", "T + ω", "T²"], answer: 1, why: "Par por velocidad angular." },
        { q: "Se cambia de marcha cerca de...", options: ["El máximo de par", "El máximo de potencia", "El ralentí", "El limitador siempre"], answer: 1, why: "Máxima potencia = máxima fuerza en rueda a esa velocidad." },
        { q: "A alta velocidad, la potencia se va sobre todo en...", options: ["Acelerar", "Vencer el aire", "Frenar", "El cambio"], answer: 1, why: "F_aire crece con v²." },
      ],
      cards: [
        { front: "Potencia", back: "P = T·ω = T·2πn/60" },
        { front: "Motor de combustión del LC26", back: "Máximo ~527 kW a 12 000 rpm (420 N·m). Cambia hacia las 12 000 rpm." },
        { front: "Potencia en rueda en recta", back: "P = m·a·v + F_aire·v + F_rodadura·v" },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w13-s2",
      title: "Relaciones de cambio",
      concept: `
El motor gira entre unas 9000 y 12 500 rpm cuando el coche va rápido, pero las ruedas giran desde casi 0 hasta más de 2500 rpm. La **caja de cambios** une las dos cosas.

## De las rpm a la velocidad

$$v = \\frac{2\\pi\\, n}{60} \\cdot \\frac{r_{\\text{rueda}}}{i_{\\text{marcha}} \\cdot i_{\\text{final}}}$$

- $i_{\\text{marcha}}$: la relación de cada marcha. En el LC26: 2,97 (1.ª), 2,40, 2,03, 1,72, 1,48, 1,28, 1,11 y 0,97 (8.ª).
- $i_{\\text{final}}$: la reducción final, 4,75.
- $r_{\\text{rueda}}$: el radio de la rueda trasera.

Y la fuerza en la rueda, al revés:

$$F_{\\text{rueda}} = \\frac{T_{\\text{motor}} \\cdot i_{\\text{marcha}} \\cdot i_{\\text{final}} \\cdot \\eta}{r_{\\text{rueda}}}$$

Una marcha corta (relación alta) multiplica el par: mucha fuerza, poca velocidad. Una larga hace lo contrario.

## Las marchas del LC26, medidas

${FIG_GEARS}

Dividiendo la velocidad entre las rpm en cada marcha (vuelta de referencia):

| Marcha | km/h por cada 1000 rpm | Velocidad a 12 000 rpm |
|---|---|---|
| 1.ª | 9,3 | 111 km/h |
| 2.ª | 11,5 | 138 km/h |
| 3.ª | 13,6 | 163 km/h |
| 4.ª | 16,2 | 194 km/h |
| 5.ª | 18,8 | 226 km/h |
| 6.ª | 21,9 | 263 km/h |
| 7.ª | 25,3 | 303 km/h |
| 8.ª | 29,1 | 349 km/h |

<div class="example">

**Comprobación con la fórmula.** En 8.ª: $i = 0{,}9667 \\times 4{,}75 = 4{,}59$. A 1000 rpm, el motor gira a 104,7 rad/s y la rueda a $104{,}7/4{,}59 = 22{,}8$ rad/s. Con 29,1 km/h = 8,08 m/s:

$$r = \\frac{8{,}08}{22{,}8} = 0{,}354\\ \\text{m}$$

Un radio de rueda de unos 35 cm: cuadra con un neumático de F1 de 18 pulgadas (unos 72 cm de diámetro).

</div>

## Elegir las marchas

El ingeniero quiere dos cosas que chocan:

1. **La última marcha** tiene que llegar a la velocidad punta **cerca del máximo de potencia** (ni antes, porque cortaría en el limitador; ni mucho después, porque sobraría marcha).
2. **Las marchas intermedias** tienen que estar **juntas**, para que el motor caiga siempre cerca de su zona buena después de cada cambio.

En RISE, el LC26 llega a **314 km/h en 8.ª a unas 10 800 rpm**: no llega al máximo de potencia. Sobra marcha: la 8.ª es algo **larga** para este circuito (pensada para circuitos más rápidos). En la F1 actual las relaciones se fijan para toda la temporada, así que los equipos eligen un compromiso.

## La caída de rpm al cambiar

$$\\frac{n_{\\text{después}}}{n_{\\text{antes}}} = \\frac{i_{\\text{marcha}+1}}{i_{\\text{marcha}}}$$

De 3.ª a 4.ª: $1{,}7155/2{,}0334 = 0{,}84$. Cambiando a 12 000 rpm, el motor cae a unas 10 100 rpm.
`,
      video: {
        query: "F1 gearbox explained gear ratios seamless shift",
        why: "Busca un vídeo sobre la caja de cambios de un F1 (cambio sin interrupción, 8 marchas, relaciones fijas para la temporada).",
        watch: ["Qué es un cambio seamless.", "Por qué las relaciones son fijas para toda la temporada.", "Cómo se eligen las marchas para un circuito."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1**, vuelta **A**. Elige tres puntos de la recta principal y apunta velocidad, rpm y marcha.",
          "Calcula los km/h por cada 1000 rpm de cada marcha y compáralos con la tabla.",
          "Busca la velocidad máxima de la vuelta: ¿en qué marcha y a cuántas rpm?",
          "Mira cuánto caen las rpm en el cambio de 3.ª a 4.ª.",
        ],
      },
      checks: [
        { q: "Velocidad en 4.ª a 11 000 rpm (16,2 km/h por cada 1000 rpm):", kind: "number", answer: 178, tol: 2, unit: "km/h", why: "16,2 × 11 = 178 km/h." },
        { q: "Si cambias de 5.ª a 6.ª a 12 000 rpm, ¿a cuántas rpm cae el motor? (1,48 → 1,28)", kind: "number", answer: 10380, tol: 100, unit: "rpm", why: "12 000 × 1,28/1,48 = 10 378 rpm." },
        { q: "¿A cuántas rpm va el motor a la velocidad punta en RISE?", kind: "number", answer: 10800, tol: 200, unit: "rpm", why: "Unas 10 800 rpm en 8.ª: la 8.ª es algo larga para RISE." },
      ],
      quiz: [
        { q: "Una marcha corta...", options: ["Da más velocidad y menos fuerza", "Da más fuerza y menos velocidad", "No cambia nada", "Gasta menos"], answer: 1, why: "Multiplica el par." },
        { q: "La caída de rpm al cambiar es...", options: ["i_{n+1}/i_n", "i_n · i_{n+1}", "Siempre 1000 rpm", "Cero"], answer: 0, why: "Cociente de relaciones." },
        { q: "Si la velocidad punta se alcanza muy por debajo del máximo de potencia, la última marcha es...", options: ["Corta", "Larga", "Perfecta", "Rota"], answer: 1, why: "Sobra marcha." },
      ],
      cards: [
        { front: "Velocidad y rpm", back: "v = (2πn/60) · r / (i_marcha · i_final)" },
        { front: "Fuerza en rueda", back: "F = T · i_marcha · i_final · η / r" },
        { front: "Marchas del LC26 a 12 000 rpm", back: "111 · 138 · 163 · 194 · 226 · 263 · 303 · 349 km/h" },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w13-s3",
      title: "Potencia y resistencia: la velocidad punta",
      concept: `
¿Por qué un coche no acelera para siempre? Porque la resistencia del aire crece con el **cuadrado** de la velocidad, y la potencia que hace falta para vencerla con el **cubo**.

## La resistencia aerodinámica

$$F_{\\text{aire}} = \\tfrac{1}{2}\\, \\rho\\, C_D A\\, v^2 \\qquad P_{\\text{aire}} = F_{\\text{aire}} \\cdot v = \\tfrac{1}{2}\\, \\rho\\, C_D A\\, v^3$$

El doble de rápido: cuatro veces más fuerza y **ocho veces más potencia**.

## La velocidad punta

En la velocidad punta, el coche ya no acelera: toda la potencia se la come el aire (y algo la rodadura).

$$P_{\\text{ruedas}} \\approx \\tfrac{1}{2}\\, \\rho\\, C_D A\\, v_{\\text{máx}}^3 \\quad \\Rightarrow \\quad v_{\\text{máx}} \\approx \\sqrt[3]{\\frac{2 P}{\\rho\\, C_D A}}$$

<div class="example">

**El LC26 al final de la recta de RISE.** A 313 km/h (87 m/s), el canal **drag** marca unos 4600 N y la aceleración todavía es de +0,05 g.

$$P_{\\text{aire}} = 4600 \\times 87 = 400\\ \\text{kW} \\qquad P_{\\text{acel}} = 800 \\times 0{,}05 \\times 9{,}81 \\times 87 = 34\\ \\text{kW}$$

Unos **435 kW** en las ruedas. Y el área de resistencia:

$$C_D A = \\frac{2 F}{\\rho\\, v^2} = \\frac{2 \\times 4600}{1{,}2 \\times 87^2} \\approx 1{,}0\\ \\text{m}^2$$

Ojo: ese 1,0 m² es con el **modo recta** abierto. Como en la F1 de 2026, el LC26 tiene **aerodinámica activa**: en las rectas abre los alerones, la resistencia baja un 32 % (de $k = 0{,}89$ a $0{,}61$ N/(m/s)², es decir, $C_D A$ de 1,5 a 1,0 m²) y también baja la carga. En las curvas los cierra. Lo verás en la semana 16.

¿Y por qué solo 435 kW en rueda, si el motor de combustión ya da más de 500? Porque a esa velocidad **la parte eléctrica casi se ha apagado**: el reglamento de 2026 recorta la potencia del MGU-K a partir de 290 km/h (lo verás mañana).

</div>

## El compromiso carga-resistencia

Más carga aerodinámica (alerones más inclinados) = más agarre en curva, pero más $C_D A$ = menos velocidad punta. Es el gran compromiso del reglaje aerodinámico, y lo estudiarás a fondo en las semanas 14-16. En RISE, con el LC26, ganaba el reglaje de **poca carga** (1:34.22 frente a 1:34.55 de serie).

## Sensibilidad: cuánto vale 1 % de resistencia

Si la potencia no cambia, $v_{\\text{máx}} \\propto (C_D A)^{-1/3}$: un 3 % menos de resistencia da un 1 % más de punta (unos 3 km/h a 313 km/h). Por eso los equipos persiguen cada pequeño ahorro de resistencia en los circuitos rápidos como Monza.
`,
      video: {
        query: "F1 top speed drag power cubed explained Monza low downforce",
        why: "Busca un vídeo sobre la velocidad punta, la resistencia y los reglajes de poca carga (Monza).",
        watch: ["Por qué la potencia necesaria crece con v³.", "Qué cambian los equipos para Monza.", "El compromiso carga-resistencia."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1**, vuelta **A**, grupo **Balance y aero**: mira el canal **drag** (resistencia) a lo largo de la recta principal.",
          "Apunta la resistencia a 200, 250 y 300 km/h. ¿Crece con v²?",
          "Calcula la potencia que se lleva el aire a 300 km/h.",
          "Calcula C_D·A con ρ = 1,2 kg/m³.",
        ],
      },
      checks: [
        { q: "Si la resistencia es 4600 N a 313 km/h, ¿cuánto será a 250 km/h (con v²)?", kind: "number", answer: 2935, tol: 80, unit: "N", why: "4600 × (250/313)² = 2935 N." },
        { q: "Potencia que se lleva el aire con 4600 N a 87 m/s:", kind: "number", answer: 400, tol: 5, unit: "kW", why: "4600 × 87 = 400 kW." },
        { q: "Si quitas un 3 % de resistencia con la misma potencia, la velocidad punta sube aproximadamente...", kind: "number", answer: 1, tol: 0.2, unit: "%", why: "v ∝ (C_D·A)^(−1/3): 0,97^(−1/3) = 1,010." },
      ],
      quiz: [
        { q: "La potencia para vencer el aire crece con...", options: ["v", "v²", "v³", "√v"], answer: 2, why: "F·v con F ∝ v²." },
        { q: "En la velocidad punta...", options: ["El coche acelera mucho", "Toda la potencia la consume el aire", "No hay resistencia", "El motor está parado"], answer: 1, why: "Equilibrio." },
        { q: "Más carga aerodinámica suele dar...", options: ["Más punta", "Menos punta y más agarre", "Nada", "Más motor"], answer: 1, why: "Compromiso." },
      ],
      cards: [
        { front: "Potencia del aire", back: "P = ½ ρ C_D A v³: el doble de rápido, ocho veces más potencia." },
        { front: "Velocidad punta", back: "v_máx ≈ ∛(2P / (ρ C_D A))" },
        { front: "LC26 al final de la recta", back: "313 km/h, ~4600 N de resistencia con el modo recta abierto, ~435 kW en rueda, C_D·A ≈ 1,0 m² (1,5 m² con los alerones cerrados)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w13-s4",
      title: "Energía híbrida: cargar y desplegar",
      concept: `
Desde 2026, un F1 tiene un motor de combustión más pequeño y un motor eléctrico mucho más potente. Gestionar la batería se ha convertido en una de las claves de la vuelta y de la carrera.

## La unidad de potencia de 2026

| | 2014-2025 | 2026 |
|---|---|---|
| Motor de combustión (V6 1,6 turbo) | ~550 kW | ~400 kW |
| MGU-K (motor-generador en el eje) | 120 kW | **350 kW** |
| MGU-H (en el turbo) | Sí | **Eliminado** |
| Energía recuperable por vuelta | 2 MJ | hasta ~8,5 MJ |
| Combustible | Con parte renovable | 100 % sostenible |

Casi la **mitad de la potencia** es eléctrica. (Nuestro LC26 del simulador lleva un motor de combustión algo más potente que el real, unos 527 kW, pero el MGU-K de 350 kW y la batería de 4 MJ son los del reglamento.)

## Cargar: la recuperación

El MGU-K funciona al revés cuando el coche frena: el eje mueve el generador, que **carga la batería** y además ayuda a frenar.

$$E_{\\text{recuperada}} \\approx \\eta \\int P_{\\text{gen}}\\, dt$$

Con 350 kW durante una frenada de 3 s, se recuperan como mucho $350 \\times 3 = 1050$ kJ (≈1 MJ), menos las pérdidas (eficiencia de ~90 %).

## Desplegar: usar la energía

Con la batería llena (4 MJ útiles) y el MGU-K a 350 kW:

$$t = \\frac{E}{P} = \\frac{4\\,000\\,000}{350\\,000} = 11{,}4\\ \\text{s}$$

¡Solo 11 segundos a tope! En RISE, el gas está al 100 % casi la mitad de la vuelta (unos 45 s). No hay energía para todo: hay que **decidir dónde se gasta**.

## Dónde conviene gastar

Un julio eléctrico vale más donde el coche va **más lento** y acelerando, porque ahí la misma energía da más tiempo ganado:

$$\\Delta t \\approx \\frac{\\Delta v}{v} \\cdot t_{\\text{tramo}}$$

Un ingeniero de energía busca el **mapa de despliegue** que más tiempo gana por julio. Además, el reglamento de 2026 limita la potencia eléctrica a alta velocidad:

- Hasta **290 km/h**: 350 kW.
- De 290 a 340 km/h: baja en línea recta (1800 − 5v kW): a 313 km/h, 235 kW; a 340, 100 kW.
- Desde 345 km/h: nada.

Por eso en la recta de RISE la potencia en rueda del LC26 cae a unos 435 kW al final: la parte eléctrica se apaga poco a poco.

## Los modos del LC26

El volante tiene modos de energía, como en un F1 real:

| Modo | Para qué |
|---|---|
| PSH (empuje) | Gasta y recupera a tope: vuelta rápida, adelantar |
| RAC (carrera) | Equilibrado para la carrera |
| BAL | Algo más conservador |
| CHR (cargar) | Recupera para llenar la batería |

<div class="example">

**El problema de la recta larga.** Si el piloto gasta toda la batería en la primera mitad de la recta, al final no tiene potencia eléctrica y otro coche con batería le adelanta. En 2026 los equipos hablan de **"clipping"**: el coche se queda sin energía antes del final de la recta y pierde velocidad aunque el piloto lleve el gas a fondo.

</div>
`,
      video: {
        query: "F1 2026 power unit explained MGU-K 350 kW energy deployment",
        why: "Busca un vídeo oficial (F1 o FIA) o técnico sobre la unidad de potencia de 2026.",
        watch: ["Por qué casi la mitad de la potencia es eléctrica.", "Qué pasa al quitar el MGU-H.", "Cómo afecta la gestión de energía a la conducción y a los adelantamientos."],
      },
      practice: {
        kind: "none",
        steps: [
          "Calcula cuántos segundos dura la batería a tope (4 MJ a 350 kW) y compáralo con el tiempo a gas a fondo de una vuelta de RISE (~45 s).",
          "Calcula la potencia eléctrica permitida a 300, 320 y 340 km/h con la fórmula 1800 − 5v (kW).",
          "Abre el **Caso 1**, vuelta **A**, y localiza las frenadas fuertes (T3, T4, T14): estima cuánta energía se podría recuperar en cada una a 350 kW.",
          "Escribe en tus apuntes dónde gastarías la batería en RISE y por qué.",
        ],
      },
      checks: [
        { q: "Duración de 4 MJ a 350 kW:", kind: "number", answer: 11.4, tol: 0.2, unit: "s", why: "4 000 000 / 350 000 = 11,4 s." },
        { q: "Potencia eléctrica permitida a 320 km/h:", kind: "number", answer: 200, tol: 2, unit: "kW", why: "1800 − 5 × 320 = 200 kW." },
        { q: "Energía recuperada como mucho en la frenada de la T4 (3,7 s a 350 kW, sin pérdidas):", kind: "number", answer: 1.3, tol: 0.05, unit: "MJ", why: "350 × 3,7 = 1295 kJ ≈ 1,3 MJ." },
        { q: "¿Dónde vale más un julio eléctrico?", kind: "choice", options: ["Al final de la recta, a 310 km/h", "Saliendo de una curva lenta, acelerando", "Frenando"], answer: 1, why: "La misma energía da más Δv/v a baja velocidad." },
      ],
      quiz: [
        { q: "En 2026, el MGU-K da...", options: ["120 kW", "350 kW", "1000 kW", "0 kW"], answer: 1, why: "Casi el triple que antes." },
        { q: "El MGU-H en 2026...", options: ["Se duplica", "Se elimina", "Es obligatorio", "Va en el freno"], answer: 1, why: "Simplificar y atraer fabricantes." },
        { q: "Por encima de 290 km/h, la potencia eléctrica permitida...", options: ["Sube", "Baja hasta cero hacia 345 km/h", "No cambia", "Se dobla"], answer: 1, why: "1800 − 5v kW." },
        { q: "Clipping es...", options: ["Un tipo de neumático", "Quedarse sin energía eléctrica antes del final de la recta", "Un adelantamiento", "Bloquear ruedas"], answer: 1, why: "Gas a fondo pero sin potencia eléctrica." },
      ],
      cards: [
        { front: "Unidad de potencia 2026", back: "Combustión ~400 kW + MGU-K 350 kW, sin MGU-H, combustible 100 % sostenible." },
        { front: "Batería a tope", back: "4 MJ / 350 kW = 11,4 s de despliegue máximo." },
        { front: "Límite eléctrico por velocidad (2026)", back: "350 kW hasta 290 km/h; 1800 − 5v kW hasta 340; nada desde 345." },
        { front: "Dónde desplegar", back: "Donde el coche va más lento y acelerando: más tiempo ganado por julio." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w13-s5",
      title: "Test de motor y energía",
      concept: `
## Resumen

- **Potencia**: $P = T\\omega$. El LC26 cambia hacia las 12 000 rpm, en su máximo de potencia (~527 kW de combustión).
- **Marchas**: $v = \\omega_{\\text{motor}}\\, r / (i_{\\text{marcha}} i_{\\text{final}})$. Caída de rpm al cambiar $= i_{n+1}/i_n$.
- **Velocidad punta**: $P \\approx \\tfrac12 \\rho C_D A v^3$. LC26 en RISE: 314 km/h, $C_D A \\approx 1{,}0$ m².
- **Energía 2026**: MGU-K 350 kW, batería de 4 MJ (11 s a tope), recorte por encima de 290 km/h. Desplegar donde el coche va lento.

## Ejercicio: el ingeniero de energía

Tu trabajo es decidir dónde se gasta la batería en una vuelta de RISE. Las rectas principales, con la velocidad de entrada y de salida:

| Tramo | De | A | Tiempo aproximado |
|---|---|---|---|
| Salida de la T3 → frenada de la T4 | 61 km/h | 307 km/h | ~12 s |
| Salida de la T4 → T5 | 84 km/h | ~226 km/h | ~6 s |
| Salida de la T14 → recta de meta | 78 km/h | ~280 km/h | ~8 s |

Con 4 MJ (11,4 s a 350 kW), ¿dónde los gastarías? Pista: mira dónde el coche va más lento durante más tiempo acelerando, y recuerda el recorte por encima de 290 km/h.

<div class="example">

**Una respuesta razonable.** Gastar en las tres salidas de curva lenta las primeras fases de aceleración (de 60-80 km/h hasta unos 250 km/h), donde la energía gana más tiempo, y **no** gastar al final de la recta larga por encima de 290 km/h, donde el reglamento la recorta y el aire se la come. Recargar en las tres frenadas fuertes (T3, T4, T14), que dan cerca de 1 MJ cada una.

</div>
`,
      video: {
        query: "F1 energy management explained deployment harvest lap",
        why: "Busca un análisis de la gestión de energía en una vuelta de F1 (dónde se carga y dónde se gasta).",
        watch: ["Dónde recuperan energía los coches.", "Dónde la despliegan.", "Cómo cambia en clasificación y en carrera."],
      },
      practice: {
        kind: "none",
        steps: [
          "Haz el ejercicio del ingeniero de energía en tus apuntes: reparte 11,4 s de despliegue entre las rectas de RISE.",
          "Justifica tu reparto con la fórmula Δt ≈ (Δv/v)·t.",
          "Haz el **test de la semana**.",
        ],
      },
      checks: [
        { q: "Velocidad en 6.ª a 12 000 rpm:", kind: "number", answer: 263, tol: 3, unit: "km/h", why: "21,9 × 12 ≈ 263 km/h." },
        { q: "¿Conviene desplegar a 320 km/h en RISE?", kind: "choice", options: ["Sí, es donde más se gana", "No: el reglamento recorta la potencia y el aire se la come"], answer: 1, why: "A 320 km/h solo se permiten 200 kW." },
      ],
      quiz: [
        { q: "El máximo de potencia del motor de combustión del LC26 está hacia...", options: ["6000 rpm", "12 000 rpm", "15 500 rpm", "4000 rpm"], answer: 1, why: "~527 kW." },
        { q: "La batería del reglamento 2026 guarda unos...", options: ["0,4 MJ", "4 MJ", "40 MJ", "400 MJ"], answer: 1, why: "4 MJ útiles." },
      ],
      cards: [
        { front: "Resumen motor y energía", back: "P = Tω · cambio en máx. potencia · P_aire ∝ v³ · MGU-K 350 kW · 4 MJ · recorte > 290 km/h." },
      ],
    },
  ],
  test: [
    { q: "P = T·ω. Con 400 N·m a 10 000 rpm:", options: ["~42 kW", "~419 kW", "~4190 kW", "~4 kW"], answer: 1, why: "400 × 1047 = 419 kW." },
    { q: "Se cambia de marcha cerca de...", options: ["El máximo de par", "El máximo de potencia", "El ralentí", "Siempre al limitador"], answer: 1, why: "Máxima fuerza en rueda." },
    { q: "Caída de rpm de 3.ª (2,03) a 4.ª (1,72) desde 12 000 rpm:", options: ["~8000", "~10 100", "~11 900", "~6000"], answer: 1, why: "12 000 × 0,845." },
    { q: "Una marcha corta da...", options: ["Más velocidad", "Más fuerza", "Más consumo siempre", "Nada"], answer: 1, why: "Multiplica el par." },
    { q: "La potencia del aire crece con...", options: ["v", "v²", "v³", "v⁴"], answer: 2, why: "½ρC_DAv³." },
    { q: "La 8.ª del LC26 en RISE es...", options: ["Corta: llega al limitador", "Algo larga: llega a 10 800 rpm", "Perfecta", "No se usa"], answer: 1, why: "No llega al máximo de potencia." },
    { q: "El MGU-K de 2026 da...", options: ["120 kW", "350 kW", "550 kW", "0"], answer: 1, why: "Reglamento." },
    { q: "Batería de 4 MJ a 350 kW dura...", options: ["1,1 s", "11,4 s", "114 s", "Toda la vuelta"], answer: 1, why: "E/P." },
    { q: "Por encima de 290 km/h la potencia eléctrica...", options: ["Sube", "Baja", "Igual", "Se dobla"], answer: 1, why: "1800 − 5v kW." },
    { q: "Un julio eléctrico gana más tiempo...", options: ["A alta velocidad", "A baja velocidad, acelerando", "Frenando", "Igual en todas partes"], answer: 1, why: "Δt ≈ (Δv/v)·t." },
  ],
};

export default content;
