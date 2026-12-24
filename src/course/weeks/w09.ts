import type { WeekContent } from "../types";

/** Curva de Pacejka dibujada con la fórmula (B = 9, C = 1,9, E = 0,5, pico en ~8°) */
function pacejkaSvg(): string {
  const B = 9, C = 1.9, E = 0.5;
  const f = (a: number) => { const x = a * Math.PI / 180; const bx = B * x; return Math.sin(C * Math.atan(bx - E * (bx - Math.atan(bx)))); };
  const pts: string[] = [];
  let peakA = 0, peak = 0;
  for (let a = 0; a <= 20; a += 0.25) {
    const y = f(a); if (y > peak) { peak = y; peakA = a; }
    pts.push(`${(50 + a / 20 * 560).toFixed(1)},${(200 - y * 160).toFixed(1)}`);
  }
  const px = 50 + peakA / 20 * 560;
  return `<figure><svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<line x1="50" y1="200" x2="620" y2="200" stroke="#2a2d35"/><line x1="50" y1="20" x2="50" y2="200" stroke="#2a2d35"/>
<rect x="50" y="20" width="${(px - 50 - 40).toFixed(0)}" height="180" fill="#338ced" fill-opacity="0.06"/>
<rect x="${(px - 40).toFixed(0)}" y="20" width="80" height="180" fill="#c8f31d" fill-opacity="0.08"/>
<polyline points="${pts.join(" ")}" fill="none" stroke="#338ced" stroke-width="2.4"/>
<line x1="${px.toFixed(0)}" y1="${(200 - peak * 160).toFixed(0)}" x2="${px.toFixed(0)}" y2="200" stroke="#c8f31d" stroke-dasharray="3 3"/>
<text x="${(px + 6).toFixed(0)}" y="${(200 - peak * 160 - 6).toFixed(0)}" fill="#c8f31d">pico ≈ ${peakA.toFixed(0)}°</text>
<text x="60" y="40" fill="#338ced" font-size="11">zona lineal: más ángulo, más fuerza</text>
<text x="${(px + 50).toFixed(0)}" y="70" fill="#e76624" font-size="11">pasado el pico: desliza, la fuerza cae</text>
<text x="56" y="218" fill="#6d7079" font-size="11">0°</text><text x="${(50 + 10 / 20 * 560).toFixed(0)}" y="218" fill="#6d7079" font-size="11">10°</text><text x="600" y="218" fill="#6d7079" font-size="11">20°</text>
<text x="330" y="240" fill="#9a9ca5" text-anchor="middle">ángulo de deriva α</text>
<text x="8" y="16" fill="#9a9ca5" font-size="11">fuerza lateral / máxima</text>
</svg><figcaption>La curva del neumático (fórmula mágica de Pacejka): la fuerza crece con el ángulo de deriva hasta un pico y después cae. El piloto rápido vive justo en la zona verde.</figcaption></figure>`;
}
const FIG_PACEJKA = pacejkaSvg();

const FIG_DERIVA = `<figure><svg viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<defs><marker id="d1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#338ced"/></marker>
<marker id="d2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#e76624"/></marker></defs>
<g transform="rotate(-12 320 120)"><rect x="270" y="60" width="100" height="120" rx="14" fill="#1c1f26" stroke="#3a3e48" stroke-width="2"/>
<line x1="320" y1="120" x2="320" y2="20" stroke="#338ced" stroke-width="2.5" marker-end="url(#d1)"/></g>
<line x1="320" y1="120" x2="320" y2="18" stroke="#e76624" stroke-width="2.5" marker-end="url(#d2)" transform="rotate(-4 320 120)"/>
<path d="M327,40 A80,80 0 0 0 304,42" fill="none" stroke="#c8f31d" stroke-width="2"/>
<text x="350" y="40" fill="#338ced">hacia donde apunta la rueda</text>
<text x="130" y="28" fill="#e76624">hacia donde va de verdad</text>
<text x="330" y="70" fill="#c8f31d">α</text>
<text x="20" y="215" fill="#9a9ca5">La goma se retuerce en la huella: la rueda avanza con un pequeño ángulo respecto a donde apunta.</text>
</svg><figcaption>El ángulo de deriva α: la diferencia entre hacia dónde apunta la rueda y hacia dónde se mueve.</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w09-s1",
      title: "La huella de contacto",
      concept: `
Empieza el bloque de **entender el coche**. Y se empieza por lo más importante: los **neumáticos**. Todo lo que hace el coche pasa por ellos: un motor de 1000 CV o una carga aerodinámica de dos toneladas no sirven de nada si los neumáticos no pueden transmitirlo al asfalto.

## Un trozo de goma del tamaño de una mano

La parte del neumático que toca el suelo se llama **huella de contacto** (*contact patch*). En un F1 es aproximadamente un rectángulo de unos 15 × 30 cm por rueda: más o menos **el tamaño de una mano abierta**. Todo el agarre del coche sale de cuatro de esos rectángulos.

El tamaño de la huella depende de la carga y de la presión del neumático:

$$A_{\\text{huella}} \\approx \\frac{F_z}{p}$$

