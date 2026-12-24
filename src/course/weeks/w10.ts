import type { WeekContent } from "../types";

/** Datos reales: tandas de 30 vueltas del LC26 en RISE con combustible y desgaste (laboratorio, 24 dic 2026) */
const SOFT = [94526, 94360, 94290, 94280, 94254, 94256, 94252, 94252, 94252, 94098, 94070, 94072, 94070, 94070, 94068, 94072, 94082, 93950, 93946, 94006, 99274, 94396, 94438, 106592, 113836];
const MED = [94740, 94590, 94524, 94490, 94476, 94466, 94442, 94430, 94428, 94264, 94230, 94224, 94224, 94210, 94204, 94196, 94188, 94034, 93998, 93992, 93986, 93978, 93974, 93964, 93964, 93786, 93786, 93782, 93786, 93806];
const HARD = [94976, 94786, 94748, 94720, 94700, 94678, 94674, 94672, 94668, 94502, 94474, 94468, 94448, 94428, 94426, 94408, 94390, 94218, 94188, 94186, 94178, 94158, 94146, 94126, 94116, 93936, 93924, 93908, 93906, 93894];
const SOFT_RW = [6.9, 10.1, 13.3, 16.5, 19.7, 22.9, 26.1, 29.3, 32.5, 35.8, 39, 42.3, 45.5, 48.8, 52.1, 55.3, 58.6, 62, 65.3, 68.7, 73.3, 76.8, 80.4, 85.4, 91.6];
const MED_RW = [4.7, 6.8, 9, 11.1, 13.3, 15.4, 17.5, 19.7, 21.8, 24, 26.1, 28.3, 30.4, 32.6, 34.7, 36.9, 39, 41.2, 43.3, 45.5, 47.6, 49.8, 51.9, 54.1, 56.2, 58.4, 60.6, 62.8, 64.9, 67.1];
const HARD_RW = [3.4, 4.9, 6.4, 8, 9.5, 11, 12.6, 14.1, 15.6, 17.2, 18.7, 20.2, 21.8, 23.3, 24.8, 26.3, 27.9, 29.4, 30.9, 32.5, 34, 35.5, 37, 38.6, 40.1, 41.6, 43.1, 44.7, 46.2, 47.7];

function lineChart(series: { data: number[]; color: string; label: string }[], lo: number, hi: number, yLabel: string, ticks: number[], fmt: (v: number) => string, clip = true): string {
  const X0 = 60, X1 = 610, Y0 = 20, Y1 = 200, n = 30;
  const x = (i: number) => X0 + (i / (n - 1)) * (X1 - X0);
  const y = (v: number) => Y1 - ((Math.min(hi, Math.max(lo, v)) - lo) / (hi - lo)) * (Y1 - Y0);
  const lines = series.map((s) => `<polyline points="${s.data.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ")}" fill="none" stroke="${s.color}" stroke-width="2"/>` +
    `<text x="${(x(s.data.length - 1) + 4).toFixed(0)}" y="${(y(s.data[s.data.length - 1]) + (clip && s.data[s.data.length - 1] > hi ? 12 : 4)).toFixed(0)}" fill="${s.color}" font-size="11">${s.label}</text>`).join("");
  const grid = ticks.map((t) => `<line x1="${X0}" y1="${y(t).toFixed(0)}" x2="${X1}" y2="${y(t).toFixed(0)}" stroke="#2a2d35"/><text x="${X0 - 6}" y="${(y(t) + 4).toFixed(0)}" fill="#6d7079" font-size="10" text-anchor="end">${fmt(t)}</text>`).join("");
  const xt = [1, 5, 10, 15, 20, 25, 30].map((l) => `<text x="${x(l - 1).toFixed(0)}" y="216" fill="#6d7079" font-size="10" text-anchor="middle">${l}</text>`).join("");
  return `<svg viewBox="0 0 660 232" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">${grid}${lines}${xt}<text x="8" y="14" fill="#9a9ca5" font-size="11">${yLabel}</text><text x="335" y="230" fill="#9a9ca5" font-size="10" text-anchor="middle">vuelta</text></svg>`;
}

const FIG_DESGASTE = `<figure>${lineChart([
  { data: SOFT_RW, color: "#e76624", label: "blando" },
  { data: MED_RW, color: "#c8f31d", label: "medio" },
  { data: HARD_RW, color: "#e8e9ec", label: "duro" },
], 0, 100, "Desgaste del neumático trasero izquierdo (%)", [0, 25, 50, 75, 100], (v) => v.toFixed(0))}<figcaption>Desgaste del neumático trasero a lo largo de la tanda. Crece casi en línea recta: unos 3,3 % por vuelta el blando, 2,2 % el medio y 1,5 % el duro.</figcaption></figure>`;

