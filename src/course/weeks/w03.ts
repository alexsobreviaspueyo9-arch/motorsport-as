import type { Lesson } from "../types";

const lessons: Lesson[] = [
  {
    id: "w03-s1",
    title: "El vértice y la velocidad mínima",
    minutes: 40,
    body: `
Después de la frenada viene la parte más delicada de una curva: el **paso por curva**. Esta semana aprendes a leerlo.

## El vértice

El **vértice** (en inglés, *apex*) es el punto de la curva donde el coche pasa más cerca del interior. Casi siempre coincide con el punto **más lento** de la curva: ahí termina la frenada y empieza la aceleración.

En la telemetría, el vértice es fácil de encontrar: es el **fondo del valle** en la gráfica de velocidad.

## La velocidad mínima

La velocidad en el vértice se llama **velocidad mínima** y es uno de los números más importantes de una curva. Dice cuánto se atreve el piloto y cuánto agarre tiene el coche.

Una regla muy útil:

> Si B tiene una velocidad mínima más baja que A en una curva, **pierde tiempo en esa curva y en toda la recta siguiente**.

¿Por qué en la recta también? Porque empieza a acelerar desde una velocidad más baja. Aunque acelere exactamente igual de fuerte, va por detrás todo el rato, hasta la siguiente frenada.

## Un ejemplo real de nuestro laboratorio

En la curva 5 de RISE, la vuelta de referencia pasa **casi a fondo** a unos 224 km/h. Un piloto que no se atreva puede frenar un poco y pasar a unos 200 km/h. La diferencia parece pequeña, pero al final de la recta siguiente todavía va unos 20 km/h más lento, y eso son décimas.

## Cómo decirlo en una orden

En el laboratorio, la orden es **«lleva más velocidad en la curva»** (o «entra más despacio» si va pasado). Como guía para curvas medias y rápidas:

| Diferencia en la velocidad mínima | Orden |
|---|---|
| ~3 % | un poco |
| ~7 % | bastante |
| ~10 % o más | mucho |

Por ejemplo, 224 frente a 200 km/h es un 11 % menos: «mucho».

## Velocidad mínima no lo es todo

Ojo: una velocidad mínima *más alta* no siempre es mejor. Si un piloto entra demasiado rápido, puede llegar al vértice con más velocidad pero tarde y abierto, y salir mucho peor. Lo verás en la semana 6 («entrar pasado»).
`,
    practice: {
      kind: "case",
      caseId: "caso-8",
      label: "Piloto alumno",
      steps: [
        "Abre el **Caso 8** y pulsa **Empezar el caso**.",
        "Busca en «Tiempo perdido por curva» dónde está el problema (es pequeño: mira con atención).",
        "En esa curva, compara la velocidad mínima de A y de B, y calcula la diferencia en %.",
        "Mira también la velocidad al final de la recta siguiente. Todavía no des órdenes.",
      ],
    },
    quiz: [
      {
        q: "¿Dónde está el vértice en la gráfica de velocidad?",
        options: ["En el pico", "En el fondo del valle", "Donde empieza la frenada", "En la meta"],
        answer: 1,
        why: "El vértice es el punto más lento de la curva.",
      },
      {
        q: "B pasa 10 km/h más lento por el vértice. ¿Dónde pierde tiempo?",
        options: ["Solo en la curva", "En la curva y en la recta siguiente", "Solo en la recta", "En ningún sitio"],
        answer: 1,
        why: "Sale más lento y arrastra esa diferencia toda la recta.",
      },
      {
        q: "A pasa a 224 km/h y B a 200 km/h. ¿Qué orden?",
        options: ["Lleva más velocidad, un poco", "Lleva más velocidad, mucho", "Entra más despacio", "Frena más tarde"],
        answer: 1,
        why: "Es un 11 % menos: según la guía, «mucho».",
      },
    ],
  },
  {
    id: "w03-s2",
    title: "La aceleración lateral (g)",
    minutes: 45,
    body: `
La velocidad mínima dice *qué* pasa. La **aceleración lateral** dice *cuánto agarre está usando el coche*. Es el canal **ay**, medido en **g**: en el visor es la gráfica «Aceleración lateral».

## Qué es una g

1 g es la aceleración de la gravedad. Si un coche gira con 3 g de aceleración lateral, el piloto siente que lo empujan hacia fuera de la curva con **tres veces su peso**. Un coche normal en la calle llega a ~0,9 g como mucho. Un F1 pasa de **3 g** en las curvas rápidas.

En nuestra referencia del LC26 en RISE verás picos de algo más de 3 g.

## Por qué depende de la velocidad

La fórmula es sencilla: **ay = v² / r**, donde v es la velocidad y r el radio de la curva. Para la misma curva (mismo radio), ir un 10 % más rápido supone un 21 % más de aceleración lateral.

¿Y por qué un F1 aguanta más g en curvas rápidas que en lentas? Por la **carga aerodinámica**: a más velocidad, el aire empuja el coche contra el suelo, los neumáticos tienen más carga vertical y agarran más. Por eso en curvas lentas verás ~2 g y en rápidas más de 3 g.

## Cómo usarla para diagnosticar

Compara el pico de ay de A y de B en una curva:

- **B tiene menos ay que A** → B no está usando todo el agarre. Va más lento de lo que el coche permite. Es el caso típico de un piloto prudente.
- **B tiene la misma ay pero menos velocidad** → B va por una línea más cerrada (radio más pequeño). Lo verás en la próxima sesión.
- **B tiene más ay que A** → B está apurando más... o el coche está deslizando y el número engaña. Hay que mirar si la vuelta es válida y la velocidad de salida.

> En el ejemplo de la curva 5: la referencia llega a unos 2,2 g; el piloto prudente se queda en unos 1,75 g. Le sobra un 20 % de agarre.

## El diagrama g-g

Los ingenieros dibujan **ax** (frenar/acelerar) contra **ay** (girar) en un mismo gráfico. Un piloto al límite dibuja casi un círculo: es el círculo de fricción de la semana pasada. Un piloto prudente deja "huecos" dentro del círculo. Nuestro visor muestra ax y ay por separado: piensa en el círculo cuando las mires juntas.
`,
    practice: {
      kind: "case",
      caseId: "caso-8",
      label: "Piloto alumno",
      steps: [
        "En el **Caso 8**, localiza otra vez la curva con problema.",
        "Baja hasta la gráfica **Aceleración lateral** y compara el pico de A y de B en esa curva.",
        "¿Cuánto agarre deja sin usar el piloto, en %? Comprueba que cuadra con la diferencia de velocidad (recuerda: ay va con v²).",
        "Mira también la gráfica **Aceleración longitudinal**: ¿frena el piloto donde la referencia no frena?",
      ],
    },
    quiz: [
      {
        q: "Un coche gira con 3 g. ¿Qué siente el piloto?",
        options: ["Nada", "Que lo empujan hacia fuera con tres veces su peso", "Que va más ligero", "Que frena"],
        answer: 1,
        why: "3 g lateral = una fuerza de tres veces su peso hacia fuera de la curva.",
      },
      {
        q: "En la misma curva, B va un 10 % más rápido que A. ¿Cuánta más aceleración lateral?",
        options: ["10 %", "Unos 21 %", "5 %", "Igual"],
        answer: 1,
        why: "ay = v²/r: 1,1² = 1,21, un 21 % más.",
      },
      {
        q: "¿Por qué un F1 aguanta más g en curvas rápidas?",
        options: ["Porque el piloto se esfuerza más", "Por la carga aerodinámica, que crece con la velocidad", "Porque las curvas rápidas son más anchas", "No aguanta más"],
        answer: 1,
        why: "Más velocidad = más carga = más agarre.",
      },
    ],
  },
  {
    id: "w03-s3",
    title: "La línea: entrada, vértice, salida",
    minutes: 40,
    body: `
El piloto no solo decide a qué velocidad pasa la curva, también **por dónde**. Esa trayectoria se llama **la línea** (o trazada).

## La línea ideal

En una curva aislada, la línea clásica es **exterior-interior-exterior**:

1. **Entrada**: el coche llega por el lado exterior.
2. **Vértice**: toca el interior.
3. **Salida**: vuelve al exterior, usando toda la pista.

Así el radio de la curva es el más grande posible. Y como **ay = v²/r**, con un radio más grande puedes ir más rápido con el mismo agarre.

## Vértice temprano y vértice tardío

- **Vértice temprano**: el coche toca el interior antes de la mitad de la curva. Se entra más rápido, pero la salida se cierra y hay que levantar o abrir mucho el volante. Mala idea si después hay una recta.
- **Vértice tardío**: el coche gira más tarde y toca el interior pasada la mitad. Se entra algo más lento, pero se sale recto y antes al acelerador. **Es la línea preferida antes de una recta larga.**

## Cómo se ve en los datos

Sin un GPS muy preciso es difícil ver la línea directamente, pero los canales la delatan:

- **Volante**: un vértice temprano suele necesitar más volante al final de la curva (hay que "cerrar"). Un vértice tardío tiene el pico de volante antes y luego se endereza limpio.
- **Acelerador**: con un vértice tardío, el piloto vuelve al 100 % antes.
- **Velocidad mínima**: un vértice tardío suele tener una mínima un poco más baja... pero una velocidad de salida más alta.

## La curva que manda

Cuando dos curvas van seguidas, a veces hay que sacrificar la primera para hacer bien la segunda, sobre todo si la segunda da a una recta larga. En RISE, por ejemplo, en la zona de las curvas 8 a 13, la línea de cada curva prepara la siguiente.

> Regla de ingeniero: **prioriza la curva que da a la recta más larga**. Lo que ganas a la salida se multiplica por toda la recta.

## En el laboratorio

El piloto alumno sigue siempre la misma línea (la de la IA). Sus fallos están en la velocidad, la frenada y el acelerador, no en la trayectoria. Pero entender la línea te ayudará a interpretar por qué la referencia hace lo que hace.
`,
    practice: {
      kind: "case",
      caseId: "caso-8",
      label: "Piloto alumno",
      steps: [
        "En el **Caso 8**, mira el mapa: elige tres curvas y piensa cuáles dan a una recta larga.",
        "En esas curvas, mira cuándo vuelve el acelerador al 100 % en la referencia.",
        "Apunta qué curvas crees que son más importantes en RISE y por qué.",
      ],
    },
    quiz: [
      {
        q: "¿Por qué la línea exterior-interior-exterior es rápida?",
        options: ["Es más corta", "Hace el radio de la curva más grande, así se puede ir más rápido con el mismo agarre", "Gasta menos neumático", "Lo dice el reglamento"],
        answer: 1,
        why: "Con más radio, para la misma aceleración lateral la velocidad puede ser mayor (ay = v²/r).",
      },
      {
        q: "Antes de una recta larga, ¿qué vértice conviene?",
        options: ["Temprano", "Tardío", "Da igual", "Ninguno"],
        answer: 1,
        why: "Un vértice tardío permite salir recto y acelerar antes.",
      },
      {
        q: "Dos curvas seguidas, la segunda da a una recta larga. ¿Cuál priorizas?",
        options: ["La primera", "La segunda", "Las dos igual", "Ninguna"],
        answer: 1,
        why: "La salida de la segunda se arrastra por toda la recta.",
      },
    ],
  },
  {
    id: "w03-s4",
    title: "Practica: Caso 8",
    minutes: 45,
    body: `
El Caso 8 tiene **un único fallo**, y es pequeño. Es un buen ejercicio de precisión: hay que encontrarlo, entenderlo y corregirlo sin pasarse.

## Lo que tienes que hacer

1. **Dónde**: en «Tiempo perdido por curva» verás una curva que destaca un poco. El resto, prácticamente cero.
2. **Por qué**: en esa curva, compara velocidad y freno. ¿La referencia frena? ¿Y el piloto? ¿Qué velocidad mínima lleva cada uno?
3. **Cuánto**: calcula la diferencia de velocidad mínima en %. Usa la tabla de la sesión 1.
4. **Orden**: «lleva más velocidad en la curva» con la intensidad que te salga.
5. **Comprobar**: si la vuelta nueva queda cerca pero no igual, ajusta con «un poco».

## Una pista sin destripar nada

Si ves que el piloto **toca el freno** en una curva donde la referencia solo levanta el pie (o ni eso), el problema no es la frenada: es que **no se atreve con la velocidad de la curva**. La frenada es la consecuencia, no la causa. Por eso la orden correcta no es «frena más tarde».

> Esta es una de las ideas más importantes del curso: **distinguir el síntoma de la causa**. El síntoma se ve en un canal; la causa es lo que el piloto quiere hacer.

## Si te pasas

Si le dices que lleve demasiada velocidad, entrará pasado: la velocidad mínima subirá por encima de la referencia, pero la salida será peor o se saldrá de pista. Corrige con «entra más despacio, un poco».
`,
    practice: {
      kind: "case",
      caseId: "caso-8",
      label: "Piloto alumno",
      steps: [
        "Abre el **Caso 8** y sigue los 5 pasos.",
        "Objetivo: resolverlo en una sola ronda.",
        "Apunta en tus apuntes la orden que diste y por qué no era «frena más tarde».",
      ],
    },
    quiz: [
      {
        q: "El piloto frena en una curva donde la referencia no frena. ¿Qué orden es la correcta?",
        options: ["Frena más tarde", "Lleva más velocidad en la curva", "Acelera antes", "Frena antes"],
        answer: 1,
        why: "Frenar es el síntoma; la causa es que no se atreve con la velocidad de la curva.",
      },
      {
        q: "¿Qué es distinguir síntoma de causa?",
        options: [
          "Mirar solo el freno",
          "Entender qué intenta hacer el piloto, no solo qué canal cambia",
          "Mirar dos vueltas",
          "Cambiar el reglaje",
        ],
        answer: 1,
        why: "Un canal muestra el síntoma; la orden tiene que atacar la causa.",
      },
    ],
  },
  {
    id: "w03-s5",
    title: "Repaso del paso por curva",
    minutes: 40,
    body: `
Repaso de la semana 3.

## Las ideas clave

1. **El vértice es el punto más lento** de la curva: el fondo del valle de velocidad.
2. **Velocidad mínima más baja = tiempo perdido en la curva y en toda la recta siguiente.**
3. **Aceleración lateral (ay)**: cuánto agarre usa el coche. ay = v²/r. Un F1 pasa de 3 g gracias a la carga aerodinámica.
4. **Menos ay que la referencia** = el piloto no usa todo el agarre.
5. **La línea**: exterior-interior-exterior; vértice tardío antes de una recta; prioriza la curva que da a la recta más larga.
6. **Síntoma y causa**: frenar donde la referencia no frena es síntoma de no atreverse con la velocidad de la curva.

## Lo que ya sabes diagnosticar

Con las semanas 2 y 3 ya puedes reconocer dos de los cuatro fallos del piloto alumno:

| Lo que ves | Fallo | Orden |
|---|---|---|
| Frena antes y más suave, misma velocidad mínima | Frena demasiado pronto | Frena más tarde |
| Velocidad mínima más baja, menos agarre usado | Pasa lento por la curva | Lleva más velocidad en la curva |

La semana que viene: el tercero, **acelerar tarde**.

## Reto opcional

Vuelve al Caso 1 y mira la velocidad mínima en las curvas con problema. ¿Era igual que la referencia? Eso confirma que allí el fallo era la frenada y no el paso por curva.
`,
    practice: {
      kind: "none",
      steps: ["Escribe la tabla de diagnóstico de esta lección en tus apuntes con tus palabras.", "Haz el reto opcional del Caso 1."],
    },
    quiz: [
      {
        q: "B frena antes que A, pero su velocidad mínima es igual. ¿Fallo?",
        options: ["Pasa lento por la curva", "Frena demasiado pronto", "Acelera tarde", "Ninguno"],
        answer: 1,
        why: "Misma mínima y frenada más temprana: el tiempo se va en la frenada.",
      },
      {
        q: "B tiene menos velocidad mínima y menos ay que A. ¿Orden?",
        options: ["Frena más tarde", "Lleva más velocidad en la curva", "Entra más despacio", "Acelera más tarde"],
        answer: 1,
        why: "No usa todo el agarre en la curva.",
      },
      {
        q: "¿Qué canal mide la aceleración lateral?",
        options: ["ax", "ay", "steer", "rpm"],
        answer: 1,
        why: "ay, en g; + hacia la derecha.",
      },
    ],
  },
];

export default lessons;