donde $F_z$ es la carga vertical y $p$ la presión de inflado. Con más carga (o menos presión), la huella crece.

<div class="example">

**La huella del LC26 en una recta a 314 km/h.** La rueda trasera izquierda lleva 7616 N (casi 780 kg, con la carga aerodinámica). Con una presión de 1,5 bar (150 000 Pa):

$$A = \\frac{7616}{150\\,000} = 0{,}051\\ \\text{m}^2 = 510\\ \\text{cm}^2$$

Unos 17 × 30 cm. En el vértice de la T3 (61 km/h), la rueda delantera izquierda lleva solo **269 N**: su huella es diminuta y casi no agarra (la curva es a izquierdas y esa rueda es la interior).

</div>

(En la realidad la carcasa del neumático también soporta parte de la carga, así que la fórmula es aproximada; pero la idea es correcta.)

## Cómo agarra la goma

La goma de un neumático de carreras agarra por dos mecanismos:

1. **Adhesión**: a escala molecular, la goma se "pega" al asfalto (fuerzas de Van der Waals). Funciona mejor en asfalto liso y limpio.
2. **Histéresis** (deformación): la goma se deforma al pasar sobre las rugosidades del asfalto y no recupera su forma enseguida; esa deformación "agarra" los relieves. Funciona mejor en asfalto rugoso.

Los dos dependen muchísimo de la **temperatura**: la goma de carreras es dura y resbaladiza fría, y blanda y pegajosa en su temperatura de trabajo. Por eso los neumáticos tienen una **ventana de temperatura** (semana 10).

## Por qué un F1 no usa neumáticos estrechos

Recuerda $F = \\mu N$: en la teoría simple, el agarre no depende del área. ¿Por qué entonces los F1 llevan neumáticos tan anchos?

- La goma blanda de carreras **no cumple** bien esa ley: con más área, la misma carga se reparte y cada trozo de goma trabaja menos, se calienta menos y se desgasta menos. Y el μ de la goma baja cuando se aprieta mucho (sensibilidad a la carga, sesión 5).
- Más área = más calor repartido = la goma se mantiene en su ventana.
- Más área = menos desgaste por unidad de superficie.

## Lo que mide la telemetría de los neumáticos

En nuestro laboratorio, por cada rueda:

| Canal | Qué es | Sesión |
|---|---|---|
| tyreLoad | Carga vertical $F_z$ (N) | Hoy y sesión 5 |
| slipAngle | Ángulo de deriva α (°) | Sesión 2 |
| slipRatio | Deslizamiento longitudinal κ | Sesión 3 |
| tyreTemp | Temperatura (°C) | Semana 10 |

Y el estado del neumático (desgaste, presión) lo verás en las tandas largas de la semana 10.
`,
      video: {
        query: "how racing tyres work contact patch grip explained",
        why: "Busca un vídeo que explique cómo agarra un neumático de carreras: adhesión, deformación y temperatura.",
        watch: ["El tamaño de la huella de contacto.", "La diferencia entre adhesión e histéresis.", "Por qué la goma de carreras necesita estar caliente."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1** y mira solo la vuelta **A**. Pulsa el grupo **Neumáticos** del visor.",
          "Mira la gráfica de **Carga** (delante y detrás): ¿cuándo es máxima? ¿Cuándo es mínima?",
          "Busca la carga en la recta de 314 km/h (hacia 2120 m) y en el vértice de la T3 (1319 m).",
          "Calcula la huella de contacto en los dos puntos con la fórmula $A = F_z / p$ (usa 1,5 bar). ¿Cuántas veces más grande es en la recta?",
        ],
      },
      checks: [
        { q: "Con una carga de 7616 N y 1,5 bar (150 000 Pa), ¿cuánto mide la huella?", kind: "number", answer: 508, tol: 10, unit: "cm²", why: "7616 / 150 000 = 0,0508 m² = 508 cm²." },
        { q: "En el vértice de la T3, ¿qué carga tiene la rueda delantera izquierda (la interior)?", kind: "number", answer: 270, tol: 150, unit: "N", why: "Unos 270 N: casi se levanta. La curva es a izquierdas y el peso se va a las ruedas de la derecha." },
        { q: "¿Por qué la carga de las ruedas es mucho mayor en la recta a 314 km/h que en el vértice de la T3?", kind: "choice", options: ["Por la carga aerodinámica, que crece con v²", "Por los frenos", "Por la temperatura", "Por la marcha"], answer: 0, why: "A 314 km/h hay unos 14 000 N de carga aerodinámica; a 61 km/h, casi nada." },
      ],
      quiz: [
        { q: "La huella de contacto de un F1 es del tamaño de...", options: ["Una moneda", "Una mano abierta", "Un folio A3", "Una puerta"], answer: 1, why: "Unos 15 × 30 cm." },
        { q: "Área de la huella aproximada:", options: ["F_z · p", "F_z / p", "p / F_z", "μ · F_z"], answer: 1, why: "Más carga o menos presión, más huella." },
        { q: "Los dos mecanismos de agarre de la goma son...", options: ["Adhesión e histéresis", "Fricción y frenos", "Aerodinámica y masa", "Presión y color"], answer: 0, why: "Pegarse y deformarse." },
        { q: "¿Por qué los F1 llevan neumáticos anchos?", options: ["Por estética", "Para repartir carga y calor, y desgastar menos", "Por el reglamento solo", "No los llevan"], answer: 1, why: "La goma blanda no cumple bien F = μN." },
      ],
      cards: [
        { front: "Huella de contacto", back: "La parte del neumático que toca el suelo. A ≈ F_z / p. En un F1, del tamaño de una mano." },
        { front: "Adhesión e histéresis", back: "Adhesión: la goma se pega al asfalto. Histéresis: se deforma sobre las rugosidades y las «agarra»." },
        { front: "Canales de neumático del laboratorio", back: "tyreLoad (N), slipAngle (°), slipRatio, tyreTemp (°C), por rueda." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w09-s2",
      title: "Ángulo de deriva",
      concept: `
