import type { WeekContent } from "../types";

const FIG_LINEA = `<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<path d="M60,290 L60,120 A100,100 0 0 1 160,20 L620,20" fill="none" stroke="#3a3e48" stroke-width="2"/>
<path d="M170,290 L170,130 A0,0 0 0 1 170,130 L620,130" fill="none" stroke="#3a3e48" stroke-width="2"/>
<path d="M115,290 L115,125 A55,55 0 0 1 170,75 L620,75" fill="none" stroke="#6d7079" stroke-width="1.5" stroke-dasharray="5 4"/>
<path d="M68,290 L68,250 C68,160 120,128 170,128 C260,128 300,30 620,28" fill="none" stroke="#c8f31d" stroke-width="2.5"/>
<circle cx="170" cy="129" r="5" fill="#e76624"/><text x="180" y="150" fill="#e76624">vértice (punto de cuerda)</text>
<text x="340" y="66" fill="#6d7079">por el centro: radio pequeño</text>
<text x="330" y="22" fill="#c8f31d" dy="-6">trazada: de fuera a dentro y a fuera, radio grande</text>
<text x="20" y="290" fill="#9a9ca5" font-size="11">entrada</text><text x="575" y="50" fill="#9a9ca5" font-size="11">salida</text>
</svg><figcaption>La trazada aprovecha todo el ancho de la pista para hacer el radio lo más grande posible. Más radio, más velocidad: v = √(μ·g·r).</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w05-s1",
      title: "Vértice y velocidad mínima",
      concept: `
La semana pasada corregiste frenadas. Esta semana subes un nivel: el **paso por curva**. Aquí los errores son más sutiles, porque el piloto puede frenar en el sitio correcto y aun así perder tiempo... por pasar demasiado lento.

## La velocidad mínima: el número de cada curva

Cada curva tiene un número que la resume: la **velocidad mínima**, la que lleva el coche en el vértice. Es el resultado de todo lo que viste en la semana 3:

$$v_{\\min} = \\sqrt{\\frac{\\mu\\, g\\, r}{1 - \\mu k r / m}}$$

Si el piloto va más lento que eso, está **dejando agarre sin usar**. Si intenta ir más rápido, el coche desliza y se va largo.

Las velocidades mínimas de la referencia en RISE:

| Curva | Velocidad mínima | Dónde |
|---|---|---|
| T2 | 134 km/h | 867 m |
| T3 | 61 km/h | 1319 m |
| T4 | 84 km/h | 2344 m |
| T6-7 | 102 km/h | 3428 m |
| T8-9 | 147 km/h | 3822 m |
| T10-11 | 172 km/h | 4301 m |
| T12-13 | 174 km/h | 4522 m |
| T14 | 78 km/h | 4995 m |

La **T5** es especial: no tiene un vértice lento. Es una curva larga y rápida (de 220 a 260 km/h) que se hace sin frenar y casi a fondo.

## Por qué la velocidad mínima pesa tanto

Ir más lento en el vértice tiene un **efecto doble**:

1. **En la curva**: recorres el vértice más lento. Y recuerda: la pérdida va con $1/v^2$, así que en las zonas lentas pesa muchísimo.
2. **En la salida y la recta siguiente**: empiezas a acelerar desde una velocidad más baja, así que vas más lento **durante toda la aceleración**, hasta que el coche llega a una velocidad en la que la potencia manda y las dos vueltas se igualan.

Recuerda la fórmula de la semana 2:

$$\\Delta t \\approx \\frac{L\\, \\overline{\\Delta v}}{\\bar v^2}$$

<div class="example">

**Cuánto cuesta un vértice lento.** Imagina que en la T6-7 el piloto pasa a 92 km/h en vez de a 102 km/h. Durante los ~100 m alrededor del vértice va de media unos 10 km/h (2,8 m/s) más lento, a unos 100 km/h (27,8 m/s):

$$\\Delta t \\approx \\frac{100 \\times 2{,}8}{27{,}8^2} = 0{,}36\\ \\text{s}$$

Y después arrastra la diferencia en la aceleración. ¡Más de un tercio de segundo por 10 km/h en un vértice!

</div>

## Vértice lento: las tres causas

Cuando un piloto pasa más lento por el vértice, hay que saber **por qué**:

| Causa | Cómo se ve | Orden |
|---|---|---|
| Frena de más (llega ya lento) | Frena antes, mínima baja | Frena más tarde |
| No se atreve en la curva | Frena en su sitio (o incluso levanta), mínima baja, aceleración lateral menor | Lleva más velocidad en la curva |
| El coche no le deja (subviraje) | Mucho volante, aceleración lateral menor, el coche no gira | Cambiar el reglaje (semana 11-12) |

Esta semana te centras en la segunda: el piloto que **no se atreve** a llevar el coche al límite en la curva. Es típico en curvas rápidas, donde un error cuesta caro y el piloto necesita confiar en la carga aerodinámica.

