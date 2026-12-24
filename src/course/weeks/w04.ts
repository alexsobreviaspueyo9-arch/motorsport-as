import type { WeekContent } from "../types";
import { FIG_T3 } from "../figs";

const FIG_FRENADA = `<figure><svg viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<text x="10" y="16" fill="#9a9ca5" font-size="11">Freno (%)</text>
<line x1="40" y1="190" x2="620" y2="190" stroke="#2a2d35"/>
<path d="M40,190 L170,190 L180,50 L200,45 C260,60 330,110 380,150 L420,190 L620,190" fill="none" stroke="#338ced" stroke-width="2.2"/>
<path d="M40,190 L120,190 L150,105 L170,100 C240,110 320,140 380,160 L430,190 L620,190" fill="none" stroke="#e76624" stroke-width="2.2"/>
<line x1="120" y1="200" x2="120" y2="40" stroke="#e76624" stroke-dasharray="3 3"/><line x1="170" y1="200" x2="170" y2="40" stroke="#338ced" stroke-dasharray="3 3"/>
<text x="96" y="215" fill="#e76624">B frena</text><text x="160" y="215" fill="#338ced">A frena</text>
<text x="210" y="40" fill="#338ced">A: pico alto y pronto</text><text x="185" y="96" fill="#e76624">B: pico bajo</text>
<text x="440" y="150" fill="#9a9ca5">las dos sueltan cerca del vértice</text>
<text x="125" y="58" fill="#e8e9ec" font-size="11">← Δd metros →</text>
</svg><figcaption>La firma de una frenada tímida: B empieza antes (Δd metros) y con un pico más bajo. Es el error de frenada más común.</figcaption></figure>`;

const FIG_ARBOL = `<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<g fill="#1c1f26" stroke="#3a3e48"><rect x="220" y="10" width="200" height="40" rx="8"/>
<rect x="20" y="100" width="180" height="44" rx="8"/><rect x="230" y="100" width="180" height="44" rx="8"/><rect x="440" y="100" width="180" height="44" rx="8"/>
<rect x="20" y="210" width="180" height="70" rx="8"/><rect x="230" y="210" width="180" height="70" rx="8"/><rect x="440" y="210" width="180" height="70" rx="8"/></g>
<g fill="#e8e9ec" text-anchor="middle"><text x="320" y="35">¿El delta sube en la frenada?</text>
<text x="110" y="120">B frena antes,</text><text x="110" y="136">misma mínima</text>
<text x="320" y="120">B frena después,</text><text x="320" y="136">mínima más alta</text>
<text x="530" y="120">Mismo punto,</text><text x="530" y="136">pico más bajo</text></g>
<g text-anchor="middle"><text x="110" y="234" fill="#c8f31d">Frena de más</text><text x="110" y="254" fill="#9a9ca5" font-size="11">«Frena más tarde»</text>
<text x="320" y="234" fill="#e76624">Entra pasado</text><text x="320" y="254" fill="#9a9ca5" font-size="11">«Entra más despacio»</text><text x="320" y="270" fill="#9a9ca5" font-size="11">(¿vuelta válida?)</text>
<text x="530" y="234" fill="#c8f31d">Frena flojo</text><text x="530" y="254" fill="#9a9ca5" font-size="11">deceleración menor</text><text x="530" y="270" fill="#9a9ca5" font-size="11">«Frena más tarde»</text></g>
<g stroke="#9a9ca5"><line x1="320" y1="50" x2="110" y2="100"/><line x1="320" y1="50" x2="320" y2="100"/><line x1="320" y1="50" x2="530" y2="100"/>
<line x1="110" y1="144" x2="110" y2="210"/><line x1="320" y1="144" x2="320" y2="210"/><line x1="530" y1="144" x2="530" y2="210"/></g>
</svg><figcaption>Árbol de diagnóstico de una frenada. Siempre se empieza por el delta y se termina en una orden concreta.</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w04-s1",
      title: "Punto de frenada y pico de presión",
      concept: `
Empieza el bloque de **entrenar al piloto**. Las próximas cinco semanas vas a ser el ingeniero de pista del piloto alumno: encontrar sus errores en los datos y darle órdenes para corregirlos. Empezamos por la frenada, que es donde más tiempo se gana con menos riesgo.

## Por qué la frenada es lo primero

Con lo que viste en la semana 3:

- Una frenada fuerte dura **2-4 segundos** y en ella el coche pierde 150-220 km/h.
- La pérdida por ir más lento va con $1/v^2$: cada metro de frenada a destiempo se recorre a mucha menos velocidad de la posible.
- Corregir una frenada **no tiene riesgo mecánico** ni cambia el coche: es solo pilotaje.

Un piloto que no confía en el coche, en el circuito o en los neumáticos casi siempre hace lo mismo: **frena antes y más suave**. Busca margen. Es el error más frecuente del mundo, de un debutante a un piloto de F1 con neumáticos fríos.

## Las dos medidas clave

${FIG_FRENADA}

**1. El punto de frenada.** El metro donde el freno empieza a subir. Es la medida principal:

$$\\Delta d = d_A - d_B$$

Si $\\Delta d > 0$, B frena **antes** que la referencia.

**2. El pico de presión.** Hasta dónde llega el freno. Dice cuánto se atreve a apretar el piloto. Un pico más bajo significa una **deceleración menor**, que se confirma en el canal **ax**.