Cuando un coche gira, sus ruedas **no van exactamente hacia donde apuntan**. Siempre hay un pequeño ángulo entre la dirección de la rueda y su trayectoria real. Ese ángulo, el **ángulo de deriva** (*slip angle*), es lo que genera la fuerza lateral. Es el concepto más importante de la dinámica del vehículo.

## Qué es

${FIG_DERIVA}

$$\\alpha = \\arctan\\left(\\frac{v_y}{v_x}\\right)$$

donde $v_x$ y $v_y$ son las velocidades longitudinal y lateral **de la rueda**, en los ejes de la propia rueda.

¿Por qué aparece? Porque la goma es elástica. Cuando giras el volante, la parte delantera de la huella apunta hacia la curva, pero la goma que ya está pegada al asfalto se queda atrás un instante. La huella se **retuerce**, y esa torsión es una fuerza: la **fuerza lateral** que hace girar el coche.

> Sin ángulo de deriva no hay fuerza lateral. Un neumático rígido no podría girar.

## Valores típicos

| Neumático | Ángulo de deriva del máximo agarre |
|---|---|
| Coche de calle | 6 - 10° |
| Neumático de carreras | 4 - 8° |
| F1 delantero (LC26, en la telemetría) | hasta ~7,6° |

En la referencia del LC26:

- **Ruedas delanteras**: hasta **7,6°** (en curvas lentas, como la T3).
- **Ruedas traseras**: hasta **5,1°**.
- **En recta**: unos 0,1-0,2° (por la convergencia o *toe*, semana 12).

<div class="example">

**Deriva en tres curvas del LC26** (datos reales de la referencia):

| Punto | Velocidad | a_y | α delante | α detrás |
|---|---|---|---|---|
| T3, vértice | 61 km/h | 1,6 g | 7,1° / 6,9° | 3,1° / 3,2° |
| T5 | 230 km/h | 2,2 g | 1,9° / 1,8° | 1,5° / 1,1° |
| Curva de 3,35 g | 215 km/h | 3,35 g | 4,4° / 4,2° | 3,7° / 3,3° |

Fíjate: en la T5 la deriva es muy pequeña (1-2°). Recuerda que la T5 no va al límite de agarre (semana 3): **poca deriva = margen de agarre sin usar**.

</div>

## Deriva delante frente a detrás: el balance

Este es el puente hacia la semana 11. Si comparas la deriva de las ruedas delanteras con la de las traseras:

- **Delante > detrás**: las delanteras deslizan más. El coche tiende a ir recto: **subviraje**.
- **Detrás > delante**: las traseras deslizan más. El coche tiende a girar demasiado: **sobreviraje**.

En la T3 de la referencia: 7° delante frente a 3° detrás. El LC26 es **subvirador** en las curvas lentas. Es habitual en coches de carreras: un poco de subviraje es estable y seguro.

El visor del curso calcula el **balance de deriva** (deriva delantera − trasera). Lo usarás mucho.

## La rigidez a la deriva

En la zona lineal (ángulos pequeños), la fuerza es proporcional al ángulo:

$$F_y \\approx C_\\alpha \\cdot \\alpha$$