## Cómo encontrar el vértice en los datos

- **Velocidad mínima**: el valle de la gráfica de velocidad.
- **Volante máximo**: suele estar muy cerca.
- **Transición freno-gas**: el freno ya está a cero y el gas empieza a subir.
- **Aceleración lateral**: alta y estable alrededor del vértice.
`,
      video: {
        query: "minimum corner speed racing explained apex speed telemetry",
        why: "Busca un vídeo que explique la velocidad mínima en curva y cómo se compara entre pilotos.",
        watch: ["Por qué la velocidad mínima es el número que resume cada curva.", "Cómo afecta a la recta siguiente.", "La diferencia entre las curvas lentas y las rápidas."],
      },
      practice: {
        kind: "case",
        caseId: "caso-8",
        steps: [
          "Abre el **Caso 8** y pulsa **Empezar el caso**. El enunciado dice que hay un único fallo: encuéntralo con el **Delta**.",
          "Cuando localices la curva, compara la velocidad de A y B en toda la curva y a la salida.",
          "Mira el **Freno** y el **Acelerador** en esa curva. ¿Qué hace B que no hace A?",
          "Mira cómo sigue el delta en la recta siguiente: ¿deja de subir justo al salir de la curva o sigue subiendo un poco?",
        ],
      },
      checks: [
        { q: "¿En qué curva pierde el tiempo el piloto del Caso 8?", kind: "choice", options: ["T3", "T4", "T5", "T14"], answer: 2, why: "En la T5, la curva rápida." },
        { q: "¿Cuánto tiempo pierde en la T5 (de ~2490 a ~2790 m)?", kind: "number", answer: 0.41, tol: 0.04, unit: "s", why: "Unos 0,41 s. Y la pérdida sigue un poco en la recta siguiente." },
        { q: "¿Qué velocidad mínima lleva B en la T5? (A no baja de 222 km/h en la curva)", kind: "number", answer: 203, tol: 4, unit: "km/h", why: "Unos 203 km/h, hacia 2560 m. A pasa por ahí a 226 km/h." },
        { q: "¿Qué hace B en la entrada de la T5 que no hace A?", kind: "choice", options: ["Frena (pico del ~71 % a 2532 m) cuando A pasa sin frenar", "Acelera antes", "Gira menos", "Nada"], answer: 0, why: "A hace la T5 sin tocar el freno; B frena a 2532 m desde 219 km/h." },
      ],
      quiz: [
        { q: "¿Qué número resume una curva?", options: ["El punto de frenada", "La velocidad mínima", "La marcha", "La temperatura"], answer: 1, why: "Es el resultado del agarre y el radio." },
        { q: "¿Por qué un vértice lento tiene un efecto doble?", options: ["Porque se pierde en la curva y en la aceleración siguiente", "Porque gasta más", "Por el reglamento", "No lo tiene"], answer: 0, why: "Se sale desde menos velocidad." },
        { q: "B frena en su sitio, pero pasa más lento y con menos aceleración lateral. Orden:", options: ["Frena más tarde", "Lleva más velocidad en la curva", "Acelera antes", "Entra más despacio"], answer: 1, why: "No se atreve en la curva." },
        { q: "¿Cuál es la velocidad mínima de la T3 de referencia?", options: ["61 km/h", "84 km/h", "134 km/h", "226 km/h"], answer: 0, why: "La horquilla de la T3." },
      ],
      cards: [
        { front: "Velocidades mínimas de RISE (referencia)", back: "T2 134 · T3 61 · T4 84 · T6-7 102 · T8-9 147 · T10-11 172 · T12-13 174 · T14 78 km/h. La T5 se hace a 220-260 sin frenar." },
        { front: "Tres causas de un vértice lento", back: "Frena de más (llega lento) · no se atreve en la curva · el coche subvira." },
        { front: "Caso 8", back: "Un fallo en la T5: frena a 2532 m (A no frena), pasa a ~203 km/h en vez de ~226. Pierde ~0,41 s en la curva." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w05-s2",
      title: "Aceleración lateral y agarre usado",
      concept: `
La velocidad mínima te dice **cuánto** más lento pasa un piloto. La **aceleración lateral** te dice **cuánto agarre está usando**. Con ella puedes responder la pregunta clave del paso por curva: ¿hay margen para ir más rápido?

## Aceleración lateral y velocidad

En una curva de radio $r$:

$$a_y = \\frac{v^2}{r}$$

Si dos pilotos hacen la **misma trazada** (mismo radio) y uno va un 10 % más lento, su aceleración lateral es:

$$\\frac{a_{y,B}}{a_{y,A}} = \\left(\\frac{v_B}{v_A}\\right)^2 = 0{,}9^2 = 0{,}81$$