Las dos suelen ir juntas: quien frena antes también frena más flojo. Si empiezas antes, necesitas menos deceleración para llegar a la misma velocidad en el mismo sitio.

## La relación entre el pico y la deceleración

Si B frena más flojo, ¿cuánto margen está dejando? Una aproximación útil es comparar la deceleración media de las dos frenadas. Para llegar a la misma velocidad $v_2$ desde la misma $v_1$:

$$\\frac{\\bar a_B}{\\bar a_A} = \\frac{d_A}{d_B}$$

donde $d_A$ y $d_B$ son las **distancias de frenada** (desde que pisa hasta la velocidad mínima). Si B necesita 151 m donde A necesita 117 m, B decelera de media a $117/151 = 0{,}77$: un **23 % menos**.

<div class="example">

**La T3 del Caso 1.**

| | A (referencia) | B (piloto alumno) |
|---|---|---|
| Punto de frenada | 1202 m | 1168 m |
| Pico de freno | 61 % | 40 % |
| Velocidad mínima | 61 km/h a 1319 m | 61 km/h |
| Distancia de frenada | 117 m | ~151 m |

B empieza 34 m antes y pisa con dos tercios de la presión. Decelera de media un 23 % menos: está dejando casi una cuarta parte del agarre sin usar en la frenada.

</div>

## Cómo habla el piloto alumno

El piloto alumno entiende órdenes por curva, con tres intensidades. En la frenada:

| Orden | Qué hace |
|---|---|
| **Frena más tarde** · un poco / bastante / mucho | Usa más deceleración y empieza a frenar más tarde |
| **Frena antes** · un poco / bastante / mucho | Al revés |

Cada paso ("un poco" = 1 paso, "bastante" = 2, "mucho" = 3) cambia aproximadamente un **10 % de la deceleración** que el piloto se guarda. Las órdenes **se acumulan**: si le dices "un poco" y después "un poco" otra vez, es como "bastante".

Así que tu trabajo como ingeniero es estimar **qué porcentaje de deceleración se está guardando** el piloto, y convertirlo en pasos. Es exactamente lo que hace un ingeniero real ("frena 10 metros más tarde en la 3"), pero con una escala.

> Cuidado con pasarte. Si le pides más de lo que el coche da, llegará demasiado rápido: se irá largo, perderá la salida e incluso puede salirse de pista y la vuelta no valdrá.

## Las referencias del piloto

Los pilotos reales frenan con referencias visuales: los **carteles de distancia** (100, 50 m antes de la curva), una marca en el asfalto, el final de un piano. Cuando un ingeniero le dice "frena 10 m más tarde", el piloto lo traduce a "medio cartel después". Por eso las órdenes tienen que ser **concretas y medibles**.
`,
      video: {
        query: "F1 braking point analysis onboard brake boards explained",
        why: "Para ver cómo usan los pilotos reales los carteles de distancia y cómo se comparan frenadas entre pilotos.",
        watch: ["Los carteles de 100 y 50 m antes de las curvas.", "Cómo comparan los analistas el punto de frenada de dos pilotos.", "Por qué un piloto con neumáticos fríos frena antes."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1**. Mira el **Delta** y localiza las dos curvas donde B pierde tiempo (ya lo hiciste en la semana 2).",
          "En la **T14** (de 4780 a 5000 m), mide en **Freno**: punto de frenada y pico de A y de B.",
          "Mide también la velocidad mínima de cada uno y dónde está.",
          "Calcula las distancias de frenada de A y B y la relación $d_A/d_B$. ¿Qué porcentaje de deceleración se guarda B?",
          "Escribe en tus apuntes la orden que darías en la T14. **No la mandes todavía**: lo harás el jueves.",
        ],
      },
      checks: [
        { q: "¿En qué metro empieza a frenar A en la T14?", kind: "number", answer: 4844, tol: 8, unit: "m", why: "Hacia 4844 m, desde 254 km/h." },
        { q: "¿Y B?", kind: "number", answer: 4820, tol: 8, unit: "m", why: "Hacia 4820 m: 24 m antes." },
        { q: "¿Cuál es el pico de freno de B en la T14?", kind: "number", answer: 41, tol: 4, unit: "%", why: "Un 41 %, frente al 61 % de A." },
        { q: "En la T3, A frena en 117 m y B en 151 m hasta la misma velocidad. ¿Qué porcentaje menos de deceleración media usa B?", kind: "number", answer: 23, tol: 3, unit: "%", why: "117/151 = 0,77: un 23 % menos." },
      ],
      quiz: [
        { q: "¿Qué hace normalmente un piloto sin confianza?", options: ["Frena más tarde y fuerte", "Frena antes y más suave", "No frena", "Frena igual"], answer: 1, why: "Busca margen." },
        { q: "¿Por qué la frenada es lo primero que se corrige?", options: ["Porque es fácil y no tiene riesgo mecánico, y gana mucho tiempo", "Porque es la parte más larga", "Por el reglamento", "Por los neumáticos"], answer: 0, why: "Mucho tiempo, poco riesgo, solo pilotaje." },
        { q: "Dos órdenes «frena más tarde, un poco» equivalen a...", options: ["Un poco", "Bastante", "Mucho", "Nada"], answer: 1, why: "Las órdenes se acumulan: 1 + 1 = 2 pasos." },
        { q: "Si B frena en 150 m y A en 120 m hasta la misma velocidad, B decelera de media...", options: ["Un 20 % menos", "Un 25 % más", "Igual", "Un 50 % menos"], answer: 0, why: "120/150 = 0,8." },
      ],
      cards: [
        { front: "Las dos medidas clave de una frenada", back: "Punto de frenada (dónde empieza) y pico de presión (cuánto aprieta)." },
        { front: "Relación de deceleraciones medias con la misma v₁ y v₂", back: "ā_B / ā_A = d_A / d_B" },
        { front: "Un paso de «frena más tarde» en el piloto alumno", back: "≈ 10 % de la deceleración que se guarda. Un poco = 1, bastante = 2, mucho = 3. Se acumulan." },
        { front: "Caso 1, T14", back: "A frena a 4844 m (61 %). B a 4820 m (41 %)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w04-s2",
      title: "Trail braking: soltar el freno girando",
      concept: `