const toS = (a: number[]) => a.map((v) => v / 1000);
const FIG_TIEMPOS_S = `<figure>${lineChart([
  { data: toS(SOFT), color: "#e76624", label: "blando" },
  { data: toS(MED), color: "#c8f31d", label: "medio" },
  { data: toS(HARD), color: "#e8e9ec", label: "duro" },
], 93.6, 95.2, "Tiempo de vuelta (s)", [93.8, 94.2, 94.6, 95.0], (v) => v.toFixed(1))}<figcaption>Tandas de 30 vueltas de los tres compuestos (datos reales del laboratorio). El blando es el más rápido... hasta la vuelta 21, en la que se acaba: trompo y vueltas de 99 a 114 s (fuera de la gráfica, arriba).</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w10-s1",
      title: "La ventana de temperatura",
      concept: `
La semana pasada viste cómo agarra un neumático. Esta semana ves cómo **cambia** a lo largo de una carrera: se calienta, se gasta y pierde agarre. Es lo que decide las estrategias y lo que más trabajo da a los ingenieros de carrera. Empezamos por la temperatura.

## La ventana

La goma de carreras solo agarra bien en un rango de temperatura: la **ventana de trabajo**. Fuera de ella, el μ cae:

- **Por debajo** (fría): la goma está dura, no se deforma ni se pega. El coche desliza y el piloto no tiene confianza. Además, la superficie se rompe en pequeñas tiras: **graining** (granulado).
- **Dentro**: máximo agarre.
- **Por encima** (pasada): la goma se ablanda demasiado, pierde consistencia y se degrada **para siempre**: el calor "cocina" el compuesto. Si es muy extremo, aparecen burbujas: **blistering** (ampollas).

Las ventanas de los neumáticos del LC26:

| Compuesto | Ventana de trabajo |
|---|---|
| Blando | 86 - 100 °C |
| Medio | 89 - 102 °C |
| Duro | 92 - 105 °C |

Los compuestos más duros necesitan **más temperatura** para funcionar: cuestan más de calentar.

## De dónde sale el calor

$$\\dot Q_{\\text{entra}} = \\underbrace{F \\cdot v_{\\text{deslizamiento}}}_{\\text{fricción}} + \\underbrace{\\text{histéresis}}_{\\text{deformación}} \\qquad \\dot Q_{\\text{sale}} = h A (T - T_{\\text{aire}}) + \\text{conducción al asfalto}$$

1. **Fricción**: cuanto más desliza el neumático (más deriva, más slip ratio), más calor. Un piloto agresivo o un coche que desliza calientan más.
2. **Histéresis**: la goma se deforma en cada vuelta de la rueda; parte de esa energía se convierte en calor. Más carga, más calor.
3. **Enfriamiento**: el aire (más a alta velocidad) y el asfalto (si está más frío que la goma).

La temperatura se estabiliza cuando lo que entra iguala lo que sale.

## Lo que dice la telemetría del LC26

En la vuelta de referencia (neumáticos ya calientes, sin desgaste):

- **Delanteros**: 77 - 92 °C.
- **Traseros**: 88 - 103 °C.

En una tanda larga con combustible (datos reales del laboratorio, blando):

| Vuelta | Delanteros | Traseros |
|---|---|---|
| 1 | 84 / 83 °C | 94 / 94 °C |
| 5 | 89 / 87 °C | 107 / 106 °C |
| 10 | 91 / 89 °C | 112 / 111 °C |
| 20 | 91 / 89 °C | 116 / 114 °C |

<div class="example">

**Lectura de ingeniero.** Los traseros del blando pasan de 100 °C hacia la vuelta 3 y siguen subiendo hasta 116 °C: **15 grados por encima de la ventana**. Los delanteros se quedan dentro (86-100 °C) o un poco por debajo. En RISE, con este reglaje, el LC26 **sobrecalienta los traseros**: las salidas de las curvas lentas (tracción) y las curvas rápidas los castigan. Un ingeniero de carrera buscaría bajar esa temperatura: menos deslizamiento atrás, más presión aerodinámica atrás, un diferencial más suave, o un compuesto más duro.

</div>

## Temperatura y presión van juntas

Al calentarse, el aire del neumático se dilata y la **presión sube** (ley de los gases: $p/T$ constante a volumen constante). Por eso los equipos inflan los neumáticos **en frío** a una presión menor de la que quieren en caliente. Una regla práctica: cada 10 °C, la presión sube alrededor de un 3 %. La presión también cambia la huella y el agarre (semana 9).

## Las mantas y la vuelta de salida