Un 19 % menos. La aceleración lateral es **más sensible** que la velocidad: es una lupa para ver si un piloto aprovecha el agarre.

¿Cómo sabes si hacen la misma trazada? Mira el **volante**: si los dos giran lo mismo en el mismo sitio, la trazada es prácticamente la misma (en ese caso, la diferencia de aceleración lateral es solo por la velocidad).

## El agarre disponible

¿Cuánto podría dar el coche en esa curva? Con la fórmula de la semana 3:

$$a_{y,\\max}(v) = \\mu g \\left(1 + \\frac{k v^2}{m g}\\right)$$

Y el **agarre usado** es:

$$\\text{agarre usado} = \\frac{a_y}{a_{y,\\max}(v)}$$

<div class="example">

**El agarre usado en la T5 del Caso 8.** A 230 km/h (63,9 m/s), con μ = 1,48, k = 2,8 y m = 800 kg:

$$a_{y,\\max} = 1{,}48 \\times 9{,}81 \\times \\left(1 + \\frac{2{,}8 \\times 63{,}9^2}{7850}\\right) = 14{,}5 \\times 2{,}46 = 35{,}7\\ \\text{m/s}^2 = 3{,}6\\ g$$

| | Velocidad (2580 m) | $a_y$ | Agarre usado |
|---|---|---|---|
| A | 230 km/h | 2,23 g | 62 % |
| B | 205 km/h | 1,73 g | 48 % (con su propia $a_{y,\\max}$ a 205 km/h: 3,1 g → 56 %) |

Ninguno de los dos va al límite de agarre en la T5: es una curva **de potencia** (semana 3). Pero B, además, levanta y frena: va un 10 % más lento sin necesidad.

</div>

## Las curvas rápidas y la confianza

En una curva lenta, si el piloto se pasa un poco, el coche desliza y lo corrige. En una curva **rápida**, a 230 km/h, si el coche se va, el golpe es enorme. Por eso las curvas rápidas son las que más **confianza** necesitan, y donde más se nota un piloto inseguro:

- Levanta el pie (o incluso frena) a la entrada.
- Aceleración lateral más baja de lo que el coche puede dar.
- Velocidad más baja en toda la curva, no solo en el vértice.

En la T5 del Caso 8, B pasa entre 20 y 25 km/h más lento **en toda la curva** (de 2540 a 2780 m), con la misma trazada (el volante es idéntico).

## Lo que el ingeniero puede hacer

1. **Darle datos**: "En la 5, la referencia no frena y lleva 226 km/h en el vértice". Un dato concreto da confianza.
2. **Pedirle progresión**: "lleva un poco más de velocidad en la 5" y ver la siguiente vuelta.
3. **Mirar el coche**: si el coche subvira o sobrevira en esa curva, el piloto no se atreverá. Quizá hace falta más carga aerodinámica o cambiar el balance (semanas 11 y 16).

## Cómo responde el piloto alumno

La orden **«Lleva más velocidad en la curva»** sube la velocidad objetivo del piloto en toda esa curva. Cada paso son aproximadamente un **3,5 %** de velocidad. La orden contraria es **«Entra más despacio»**.

Para estimar cuántos pasos hacen falta:

$$\\text{déficit} = 1 - \\frac{v_B}{v_A}, \\qquad \\text{pasos} \\approx \\frac{\\text{déficit}}{0{,}035}$$