La frenada no acaba cuando el coche empieza a girar. Los buenos pilotos **siguen frenando mientras giran**, soltando el pedal poco a poco hasta el vértice. Se llama **trail braking** (frenada arrastrada) y es la técnica que separa a un piloto bueno de uno normal.

## Razón 1: el círculo de fricción

Ya lo viste en la semana 3. El agarre se reparte entre frenar y girar:

$$\\sqrt{a_x^2 + a_y^2} \\le a_{\\max}$$

Si el piloto suelta el freno de golpe y después gira, durante la transición el vector está **dentro** del círculo: ni frena ni gira al máximo. Con trail braking, va **por el borde** todo el rato.

## Razón 2: la transferencia de carga

Al frenar, el coche "cabecea" hacia delante: parte del peso pasa de las ruedas traseras a las delanteras. La cantidad es:

$$\\Delta F_z = \\frac{m\\, a_x\\, h}{L}$$

donde $h$ es la altura del centro de gravedad y $L$ la batalla (distancia entre ejes; en el LC26, 3,4 m).

Más carga en las ruedas delanteras = **más agarre delante** (recuerda $F = \\mu N$). Y son las ruedas delanteras las que hacen girar el coche. Así que, si el piloto todavía frena un poco al empezar a girar, el morro **agarra más** y el coche entra mejor en la curva.

<div class="example">

**La transferencia de carga del LC26, medida.** En la frenada de la T4 (suma de las cargas de las dos ruedas de cada eje):

| Momento | Velocidad | Eje delantero | Eje trasero | % delante |
|---|---|---|---|---|
| Antes de frenar | 308 km/h | 11 960 N | 15 730 N | 43 % |
| Frenando a −4 g | 266 km/h | 12 880 N | 11 470 N | 53 % |

Al frenar, el reparto pasa del 43 % al 53 % delante. ¡Diez puntos de carga se van al morro!

</div>

Si el piloto suelta el freno de golpe, esa carga vuelve atrás de golpe, el morro pierde agarre justo cuando empieza a girar y el coche **subvira** en la entrada (semana 11).

## Razón 3: el coche gira mejor

Con más carga delante y menos detrás, el eje trasero tiene un poco menos de agarre y el coche **rota** más fácil (gira sobre sí mismo). Bien dosificado, ayuda a cerrar la curva. Mal dosificado (demasiado freno con mucho volante), el coche **sobrevira** y puede hacer un trompo.

## Cómo se ve en la telemetría

${FIG_T3}

En la T3 de la referencia, mira la zona de **entrada** (1290-1310 m):

| Distancia | Freno | Volante |
|---|---|---|
| 1284 m | 38 % | 4 % |
| 1290 m | 33 % | 8 % |
| 1296 m | 21 % | 14 % |
| 1302 m | 9 % | 38 % |
| 1308 m | 2 % | 59 % |
| 1310 m | 0 % | 57 % |

El freno baja **en rampa** mientras el volante sube: **se cruzan**. Ese cruce es la firma del trail braking. Si el freno cayera en vertical antes de que el volante empezara a subir, no habría trail braking.

En la T4 se ve aún más claro: el freno baja del 49 % (a 2276 m) al 0 % (a 2318 m) en 42 metros, mientras el volante pasa del 4 % al 29 %.

## Cuánto trail braking

No hay una cantidad perfecta: depende de la curva y del coche.

- **Curvas lentas y cerradas** (T3, T14): mucho trail braking. La transición es larga y el coche necesita rotar.
- **Curvas rápidas** (T5): casi nada. Apenas se frena.
- **Coches con mucha carga aerodinámica**: algo menos, porque la carga ya da agarre delante.
- **Un coche que sobrevira**: menos, o se irá de atrás.
- **Un coche que subvira en la entrada**: más (o un reglaje distinto, semana 12).

