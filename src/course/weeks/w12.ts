import type { WeekContent } from "../types";
import { FIG_DIFF_T14 } from "../figs2";

/** Experimentos reales del laboratorio (24 dic 2026): una vuelta del autopiloto en RISE por cambio, con el resto de serie */
const RESULTS: [string, string, string, string][] = [
  // cambio, vuelta (s), subviraje medio en curva (%), reparto de rigidez al balanceo delante (modelo, %)
  ["Base", "94,552", "5,7", "58,5"],
  ["Barra delantera −50 %", "94,510", "4,8", "55,4"],
  ["Barra delantera +50 %", "94,590", "6,0", "61,3"],
  ["Barra trasera −50 %", "94,532", "5,8", "59,8"],
  ["Barra trasera +50 %", "94,552", "5,3", "57,4"],
  ["Muelle delantero −30 %", "94,514", "4,8", "52,2"],
  ["Muelle delantero +30 %", "94,592", "5,9", "—"],
  ["Muelle trasero −30 %", "94,470", "5,8", "66,0"],
  ["Muelle trasero +30 %", "94,590", "5,0", "52,6"],
];
const TABLE = `| Cambio | Vuelta (s) | Subviraje medio en curva (%) | Rigidez al balanceo delante (%) |\n|---|---|---|---|\n${RESULTS.map((r) => `| ${r.join(" | ")} |`).join("\n")}`;

const FIG_LLTD = `<figure><svg viewBox="0 0 640 200" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<text x="160" y="20" fill="#e8e9ec" text-anchor="middle">Coche visto desde atrás, en una curva a izquierdas</text>
<rect x="70" y="70" width="180" height="50" rx="8" fill="#2a2d35" stroke="#9a9ca5"/>
<circle cx="90" cy="140" r="18" fill="#1b1d22" stroke="#9a9ca5"/><circle cx="230" cy="140" r="18" fill="#1b1d22" stroke="#9a9ca5"/>
<line x1="70" y1="160" x2="250" y2="160" stroke="#6d7079"/>
<path d="M160,95 L290,95" stroke="#e76624" stroke-width="2.5" marker-end="url(#m12)"/><text x="295" y="99" fill="#e76624">fuerza centrífuga m·a_y</text>
<path d="M230,180 L230,195" stroke="#c8f31d" stroke-width="3"/><text x="240" y="192" fill="#c8f31d" font-size="11">+ΔF (exterior)</text>
<path d="M90,180 L90,195" stroke="#338ced" stroke-width="3"/><text x="10" y="192" fill="#338ced" font-size="11">−ΔF (interior)</text>
<circle cx="160" cy="95" r="4" fill="#e8e9ec"/><text x="150" y="60" fill="#9a9ca5" font-size="11">centro de gravedad (altura h)</text>
<defs><marker id="m12" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#e76624"/></marker></defs>
<text x="440" y="130" fill="#9a9ca5" font-size="11" text-anchor="middle">La transferencia total la fijan m, a_y, h y la vía.</text>
<text x="440" y="148" fill="#9a9ca5" font-size="11" text-anchor="middle">Las barras y los muelles solo deciden</text>
<text x="440" y="166" fill="#e8e9ec" font-size="11" text-anchor="middle">qué eje se queda con más parte.</text>
</svg><figcaption>Transferencia lateral de carga: en curva, la rueda exterior gana carga y la interior la pierde.</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w12-s1",
      title: "Suspensión: muelles y barras",
      concept: `
Esta semana eres **ingeniero de mecánica**. No vas a diseñar piezas: vas a entender qué hace cada mando del reglaje, a predecir su efecto con física sencilla y a comprobarlo con datos. Es lo que hace un ingeniero de pista o de rendimiento en cada sesión.

## Para qué sirve la suspensión

1. **Mantener las ruedas en el suelo** con la carga lo más constante posible (sobre baches y pianos).
2. **Controlar la plataforma**: que el coche no cabecee ni se incline demasiado, sobre todo en un coche con efecto suelo (semana 15), donde unos milímetros de altura cambian mucho la carga.
3. **Repartir la transferencia de carga** entre los dos ejes: esto decide el **balance**.

## El muelle y la frecuencia

Cada esquina del coche es una masa sobre un muelle. Su frecuencia natural:

$$f = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}}$$

<div class="example">