Mide la relación de velocidades en varios puntos de la curva (no solo en el mínimo) y usa la media.
`,
      video: {
        query: "F1 high speed corner confidence downforce Copse Maggotts onboard",
        why: "Busca una onboard de una curva muy rápida (Copse, Maggotts-Becketts, 130R, Eau Rouge).",
        watch: ["Si el piloto levanta el pie o pasa a fondo.", "Las fuerzas laterales (aparecen en algunos gráficos de TV).", "Cómo cambia la confianza con el coche (pilotos que dicen que el coche «no les deja»)."],
      },
      practice: {
        kind: "case",
        caseId: "caso-8",
        steps: [
          "Abre el **Caso 8** y haz zoom en la **T5** (2480 a 2820 m).",
          "Compara **Volante** de A y B: ¿es la misma trazada?",
          "Compara **Aceleración lateral**: mide la de A y B en tres puntos (2580, 2680 y 2760 m).",
          "Mide la velocidad de A y B en los mismos tres puntos y calcula $v_B/v_A$ en cada uno. Haz la media.",
          "Con el déficit medio, calcula cuántos pasos de «Lleva más velocidad en la curva» necesitarías. Apúntalo, sin mandarlo.",
        ],
      },
      checks: [
        { q: "¿Es la misma trazada? (compara el volante de A y B en la T5)", kind: "choice", options: ["Sí, el volante es casi idéntico", "No, B gira mucho más"], answer: 0, why: "El volante es prácticamente el mismo: la diferencia de aceleración lateral es solo por la velocidad." },
        { q: "A 2580 m, ¿qué aceleración lateral tiene B?", kind: "number", answer: 1.73, tol: 0.1, unit: "g", why: "1,73 g, frente a 2,23 g de A." },
        { q: "Si v_B/v_A = 0,89 con la misma trazada, ¿cuánto vale a_y,B / a_y,A?", kind: "number", answer: 0.79, tol: 0.02, unit: "", why: "0,89² = 0,79." },
        { q: "Con un déficit de velocidad del 10 % y pasos del 3,5 %, ¿cuántos pasos (redondeando) necesitas?", kind: "number", answer: 3, tol: 0, unit: "pasos", why: "0,10 / 0,035 ≈ 2,9 → 3 pasos («mucho»)." },
      ],
      quiz: [
        { q: "Con la misma trazada, un 10 % menos de velocidad da...", options: ["10 % menos de a_y", "19 % menos de a_y", "Igual a_y", "20 % más"], answer: 1, why: "a_y ∝ v²: 0,9² = 0,81." },
        { q: "¿Cómo compruebas que dos pilotos hacen la misma trazada?", options: ["Por la velocidad", "Por el volante", "Por las rpm", "Por el freno"], answer: 1, why: "Si giran lo mismo en el mismo sitio, la trazada es la misma." },
        { q: "Agarre usado =", options: ["a_y / a_y,máx(v)", "v / r", "μ·N", "a_x · a_y"], answer: 0, why: "La fracción del agarre disponible que usa." },
        { q: "¿Por qué las curvas rápidas necesitan más confianza?", options: ["Porque un error cuesta mucho más", "Porque se frena más", "Por el reglamento", "No la necesitan"], answer: 0, why: "Un despiste a 230 km/h es un golpe grande." },
      ],
      cards: [
        { front: "a_y con la misma trazada", back: "a_y,B / a_y,A = (v_B / v_A)². La aceleración lateral es una lupa de la velocidad." },
        { front: "Agarre disponible a velocidad v", back: "a_y,máx = μ·g·(1 + k·v² / (m·g))" },
        { front: "Un paso de «Lleva más velocidad en la curva»", back: "≈ 3,5 % de velocidad en toda la curva." },
        { front: "Pasos necesarios en paso por curva", back: "pasos ≈ (1 − v_B/v_A) / 0,035, con la media de varios puntos de la curva." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w05-s3",
      title: "La línea ideal",
      concept: `
Hasta ahora has dado por hecho que el piloto sigue "la trazada". Pero ¿qué es la trazada ideal y por qué es esa? Hoy entiendes la geometría de una curva: cómo un piloto convierte el ancho de la pista en velocidad.

## Más radio, más velocidad

La velocidad máxima en curva crece con la raíz del radio: $v = \\sqrt{\\mu g r}$. El radio no lo decide el circuito: lo decide **la línea que sigue el piloto**. Si usa todo el ancho de la pista, puede hacer un radio mucho mayor que el de la propia curva.

${FIG_LINEA}

La trazada clásica: **de fuera a dentro y a fuera**:

1. **Entrada** por el exterior de la pista.
2. **Vértice** (o punto de cuerda) pegado al interior.
3. **Salida** abriendo hasta el exterior.

## La geometría, con números

Para una curva de radio interior $R_i$, ancho de pista $w$ y ángulo de giro $\\theta$, el radio de la trazada que toca el exterior a la entrada, el interior en el vértice y el exterior a la salida es:

$$r = R_i + \\frac{w}{1 - \\cos(\\theta/2)}$$

<div class="example">

**Una curva de 90° de 15 m de radio interior y 12 m de ancho.**

- Por el centro de la pista: $r = 15 + 6 = 21$ m.
- Con la trazada: $r = 15 + \\dfrac{12}{1 - \\cos 45°} = 15 + \\dfrac{12}{0{,}293} = 56$ m.

Con $\\mu = 1{,}5$ (sin aero): por el centro, $v = \\sqrt{1{,}5 \\times 9{,}81 \\times 21} = 17{,}6$ m/s $= 63$ km/h. Con la trazada, $v = \\sqrt{1{,}5 \\times 9{,}81 \\times 56} = 28{,}7$ m/s $= 103$ km/h.

¡**Un 63 % más rápido** solo por usar el ancho de la pista!

</div>

Fíjate en cómo cambia con el ángulo: en una curva suave (θ pequeño), $1 - \\cos(\\theta/2)$ es muy pequeño y el radio de la trazada es enorme: la curva casi desaparece (por eso muchas curvas rápidas se hacen a fondo). En una horquilla (θ = 180°), $r = R_i + w$: la trazada ayuda menos.

## El vértice tardío