$C_\\alpha$ es la **rigidez a la deriva** (*cornering stiffness*), en N/°. Un neumático más rígido da más fuerza con menos ángulo: responde más rápido al volante. La rigidez depende de la carga, la presión, la temperatura y la construcción del neumático.
`,
      video: {
        query: "tire slip angle explained cornering force",
        why: "Uno de los vídeos de ingeniería del automóvil más útiles. Busca uno con animación de la huella retorciéndose.",
        watch: ["Por qué la rueda no va exactamente hacia donde apunta.", "Cómo se genera la fuerza lateral con la deformación de la huella.", "Qué pasa cuando el ángulo es demasiado grande."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1**, vuelta **A**, grupo **Neumáticos**. Mira las gráficas de **Ángulo de deriva** (delante y detrás).",
          "Busca el máximo de deriva delantera de la vuelta. ¿En qué curva está?",
          "Mira la deriva en la T5 (2500-2790 m) y en la zona de curvas enlazadas (3600-3800 m).",
          "En el grupo **Balance y aero**, mira el **balance de deriva**. ¿Es positivo (subviraje) en las curvas lentas?",
        ],
      },
      checks: [
        { q: "¿Cuál es la deriva máxima de las ruedas delanteras en la vuelta A?", kind: "number", answer: 7.6, tol: 0.5, unit: "°", why: "Unos 7,6°, en las curvas lentas." },
        { q: "¿Y la de las traseras?", kind: "number", answer: 5.1, tol: 0.5, unit: "°", why: "Unos 5,1°." },
        { q: "En el vértice de la T3, delante hay ~7° y detrás ~3°. El coche...", kind: "choice", options: ["Subvira", "Sobrevira", "Es neutro"], answer: 0, why: "Las delanteras deslizan más: subviraje." },
        { q: "En la T5 la deriva es de solo 1-2°. ¿Qué indica?", kind: "choice", options: ["Que va al límite", "Que hay margen de agarre sin usar", "Que el neumático está roto", "Nada"], answer: 1, why: "Poca deriva = lejos del pico de la curva del neumático." },
      ],
      quiz: [
        { q: "El ángulo de deriva es...", options: ["El ángulo del volante", "La diferencia entre hacia dónde apunta la rueda y hacia dónde va", "La inclinación de la rueda", "La convergencia"], answer: 1, why: "α = arctan(v_y/v_x)." },
        { q: "Sin ángulo de deriva...", options: ["El coche gira mejor", "No hay fuerza lateral", "Hay más agarre", "Se frena"], answer: 1, why: "La fuerza sale de la deformación de la huella." },
        { q: "Deriva delantera mayor que trasera:", options: ["Sobreviraje", "Subviraje", "Neutro", "Bloqueo"], answer: 1, why: "El morro desliza más." },
        { q: "En la zona lineal, F_y ≈", options: ["C_α · α", "μ · N", "m · g", "α²"], answer: 0, why: "Rigidez a la deriva por ángulo." },
      ],
      cards: [
        { front: "Ángulo de deriva", back: "α = arctan(v_y / v_x): diferencia entre la dirección de la rueda y su trayectoria. Sin deriva no hay fuerza lateral." },
        { front: "Deriva máxima del LC26 en RISE", back: "Delante ~7,6°, detrás ~5,1° (curvas lentas)." },
        { front: "Balance por deriva", back: "Delante > detrás = subviraje. Detrás > delante = sobreviraje." },
        { front: "Rigidez a la deriva", back: "F_y ≈ C_α · α en la zona lineal (N/°)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w09-s3",
      title: "Slip ratio",
      concept: `
El ángulo de deriva es al giro lo que el **slip ratio** es a frenar y acelerar. Ya lo viste de pasada en la semana 6. Hoy lo estudias a fondo, porque es lo que te dice si una rueda **bloquea** al frenar o **patina** al acelerar.

## La definición

$$\\kappa = \\frac{\\omega\\, r - v}{v}$$

- $\\omega r$: la velocidad de la superficie del neumático (lo rápido que gira, por su radio).
- $v$: la velocidad a la que avanza la rueda.

| κ | Qué pasa |
|---|---|
| 0 | La rueda rueda libre: ni frena ni empuja |
| −0,05 a −0,15 | Frenando en la zona de máximo agarre |
| −1 | **Rueda bloqueada** (no gira y el coche avanza) |
| +0,05 a +0,15 | Traccionando en la zona de máximo agarre |
| > +0,2 | **Patina**: gira mucho más rápido de lo que avanza |

Igual que con la deriva, la fuerza longitudinal crece con el slip ratio hasta un **pico** y después cae. Una rueda bloqueada ($\\kappa = -1$) frena **menos** que una en su pico, y además **no puede girar** (todo su agarre se va en deslizar).

## Por qué una rueda bloqueada es tan mala

1. **Frena menos**: está pasada del pico.
2. **No gira**: el coche va recto aunque gire el volante (si bloquean las delanteras).
3. **Planos**: la goma se desgasta en un solo punto y aparece un **plano** (*flat spot*). La rueda vibra el resto de la tanda y el piloto pierde confianza (y a veces hay que cambiarla).

Por eso el ABS existe en los coches de calle. En F1 está prohibido: el piloto tiene que dosificar.

## En la telemetría del LC26

| Situación | Rueda | κ |
|---|---|---|
| Frenada de la T4 (−4 g) | Delanteras | −0,04 |
| | Traseras | −0,02 |
| Peor frenada de la vuelta (T3, 1289 m) | Delantera izquierda | −0,07 |
| Salida de la T3 | Traseras | +0,06 / +0,07 |
| Recta a 240 km/h | Traseras | +0,02 |

Ningún bloqueo y ningún patinazo: la referencia es limpia.

## Un pico curioso: la rueda interior

Hay un valor que llama la atención: la **trasera izquierda** llega a **κ = 0,5** en el vértice de la T14 (4994 m), ¡con el gas a cero! ¿Cómo puede patinar sin gas?

Porque en el vértice de una curva lenta a izquierdas, la rueda trasera izquierda es la **interior**, y casi se queda **sin carga** (todo el peso va a la exterior). Con casi nada de carga, cualquier pequeño par (del diferencial, del motor al ralentí, del freno motor) la hace girar libre. No es un problema de pilotaje: es la **transferencia de carga** (sesión 5) dejándola en el aire.