Para que el neumático empiece cerca de su ventana, los equipos usan **mantas calefactoras** en el garaje (hasta 70 °C en F1). Aun así, la **vuelta de salida** sirve para terminar de calentarlos. En nuestras tandas, la **primera vuelta** es siempre la más lenta (0,2-0,5 s): los neumáticos todavía no están en temperatura.
`,
      video: {
        query: "F1 tyre temperature window explained graining blistering",
        why: "Busca un vídeo de Pirelli o de un canal técnico sobre la ventana de temperatura de los neumáticos de F1.",
        watch: ["Qué pasa cuando un neumático está frío (graining).", "Qué pasa cuando se pasa de temperatura (blistering, degradación térmica).", "Por qué se usan mantas calefactoras."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1**, vuelta **A**, grupo **Neumáticos**: mira la gráfica de **Temperatura** delante y detrás.",
          "¿En qué partes de la vuelta sube la temperatura trasera? ¿Y la delantera?",
          "Compara la temperatura de los traseros en las salidas de curvas lentas (T3, T4, T14) con la de las rectas.",
          "Con la tabla de la tanda larga de la lección: ¿en qué vuelta pasan los traseros del blando de su ventana?",
        ],
      },
      checks: [
        { q: "¿Cuál es el límite alto de la ventana del blando del LC26?", kind: "number", answer: 100, tol: 0, unit: "°C", why: "86-100 °C." },
        { q: "En la tanda larga de blandos, ¿a qué temperatura llegan los traseros en la vuelta 20?", kind: "number", answer: 116, tol: 2, unit: "°C", why: "116 °C: 16 grados por encima de la ventana." },
        { q: "¿Cuánto más lenta es la primera vuelta de la tanda de blandos que la quinta?", kind: "number", answer: 0.27, tol: 0.03, unit: "s", why: "94,526 − 94,254 = 0,27 s: los neumáticos aún no estaban en temperatura." },
        { q: "Si un neumático trabaja muy por encima de su ventana durante mucho rato...", kind: "choice", options: ["Gana agarre", "Pierde agarre para siempre (degradación térmica) y puede hacer ampollas", "No pasa nada", "Se enfría"], answer: 1, why: "El calor cocina el compuesto." },
      ],
      quiz: [
        { q: "Por debajo de la ventana, el neumático...", options: ["Agarra más", "Está duro, agarra poco y puede granular", "Hace ampollas", "Se desgasta menos y agarra más"], answer: 1, why: "Graining." },
        { q: "Por encima de la ventana, el neumático...", options: ["Agarra más", "Se degrada para siempre y puede hacer ampollas", "Se enfría", "Nada"], answer: 1, why: "Blistering y degradación térmica." },
        { q: "Dos fuentes de calor del neumático:", options: ["Fricción e histéresis", "Motor y frenos solo", "Sol y viento", "Presión y color"], answer: 0, why: "Deslizar y deformarse." },
        { q: "Al calentarse, la presión del neumático...", options: ["Baja", "Sube", "No cambia", "Se anula"], answer: 1, why: "p/T constante." },
      ],
      cards: [
        { front: "Ventanas de temperatura del LC26", back: "Blando 86-100 °C · medio 89-102 °C · duro 92-105 °C." },
        { front: "Graining y blistering", back: "Graining: la goma fría se rompe en tiras. Blistering: ampollas por sobrecalentamiento." },
        { front: "Fuentes de calor del neumático", back: "Fricción (deslizamiento) e histéresis (deformación). Se enfría con el aire y el asfalto." },
        { front: "LC26 en RISE, tanda de blandos", back: "Traseros a 107 °C en la vuelta 5 y 116 °C en la 20: por encima de la ventana." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w10-s2",
      title: "Desgaste y degradación",
      concept: `
Dos palabras que parecen lo mismo y no lo son:

- **Desgaste** (*wear*): la goma que se pierde. El neumático se queda con menos espesor de banda de rodadura.
- **Degradación** (*degradation*): la pérdida de **rendimiento** (tiempo por vuelta) a lo largo de la tanda. Puede venir del desgaste, pero también de la temperatura (goma cocinada) o del graining.

Un neumático puede desgastarse mucho y degradarse poco, o al revés.

## El desgaste, medido

${FIG_DESGASTE}

En nuestro laboratorio, el desgaste crece casi **en línea recta**. Con los datos reales:

| Compuesto | Traseros (%/vuelta) | Delanteros (%/vuelta) |
|---|---|---|
| Blando | ~3,3 | ~2,1 |
| Medio | ~2,2 | ~1,4 |
| Duro | ~1,5 | ~1,0 |

Fíjate: los **traseros se gastan más** que los delanteros (un 50 % más). Son las ruedas motrices: traccionan en cada salida, y además están más calientes.

Un modelo lineal sirve para predecir:

$$W(n) \\approx W_0 + w \\cdot n$$

donde $w$ es el desgaste por vuelta y $n$ el número de vueltas.

## La degradación: gradual y precipicio

En la realidad, la degradación tiene dos fases:

1. **Gradual**: el neumático pierde unas centésimas por vuelta (en F1, típicamente 0,03 - 0,15 s/vuelta según compuesto y circuito).
2. **Precipicio** (*cliff*): a partir de cierto desgaste, el agarre se desploma de golpe. El piloto pierde segundos por vuelta y el coche se vuelve inconducible.

En nuestro simulador, el modelo de neumático **mantiene el agarre casi intacto** hasta que el desgaste es muy alto, y entonces se desploma. Mira la tanda de blandos:

| Vuelta | Desgaste trasero | Tiempo | |
|---|---|---|---|
| 18 | 62 % | 93,950 s | Normal |
| 19 | 65 % | 93,946 s | Normal |
| 20 | 69 % | 94,006 s | Empieza a notarse |
| **21** | **73 %** | **99,274 s** | **Trompo**: vuelta inválida |
| 24 | 85 % | 106,6 s | El coche no se aguanta |
| 25 | 92 % | 113,8 s | |