**El LC26.** Rigidez del muelle en la rueda: 200 kN/m delante y 185 kN/m detrás. Masa suspendida por esquina: unos 169 kg delante y 203 kg detrás (800 kg con piloto, 45,4 % delante, menos las masas no suspendidas).

$$f_{\\text{del}} = \\frac{1}{2\\pi}\\sqrt{\\frac{200\\,000}{169}} = 5{,}5\\ \\text{Hz} \\qquad f_{\\text{tras}} = \\frac{1}{2\\pi}\\sqrt{\\frac{185\\,000}{203}} = 4{,}8\\ \\text{Hz}$$

Un coche de calle va a 1-1,5 Hz; un coche de carreras con mucha carga aerodinámica, a 4-7 Hz o más. Muy rígido para que la aerodinámica trabaje a una altura constante.

</div>

## La barra estabilizadora

La **barra estabilizadora** (*anti-roll bar*) une las ruedas izquierda y derecha de un eje. Cuando el coche se inclina en curva, la barra se retuerce y resiste. **No hace nada si las dos ruedas suben a la vez** (frenada, baches iguales): solo actúa en balanceo.

## La transferencia lateral de carga

${FIG_LLTD}

En curva, la carga pasa de las ruedas interiores a las exteriores. La transferencia **total** no depende del reglaje:

$$\\Delta F_{\\text{total}} = \\frac{m\\, a_y\\, h}{t}$$

Pero **cómo se reparte entre los ejes** sí: el eje más rígido al balanceo se lleva más transferencia. La parte del eje delantero es aproximadamente:

$$\\text{reparto}_{\\text{del}} \\approx \\frac{K_{\\phi,\\text{del}}}{K_{\\phi,\\text{del}} + K_{\\phi,\\text{tras}}} \\qquad K_{\\phi} \\propto (k_{\\text{muelle}} + k_{\\text{barra}})\\, t^2$$

## Y por qué eso cambia el balance

Por la **sensibilidad a la carga** (semana 9): un neumático con el doble de carga **no** da el doble de fuerza. Si un eje tiene más transferencia, sus dos ruedas juntas dan **menos** agarre lateral.

> **Regla de oro**: rigidizar un eje le quita agarre a ese eje.
> - Más rígido delante (barra o muelle) → más subviraje.
> - Más rígido detrás → menos subviraje (más sobreviraje).

## Los experimentos del laboratorio

${TABLE}

La rigidez al balanceo delante sale de un modelo simplificado ($k_{\\text{barra}}$ = 64 kN/m delante y 20 kN/m detrás; vías 1,55 y 1,48 m). **Todos los cambios siguen la regla de oro**: cuanto más reparto delante, más subviraje medio.

<div class="example">

**La sorpresa: el muelle trasero −30 %.** Pone más reparto delante (66 %) y sube un poco el subviraje, pero es **el cambio más rápido** (−0,082 s). ¿Por qué? Un muelle trasero blando deja que las traseras "se agarren" mejor al acelerar: más **tracción** a la salida de las curvas lentas (la velocidad mínima de la T4 sube de 84,5 a 85,5 km/h) y menos sobreviraje de tracción (el pico máximo baja del 35 % al 21 %). En RISE, con tantas salidas lentas, la tracción manda.

**La lección**: el balance en el vértice no lo es todo. Un buen reglaje mira las tres fases.