> El piloto alumno ya hace trail braking siempre, como la referencia. Pero cuando analices pilotos reales (o tu propio pilotaje en el simulador), es lo primero que hay que mirar después del punto de frenada.
`,
      video: {
        query: "trail braking explained racing technique weight transfer",
        why: "Es una de las técnicas más explicadas del motorsport. Busca un vídeo con animaciones de la transferencia de peso.",
        watch: ["Cómo se mueve el peso del coche al frenar.", "Por qué el coche gira mejor con un poco de freno.", "Qué pasa si se suelta el freno de golpe o si se mantiene demasiado."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1** y haz zoom en la **T3** (1270 a 1330 m) en **Freno** y **Volante** de la vuelta A.",
          "Busca el punto donde se cruzan: dónde el freno ya está bajando y el volante subiendo.",
          "Ahora haz lo mismo en la **T4** (2270 a 2330 m).",
          "En el grupo **Neumáticos**, mira la gráfica de **Carga** (delante y detrás) durante la frenada de la T4: ¿ves cómo se cruzan cuando el coche frena?",
          "Mira la vuelta **B** en la T3: ¿hace también trail braking? ¿Dónde está la diferencia con A?",
        ],
      },
      checks: [
        { q: "En la T4, ¿en qué metro llega a cero el freno de A?", kind: "number", answer: 2318, tol: 5, unit: "m", why: "Hacia 2318 m, ya con el volante al 29 %." },
        { q: "¿Qué porcentaje del peso está sobre el eje delantero frenando a −4 g en la T4?", kind: "number", answer: 53, tol: 3, unit: "%", why: "12 880 / (12 880 + 11 470) = 53 %, frente al 43 % antes de frenar." },
        { q: "Con m = 800 kg, a = 4 g, L = 3,4 m y una altura del centro de gravedad de 0,3 m, ¿cuánta carga pasa al eje delantero?", kind: "number", answer: 2770, tol: 100, unit: "N", why: "ΔF = 800 × 39,2 × 0,3 / 3,4 = 2770 N." },
        { q: "¿Hace B trail braking en la T3?", kind: "choice", options: ["No: suelta el freno de golpe", "Sí: suelta el freno girando, como A; su fallo está antes, en el punto y el pico de frenada"], answer: 1, why: "El final de la frenada de B se parece al de A. Su problema es el inicio." },
      ],
      quiz: [
        { q: "¿Qué es el trail braking?", options: ["Frenar en recta y soltar antes de girar", "Seguir frenando mientras se empieza a girar, soltando poco a poco", "Frenar con el pie izquierdo", "Frenar a fondo en la curva"], answer: 1, why: "El freno baja en rampa mientras sube el volante." },
        { q: "Transferencia de carga longitudinal al frenar:", options: ["m·a·h / L", "m·g·L", "a/h", "m·h/a"], answer: 0, why: "ΔFz = m·a·h/L." },
        { q: "¿Por qué el trail braking ayuda a girar?", options: ["Porque frena las ruedas delanteras", "Porque mantiene carga sobre las ruedas delanteras, que giran el coche", "Porque gasta menos", "No ayuda"], answer: 1, why: "Más carga delante, más agarre delante." },
        { q: "Si se suelta el freno de golpe al empezar a girar, el coche tiende a...", options: ["Sobrevirar", "Subvirar en la entrada", "Ir más rápido", "Nada"], answer: 1, why: "La carga vuelve atrás y el morro pierde agarre." },
      ],
      cards: [
        { front: "Trail braking en la telemetría", back: "El freno baja en rampa mientras sube el volante: se cruzan." },
        { front: "Transferencia de carga al frenar", back: "ΔFz = m · a · h / L (h: altura del CdG, L: batalla)." },
        { front: "LC26: reparto de carga antes y durante la frenada de la T4", back: "43 % delante antes de frenar → 53 % frenando a −4 g." },
        { front: "Tres razones del trail braking", back: "1. Aprovecha el círculo de fricción. 2. Mantiene carga delante. 3. Ayuda a rotar el coche." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w04-s3",
      title: "Diagnosticar una frenada",
      concept: `
Hoy montas tu **método** para diagnosticar cualquier frenada. Un buen ingeniero no improvisa: sigue siempre los mismos pasos, en el mismo orden, y así no se le escapa nada.

## Los cinco pasos

1. **¿Pierde tiempo aquí?** Mira el delta. Si no sube en la frenada, no hay nada que arreglar (aunque las líneas se vean distintas).
2. **¿Dónde empieza?** Compara el punto de frenada. ¿Antes, igual o después?
3. **¿Cuánto aprieta?** Compara el pico de freno y la deceleración (**ax**).
4. **¿A qué velocidad pasa?** Compara la velocidad mínima y dónde está.
5. **¿Vale la vuelta?** Si B frena más tarde y es más rápido, comprueba que la vuelta sea válida.

${FIG_ARBOL}

## Los tres patrones de frenada

| Patrón | Punto | Pico | Mínima | Diagnóstico | Orden |
|---|---|---|---|---|---|
| **Frena de más** | Antes | Más bajo | Igual | Pierde en la frenada | Frena más tarde |
| **Entra pasado** | Después | Igual o más alto | Más alta | Pierde en el vértice y la salida | Entra más despacio |
| **Frena flojo** | Igual | Más bajo | Más baja | No llega a frenar bien | Frena más tarde (y a veces más velocidad en curva) |

El primero es, con mucho, el más común. El segundo es engañoso: el piloto **parece** más rápido en la frenada (frena después), pero llega demasiado rápido, no puede girar, se va largo y sale mal. Lo estudiarás en la semana 8.

## Errores de lectura que hay que evitar