**El precipicio del blando llega hacia el 70 % de desgaste trasero**, en la vuelta 20-21. A partir de ahí, seguir en pista es perder 5-20 segundos por vuelta.

## El efecto del combustible: la trampa de los tiempos

Mira la gráfica de tiempos de la sesión siguiente: ¡los tiempos **bajan** a lo largo de la tanda! ¿Los neumáticos mejoran? No: el coche **pierde peso** porque quema combustible.

El LC26 quema unos **1,26 kg por vuelta** en RISE. Una regla clásica de la F1: **cada 10 kg cuestan unos 0,3 s por vuelta** (0,03 s/kg). En nuestros datos, la tanda de medios baja de 94,59 s (vuelta 2, 36 kg) a 93,79 s (vuelta 28, 3 kg): 0,8 s por 33 kg, es decir, unos **0,024 s/kg**.

Por eso, para medir la degradación de verdad, hay que **corregir por combustible**:

$$t_{\\text{corregido}}(n) = t(n) + k_{\\text{comb}} \\cdot (m_{\\text{comb}}(0) - m_{\\text{comb}}(n))$$

<div class="example">

**Corregir la tanda de medios.** Vuelta 2: 94,590 s con 36,1 kg. Vuelta 28: 93,782 s con 3,3 kg. Corrigiendo con 0,024 s/kg:

$$t_{28,\\text{corr}} = 93{,}782 + 0{,}024 \\times (36{,}1 - 3{,}3) = 93{,}782 + 0{,}787 = 94{,}569\\ \\text{s}$$

Prácticamente igual que la vuelta 2: **el medio casi no se degrada** en 28 vueltas (hasta su precipicio, que todavía no ha llegado con un 63 % de desgaste trasero).

</div>
`,
      video: {
        query: "F1 tyre degradation explained fuel corrected lap times cliff",
        why: "Busca un análisis de ritmo de carrera que explique la degradación, el efecto del combustible y el «cliff».",
        watch: ["La diferencia entre desgaste y degradación.", "Por qué los tiempos bajan al principio de una carrera (combustible).", "Qué es el precipicio (cliff) del neumático."],
      },
      practice: {
        kind: "strategy",
        steps: [
          "Abre la pestaña **Estrategia** y elige **Tanda larga**.",
          "Lanza una tanda de **medios** de **12 vueltas** (tarda unos 70 segundos).",
          "En la tabla de resultados, mira el tiempo, el desgaste y el combustible de cada vuelta.",
          "Calcula el desgaste trasero por vuelta y corrige el tiempo de la vuelta 12 por combustible (0,024 s/kg). ¿Se degrada el medio?",
        ],
      },
      checks: [
        { q: "En tu tanda de medios, ¿cuánto se gasta el trasero izquierdo por vuelta? (aproximado)", kind: "number", answer: 2.2, tol: 0.3, unit: "%/vuelta", why: "Unos 2,1-2,2 % por vuelta." },
        { q: "¿Cuánto combustible quema el LC26 por vuelta?", kind: "number", answer: 1.26, tol: 0.05, unit: "kg", why: "1,26 kg por vuelta." },
        { q: "¿Hacia qué desgaste trasero llega el precipicio del blando?", kind: "number", answer: 70, tol: 5, unit: "%", why: "Hacia el 70 % (vuelta 20-21): trompo en la vuelta 21." },
        { q: "Los tiempos bajan a lo largo de una tanda. Lo más probable es...", kind: "choice", options: ["Los neumáticos mejoran", "El coche pierde peso al quemar combustible", "El piloto aprende", "Error"], answer: 1, why: "≈0,024 s/kg en nuestros datos." },
      ],
      quiz: [
        { q: "Desgaste frente a degradación:", options: ["Son lo mismo", "Desgaste = goma perdida; degradación = pérdida de rendimiento", "Degradación = goma perdida", "Ninguna existe"], answer: 1, why: "Pueden ir por separado." },
        { q: "Regla de la F1 para el combustible:", options: ["0,003 s/kg", "~0,03 s/kg", "0,3 s/kg", "3 s/kg"], answer: 1, why: "10 kg ≈ 0,3 s/vuelta." },
        { q: "¿Qué es el precipicio (cliff)?", options: ["Una curva", "El momento en que el agarre se desploma por desgaste", "La vuelta rápida", "La salida"], answer: 1, why: "Segundos por vuelta." },
        { q: "¿Por qué se gastan más los traseros del LC26?", options: ["Son más pequeños", "Son motrices y van más calientes", "Por el color", "No se gastan más"], answer: 1, why: "Tracción en cada salida." },
      ],
      cards: [
        { front: "Desgaste por vuelta del LC26 en RISE (traseros)", back: "Blando ~3,3 % · medio ~2,2 % · duro ~1,5 %. Delanteros, un tercio menos." },
        { front: "Precipicio del blando", back: "Hacia el 70 % de desgaste trasero (vuelta 20-21): trompo y vueltas de 99-114 s." },
        { front: "Efecto del combustible", back: "≈ 0,024-0,03 s por kg. LC26: 1,26 kg/vuelta." },
        { front: "Tiempo corregido por combustible", back: "t_corr(n) = t(n) + k · (m(0) − m(n))" },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w10-s3",
      title: "Compuestos: blando, medio y duro",
      concept: `