</div>
`,
      video: {
        query: "anti roll bar springs load transfer understeer explained race car",
        why: "Busca un vídeo que explique cómo las barras estabilizadoras y los muelles reparten la transferencia de carga (por ejemplo, de Driver61 o de un canal de ingeniería de competición).",
        watch: ["Por qué la transferencia total no cambia con las barras.", "La sensibilidad a la carga: por qué el eje más rígido pierde agarre.", "Qué hace un muelle blando en tracción."],
      },
      practice: {
        kind: "mech",
        steps: [
          "Abre la pestaña **Ingeniero de mecánica** y lanza la vuelta **base** (todo a 0).",
          "Lanza una vuelta con la **barra delantera +50 %** y otra con la **barra delantera −50 %**.",
          "Compara las tres en el visor: subviraje en el vértice de la T3 y la T4, y el tiempo de vuelta.",
          "Lanza una vuelta con el **muelle trasero −30 %** y comprueba la velocidad mínima de la T4 y el sobreviraje de la salida.",
        ],
      },
      checks: [
        { q: "Frecuencia de una esquina con k = 140 000 N/m y m = 169 kg:", kind: "number", answer: 4.6, tol: 0.15, unit: "Hz", why: "(1/2π)·√(140 000/169) = 4,6 Hz." },
        { q: "Barra delantera más rígida: ¿qué pasa con el balance?", kind: "choice", options: ["Menos subviraje", "Más subviraje", "Nada"], answer: 1, why: "El eje rígido se lleva más transferencia y pierde agarre: 5,7 → 6,0 %." },
        { q: "¿Qué cambio de suspensión gana más tiempo en RISE?", kind: "choice", options: ["Barra delantera −50 %", "Muelle delantero −30 %", "Muelle trasero −30 %", "Barra trasera +50 %"], answer: 2, why: "−0,082 s, por tracción." },
        { q: "Con el muelle trasero −30 %, ¿cuánto sube la velocidad mínima en la T4?", kind: "number", answer: 1.0, tol: 0.3, unit: "km/h", why: "84,5 → 85,5 km/h." },
      ],
      quiz: [
        { q: "La barra estabilizadora actúa...", options: ["En frenada", "Solo en balanceo (inclinación lateral)", "En recta", "Siempre igual"], answer: 1, why: "Une izquierda y derecha." },
        { q: "La transferencia lateral total depende de...", options: ["Las barras", "m, a_y, h y la vía", "El alerón", "Los muelles"], answer: 1, why: "ΔF = m a_y h / t." },
        { q: "Rigidizar un eje...", options: ["Le da agarre", "Le quita agarre a ese eje", "No cambia nada", "Lo bloquea"], answer: 1, why: "Sensibilidad a la carga." },
        { q: "Un coche de carreras con mucha carga va a una frecuencia de...", options: ["1 Hz", "4-7 Hz o más", "50 Hz", "0,1 Hz"], answer: 1, why: "Plataforma rígida para la aero." },
      ],
      cards: [
        { front: "Frecuencia de suspensión", back: "f = (1/2π)·√(k/m). LC26: 5,5 Hz delante, 4,8 Hz detrás." },
        { front: "Regla de oro de las barras y muelles", back: "Rigidizar un eje le quita agarre a ese eje. Más rígido delante → más subviraje." },
        { front: "Transferencia lateral total", back: "ΔF = m·a_y·h / t. El reglaje solo decide el reparto entre ejes." },
        { front: "Muelle trasero −30 % en el LC26", back: "El más rápido (−0,082 s): más tracción en salidas lentas, aunque suba algo el subviraje." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w12-s2",
      title: "Reparto de frenada",
      concept: `
El **reparto de frenada** (*brake bias*) es el porcentaje de la fuerza de frenada que va al eje delantero. Los pilotos de F1 lo cambian **varias veces por vuelta** con un mando del volante. Es uno de los ajustes más finos y más usados.

## El reparto ideal

Al frenar, la carga se transfiere hacia delante (semana 4):

$$\\Delta F_z = \\frac{m\\, a_x\\, h}{L}$$

Cada eje puede frenar como mucho $\\mu \\cdot F_z$ de ese eje. Para frenar lo máximo posible, los dos ejes tienen que llegar a su límite **a la vez**: el reparto ideal es igual a la **parte de la carga** que lleva el eje delantero durante la frenada.

$$\\text{reparto ideal}_{\\text{del}} = \\frac{F_{z,\\text{del}}}{F_{z,\\text{total}}}\\ \\text{(en frenada)}$$

En el LC26, la parte de carga delante pasa del **43 %** en recta al **53 %** en plena frenada (lo mediste en la semana 4).

- **Reparto más adelante** que el ideal: las delanteras se bloquean primero. Subviraje en la entrada, planos en los neumáticos delanteros, pero estable.
- **Reparto más atrás**: las traseras se bloquean primero. El coche gira mejor al entrar... hasta que la cola se va. Inestable.

## Por qué cambia en una vuelta

- **Velocidad**: a 300 km/h hay mucha carga aerodinámica (que se reparte de otra forma que el peso) y la deceleración es enorme.
- **Combustible**: al vaciarse el depósito, cambia el reparto de peso.
- **Curvas lentas frente a rápidas**: en una curva lenta, el piloto quiere más reparto atrás para que el coche gire.

El LC26 lleva **56 % delante** de serie, con una **migración** del 6 %: con el pedal a fondo el reparto se va más adelante, y al soltar el pedal (al entrar en la curva) vuelve atrás. Así el coche es estable en la frenada fuerte y gira mejor al soltar.

## La temperatura de los frenos