- **Mirar la altura del delta en vez de la pendiente.** Si la frenada de la T14 tiene el delta en +0,36 s, no significa que pierda 0,36 s ahí: los perdió antes.
- **Corregir lo que no pierde tiempo.** Si B frena 5 m antes en una curva pero el delta no sube, no toques nada: es ruido o una diferencia que no importa.
- **Corregir el síntoma en vez de la causa.** Si B pasa más lento por el vértice **porque** frenó demasiado antes y llegó a la curva ya despacio, la orden es sobre la frenada, no sobre la velocidad en curva.
- **Ignorar la validez de la vuelta.** Una vuelta más rápida pero inválida no vale nada.

## La temperatura de los frenos

Otra pista de cómo frena un piloto: los discos. En la frenada de la T4, el disco delantero izquierdo de la referencia pasa de **300 °C a 595 °C** en tres segundos. Los discos de carbono de un F1 trabajan bien entre unos 400 y 1000 °C.

- Un piloto que frena flojo calienta menos los discos.
- Si los discos están fríos (por ejemplo, tras un coche de seguridad), frenan peor y el piloto tiene que frenar antes.
- Si se calientan demasiado, se desgastan muy rápido: los equipos abren o cierran los **conductos de refrigeración** de los frenos según el circuito (semana 12).

<div class="example">

**Diagnóstico de la T2 del Caso 6, paso a paso.** (Lo harás tú en la práctica; aquí va la plantilla.)

1. Delta: ¿sube entre 650 y 870 m? → *(mídelo)*
2. Punto de frenada: A a ~682 m. B a *(mídelo)*.
3. Pico: A 65 %. B *(mídelo)*.
4. Mínima: A 134 km/h a 867 m. B *(mídelo)*.
5. Vuelta válida: *(míralo en la tabla)*.

Conclusión en una línea: *«T2: B frena X m antes con un pico del Y %, misma mínima → frena de más. Orden: frena más tarde, Z.»*

</div>
`,
      video: {
        query: "how to analyse braking data telemetry motorsport tutorial",
        why: "Busca un tutorial de análisis de frenada (de MoTeC, simracing o una escuela de ingenieros).",
        watch: ["En qué orden miran los canales.", "Cómo distinguen frenar de más de entrar pasado.", "Qué otros canales usan (deceleración, temperatura de frenos)."],
      },
      practice: {
        kind: "case",
        caseId: "caso-6",
        steps: [
          "Abre el **Caso 6** y pulsa **Empezar el caso**. Este caso tiene dos fallos; hoy solo diagnosticas el de **frenada**.",
          "Mira el **Delta** y encuentra en qué curva hay un fallo de frenada (el otro fallo es de paso por curva; déjalo para la semana que viene).",
          "Sigue los cinco pasos de la lección y rellena la plantilla del ejemplo en tus apuntes.",
          "Mira también la gráfica de **Temperatura de frenos** (grupo Neumáticos) en esa frenada: ¿calienta B menos los discos?",
          "Escribe la orden que darías. **No la mandes**: la usarás el viernes.",
        ],
      },
      checks: [
        { q: "¿En qué curva tiene el fallo de frenada el piloto del Caso 6?", kind: "choice", options: ["T2", "T3", "T4", "T14"], answer: 0, why: "En la T2: frena antes que la referencia." },
        { q: "¿Qué temperatura alcanza el disco delantero izquierdo de A al final de la frenada de la T4?", kind: "number", answer: 595, tol: 15, unit: "°C", why: "Unos 595 °C, desde 300 °C antes de frenar." },
        { q: "B frena 20 m después que A, pasa 8 km/h más rápido por el vértice y su vuelta no es válida. ¿Qué patrón es?", kind: "choice", options: ["Frena de más", "Entra pasado", "Frena flojo", "Perfecto"], answer: 1, why: "Frena después, mínima más alta e inválida: entra pasado." },
        { q: "B pasa más lento por el vértice porque frenó demasiado pronto y llegó ya lento. ¿Qué orden das?", kind: "choice", options: ["Lleva más velocidad en la curva", "Frena más tarde", "Acelera antes", "Ninguna"], answer: 1, why: "Hay que corregir la causa (la frenada), no el síntoma." },
      ],
      quiz: [
        { q: "¿Cuál es el primer paso para diagnosticar una frenada?", options: ["Mirar el freno", "Mirar si el delta sube ahí", "Preguntar al piloto", "Cambiar el reglaje"], answer: 1, why: "Si no pierde tiempo, no hay nada que arreglar." },
        { q: "Frena antes, pico más bajo, misma mínima:", options: ["Frena de más", "Entra pasado", "Frena flojo", "Perfecto"], answer: 0, why: "El patrón más común." },
        { q: "¿Por qué hay que comprobar la validez de la vuelta?", options: ["Por estética", "Porque una vuelta más rápida pero inválida no vale", "Por los frenos", "No hace falta"], answer: 1, why: "Entrar pasado puede dar tiempos falsos." },
        { q: "Discos de carbono de F1, rango de trabajo aproximado:", options: ["50-100 °C", "400-1000 °C", "2000 °C", "0 °C"], answer: 1, why: "Por debajo frenan mal; por encima se desgastan rápido." },
      ],
      cards: [
        { front: "Los 5 pasos para diagnosticar una frenada", back: "1. ¿Sube el delta? 2. Punto de frenada. 3. Pico y deceleración. 4. Velocidad mínima. 5. ¿Vuelta válida?" },
        { front: "Patrón «entra pasado»", back: "Frena después, mínima más alta, sale mal (y a veces vuelta inválida). Orden: entra más despacio." },
        { front: "Síntoma frente a causa", back: "Si la mínima es baja porque frenó demasiado pronto, se corrige la frenada, no la curva." },
        { front: "Disco delantero del LC26 en la T4", back: "De 300 a 595 °C en una frenada de 3,7 s." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w04-s4",
      title: "Práctica: Caso 1",
      concept: `