> Lección de ingeniero: antes de alarmarte por un pico en un canal, mira el contexto (carga, gas, freno, curva).

<div class="example">

**Calcular un slip ratio.** Una rueda de 0,36 m de radio gira a 240 rad/s mientras el coche va a 80 km/h (22,2 m/s):

$$\\kappa = \\frac{240 \\times 0{,}36 - 22{,}2}{22{,}2} = \\frac{86{,}4 - 22{,}2}{22{,}2} = 2{,}9$$

¡Está patinando muchísimo! (Es lo que pasa en una salida de parado con demasiado gas.)

</div>
`,
      video: {
        query: "tire slip ratio explained braking lock up traction",
        why: "Busca un vídeo que explique el slip ratio y la curva de fuerza longitudinal del neumático.",
        watch: ["Por qué el máximo de frenada está con un poco de deslizamiento, no con cero ni con la rueda bloqueada.", "Qué es un plano en el neumático (flat spot).", "Cómo dosifica el piloto para no bloquear."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1**, vuelta **A**, grupo **Neumáticos**. Mira el **Slip ratio** delante y detrás.",
          "Busca el valor más negativo delante (frenando) y en qué frenada está.",
          "Busca el valor más alto detrás. ¿Dónde está? Mira gas, freno y carga en ese punto.",
          "Compara el slip ratio delantero de A y B en la frenada de la T3: ¿bloquea B? ¿Frena más o menos que A?",
        ],
      },
      checks: [
        { q: "¿Cuál es el slip ratio delantero más negativo de la vuelta A?", kind: "number", answer: -0.07, tol: 0.02, unit: "", why: "Unos −0,07, en la frenada de la T3 (hacia 1289 m): frenada fuerte sin bloquear." },
        { q: "El slip ratio trasero llega a 0,5 en el vértice de la T14 con el gas a cero. ¿Por qué?", kind: "choice", options: ["El piloto acelera de más", "La rueda interior se queda casi sin carga y gira libre", "Avería", "Lluvia"], answer: 1, why: "Transferencia de carga: la interior casi se levanta." },
        { q: "Calcula κ: radio 0,36 m, ω = 70 rad/s, v = 24 m/s.", kind: "number", answer: 0.05, tol: 0.01, unit: "", why: "(25,2 − 24)/24 = 0,05: tracción en la zona buena." },
        { q: "Una rueda bloqueada tiene κ =", kind: "number", answer: -1, tol: 0, unit: "", why: "ω = 0 → κ = −v/v = −1." },
      ],
      quiz: [
        { q: "Slip ratio:", options: ["(ωr − v)/v", "v/ωr", "α/v", "μN"], answer: 0, why: "κ = (ωr − v)/v." },
        { q: "El máximo de frenada está con...", options: ["κ = 0", "κ ≈ −0,05 a −0,15", "κ = −1", "κ = +1"], answer: 1, why: "Un poco de deslizamiento." },
        { q: "¿Por qué una rueda bloqueada es mala?", options: ["Frena menos, no gira y hace planos", "Frena más", "Gasta menos", "No lo es"], answer: 0, why: "Tres problemas." },
        { q: "Ante un pico raro en un canal, lo primero es...", options: ["Cambiar el reglaje", "Mirar el contexto (carga, gas, freno, curva)", "Ignorarlo", "Reiniciar"], answer: 1, why: "Como la rueda interior de la T14." },
      ],
      cards: [
        { front: "Slip ratio", back: "κ = (ω·r − v)/v. Óptimo ≈ ±0,05-0,15. −1 = bloqueada. > 0,2 = patina." },
        { front: "Tres problemas de una rueda bloqueada", back: "Frena menos, no gira, y hace planos (flat spots)." },
        { front: "Rueda interior en curva lenta", back: "Casi sin carga: puede girar libre (κ alto) sin gas. Mirar siempre la carga." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w09-s4",
      title: "La curva del neumático (Pacejka)",
      concept: `
Ya sabes que la fuerza del neumático crece con el ángulo de deriva (o el slip ratio) hasta un pico y después cae. Hoy ves la fórmula que usan todos los simuladores profesionales para describir esa curva: la **fórmula mágica de Pacejka**.

## La fórmula mágica

Hans Pacejka, profesor de la Universidad de Delft, propuso en los años 80 una fórmula empírica que se ajusta a las medidas de casi cualquier neumático:

$$F(x) = D\\,\\sin\\Big(C\\,\\arctan\\big(Bx - E\\,(Bx - \\arctan(Bx))\\big)\\Big)$$

donde $x$ es el ángulo de deriva (para la fuerza lateral) o el slip ratio (para la longitudinal). Los cuatro coeficientes tienen un significado claro:

| Coeficiente | Nombre | Qué controla |
|---|---|---|
| **D** | Pico | La fuerza máxima: $D = \\mu F_z$ |
| **C** | Forma | Cuánto cae la curva tras el pico (~1,3 longitudinal, ~1,9 lateral) |
| **B** | Rigidez | La pendiente al principio |
| **E** | Curvatura | La forma de la zona del pico |