La trazada geométrica (un solo radio constante) es la más rápida **en la curva**, pero no siempre la más rápida **en la vuelta**. Si después de la curva viene una recta larga, interesa **salir más rápido** aunque se pase un poco más lento por la curva. Para eso, el piloto:

- **Retrasa el vértice**: gira un poco más tarde y toca el interior más adelante.
- Hace la primera parte de la curva más cerrada (más lenta) y la segunda más abierta.
- Así puede **acelerar antes** y con el volante más recto.

Es el **vértice tardío** (*late apex*), y es la norma en las curvas que llevan a rectas largas, como la T3 de RISE (que lleva a la recta de 850 m hasta la T4).

| Tipo de curva | Vértice | Por qué |
|---|---|---|
| Antes de una recta larga | Tardío | La salida se paga en toda la recta |
| Después de una recta larga | Algo temprano | Aprovechar la frenada |
| Curvas enlazadas (chicanes, eses) | Compromiso | Sacrificar la primera para hacer bien la segunda |

## Curvas enlazadas

En las zonas de curvas encadenadas (la T8-13 de RISE), no se puede hacer la trazada ideal en todas: la salida de una es la entrada de la siguiente. La regla es: **prioriza la que lleva a la recta más larga**. Se sacrifica la primera curva para estar bien colocado en la última.

## Qué ve el ingeniero

En nuestra telemetría no tenemos la posición lateral en la pista directamente, pero la trazada se deduce de:

- **El volante**: misma trazada = mismo volante en el mismo punto.
- **El mapa** (posiciones x, z): con zoom se ve si una línea va más abierta o más cerrada.
- **La aceleración lateral y la velocidad**: $r = v^2 / a_y$ en cada punto.

> En nuestro laboratorio, el piloto alumno siempre sigue la misma trazada que la referencia: sus fallos son de velocidad, frenada y acelerador, no de línea. Pero en coches reales (y en simuladores), la trazada es una fuente de tiempo enorme.
`,
      video: {
        query: "racing line explained geometric apex late apex",
        why: "Uno de los temas más explicados del motorsport. Busca uno con animaciones de la trazada vista desde arriba.",
        watch: ["La trazada de fuera a dentro y a fuera.", "La diferencia entre vértice geométrico y vértice tardío.", "Cómo se sacrifica una curva en una chicane."],
      },
      practice: {
        kind: "case",
        caseId: "caso-8",
        steps: [
          "Abre el **Caso 8** y mira el **mapa** del visor. Pasa el ratón por la T3 y la T4 y fíjate en la forma de la curva.",
          "En la T3, mira dónde está el volante máximo y dónde la velocidad mínima. ¿Coinciden o la mínima va un poco después?",
          "Calcula el radio en el vértice de la T3 ($r = v^2/a_y$) y compáralo con el de la T2 (134 km/h, a_y ≈ 2,2 g).",
          "Calcula con la fórmula de la lección el radio de la trazada de una curva de 60° con $R_i$ = 40 m y $w$ = 12 m.",
        ],
      },
      checks: [
        { q: "Radio de la trazada en una curva de 90°, R_i = 15 m, w = 12 m:", kind: "number", answer: 56, tol: 2, unit: "m", why: "15 + 12 / 0,293 = 56 m." },
        { q: "Radio de la trazada en una curva de 60°, R_i = 40 m, w = 12 m:", kind: "number", answer: 130, tol: 4, unit: "m", hint: "cos 30° = 0,866.", why: "40 + 12 / (1 − 0,866) = 40 + 89,6 = 130 m." },
        { q: "Radio aproximado en el vértice de la T2 (134 km/h, a_y = 2,19 g):", kind: "number", answer: 65, tol: 4, unit: "m", why: "37,2² / 21,5 = 64-65 m." },
        { q: "¿Por qué se usa vértice tardío en la T3?", kind: "choice", options: ["Porque lleva a la recta más larga y la salida se paga en toda la recta", "Porque es la curva más rápida", "Por la lluvia", "No se usa"], answer: 0, why: "La recta de 850 m hasta la T4." },
      ],
      quiz: [
        { q: "La trazada clásica es...", options: ["Por el centro", "De fuera a dentro y a fuera", "Por el interior", "Por el exterior"], answer: 1, why: "Para maximizar el radio." },
        { q: "Radio de la trazada:", options: ["R_i + w / (1 − cos(θ/2))", "R_i · w", "w / θ", "R_i − w"], answer: 0, why: "Geometría de la curva." },
        { q: "¿Qué es el vértice tardío?", options: ["Girar antes", "Retrasar el vértice para acelerar antes y salir más rápido", "No tocar el interior", "Frenar más"], answer: 1, why: "Sacrifica entrada por salida." },
        { q: "En unas curvas enlazadas se prioriza...", options: ["La primera", "La que lleva a la recta más larga", "La más lenta", "Ninguna"], answer: 1, why: "Ahí está el tiempo." },
      ],
      cards: [
        { front: "Radio de la trazada ideal", back: "r = R_i + w / (1 − cos(θ/2)). Curva de 90°: r ≈ R_i + 3,4·w." },
        { front: "Vértice tardío (late apex)", back: "Girar algo más tarde para acelerar antes y salir más rápido. Se usa antes de rectas largas." },
        { front: "Curvas enlazadas", back: "Se sacrifica la primera para estar bien colocado en la que lleva a la recta más larga." },
        { front: "Cómo deducir la trazada sin posición lateral", back: "Volante, mapa (x, z) y radio r = v²/a_y en cada punto." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w05-s4",
      title: "Práctica: Caso 8",
      concept: `