Hoy resuelves tu primer caso completo como ingeniero de pista. Tienes todo lo necesario: sabes leer el delta, diagnosticar una frenada y cómo responde el piloto a las órdenes. Esta sesión es casi toda práctica.

## El ciclo, en serio

Repasa el método de la semana 1, que ahora vas a usar de verdad:

1. **Comparar**: la vuelta del piloto contra la referencia.
2. **Dónde**: el delta.
3. **Por qué**: los cinco pasos de la frenada.
4. **Decidir**: una orden por curva, con su intensidad.
5. **Comprobar**: mandar al piloto a pista y ver la nueva vuelta.

Y vuelta a empezar hasta que el piloto esté a **0,02 s o menos** de la referencia con una vuelta válida.

## Cómo elegir la intensidad

En la semana 4 calculaste qué porcentaje de deceleración se guarda el piloto en cada frenada:

$$\\text{margen} \\approx 1 - \\frac{\\bar a_B}{\\bar a_A} = 1 - \\frac{d_A}{d_B}$$

Cada paso de "frena más tarde" quita aproximadamente un 10 % de ese margen. Pero ojo: la relación entre el margen del piloto y lo que mides no es exacta (el piloto también cambia cómo reparte la frenada). Así que:

- **Empieza con una estimación razonable**, sin miedo a quedarte corto.
- **Mira el resultado** y ajusta. Si el delta en esa curva baja pero no desaparece, falta. Si se pasa (frena después que la referencia, mínima más alta), sobra.

## Una curva o todas a la vez

Puedes mandar órdenes para varias curvas en la misma salida a pista. Ventajas e inconvenientes:

| Estrategia | Ventaja | Inconveniente |
|---|---|---|
| Todas a la vez | Menos salidas a pista | Si algo sale mal, cuesta saber qué orden lo causó |
| Una por una | Ves el efecto de cada orden | Más salidas a pista |

En un fin de semana real, el tiempo en pista es muy limitado y los ingenieros intentan corregir varias cosas por salida, pero **solo si son independientes** (curvas distintas, efectos que no se mezclan). Las dos frenadas del Caso 1 lo son.

## La tabla de intentos

Cada vez que mandas al piloto a pista, el caso guarda un intento con su tiempo y el **tiempo perdido por curva**. Úsala para:

- Ver qué curvas ya están resueltas (≈ 0).
- Ver si una orden ha empeorado otra curva (no debería, si son independientes).
- Contar cuántas salidas necesitas. Un buen ingeniero lo resuelve en pocas.

## Qué escribir después

Cuando lo resuelvas, escribe en tus apuntes un **informe de sesión** de tres líneas, como haría un ingeniero real:

> *Caso 1. Diagnóstico: frena de más en T3 (34 m antes, pico 40 % frente a 61 %) y T14 (24 m antes, 41 % frente a 61 %). Órdenes: ... Resultado: ... en N salidas.*
`,
      video: {
        query: "F1 race engineer radio driver feedback braking corner",
        why: "Escucha cómo hablan de verdad un ingeniero y un piloto sobre las frenadas: mensajes cortos, concretos y con números.",
        watch: ["Mensajes del tipo «puedes frenar más tarde en la 3».", "Cómo el ingeniero da un dato y no una opinión.", "Cuántas cosas le dice a la vez (pocas)."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1**. Si quieres empezar de cero, pulsa **Reiniciar el caso**.",
          "Con el diagnóstico de la semana (T3 y T14), elige la orden y la intensidad para cada curva.",
          "Añade las dos órdenes y pulsa **Mandar al piloto a pista**. Espera la nueva vuelta (unos 20 s).",
          "Mira la tabla de intentos y el delta del nuevo intento. ¿Queda tiempo en alguna curva? ¿Te has pasado en alguna?",
          "Ajusta y repite hasta que el caso aparezca como **resuelto**. Escribe el informe de sesión en tus apuntes.",
        ],
      },
      checks: [
        { q: "¿En cuántas salidas a pista lo has resuelto? (cualquier número es válido; lo importante es apuntarlo)", kind: "number", answer: 0, tol: 100, unit: "salidas", why: "Con un buen diagnóstico se puede resolver en 1 o 2 salidas. Si has necesitado más, repasa cómo estimaste la intensidad." },
        { q: "Una vez resuelto, ¿cuántos pasos de «frena más tarde» has necesitado en total en la T3? (un poco = 1, bastante = 2, mucho = 3, y se suman)", kind: "number", answer: 3, tol: 0, unit: "pasos", why: "Tres pasos: el piloto se guardaba un 30 % de la deceleración. Encaja con lo medido: 23 % menos de deceleración media (el resto se lo comía al empezar antes)." },
        { q: "¿Y en la T14?", kind: "number", answer: 3, tol: 0, unit: "pasos", why: "También tres. Los dos fallos son del mismo tamaño aunque los metros no coinciden (34 m en la T3 y 24 m en la T14): la T14 llega a menos velocidad y la misma falta de deceleración se traduce en menos metros." },
        { q: "Si te pasas (por ejemplo, 4 pasos), ¿qué ves en la telemetría?", kind: "choice", options: ["B frena después que A, pasa más rápido por el vértice y sale peor", "Nada", "B frena todavía antes", "El coche se para"], answer: 0, why: "Pasa a ser «entra pasado»: el fallo contrario." },
      ],
      quiz: [
        { q: "¿Cuándo se puede corregir varias curvas en la misma salida?", options: ["Nunca", "Cuando los fallos son independientes", "Siempre", "Solo en clasificación"], answer: 1, why: "Así sabes qué orden causó cada efecto." },
        { q: "Tras tu orden, el delta en la T3 baja pero no desaparece. ¿Qué haces?", options: ["Dar otra orden en el mismo sentido", "Dar la orden contraria", "Dejarlo", "Cambiar de curva"], answer: 0, why: "Falta corregir un poco más." },
        { q: "Tras tu orden, B frena después que A y la mínima es más alta. ¿Qué ha pasado?", options: ["Te has pasado: ahora entra pasado", "Está perfecto", "Ha frenado antes", "Error del simulador"], answer: 0, why: "Hay que deshacer parte de la orden." },
        { q: "¿Qué lleva un buen informe de sesión?", options: ["Opiniones", "Diagnóstico con números, órdenes y resultado", "Solo el tiempo", "Nada"], answer: 1, why: "Corto, concreto y con números." },
      ],
      cards: [
        { front: "Criterio de caso resuelto", back: "A 0,02 s o menos de la referencia, con vuelta válida." },
        { front: "Margen de deceleración estimado", back: "margen ≈ 1 − d_A / d_B (distancias de frenada hasta la misma mínima)." },
        { front: "Si te pasas con «frena más tarde»...", back: "Aparece el fallo contrario: entra pasado (frena después, mínima más alta, sale mal)." },
        { front: "Formato de informe de sesión", back: "Diagnóstico (con números) → órdenes → resultado (tiempo y número de salidas)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w04-s5",
      title: "Test de la frenada",
      concept: `