Los equipos tienen varios **compuestos** de neumático: distintas recetas de goma. La regla general es sencilla: **cuanto más blando, más agarre y menos dura**. Elegir cuál y cuándo es la base de toda estrategia.

## Los compuestos del LC26

| | Blando | Medio | Duro |
|---|---|---|---|
| Agarre | El que más | Intermedio | El que menos |
| Ventana de temperatura | 86-100 °C | 89-102 °C | 92-105 °C |
| Vida de la banda (relativa, constante del modelo) | 1× | 1,75× | 2,5× |
| Desgaste trasero en RISE | ~3,3 %/v | ~2,2 %/v | ~1,5 %/v |

## Ritmo: cuánto más rápido es cada uno

${FIG_TIEMPOS_S}

Comparando vueltas con el **mismo combustible** (la misma vuelta de cada tanda):

| Vuelta | Blando | Medio | Duro | Blando − medio | Medio − duro |
|---|---|---|---|---|---|
| 5 | 94,254 | 94,476 | 94,700 | −0,22 s | −0,22 s |
| 15 | 94,068 | 94,204 | 94,426 | −0,14 s | −0,22 s |

Cada escalón de compuesto vale unas **dos décimas por vuelta** en RISE.

## Cuánto dura cada uno

Con el desgaste lineal y el precipicio hacia el 70 % trasero:

$$n_{\\text{máx}} \\approx \\frac{70 - W_0}{w}$$

| Compuesto | Vueltas hasta el precipicio (aprox.) |
|---|---|
| Blando | ~20 |
| Medio | ~31 |
| Duro | ~45 |

<div class="example">

**¿Cuál es mejor para una carrera de 25 vueltas?** Sin paradas:

- **Blando**: imposible. Llega al precipicio en la vuelta 20-21. Las últimas 4-5 vueltas costarían 20-40 segundos.
- **Medio**: llega al final con un 56 % de desgaste trasero, sin precipicio. Unas 0,2 s más lento por vuelta que el blando.
- **Duro**: llega sobrado (40 %), pero 0,2 s más lento por vuelta que el medio: unos 5 s más en la carrera.

¿Y con una parada? Si parar cuesta 22 segundos, ¿compensa ir a blandos dos veces? Dos décimas por vuelta en 25 vueltas son **5 segundos**: mucho menos que los 22 de la parada. **En esta carrera, el medio sin parar es la estrategia más rápida.** Lo comprobarás con el simulador de estrategia en la semana 17.

</div>

## Cómo eligen los equipos

En la F1 real, Pirelli lleva 3 compuestos a cada carrera (de una gama de 5-6) y el reglamento obliga a usar al menos dos distintos en carrera seca. Pirelli lo resume así para un circuito de mucha degradación (Barcelona 2025): algo más de 20 vueltas con el blando y 30 o más con el medio. Nuestro LC26 en RISE da casi lo mismo. Los equipos deciden con:

1. **El ritmo** de cada compuesto (tandas largas en los entrenamientos libres).
2. **La degradación** y dónde está el precipicio.
3. **La temperatura de la pista** (una pista caliente acerca a los compuestos blandos a su límite alto).
4. **La posición en pista** y lo que hacen los rivales (semana 17).

## El reglaje y los neumáticos

El ingeniero puede **cuidar** los neumáticos con el coche:

- **Menos deslizamiento** atrás (diferencial más suave, más carga trasera) → menos temperatura y desgaste traseros.
- **Presiones**: más presión = huella más pequeña = más temperatura en el centro.
- **Caída (camber)** y **convergencia (toe)**: cambian dónde trabaja la huella y cuánto se arrastra la rueda.
- **El piloto**: gestionar (levantar antes, acelerar más suave) cuesta tiempo por vuelta pero alarga la tanda.
`,
      video: {
        query: "F1 tyre compounds explained soft medium hard Pirelli strategy",
        why: "Busca una explicación de los compuestos de Pirelli y cómo se eligen en una carrera.",
        watch: ["La gama de compuestos (C1 a C6) y los colores.", "La regla de usar dos compuestos en carrera.", "Cómo influye la temperatura de la pista."],
      },
      practice: {
        kind: "strategy",
        steps: [
          "Abre la pestaña **Estrategia**, modo **Tanda larga**.",
          "Lanza una tanda de **blandos** de **10 vueltas** y otra de **duros** de **10 vueltas**.",
          "Compara la vuelta 5 de cada una: ¿cuántas décimas hay entre los dos compuestos?",
          "Compara el desgaste trasero en la vuelta 10 y calcula cuántas vueltas aguantaría cada uno hasta el 70 %.",
        ],
      },
      checks: [
        { q: "¿Cuánto más rápido es el blando que el duro con el mismo combustible (vuelta 5)?", kind: "number", answer: 0.45, tol: 0.06, unit: "s", why: "94,254 frente a 94,700: unos 0,45 s (dos escalones de compuesto)." },
        { q: "Con un 3,3 %/vuelta y un 4 % inicial, ¿cuántas vueltas aguanta el blando hasta el 70 %?", kind: "number", answer: 20, tol: 1, unit: "vueltas", why: "(70 − 4)/3,3 = 20 vueltas." },
        { q: "Con un 2,2 %/vuelta y un 3 % inicial, ¿cuántas el medio?", kind: "number", answer: 30, tol: 1.5, unit: "vueltas", why: "(70 − 3)/2,2 ≈ 30 vueltas." },
        { q: "Carrera de 25 vueltas, parada de 22 s. ¿Qué estrategia es más rápida?", kind: "choice", options: ["Blando sin parar", "Medio sin parar", "Dos tandas de blandos (una parada)"], answer: 1, why: "El blando no llega; dos tandas de blandos ganan ~5 s en pista pero pierden 22 s en la parada." },
      ],
      quiz: [
        { q: "Cuanto más blando el compuesto...", options: ["Menos agarre y más dura", "Más agarre y menos dura", "Igual", "Más agarre y más dura"], answer: 1, why: "La regla general." },
        { q: "Un escalón de compuesto en RISE vale unos...", options: ["0,02 s", "0,2 s", "2 s", "Nada"], answer: 1, why: "Dos décimas por vuelta." },
        { q: "Los compuestos más duros necesitan...", options: ["Menos temperatura", "Más temperatura", "Igual", "No se calientan"], answer: 1, why: "Ventanas más altas." },
        { q: "En F1, en carrera seca hay que usar al menos...", options: ["1 compuesto", "2 compuestos distintos", "3", "Ninguno"], answer: 1, why: "Regla del reglamento deportivo." },
      ],
      cards: [
        { front: "Compuestos del LC26: vida de la banda", back: "Blando 1× · medio 1,75× · duro 2,5× (más blando = más agarre y menos vida)." },
        { front: "Diferencia de ritmo entre compuestos en RISE", back: "≈ 0,2 s por vuelta por escalón." },
        { front: "Vueltas hasta el precipicio en RISE", back: "Blando ~20 · medio ~31 · duro ~45." },
        { front: "Vueltas máximas de un compuesto", back: "n ≈ (W_precipicio − W₀) / w" },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w10-s4",
      title: "Práctica: tandas largas",
      concept: `
Los viernes de entrenamientos libres de la F1, los equipos dedican casi una hora entera a las **tandas largas** (*long runs*): 10-15 vueltas seguidas con mucho combustible, simulando la carrera. Es la sesión más importante para la estrategia. Hoy haces la tuya.

## Cómo se analiza una tanda larga

1. **Quitar las vueltas raras**: la vuelta de salida, las vueltas con tráfico, las vueltas con error o inválidas.
2. **Corregir por combustible**: para separar el efecto del peso del efecto de los neumáticos.
3. **Ajustar una recta** a los tiempos corregidos: la pendiente es la **degradación** en s/vuelta.

$$t_{\\text{corr}}(n) \\approx t_0 + d \\cdot n$$

4. **Mirar el desgaste y las temperaturas**: ¿se acerca el precipicio? ¿Están los neumáticos en su ventana?
5. **Comparar compuestos**: ritmo medio y degradación de cada uno.

## Calcular la pendiente

Con dos puntos (o mejor, con muchos y una regresión lineal):

$$d = \\frac{t_{\\text{corr}}(n_2) - t_{\\text{corr}}(n_1)}{n_2 - n_1}$$

<div class="example">

**La tanda de blandos, corregida** (0,024 s/kg, combustible de 36,1 kg en la vuelta 2):

| Vuelta | Tiempo | Combustible | Corregido |
|---|---|---|---|
| 2 | 94,360 | 36,1 | 94,360 |
| 10 | 94,098 | 26,0 | 94,340 |
| 19 | 93,946 | 14,7 | 94,460 |

Degradación de la vuelta 2 a la 19: $(94{,}460 - 94{,}360)/17 = 0{,}006$ s/vuelta. Casi nada... hasta el precipicio de la vuelta 21.

</div>

## Lo que aprende el equipo

Con las tandas de los tres compuestos, el ingeniero de estrategia puede escribir un **modelo de tiempo por vuelta** para la carrera:

$$t(n) = t_{\\text{base}} + \\Delta_{\\text{compuesto}} + d_{\\text{compuesto}} \\cdot n_{\\text{neumático}} - k_{\\text{comb}} \\cdot n_{\\text{carrera}} \\cdot q + \\text{precipicio}$$

donde $q$ es el consumo por vuelta. Con ese modelo puede comparar estrategias sin correr la carrera: lo harás en la semana 17.

## El reglaje también se prueba en tandas largas