Hoy resuelves el **Caso 8** completo. El diagnóstico ya lo tienes de las dos últimas sesiones; ahora toca decidir, mandar al piloto y comprobar.

## Repaso del diagnóstico

- **Dónde**: la T5, la curva rápida. El delta sube unos 0,41 s entre 2490 y 2790 m, y sigue subiendo un poco en la recta siguiente (hasta ~0,5 s a 2900 m).
- **Qué hace B**: frena a 2532 m (pico del 71 %) donde A no frena, y pasa por toda la curva unos 20-25 km/h más lento, con la misma trazada.
- **Por qué**: no se atreve en la curva rápida. No es un problema de frenada (A no frena aquí): B frena *porque* quiere ir más lento.

## Una trampa interesante

Mira otra vez los datos: B **frena** en la T5. ¿La orden debería ser "frena más tarde"? **No.** Ese freno es la consecuencia, no la causa. B frena porque su objetivo de velocidad en la curva es más bajo. Si le dices "frena más tarde", seguirá queriendo pasar a 203 km/h y simplemente frenará más fuerte y más tarde.

La orden correcta ataca la causa: **«Lleva más velocidad en la curva»**. Cuando el objetivo de velocidad sube a lo de la referencia, el freno desaparece solo.

> Esto es lo que distingue a un buen ingeniero: **corregir la causa, no el síntoma**.

## Elegir la intensidad

Ya lo calculaste el martes:

| Punto | A | B | v_B / v_A |
|---|---|---|---|
| 2580 m | 230 km/h | 205 km/h | 0,89 |
| 2680 m | 248 km/h | 224 km/h | 0,90 |
| 2760 m | 257 km/h | 233 km/h | 0,91 |

Déficit medio: ~10 %. Con pasos del 3,5 %, unos 3 pasos.

## Qué mirar tras la orden

1. ¿Desaparece el freno de B en la T5?
2. ¿Iguala la velocidad de A en toda la curva?
3. ¿El delta en la T5 baja a ~0?
4. ¿Sigue siendo válida la vuelta?

Si te pasas (le pides más velocidad de la que el coche da), el piloto llegará a la curva demasiado rápido, el coche deslizará, se irá largo y la vuelta puede no ser válida. En una curva a 230 km/h, pasarse es caro.

## El informe

> *Caso 8. Diagnóstico: T5, B frena a 2532 m (A no frena) y pasa ~10 % más lento en toda la curva con la misma trazada (2,2 → 1,7 g). Causa: falta de confianza en la curva rápida, no frenada. Orden: lleva más velocidad en la curva, ... Resultado: ...*
`,
      video: {
        query: "F1 engineer radio push more in high speed corners",
        why: "Escucha cómo un ingeniero anima a su piloto a llevar más velocidad en curvas rápidas, a menudo con un dato concreto.",
        watch: ["Mensajes con un dato comparativo («tu compañero va a fondo en la 9»).", "Cómo reacciona el piloto en la vuelta siguiente.", "Cómo se habla de confianza con el coche."],
      },
      practice: {
        kind: "case",
        caseId: "caso-8",
        steps: [
          "Abre el **Caso 8**. Añade la orden para la **T5** con la intensidad que calculaste y pulsa **Mandar al piloto a pista**.",
          "Comprueba los cuatro puntos de la lección: freno, velocidad, delta y validez.",
          "Ajusta si hace falta, hasta que el caso salga **resuelto**.",
          "Escribe tu informe de sesión en tus apuntes.",
        ],
      },
      checks: [
        { q: "¿Cuál es la orden correcta para la T5?", kind: "choice", options: ["Frena más tarde", "Lleva más velocidad en la curva", "Acelera antes", "Entra más despacio"], answer: 1, why: "El freno es el síntoma; la causa es el objetivo de velocidad bajo en la curva." },
        { q: "Una vez resuelto, ¿cuántos pasos de «Lleva más velocidad en la curva» has necesitado en la T5?", kind: "number", answer: 3, tol: 0, unit: "pasos", why: "Tres pasos (~10,5 %), que encaja con el déficit medido de ~10 %." },
        { q: "Tras resolverlo, ¿sigue frenando B en la T5?", kind: "choice", options: ["Sí", "No: al subir el objetivo de velocidad, el freno desaparece solo"], answer: 1, why: "Al corregir la causa, el síntoma desaparece." },
      ],
      quiz: [
        { q: "B frena en una curva donde la referencia no frena, y pasa más lento con la misma trazada. Orden:", options: ["Frena más tarde", "Lleva más velocidad en la curva", "Acelera antes", "Ninguna"], answer: 1, why: "El freno es consecuencia del objetivo bajo." },
        { q: "¿Qué distingue a un buen ingeniero?", options: ["Dar muchas órdenes", "Corregir la causa, no el síntoma", "Cambiar siempre el reglaje", "No hablar con el piloto"], answer: 1, why: "Si corriges el síntoma, el problema reaparece." },
        { q: "¿Qué pasa si te pasas con «Lleva más velocidad en la curva» en una curva rápida?", options: ["Nada", "Se va largo, sale mal y la vuelta puede no valer", "Gana mucho tiempo", "Frena antes"], answer: 1, why: "Le pides más de lo que el coche da." },
      ],
      cards: [
        { front: "Causa frente a síntoma (Caso 8)", back: "B frena en la T5 porque quiere ir más lento. La orden es «lleva más velocidad en la curva», no «frena más tarde»." },
        { front: "Las 4 comprobaciones tras una orden de paso por curva", back: "¿Desaparece el freno extra? ¿Iguala la velocidad? ¿Delta a ~0? ¿Vuelta válida?" },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w05-s5",
      title: "Test del paso por curva",
      concept: `