Última sesión del bloque de frenada. Hoy consolidas lo aprendido con un repaso y otro caso, sin ayuda: el fallo de frenada del **Caso 6** que diagnosticaste el miércoles.

## Resumen de la semana

**Por qué la frenada.** Mucho tiempo, poco riesgo, solo pilotaje. Un piloto sin confianza frena antes y más suave.

**Las medidas.** Punto de frenada, pico de presión, deceleración (ax), velocidad mínima y validez de la vuelta. La relación de deceleraciones medias:

$$\\frac{\\bar a_B}{\\bar a_A} = \\frac{d_A}{d_B}$$

**El trail braking.** Soltar el freno girando. Tres razones: el círculo de fricción, la transferencia de carga ($\\Delta F_z = m a h / L$) y la rotación del coche. En la telemetría, freno y volante se cruzan.

**El diagnóstico en cinco pasos.** Delta → punto → pico → mínima → validez.

**Los tres patrones.** Frena de más (el más común), entra pasado (engañoso) y frena flojo.

## La física detrás, en una tabla

| Concepto | Fórmula | Dato del LC26 |
|---|---|---|
| Distancia de frenada | $d = \\dfrac{v_1^2 - v_2^2}{2\\bar a}$ | T4: 307 → 84 km/h en 151 m |
| Deceleración máxima | $a = \\mu g (1 + F_{aero}/mg)$ | −4,07 g |
| Transferencia de carga | $\\Delta F_z = m a h / L$ | 43 % → 53 % delante |
| Círculo de fricción | $\\sqrt{a_x^2 + a_y^2} \\le a_{max}$ | El "círculo" se encoge en la frenada |

## Lo que un ingeniero real añadiría

En un equipo de verdad, una frenada también se analiza con:

- **La presión de freno en bar** (no en %): permite comparar coches distintos. Un F1 llega a más de 150 bar.
- **El reparto de frenada** (*brake balance*): qué parte de la frenada hacen las ruedas delanteras. Lo verás en la semana 12.
- **El slip ratio**: si alguna rueda se bloquea (semana 9).
- **La migración de freno**: algunos coches cambian el reparto automáticamente durante la frenada.

<div class="example">

**Un ejemplo de pregunta de entrevista para ingeniero de rendimiento.** *«Tu piloto pierde 0,2 s en la frenada de la curva 1 frente a su compañero. ¿Qué miras?»*

Respuesta de manual: el delta para confirmar dónde exactamente; punto de frenada y pico de presión; deceleración en g; velocidad mínima; reparto de frenada y temperaturas de discos y neumáticos (por si es el coche y no el piloto); y si el compañero tiene la vuelta válida. Exactamente lo que has aprendido esta semana.