Un reglaje que es más rápido en una vuelta puede ser **peor en carrera** si calienta o gasta más los neumáticos. Por eso los equipos comparan reglajes también en tandas largas. En la semana 12 lo harás con el ingeniero de mecánica.
`,
      video: {
        query: "F1 practice long run analysis race pace explained",
        why: "Busca un análisis de las tandas largas de unos entrenamientos libres (muchos canales lo hacen cada viernes).",
        watch: ["Cómo limpian los tiempos (vueltas con tráfico, errores).", "Cómo comparan el ritmo de los equipos.", "Cómo estiman la degradación de cada compuesto."],
      },
      practice: {
        kind: "strategy",
        steps: [
          "Abre la pestaña **Estrategia**, modo **Tanda larga**, y lanza una tanda de **blandos** de **24 vueltas** (unos 3 minutos).",
          "En la tabla, localiza el precipicio: ¿en qué vuelta se dispara el tiempo? ¿Con qué desgaste trasero?",
          "Corrige por combustible las vueltas 2, 10 y 19 y calcula la degradación antes del precipicio.",
          "Mira la temperatura de los traseros: ¿en qué vuelta salen de la ventana (100 °C)?",
          "Pulsa **Ver en el visor**: compara la primera y la última vuelta de la tanda. ¿Dónde pierde el coche con los neumáticos acabados?",
        ],
      },
      checks: [
        { q: "¿En qué vuelta llega el precipicio del blando?", kind: "number", answer: 21, tol: 1, unit: "", why: "En la vuelta 21 (con un ~73 % de desgaste trasero): trompo." },
        { q: "Degradación del blando de la vuelta 2 a la 19, corregida por combustible:", kind: "number", answer: 0.006, tol: 0.006, unit: "s/vuelta", why: "≈0,006 s/vuelta: casi nada antes del precipicio." },
        { q: "¿Qué hace el coche en las últimas vueltas con los blandos acabados? (mira el visor)", kind: "choice", options: ["Va igual", "Sobrevira: las traseras no agarran, sobre todo en las salidas", "Subvira más", "Va más rápido"], answer: 1, why: "El sobreviraje medio pasa de 0,05 a 7-13: el eje trasero, el más gastado, se va." },
      ],
      quiz: [
        { q: "Los pasos para analizar una tanda larga son...", options: ["Mirar el mejor tiempo", "Limpiar vueltas, corregir combustible, ajustar recta, mirar desgaste y temperaturas", "Contar vueltas", "Preguntar al piloto"], answer: 1, why: "Cinco pasos." },
        { q: "La pendiente de los tiempos corregidos es...", options: ["El consumo", "La degradación (s/vuelta)", "El desgaste", "La velocidad"], answer: 1, why: "t_corr ≈ t₀ + d·n." },
        { q: "¿Por qué probar reglajes en tandas largas?", options: ["Por tiempo libre", "Porque un reglaje rápido a una vuelta puede gastar más los neumáticos", "No hace falta", "Por el reglamento"], answer: 1, why: "La carrera es larga." },
      ],
      cards: [
        { front: "Análisis de una tanda larga", back: "Limpiar vueltas → corregir combustible → recta (degradación) → desgaste y temperaturas → comparar compuestos." },
        { front: "Modelo de tiempo por vuelta para estrategia", back: "t = base + Δcompuesto + d·n_neumático − k·consumo·n_carrera + precipicio." },
        { front: "Blandos acabados en el LC26", back: "Sobreviraje: el eje trasero (el más gastado) pierde el agarre." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w10-s5",
      title: "Test de neumáticos",
      concept: `
Cierras las dos semanas de neumáticos. Hoy repasas, y haces una tanda con un compuesto que todavía no has probado a fondo para fijar las ideas.

## Resumen de las dos semanas

**Cómo agarra (semana 9):**

- Huella $A \\approx F_z / p$. Adhesión e histéresis.
- Ángulo de deriva α: sin él no hay fuerza lateral. Delante > detrás = subviraje.
- Slip ratio κ: óptimo ±0,05-0,15; −1 es bloqueo.
- Pacejka: zona lineal, pico y deslizamiento.
- Transferencia de carga $m a h / t$ y sensibilidad a la carga.

**Cómo cambia (semana 10):**

- Ventana de temperatura (blando 86-100, medio 89-102, duro 92-105 °C). Fría: graining. Pasada: degradación y ampollas.
- Desgaste casi lineal: 3,3 / 2,2 / 1,5 % por vuelta (traseros).
- Degradación gradual pequeña y precipicio hacia el 70 % de desgaste trasero.
- Combustible: 1,26 kg/vuelta, ~0,024 s/kg.
- Compuestos: ~0,2 s por escalón.

## Lo que un ingeniero de neumáticos hace en un fin de semana

1. **Antes**: elegir las presiones y caídas de salida según la temperatura prevista.
2. **Entrenamientos**: tandas cortas (ritmo a una vuelta) y largas (degradación). Medir temperaturas y desgaste al volver al garaje.
3. **Clasificación**: preparar los neumáticos (vuelta de salida) para que estén en la ventana justo en la vuelta rápida.
4. **Carrera**: vigilar desgaste y temperaturas vuelta a vuelta, y avisar al estratega de cuándo se acerca el precipicio.

<div class="example">

**Pregunta de entrevista.** *«En la tanda larga, el piloto dice que el coche sobrevira cada vez más. ¿Qué miras?»*