La rigidez a la deriva (la pendiente en el origen) es $C_\\alpha = B \\cdot C \\cdot D$.

${FIG_PACEJKA}

## Las tres zonas

1. **Lineal** (ángulo pequeño): la fuerza crece casi en proporción al ángulo. El coche responde de forma predecible.
2. **Pico** (zona de transición): máxima fuerza. Es donde quiere estar el piloto en cada curva al límite.
3. **Deslizamiento** (pasado el pico): la fuerza **cae**. El neumático desliza, se calienta y se desgasta. El coche se va.

Lo difícil de pilotar al límite es que el pico es **plano**: cerca del pico, un poco más de ángulo apenas da más fuerza, así que el piloto apenas lo nota... hasta que se pasa.

## Combinar las dos direcciones

Cuando el neumático frena y gira a la vez, las dos curvas interactúan: es el **círculo de fricción** de la semana 3, pero a nivel de neumático. Los modelos completos (como el de nuestro simulador) combinan la deriva y el slip ratio para calcular las dos fuerzas a la vez.

<div class="example">

**Calcula un punto de la curva.** Con B = 9, C = 1,9, D = 1 (normalizada) y E = 0,5, para α = 4° (0,0698 rad):

- $Bx = 0{,}628$
- $\\arctan(Bx) = 0{,}561$
- $Bx - E(Bx - \\arctan Bx) = 0{,}628 - 0{,}5 \\times 0{,}067 = 0{,}595$
- $C \\cdot \\arctan(0{,}595) = 1{,}9 \\times 0{,}537 = 1{,}020$
- $F = \\sin(1{,}020) = 0{,}852$

A 4° el neumático da el **85 %** de su fuerza máxima. Para sacar el 15 % que falta hay que llegar a unos 8°: el doble de ángulo para un poco más de fuerza.

</div>

## Por qué importa al ingeniero

- **Saber dónde está el pico** dice cuánto puede deslizar el neumático antes de perder agarre. En el LC26, las ruedas delanteras llegan hasta ~7,6°: cerca del pico.
- **El reglaje mueve la curva**: la presión, la caída (camber), la temperatura y la carga cambian B, C, D y E.
- **El simulador** (como el del laboratorio) usa curvas así para cada neumático. Lo que ves en la telemetría sale de ellas.
`,
      video: {
        query: "Pacejka magic formula tire model explained",
        why: "Busca una explicación de la fórmula mágica de Pacejka con gráficas de la curva.",
        watch: ["Qué significa cada coeficiente (B, C, D, E).", "La forma de la curva lateral y longitudinal.", "Cómo se ajusta a medidas reales de neumáticos."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Con calculadora (o en tu ordenador con Python), calcula la fórmula de Pacejka con B = 9, C = 1,9, D = 1, E = 0,5 para 2°, 4°, 8° y 14°.",
          "Dibuja los cuatro puntos en tus apuntes. ¿Dónde está el pico?",
          "Abre el **Caso 1**, vuelta A, grupo **Neumáticos**: busca momentos en los que la deriva delantera está cerca de 7-8° y mira la aceleración lateral en esos puntos.",
          "Piensa: si el piloto girara más el volante en el vértice de la T3, ¿ganaría mucha fuerza lateral?",
        ],
      },
      checks: [
        { q: "Con B = 9, C = 1,9, D = 1, E = 0,5, ¿cuánto vale F a 2°?", kind: "number", answer: 0.54, tol: 0.03, unit: "", hint: "x = 0,0349 rad; Bx = 0,314.", why: "≈ 0,54: el 54 % del máximo." },
        { q: "¿Y a 14°?", kind: "number", answer: 0.93, tol: 0.03, unit: "", why: "≈ 0,93: ya pasado el pico (1,0 hacia 8°), la fuerza empieza a caer." },
        { q: "El coeficiente D de Pacejka es...", kind: "choice", options: ["La rigidez", "El pico: μ·F_z", "La forma", "La curvatura"], answer: 1, why: "D = fuerza máxima." },
        { q: "¿Ganaría mucha fuerza lateral el piloto girando más en el vértice de la T3?", kind: "choice", options: ["Sí, mucha", "No: las delanteras ya están cerca del pico (~7°); más ángulo apenas da fuerza y luego cae"], answer: 1, why: "El pico es plano y cerca de él más ángulo no ayuda." },
      ],
      quiz: [
        { q: "La fórmula mágica de Pacejka describe...", options: ["El motor", "La fuerza del neumático frente a la deriva o el slip ratio", "La aerodinámica", "El combustible"], answer: 1, why: "Es el modelo de neumático estándar." },
        { q: "¿Qué pasa pasado el pico?", options: ["Más fuerza", "La fuerza cae y el neumático desliza", "Nada", "Se bloquea"], answer: 1, why: "Zona de deslizamiento." },
        { q: "Rigidez a la deriva en Pacejka:", options: ["B·C·D", "D/B", "E·C", "C²"], answer: 0, why: "La pendiente en el origen." },
        { q: "¿Por qué es difícil pilotar justo en el pico?", options: ["Porque el pico es plano y apenas se nota la diferencia hasta pasarse", "Porque es muy estrecho", "Por el ruido", "No lo es"], answer: 0, why: "El piloto no siente que está pasándose." },
      ],
      cards: [
        { front: "Fórmula mágica de Pacejka", back: "F = D · sin(C · arctan(Bx − E·(Bx − arctan Bx)))" },
        { front: "Coeficientes de Pacejka", back: "D: pico (μ·F_z). C: forma. B: rigidez. E: curvatura. C_α = B·C·D." },
        { front: "Las 3 zonas de la curva del neumático", back: "Lineal (predecible) → pico (máxima fuerza) → deslizamiento (la fuerza cae)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w09-s5",
      title: "Carga y transferencia de pesos",
      concept: `