Los discos de carbono trabajan bien entre unos **400 y 1000 °C**. Por debajo, no frenan bien; muy por encima, se desgastan rápido. Los equipos los controlan con las **tomas de aire de freno** (*brake ducts*): más abiertas, más frío, pero más resistencia aerodinámica.

## Los experimentos del laboratorio

| Reparto delante | Vuelta (s) | Disco delantero máx. | Disco trasero máx. |
|---|---|---|---|
| 52 % | 94,554 | 558 °C | 148 °C |
| **56 % (serie)** | **94,552** | **593 °C** | **120 °C** |
| 60 % | 94,534 | 626 °C | 94 °C |
| 64 % | 94,506 | 657 °C | 73 °C |

Y con la toma de aire delantera al máximo (+3): disco delantero de 593 a **476 °C**, misma vuelta.

<div class="example">

**Lectura.** El tiempo apenas cambia (0,05 s entre 52 y 64 %): el coche lleva **ABS**, que evita los bloqueos aunque el reparto no sea ideal. Lo que sí cambia mucho son las **temperaturas**: con un 64 %, los traseros se quedan a 73 °C, demasiado fríos para un disco de carbono; los delanteros suben a 657 °C. En un coche sin ABS (como un F1 real), un reparto así bloquearía las delanteras en cada frenada fuerte. **En la vida real, el reparto se elige por estabilidad, bloqueos y temperaturas, no solo por el tiempo.**

</div>
`,
      video: {
        query: "F1 brake bias explained steering wheel brake migration",
        why: "Busca una explicación del reparto de frenada y de cómo lo cambian los pilotos de F1 durante la vuelta.",
        watch: ["Qué pasa si el reparto va muy adelante o muy atrás.", "Por qué los pilotos lo cambian curva a curva.", "Qué es la migración de frenada."],
      },
      practice: {
        kind: "mech",
        steps: [
          "Abre la pestaña **Ingeniero de mecánica**.",
          "Lanza vueltas con el **reparto de frenada** a **52 %** y a **64 %**.",
          "Compara con la base en el visor: grupo **Neumáticos**, temperatura de los discos delanteros en la T4 (la del trasero la tienes en la hoja de reglajes).",
          "Mira también el slip ratio delantero en la frenada de la T4: ¿se acerca más a un bloqueo con el 64 %?",
        ],
      },
      checks: [
        { q: "El LC26 lleva de serie un reparto delante de...", kind: "number", answer: 56, tol: 0, unit: "%", why: "56 % con migración del 6 %." },
        { q: "Si en plena frenada el eje delantero lleva el 53 % de la carga, el reparto ideal es...", kind: "number", answer: 53, tol: 1, unit: "%", why: "Igual a la parte de carga en frenada." },
        { q: "Con un 64 % delante, ¿a qué temperatura máxima llega el disco trasero?", kind: "number", answer: 73, tol: 5, unit: "°C", why: "73 °C: demasiado frío." },
        { q: "Reparto demasiado atrás en un coche sin ABS...", kind: "choice", options: ["Bloquea las delanteras", "Bloquea las traseras: inestable", "Nada"], answer: 1, why: "La cola se va." },
      ],
      quiz: [
        { q: "El reparto de frenada es...", options: ["La potencia del motor", "La parte de la frenada que va al eje delantero", "El ABS", "La presión"], answer: 1, why: "Brake bias." },
        { q: "El reparto ideal coincide con...", options: ["El 50 %", "La parte de carga del eje delantero durante la frenada", "El peso estático", "El 100 %"], answer: 1, why: "Ambos ejes al límite a la vez." },
        { q: "Las tomas de aire de freno más abiertas...", options: ["Calientan más", "Enfrían más pero dan más resistencia", "No cambian nada", "Bloquean"], answer: 1, why: "Compromiso con la aero." },
        { q: "¿Por qué cambia poco el tiempo con el reparto en el LC26?", options: ["Por el ABS", "Porque no frena", "Por el motor", "Por la aero"], answer: 0, why: "El ABS evita bloqueos." },
      ],
      cards: [
        { front: "Reparto ideal de frenada", back: "La parte de carga del eje delantero en plena frenada (LC26: ~53 %)." },
        { front: "Reparto adelante / atrás", back: "Adelante: bloqueo delantero, estable. Atrás: gira mejor, pero inestable." },
        { front: "Discos de carbono", back: "Trabajan a ~400-1000 °C. Se controlan con las tomas de aire." },
        { front: "LC26: reparto 52 → 64 %", back: "Vuelta casi igual (ABS); disco delantero 558 → 657 °C, trasero 148 → 73 °C." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w12-s3",
      title: "El diferencial",
      concept: `