Para cerrar el bloque del paso por curva, terminas el **Caso 6**. La semana pasada corregiste su frenada de la T2; hoy toca su segundo fallo, que es de paso por curva, en la **T6-7**. Y es un buen ejemplo de una zona con **varias curvas juntas**.

## La T6-7: más de una curva

El tramo que el laboratorio llama **T6-7** va de 2790 a 3480 m y tiene tres partes:

1. Una **curva rápida** a la derecha hacia 2890 m, que la referencia hace a fondo a **274 km/h**.
2. Otra curva rápida hacia 3160-3250 m, a la izquierda, también a fondo (281-283 km/h).
3. La **frenada** de 3253 m y la curva lenta a la izquierda, con vértice a **102 km/h** hacia 3428 m.

Cuando el piloto alumno tiene un fallo de paso por curva en un tramo, lo tiene en **todas las curvas de ese tramo**. En el Caso 6, B va un 10 % más lento en las tres partes:

| Punto | A | B | v_B / v_A |
|---|---|---|---|
| 2890 m (curva rápida) | 274 km/h | 246 km/h | 0,90 |
| 3160 m (curva rápida) | 281 km/h | 252 km/h | 0,90 |
| 3430 m (vértice lento) | 102 km/h | 92 km/h | 0,90 |

Es una relación muy constante. En pilotos reales no suele ser tan limpia, pero el método es el mismo.

## Repaso de la semana

**Velocidad mínima.** El número que resume la curva. Ir más lento tiene un efecto doble: en la curva y en la aceleración siguiente.

**Tres causas de un vértice lento**: frena de más, no se atreve, el coche subvira. Cada una tiene su orden.

**Aceleración lateral.** Con la misma trazada (mismo volante), $a_{y,B}/a_{y,A} = (v_B/v_A)^2$. El agarre usado es $a_y / a_{y,\\max}(v)$.

**La trazada.** $r = R_i + w/(1 - \\cos(\\theta/2))$. Vértice tardío antes de rectas largas.

**Causa frente a síntoma.** Si B frena donde A no frena porque quiere ir más lento, la orden es sobre la velocidad en curva.

## Un detalle que verás en la práctica