</div>
`,
      video: {
        query: "F1 brake by wire brake balance explained",
        why: "Un adelanto de la semana 12: cómo se reparte la frenada entre los ejes en un F1 moderno.",
        watch: ["Qué es el reparto de frenada y por qué el piloto lo cambia curva a curva.", "Cómo afecta el sistema híbrido a la frenada trasera.", "Por qué los discos tienen que estar a cierta temperatura."],
      },
      practice: {
        kind: "case",
        caseId: "caso-6",
        steps: [
          "Abre el **Caso 6** y recupera el diagnóstico de la **T2** que escribiste el miércoles.",
          "Manda solo la orden de la **T2** (el otro fallo, en la T6-7, es de paso por curva: lo resolverás la semana que viene).",
          "Comprueba en la tabla de intentos que el tiempo perdido en la T2 desaparece y que no empeora nada más.",
          "Si te pasas o te quedas corto, ajusta. Escribe tu informe de sesión.",
          "Después haz el **test de la semana** (al final de la lista de sesiones de la semana 4).",
        ],
      },
      checks: [
        { q: "En la T2, ¿en qué metro empieza a frenar A?", kind: "number", answer: 682, tol: 8, unit: "m", why: "Hacia 682 m, desde 299 km/h." },
        { q: "¿Cuál es la velocidad mínima de A en la T2?", kind: "number", answer: 134, tol: 3, unit: "km/h", why: "134 km/h, hacia 867 m." },
        { q: "Tras corregir la T2, ¿cuánto tiempo pierde ya el piloto en la T2 según la tabla de intentos?", kind: "number", answer: 0, tol: 0.02, unit: "s", why: "Prácticamente cero. El resto del tiempo que pierde está en la T6-7." },
        { q: "¿Qué canal usarías para confirmar que B frena más flojo, sin depender del pedal?", kind: "choice", options: ["Velocidad", "Aceleración longitudinal (ax)", "Marcha", "rpm"], answer: 1, why: "La deceleración real en g." },
      ],
      quiz: [
        { q: "¿Cuál es el error de frenada más común?", options: ["Frenar de más (antes y más suave)", "Entrar pasado", "No frenar", "Bloquear"], answer: 0, why: "Es lo que hace cualquiera que busca margen." },
        { q: "La firma del trail braking en la telemetría es...", options: ["Freno y volante se cruzan", "Freno a cero antes de girar", "Gas y freno a la vez", "Volante recto"], answer: 0, why: "El freno baja en rampa mientras sube el volante." },
        { q: "Un F1 puede superar en presión de freno...", options: ["5 bar", "20 bar", "150 bar", "1000 bar"], answer: 2, why: "Más de 150 bar en las frenadas fuertes." },
        { q: "El reparto de frenada es...", options: ["La temperatura de los discos", "Qué parte de la frenada hace cada eje", "El punto de frenada", "La marcha"], answer: 1, why: "Lo verás en la semana 12." },
      ],
      cards: [
        { front: "Resumen de la semana de frenada", back: "Medir punto, pico, deceleración, mínima y validez. Diagnóstico en 5 pasos. Tres patrones. Trail braking." },
        { front: "T2 de RISE", back: "Frenada a ~682 m desde 299 km/h, mínima 134 km/h a 867 m, en 4ª." },
        { front: "Qué más mira un ingeniero real en una frenada", back: "Presión en bar, reparto de frenada, slip ratio (bloqueos), temperaturas de discos y neumáticos." },
      ],
    },
  ],
  test: [
    { q: "Un piloto sin confianza normalmente...", options: ["Frena más tarde", "Frena antes y más suave", "No frena", "Frena igual"], answer: 1, why: "Busca margen." },
    { q: "B frena antes, con pico más bajo, y pasa a la misma velocidad mínima. Orden:", options: ["Frena más tarde", "Entra más despacio", "Acelera antes", "Nada"], answer: 0, why: "Frena de más." },
    { q: "B frena después, mínima más alta y vuelta inválida. Orden:", options: ["Frena más tarde", "Entra más despacio", "Acelera antes", "Nada"], answer: 1, why: "Entra pasado." },
    { q: "Si d_A = 120 m y d_B = 150 m (misma v₁ y v₂), B decelera de media...", options: ["20 % menos", "25 % más", "Igual", "50 % menos"], answer: 0, why: "120/150 = 0,8." },
    { q: "La transferencia de carga longitudinal es...", options: ["m·a·h/L", "m·g", "a·L/h", "μ·N"], answer: 0, why: "ΔFz = m·a·h/L." },
    { q: "La firma del trail braking:", options: ["Freno y volante se cruzan", "Freno vertical antes de girar", "Gas en la frenada", "Volante a cero"], answer: 0, why: "Rampa de freno con volante subiendo." },
    { q: "El primer paso para diagnosticar una frenada es...", options: ["Mirar el freno", "Mirar si el delta sube ahí", "Preguntar al piloto", "Cambiar el reglaje"], answer: 1, why: "Si no pierde tiempo, no se toca." },
    { q: "Dos órdenes «frena más tarde, un poco» equivalen a...", options: ["Un poco", "Bastante", "Mucho", "Nada"], answer: 1, why: "1 + 1 = 2 pasos." },
    { q: "Si te pasas corrigiendo una frenada de más, aparece...", options: ["El mismo fallo", "El fallo contrario: entra pasado", "Nada", "Un trompo siempre"], answer: 1, why: "Corregir de más lleva al fallo contrario." },
    { q: "En la frenada de la T4, el reparto de carga del LC26 pasa de...", options: ["53 % a 43 % delante", "43 % a 53 % delante", "50 % a 50 %", "30 % a 70 %"], answer: 1, why: "La carga se va al morro al frenar." },
  ],
};

export default content;