La última pieza del neumático: la **carga**. Ya viste que al frenar el peso pasa delante y al acelerar atrás. En las curvas pasa lo mismo de lado: el peso se va a las ruedas **exteriores**. Y como el agarre de la goma **no crece en proporción** a la carga, esa transferencia **reduce el agarre total**. Es una de las claves del reglaje mecánico (semana 12).

## Transferencia lateral

En una curva, la aceleración lateral empuja el centro de gravedad hacia fuera. La carga que pasa de las ruedas interiores a las exteriores es:

$$\\Delta F_z = \\frac{m\\, a_y\\, h}{t}$$

donde $h$ es la altura del centro de gravedad y $t$ la **vía** (la distancia entre las ruedas izquierda y derecha; en el LC26, 1,55 m delante y 1,48 m detrás).

Para reducirla: **centro de gravedad bajo** (por eso los F1 van tan pegados al suelo) y **vía ancha**.

<div class="example">

**La transferencia del LC26, medida** (datos reales de la referencia):

| Punto | a_y | FL | FR | RL | RR |
|---|---|---|---|---|---|
| Recta, 314 km/h | 0 | 6110 | 6149 | 7616 | 7659 |
| T3, vértice (izquierdas) | −1,6 g | **269** | 2970 | 1140 | 2730 |
| Curva de 3,35 g (derechas) | +3,35 g | 6298 | **1432** | 6589 | 2103 |

En el vértice de la T3, la rueda delantera izquierda casi se levanta: de ~3200 N que tendría parada (con la poca carga aerodinámica que hay a 61 km/h) baja a **269 N**.

</div>

## La sensibilidad a la carga: por qué la transferencia cuesta agarre

Si el μ de la goma fuera constante, la transferencia no importaría: lo que pierde la rueda interior lo gana la exterior. Pero en la realidad, **μ baja cuando la carga sube** (sensibilidad a la carga, *load sensitivity*). Un modelo sencillo:

$$\\mu(F_z) = \\mu_0 - k\\, F_z$$

<div class="example">

**El efecto con números.** Dos ruedas con 4000 N cada una, $\\mu_0 = 1{,}8$ y $k = 0{,}0001$ /N:

- Sin transferencia: $\\mu = 1{,}8 - 0{,}4 = 1{,}4$ en cada una. Fuerza total = $2 \\times 1{,}4 \\times 4000 = 11\\,200$ N.
- Con 2000 N de transferencia (6000 y 2000 N): $\\mu_{ext} = 1{,}2$, $\\mu_{int} = 1{,}6$. Fuerza total = $1{,}2 \\times 6000 + 1{,}6 \\times 2000 = 10\\,400$ N.

**Un 7 % menos de agarre** con la misma carga total, solo por repartirla peor.

</div>

## La herramienta del ingeniero: repartir la transferencia

La transferencia **total** de un coche depende solo de $m$, $a_y$, $h$ y la vía. Pero **cómo se reparte entre el eje delantero y el trasero** lo decide el ingeniero con los **muelles** y las **barras estabilizadoras**:

- El eje **más rígido** (barra o muelles más duros) se lleva **más transferencia**.
- El eje con más transferencia **pierde más agarre** (por la sensibilidad a la carga).

Por tanto:

| Cambio | Más transferencia en... | Efecto |
|---|---|---|
| Barra delantera más dura | El eje delantero | Pierde agarre delante → **más subviraje** |
| Barra trasera más dura | El eje trasero | Pierde agarre detrás → **más sobreviraje** (o menos subviraje) |

Es la base del reglaje mecánico: lo practicarás con el **ingeniero de mecánica** en la semana 12.

## Resumen del bloque de neumáticos I