En el Caso 6, B también **frena** en las curvas rápidas de la T6-7 (o levanta mucho el gas), igual que en el Caso 8. Y en la frenada de la T6-7 frena **antes** (hacia 3141 m, además de 3253 m). ¿Es un problema de frenada? No: es otra vez el síntoma de que su objetivo de velocidad es más bajo. Por eso el Caso 6 lo describe como "un fallo de frenada (T2) y otro de paso por curva (T6-7)".
`,
      video: {
        query: "how to drive fast corner sequence esses racing line",
        why: "Busca un vídeo sobre cómo enlazar curvas: qué se sacrifica y qué se prioriza.",
        watch: ["Qué curva se sacrifica en una secuencia.", "Cómo la salida de una es la entrada de la siguiente.", "Qué parte de la secuencia da más tiempo."],
      },
      practice: {
        kind: "case",
        caseId: "caso-6",
        steps: [
          "Abre el **Caso 6**. Si la semana pasada corregiste la T2, el caso conserva tus órdenes; si no, empieza por la T2.",
          "Mide la velocidad de A y B en los tres puntos de la tabla de la lección y comprueba la relación.",
          "Decide la orden para la **T6-7** y su intensidad. Manda al piloto a pista.",
          "Ajusta hasta que el caso salga **resuelto**. Escribe tu informe.",
          "Haz el **test de la semana**.",
        ],
      },
      checks: [
        { q: "¿Cuánto tiempo pierde B en la T6-7 antes de corregirla? (mira la tabla del caso)", kind: "number", answer: 0.96, tol: 0.1, unit: "s", why: "Casi un segundo: es un tramo largo con dos curvas rápidas y una lenta, todo un 10 % más lento." },
        { q: "¿Cuál es la orden para la T6-7?", kind: "choice", options: ["Frena más tarde", "Lleva más velocidad en la curva", "Acelera antes", "Entra más despacio"], answer: 1, why: "Es un fallo de paso por curva; el freno extra es el síntoma." },
        { q: "¿Cuántos pasos has necesitado en la T6-7?", kind: "number", answer: 3, tol: 0, unit: "pasos", why: "Tres, igual que en el Caso 8: déficit del 10 %." },
        { q: "¿A qué velocidad pasa la referencia por la curva rápida de 2890 m?", kind: "number", answer: 274, tol: 4, unit: "km/h", why: "274 km/h, a fondo." },
      ],
      quiz: [
        { q: "En un tramo con varias curvas, el piloto alumno con un fallo de paso por curva...", options: ["Lo tiene solo en una", "Lo tiene en todas las curvas del tramo", "No lo tiene", "Depende"], answer: 1, why: "El objetivo de velocidad baja en todo el tramo." },
        { q: "B frena antes de la curva lenta de la T6-7 y también levanta en las rápidas, todo un 10 % más lento. ¿Qué es?", options: ["Fallo de frenada", "Fallo de paso por curva (el freno es síntoma)", "Fallo de salida", "Nada"], answer: 1, why: "Velocidad baja en todo el tramo." },
        { q: "Con la misma trazada, a_y,B / a_y,A =", options: ["v_B/v_A", "(v_B/v_A)²", "1", "v_A/v_B"], answer: 1, why: "a_y = v²/r." },
      ],
      cards: [
        { front: "La T6-7 de RISE", back: "Dos curvas rápidas a fondo (274 y 281 km/h) y una frenada a 3253 m con vértice lento a 102 km/h (3428 m)." },
        { front: "Caso 6", back: "T2: frena de más (frena más tarde). T6-7: un 10 % lento en todo el tramo (lleva más velocidad en la curva, 3 pasos)." },
      ],
    },
  ],
  test: [
    { q: "La velocidad mínima de una curva depende de...", options: ["El agarre, el radio y la carga aero", "Solo el piloto", "La marcha", "El color"], answer: 0, why: "v = √(μgr / (1 − μkr/m))." },
    { q: "¿Por qué un vértice lento cuesta doble?", options: ["Se pierde en la curva y en la aceleración siguiente", "Gasta más", "Desgasta frenos", "No cuesta"], answer: 0, why: "Sale desde menos velocidad." },
    { q: "Con la misma trazada y un 10 % menos de velocidad, a_y es...", options: ["10 % menor", "19 % menor", "Igual", "Mayor"], answer: 1, why: "0,9² = 0,81." },
    { q: "Misma trazada se comprueba con...", options: ["El volante", "Las rpm", "El freno", "La marcha"], answer: 0, why: "Mismo volante en el mismo sitio." },
    { q: "B frena donde A no frena y pasa más lento con la misma trazada. Orden:", options: ["Frena más tarde", "Lleva más velocidad en la curva", "Acelera antes", "Ninguna"], answer: 1, why: "Causa: objetivo de velocidad bajo." },
    { q: "Radio de la trazada en una curva de 90°:", options: ["R_i + 3,4·w", "R_i", "w", "R_i − w"], answer: 0, why: "1/(1 − cos 45°) ≈ 3,4." },
    { q: "El vértice tardío sirve para...", options: ["Entrar más rápido", "Acelerar antes y salir más rápido", "Frenar menos", "Nada"], answer: 1, why: "Antes de rectas largas." },
    { q: "Un paso de «Lleva más velocidad en la curva» son unos...", options: ["1 %", "3,5 %", "10 %", "20 %"], answer: 1, why: "≈3,5 % de velocidad." },
    { q: "¿Va la T5 al límite de agarre en la referencia?", options: ["Sí", "No: la limita la potencia"], answer: 1, why: "μ usado ≈ 0,95." },
    { q: "En unas curvas enlazadas se prioriza...", options: ["La primera", "La que lleva a la recta más larga", "La más lenta", "Ninguna"], answer: 1, why: "Ahí está el tiempo." },
  ],
};

export default content;