En una curva, la rueda exterior recorre más distancia que la interior: tiene que girar **más rápido**. El **diferencial** es la pieza que lo permite. Pero dejarlo totalmente libre tiene un problema, y bloquearlo del todo tiene otro. Elegir el punto intermedio es uno de los ajustes con más efecto en el balance.

## Abierto, bloqueado y autoblocante

- **Abierto**: las ruedas giran a la velocidad que quieran, pero el par se reparte **igual** entre las dos. Si la rueda interior, descargada, patina, toda la potencia se va por ella. Malo para la tracción.
- **Bloqueado**: las dos ruedas giran igual, siempre. Máxima tracción, pero el coche no quiere girar: empuja recto (**subviraje**).
- **Autoblocante** (*LSD, limited-slip differential*): deja girar distinto hasta cierto par, y a partir de ahí se bloquea. Es lo que llevan los coches de carreras.

El par que puede transmitir el autoblocante de una rueda a la otra:

$$T_{\\text{bloqueo}} = T_{\\text{precarga}} + \\lambda \\cdot |T_{\\text{entrada}}|$$

donde $\\lambda$ es el **porcentaje de bloqueo**: 0 es abierto y 1 bloqueado del todo.

## Las tres fases del diferencial del LC26

Como en un F1 real, el LC26 lleva un diferencial **electrónico** con un bloqueo distinto en cada fase de la curva. El piloto lo ajusta en el volante, de 1 a 12:

| Fase | Cuándo actúa | Bloqueo (1 → 12) | Serie |
|---|---|---|---|
| **Entrada** | Frenando (más de 0,5 g) | 8 % → 74 % | 3 |
| **Medio** | Entre medias | proporcional a los otros dos | 5 |
| **Salida** | Acelerando o por encima de 250 km/h | 10 % → 60 % | 5 |

Efectos típicos:

- **Entrada más bloqueada**: el coche es más estable al frenar y al soltar el freno (las ruedas traseras no se desacoplan), pero gira algo peor.
- **Salida más bloqueada**: más tracción y menos patinaje de la rueda interior, pero tendencia a subvirar a la salida.

## El experimento: la T14

${FIG_DIFF_T14}

| Diferencial | Vuelta (s) | Velocidad mínima T14 | Patinaje máx. trasera interior | Pico de sobreviraje |
|---|---|---|---|---|
| Entrada 2 | 94,554 | 77,3 km/h | 0,50 | 49 % |
| **Serie (entrada 3, salida 5)** | **94,552** | **77,7 km/h** | **0,50** | **35 %** |
| **Entrada 11** | **94,446** | **78,9 km/h** | **0,10** | **30 %** |
| Salida 2 | 94,590 | 76,9 km/h | 0,50 | 54 % |
| Salida 11 | 94,532 | 78,7 km/h | 0,24 | 17 % |

<div class="example">

**Lectura.** En el vértice de la T14, la rueda trasera interior está casi en el aire (se descarga en la curva) y el piloto todavía no ha abierto gas. Con poco bloqueo de entrada, esa rueda gira libre (slip 0,5) y la trasera pierde estabilidad. Con la **entrada en 11**, las dos ruedas giran casi juntas: el coche es más estable, pasa 1,2 km/h más rápido y la vuelta mejora **0,106 s**. Es el mejor cambio mecánico que hemos encontrado. La salida bloqueada (11) también estabiliza (el pico de sobreviraje baja al 17 %), pero gana menos.