Temperatura de los traseros (¿por encima de la ventana?), desgaste trasero (¿cerca del precipicio?), tiempos corregidos por combustible (¿hay degradación de verdad?), el balance en salida de curva y el slip ratio trasero (¿patina más?). Con eso decides si es un problema de neumáticos (gestión, compuesto) o de reglaje (más carga atrás, diferencial).

</div>
`,
      video: {
        query: "F1 tyre engineer role race weekend explained",
        why: "Busca qué hace un ingeniero de neumáticos en un equipo de F1 durante un fin de semana.",
        watch: ["Cómo miden las temperaturas y el desgaste al volver al garaje.", "Cómo deciden las presiones.", "Cómo trabajan con el estratega."],
      },
      practice: {
        kind: "strategy",
        steps: [
          "Abre la pestaña **Estrategia**, modo **Tanda larga**, y lanza una tanda de **duros** de **20 vueltas**.",
          "Calcula el desgaste por vuelta, la degradación corregida por combustible y cuántas vueltas aguantaría hasta el 70 % trasero.",
          "Compara con lo que sabes del blando y el medio: escribe en tus apuntes una tabla con los tres compuestos (ritmo, desgaste, vida).",
          "Haz el **test de la semana**.",
        ],
      },
      checks: [
        { q: "Desgaste trasero del duro por vuelta:", kind: "number", answer: 1.5, tol: 0.2, unit: "%/vuelta", why: "≈1,5 % por vuelta." },
        { q: "Vueltas hasta el 70 % con el duro (desgaste inicial ~3 %):", kind: "number", answer: 45, tol: 3, unit: "vueltas", why: "(70 − 3)/1,5 ≈ 45 vueltas: más que todo el combustible del depósito (30 vueltas)." },
        { q: "¿A qué temperatura media trabajan los traseros del duro a partir de la vuelta 10?", kind: "number", answer: 115, tol: 3, unit: "°C", why: "114-117 °C: por encima de su ventana (92-105 °C) también." },
      ],
      quiz: [
        { q: "La ventana del medio del LC26 es...", options: ["70-80 °C", "89-102 °C", "120-130 °C", "50-60 °C"], answer: 1, why: "89-102 °C." },
        { q: "¿Cuándo llega el precipicio en nuestro simulador?", options: ["Al 10 % de desgaste", "Hacia el 70 % de desgaste trasero", "Nunca", "Al 100 %"], answer: 1, why: "El blando, en la vuelta 20-21." },
        { q: "Un ingeniero de neumáticos en carrera...", options: ["Cambia los neumáticos él mismo", "Vigila desgaste y temperaturas y avisa al estratega", "Conduce", "No hace nada"], answer: 1, why: "Avisa del precipicio." },
      ],
      cards: [
        { front: "Resumen de neumáticos II", back: "Ventana de temperatura · desgaste lineal · precipicio ~70 % · combustible 0,024 s/kg · 0,2 s por compuesto." },
        { front: "Duro del LC26 en RISE", back: "~1,5 %/vuelta trasero, ~45 vueltas hasta el precipicio, 0,2 s/vuelta más lento que el medio." },
      ],
    },
  ],
  test: [
    { q: "Por debajo de la ventana de temperatura, el neumático...", options: ["Agarra más", "Agarra poco y puede granular", "Hace ampollas", "Nada"], answer: 1, why: "Graining." },
    { q: "La ventana del blando del LC26:", options: ["86-100 °C", "60-70 °C", "110-120 °C", "92-105 °C"], answer: 0, why: "86-100 °C." },
    { q: "Desgaste frente a degradación:", options: ["Iguales", "Goma perdida frente a rendimiento perdido", "Al revés", "Ninguno"], answer: 1, why: "Pueden ir por separado." },
    { q: "El LC26 quema por vuelta en RISE...", options: ["0,1 kg", "1,26 kg", "5 kg", "12 kg"], answer: 1, why: "1,26 kg." },
    { q: "Cada kg de combustible cuesta unos...", options: ["0,0024 s", "0,024 s", "0,24 s", "2,4 s"], answer: 1, why: "≈0,024 s/kg." },
    { q: "¿Por qué bajan los tiempos a lo largo de una tanda?", options: ["Neumáticos mejores", "Menos combustible", "Más aire", "Error"], answer: 1, why: "El coche pesa menos." },
    { q: "El precipicio del blando en RISE llega en la vuelta...", options: ["5", "~21", "40", "Nunca"], answer: 1, why: "Con un ~73 % de desgaste trasero." },
    { q: "Un escalón de compuesto vale...", options: ["0,02 s", "0,2 s", "2 s", "Nada"], answer: 1, why: "≈0,2 s/vuelta." },
    { q: "Carrera de 25 vueltas, parada de 22 s: la más rápida es...", options: ["Blando sin parar", "Medio sin parar", "Blando + blando", "Duro + duro"], answer: 1, why: "El blando no llega; parar cuesta más de lo que se gana." },
    { q: "La pendiente de los tiempos corregidos por combustible es...", options: ["El desgaste", "La degradación", "El consumo", "La velocidad"], answer: 1, why: "s/vuelta." },
  ],
};

export default content;