1. **Huella**: $A \\approx F_z/p$. Adhesión e histéresis.
2. **Deriva**: $\\alpha$. Sin deriva no hay fuerza lateral. Delante > detrás = subviraje.
3. **Slip ratio**: $\\kappa$. Óptimo ±0,05-0,15. −1 bloqueo.
4. **Pacejka**: pico, zona lineal y deslizamiento.
5. **Carga**: transferencia $m a h / t$; μ baja con la carga; el reparto se ajusta con barras y muelles.
`,
      video: {
        query: "lateral load transfer explained anti roll bar understeer oversteer",
        why: "Busca un vídeo que explique la transferencia lateral de carga y cómo las barras estabilizadoras cambian el balance.",
        watch: ["Por qué el peso se va a las ruedas exteriores.", "Qué es la sensibilidad a la carga.", "Por qué una barra delantera más dura da más subviraje."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1**, vuelta **A**, grupo **Neumáticos**: mira la gráfica de **Carga**.",
          "Haz zoom en el vértice de la T3 (1300-1340 m): compara la carga delantera y trasera.",
          "Calcula la transferencia lateral con la fórmula: m = 800 kg, a_y = 1,6 g, h = 0,3 m, t = 1,5 m.",
          "Repite el ejemplo de la sensibilidad a la carga con 3000 N de transferencia en vez de 2000 N.",
        ],
      },
      checks: [
        { q: "Transferencia lateral con m = 800 kg, a_y = 1,6 g, h = 0,3 m, t = 1,5 m:", kind: "number", answer: 2511, tol: 60, unit: "N", why: "800 × 15,7 × 0,3 / 1,5 = 2511 N." },
        { q: "Con 3000 N de transferencia (7000 y 1000 N), μ₀ = 1,8 y k = 0,0001, ¿cuál es la fuerza total?", kind: "number", answer: 9400, tol: 100, unit: "N", why: "μ_ext = 1,8 − 0,7 = 1,1 → 7700 N; μ_int = 1,8 − 0,1 = 1,7 → 1700 N. Total 9400 N: un 16 % menos que sin transferencia (11 200 N)." },
        { q: "Si endureces la barra trasera, el coche tiende a...", kind: "choice", options: ["Más subviraje", "Más sobreviraje (o menos subviraje)", "Nada"], answer: 1, why: "El eje trasero se lleva más transferencia y pierde agarre." },
        { q: "¿Qué rueda casi se levanta en el vértice de la T3?", kind: "choice", options: ["Delantera izquierda", "Delantera derecha", "Trasera derecha"], answer: 0, why: "La delantera interior (curva a izquierdas): ~270 N." },
      ],
      quiz: [
        { q: "Transferencia lateral de carga:", options: ["m·a_y·h/t", "m·g", "a_y/h", "t/h"], answer: 0, why: "ΔFz = m·a_y·h/t." },
        { q: "Para reducir la transferencia...", options: ["CdG alto y vía estrecha", "CdG bajo y vía ancha", "Más masa", "Más potencia"], answer: 1, why: "h pequeño, t grande." },
        { q: "¿Por qué la transferencia reduce el agarre total?", options: ["No lo reduce", "Porque μ baja con la carga (sensibilidad a la carga)", "Por la aerodinámica", "Por el motor"], answer: 1, why: "La exterior gana menos de lo que pierde la interior." },
        { q: "El eje más rígido...", options: ["Se lleva menos transferencia", "Se lleva más transferencia y pierde más agarre", "No cambia", "Gana agarre"], answer: 1, why: "Base del reglaje mecánico." },
      ],
      cards: [
        { front: "Transferencia lateral", back: "ΔFz = m · a_y · h / t (h: altura del CdG, t: vía)." },
        { front: "Sensibilidad a la carga", back: "μ baja cuando sube la carga: repartir la carga desigual reduce el agarre total." },
        { front: "Barras y balance", back: "Barra delantera más dura → más subviraje. Barra trasera más dura → más sobreviraje." },
        { front: "Vía del LC26", back: "1,55 m delante, 1,48 m detrás. Batalla 3,4 m." },
      ],
    },
  ],
  test: [
    { q: "Área de la huella:", options: ["F_z·p", "F_z/p", "p/F_z", "μF_z"], answer: 1, why: "Más carga o menos presión, más huella." },
    { q: "Sin ángulo de deriva...", options: ["Más agarre", "No hay fuerza lateral", "Más velocidad", "Bloqueo"], answer: 1, why: "La fuerza sale de la deformación." },
    { q: "Deriva delantera > trasera:", options: ["Subviraje", "Sobreviraje", "Neutro", "Bloqueo"], answer: 0, why: "El morro desliza más." },
    { q: "Rueda bloqueada: κ =", options: ["0", "1", "−1", "0,1"], answer: 2, why: "ω = 0." },
    { q: "Máxima frenada con κ ≈", options: ["0", "−0,05 a −0,15", "−1", "+1"], answer: 1, why: "Un poco de deslizamiento." },
    { q: "D en Pacejka es...", options: ["La rigidez", "El pico μ·F_z", "La forma", "La curvatura"], answer: 1, why: "La fuerza máxima." },
    { q: "Pasado el pico de la curva del neumático...", options: ["Más fuerza", "La fuerza cae", "Igual", "Bloqueo"], answer: 1, why: "Deslizamiento." },
    { q: "Transferencia lateral:", options: ["m·a_y·h/t", "m·g·t", "h/t", "a_y"], answer: 0, why: "ΔFz = m·a_y·h/t." },
    { q: "¿Por qué la transferencia reduce el agarre total?", options: ["Sensibilidad a la carga", "Aerodinámica", "Motor", "No lo reduce"], answer: 0, why: "μ baja con la carga." },
    { q: "Barra delantera más dura:", options: ["Más sobreviraje", "Más subviraje", "Nada", "Más potencia"], answer: 1, why: "El eje delantero se lleva más transferencia." },
  ],
};

export default content;