</div>
`,
      video: {
        query: "limited slip differential explained racing F1 differential entry mid exit",
        why: "Busca una explicación del diferencial autoblocante y del diferencial por fases de un F1 moderno.",
        watch: ["Por qué un diferencial abierto pierde tracción.", "Qué pasa con un diferencial bloqueado en curva.", "Cómo ajustan los pilotos de F1 el diferencial de entrada y de salida."],
      },
      practice: {
        kind: "mech",
        steps: [
          "Abre la pestaña **Ingeniero de mecánica**.",
          "Lanza una vuelta con el **diferencial de entrada en 11** y otra con el **de salida en 11**.",
          "En el visor, compara con la base el **slip ratio trasero** en el vértice de la T14 (hacia 4995 m) y el canal de **sobreviraje**.",
          "Mira también la velocidad mínima en la T14 y el tiempo de vuelta.",
        ],
      },
      checks: [
        { q: "¿Cuánto tiempo gana el diferencial de entrada en 11?", kind: "number", answer: 0.106, tol: 0.01, unit: "s", why: "94,552 → 94,446 s." },
        { q: "Patinaje máximo de la trasera interior en la T14 con el diferencial de entrada en 11:", kind: "number", answer: 0.1, tol: 0.05, unit: "", why: "Baja de 0,50 a 0,10." },
        { q: "Un diferencial totalmente bloqueado tiende a...", kind: "choice", options: ["Sobrevirar", "Subvirar: el coche empuja recto", "Nada"], answer: 1, why: "Las dos ruedas giran igual y el coche no quiere girar." },
        { q: "Con la salida en 2 (poco bloqueo), ¿qué le pasa al pico de sobreviraje?", kind: "choice", options: ["Baja", "Sube (de 35 % a 54 %)", "Igual"], answer: 1, why: "Más patinaje y menos estabilidad atrás." },
      ],
      quiz: [
        { q: "El diferencial permite que...", options: ["Las ruedas giren a distinta velocidad en curva", "El coche frene", "El motor gire", "Las ruedas se bloqueen"], answer: 0, why: "La exterior recorre más." },
        { q: "Un autoblocante transmite como mucho...", options: ["Todo el par", "T_precarga + λ·|T_entrada|", "Nada", "El par del motor"], answer: 1, why: "Bloqueo limitado." },
        { q: "El diferencial de entrada actúa...", options: ["Acelerando", "Frenando", "En recta a fondo", "Nunca"], answer: 1, why: "Por debajo de −0,5 g." },
        { q: "Más bloqueo de salida...", options: ["Menos tracción", "Más tracción y algo de subviraje", "Nada", "Más velocidad punta"], answer: 1, why: "Las ruedas no patinan." },
      ],
      cards: [
        { front: "Diferencial abierto / bloqueado / autoblocante", back: "Abierto: par igual, la interior patina. Bloqueado: tracción pero subviraje. Autoblocante: lo de en medio." },
        { front: "Par de bloqueo de un autoblocante", back: "T = T_precarga + λ·|T_entrada|" },
        { front: "Diferencial del LC26", back: "Entrada (frenando) 8-74 %, salida 10-60 %, en pasos de 1 a 12. Serie: 3 / 5 / 5." },
        { front: "Diferencial de entrada en 11", back: "−0,106 s: la trasera interior deja de patinar en la T14 (0,5 → 0,1)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w12-s4",
      title: "Práctica: ingeniero de mecánica",
      concept: `
Hoy trabajas como en una sesión de entrenamientos de verdad. El método importa tanto como el resultado.

## El método del ingeniero de pista

1. **Diagnóstico**: ¿qué problema tiene el coche? ¿Dónde y en qué fase? (semana 11).
2. **Hipótesis**: "si ablando la barra delantera, bajará el subviraje en el vértice de las curvas lentas".
3. **Un cambio cada vez**. Si cambias dos cosas a la vez, no sabrás cuál ha funcionado.
4. **Medir**: tiempo de vuelta, pero sobre todo los canales que predijo la hipótesis.
5. **Decidir**: ¿se queda o se quita? Apuntarlo en la **hoja de reglajes**.

## Cuidado con el ruido

Una vuelta del autopiloto en el laboratorio es **determinista**: con el mismo reglaje, sale siempre el mismo tiempo. Por eso aquí una diferencia de 0,02 s es real. En la vida real, un piloto varía 0,1-0,2 s de una vuelta a otra, y hay que hacer varias vueltas (o tandas) para separar el efecto del reglaje del ruido.

## Los cambios no se suman siempre

Si la barra delantera −50 % gana 0,04 s y el diferencial de entrada 11 gana 0,106 s, ¿juntos ganan 0,146 s? **No necesariamente**. Los cambios **interactúan**: los dos tocan el balance. A veces se suman, a veces se pisan, y a veces juntos son peores. Por eso, después de encontrar cambios buenos uno a uno, se prueban **combinados**.

En nuestras pruebas, tres cambios que por separado ganaban 0,106 + 0,082 + 0,042 = 0,230 s, juntos ganaron **0,160 s**: bastante, pero no la suma.

## La hoja de reglajes

Cada equipo apunta cada cambio:

| Prueba | Cambio | Hipótesis | Tiempo | Canal clave | Decisión |
|---|---|---|---|---|---|
| 1 | Base | — | 94,552 | Subviraje T4 15 % | Referencia |
| 2 | Barra del. −50 % | Menos subviraje en curva lenta | 94,510 | Subviraje T4 10 % | Se queda |
| 3 | ... | ... | ... | ... | ... |

<div class="example">

**Cómo se mide el subviraje en el visor.** Grupo **Balance y aero**, canal **Subviraje**. Haz zoom en la T4 (2300-2420 m) y compara las curvas de las dos vueltas. Si quieres un número, el visor muestra el valor bajo el cursor: muévelo por el vértice.

</div>
`,
      video: {
        query: "F1 practice session engineers setup changes explained",
        why: "Busca un vídeo de cómo trabajan los ingenieros en unos entrenamientos libres (cambios de reglaje entre tandas).",
        watch: ["Cuánto tiempo tienen para cambiar el coche.", "Cómo deciden qué cambiar.", "El papel de la hoja de reglajes y del ingeniero de rendimiento."],
      },
      practice: {
        kind: "mech",
        steps: [
          "Abre la pestaña **Ingeniero de mecánica** y lanza la base.",
          "Haz una hoja de reglajes en tus apuntes. Prueba **un cambio cada vez**: barra delantera, barra trasera, muelle delantero, muelle trasero, reparto de frenada, diferencial de entrada y de salida.",
          "Para cada uno, escribe antes la hipótesis (qué crees que va a pasar) y después el resultado.",
          "Quédate con los tres cambios que más ganen y pruébalos **juntos**. ¿Se suman?",
        ],
      },
      checks: [
        { q: "¿Por qué se cambia una sola cosa cada vez?", kind: "choice", options: ["Por tiempo", "Para saber qué cambio ha producido el efecto", "Por el reglamento", "Da igual"], answer: 1, why: "Si no, no se puede separar." },
        { q: "Dos cambios que ganan 0,04 y 0,106 s por separado, juntos...", kind: "choice", options: ["Ganan siempre 0,146 s", "Pueden ganar más, menos o incluso perder: hay que probarlos", "Pierden siempre"], answer: 1, why: "Los cambios interactúan." },
      ],
      quiz: [
        { q: "El orden del método es...", options: ["Cambiar, medir, pensar", "Diagnóstico, hipótesis, un cambio, medir, decidir", "Copiar al rival", "Cambiar todo"], answer: 1, why: "Método científico." },
        { q: "En el laboratorio, 0,02 s es...", options: ["Ruido", "Una diferencia real (el autopiloto es determinista)", "Imposible", "Un error"], answer: 1, why: "Mismo reglaje, mismo tiempo." },
      ],
      cards: [
        { front: "Método del ingeniero de pista", back: "Diagnóstico → hipótesis → un cambio → medir → decidir y apuntar." },
        { front: "¿Se suman los cambios de reglaje?", back: "No siempre: interactúan. Se prueban combinados al final." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w12-s5",
      title: "Reto de mecánica",
      concept: `
## El reto

Encuentra el **reglaje mecánico más rápido** para el LC26 en RISE, con la aerodinámica de serie. Puedes tocar barras, muelles, reparto de frenada y diferencial. La base es **94,552 s**.

Reglas:

1. La vuelta tiene que ser **válida**.
2. Apunta cada prueba en tu hoja de reglajes, con su hipótesis.
3. Cuando tengas tu mejor reglaje, explica **por qué** es más rápido con dos canales del visor.

## Pistas (sin dar la solución)

- Los tres cambios individuales más rápidos que salieron en nuestras pruebas fueron de **diferencial**, de **muelles** y de **barras**, por ese orden.
- Piensa en las salidas de las curvas lentas: RISE tiene muchas.
- Piensa en la T14 y en la rueda trasera interior.
- No todo lo que mejora el balance en el vértice mejora la vuelta.

## Cómo se presenta un resultado (como en un equipo)

Un informe de una página para el jefe de ingenieros:

1. **Objetivo**: qué se buscaba.
2. **Resultado**: el reglaje final y su tiempo frente a la base.
3. **Por qué**: dos o tres evidencias de los datos (canal, curva, número).
4. **Riesgos**: ¿qué podría salir mal en carrera? (temperaturas de neumáticos o frenos, estabilidad, tráfico).
5. **Siguiente paso**: qué probarías después.

<div class="example">

**Riesgos que un ingeniero piensa siempre.** Un reparto de frenada muy adelante enfría los discos traseros (73 °C con un 64 %). Un muelle trasero muy blando puede tocar el suelo con el depósito lleno. Un diferencial muy bloqueado puede gastar más los traseros en una tanda larga. **Lo rápido a una vuelta no siempre es lo mejor en carrera.**

</div>
`,
      video: {
        query: "F1 setup explained compromise qualifying vs race",
        why: "Busca un vídeo sobre el compromiso de reglaje entre clasificación y carrera.",
        watch: ["Por qué el reglaje de clasificación puede no servir en carrera.", "Qué riesgos miran los ingenieros.", "Cómo eligen el compromiso."],
      },
      practice: {
        kind: "mech",
        steps: [
          "Abre la pestaña **Ingeniero de mecánica** y busca el reglaje más rápido (base 94,552 s).",
          "Cuando lo tengas, lanza una **tanda larga** de 10 vueltas con ese reglaje en la pestaña **Estrategia** (si la pestaña lo permite) o compara las temperaturas de los neumáticos en la vuelta.",
          "Escribe el informe de una página en tus apuntes.",
          "Haz el **test de la semana**.",
        ],
      },
      checks: [
        { q: "Escribe tu mejor tiempo válido (el nuestro: 94,392 s, 0,16 s mejor que la base).", kind: "number", answer: 94.39, tol: 0.05, unit: "s", why: "Combinando diferencial de entrada, muelle trasero y barra delantera se llega a 94,392 s. Si te quedaste lejos, repasa las pistas." },
      ],
      quiz: [
        { q: "Un informe para el jefe de ingenieros empieza por...", options: ["Los datos crudos", "El objetivo y el resultado", "Las excusas", "El presupuesto"], answer: 1, why: "Lo importante primero." },
        { q: "Un reglaje rápido a una vuelta...", options: ["Siempre es el mejor en carrera", "Puede no serlo (temperaturas, desgaste, estabilidad)", "Nunca es bueno", "No existe"], answer: 1, why: "Compromiso clasificación-carrera." },
      ],
      cards: [
        { front: "Informe de reglaje", back: "Objetivo · resultado · por qué (evidencias) · riesgos · siguiente paso." },
      ],
    },
  ],
  test: [
    { q: "f = (1/2π)·√(k/m). Con k = 200 kN/m y m = 169 kg:", options: ["0,5 Hz", "5,5 Hz", "55 Hz", "1,5 Hz"], answer: 1, why: "≈5,5 Hz." },
    { q: "La barra estabilizadora actúa en...", options: ["Frenada", "Balanceo", "Recta", "Aceleración"], answer: 1, why: "Une izquierda y derecha." },
    { q: "Rigidizar el eje delantero produce...", options: ["Menos subviraje", "Más subviraje", "Nada", "Más velocidad punta"], answer: 1, why: "Regla de oro." },
    { q: "La transferencia lateral total depende de...", options: ["Las barras", "m, a_y, h y la vía", "El diferencial", "El reparto"], answer: 1, why: "ΔF = m a_y h / t." },
    { q: "El muelle trasero −30 % es rápido en RISE por...", options: ["Velocidad punta", "Tracción en las salidas lentas", "Frenada", "Aero"], answer: 1, why: "−0,082 s." },
    { q: "El reparto ideal de frenada es...", options: ["50 %", "La parte de carga delantera en frenada", "100 %", "El peso estático"], answer: 1, why: "Ambos ejes al límite." },
    { q: "Con el reparto de frenada al 64 %, el disco trasero...", options: ["Se sobrecalienta", "Se queda demasiado frío (73 °C)", "Se rompe", "Igual"], answer: 1, why: "Casi no frena." },
    { q: "Un diferencial abierto...", options: ["Bloquea las ruedas", "Reparte el par igual: si una rueda patina, se pierde la tracción", "Es lo mejor en carreras", "No existe"], answer: 1, why: "Por eso se usa autoblocante." },
    { q: "El mejor cambio individual encontrado fue...", options: ["Barra delantera −50 %", "Diferencial de entrada en 11", "Reparto 52 %", "Toma de freno +3"], answer: 1, why: "−0,106 s." },
    { q: "Al probar reglajes, lo correcto es...", options: ["Cambiar todo a la vez", "Un cambio cada vez y luego combinar", "No medir", "Copiar"], answer: 1, why: "Método." },
  ],
};

export default content;
