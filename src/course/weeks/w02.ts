import type { Lesson } from "../types";

const lessons: Lesson[] = [
  {
    id: "w02-s1",
    title: "Por qué la frenada es donde más se gana",
    minutes: 40,
    body: `
Si le preguntas a un ingeniero dónde se gana más tiempo con menos riesgo, casi siempre te dirá: **en la frenada**. Esta semana vas a entender por qué y a leerla en los datos.

## Las cuentas

Un F1 decelera muchísimo más de lo que acelera. Desde 300 km/h puede perder más de 4 g de velocidad (el coche "empuja" al piloto hacia delante con cuatro veces su peso), mientras que acelerando a esa velocidad apenas gana 1 g. Eso significa que:

- Una frenada fuerte dura poco: unos **100-150 m** y 2-3 segundos.
- En ese tiempo el coche pasa de ir muy rápido a ir muy lento, así que **cada metro de frenada a destiempo cuesta mucho**.

Si un piloto empieza a frenar 10 m antes de lo necesario, recorre esos 10 m más despacio de lo que podría... y lo peor: llega al vértice igual de rápido que si hubiera frenado bien. Ha perdido tiempo sin ganar nada a cambio.

## Por qué los pilotos frenan antes de la cuenta

Frenar tarde da miedo. Si te pasas, te sales de la curva. Por eso, cuando un piloto no tiene confianza (en el coche, en el circuito o en los neumáticos), lo primero que hace es **frenar antes y más suave**, para tener margen.

Esa es una idea clave para leer la telemetría: un piloto inseguro no suele frenar *más fuerte*, suele frenar **antes y con menos presión**, alargando la frenada.

## Qué se mira en una frenada

Para cada frenada fuerte, un ingeniero mira:

1. **Punto de frenada**: el metro donde el freno empieza a subir.
2. **Presión máxima (pico)**: hasta dónde llega el freno.
3. **Forma**: lo rápido que sube y cómo baja.
4. **Velocidad mínima** en la curva que viene después.

Si dos vueltas tienen la misma velocidad mínima, pero una empieza a frenar antes, **esa ha perdido tiempo en la frenada**. Es el caso más claro y más fácil de corregir.

> Truco: busca el punto donde la velocidad azul y la naranja se separan antes de la curva. Si la naranja empieza a bajar antes, B frena antes.

## En nuestra referencia

En RISE, la vuelta de referencia del LC26 frena para la curva 3 hacia los 1.200 m, desde unos 275 km/h hasta unos 60 km/h. El pico de freno de la IA ronda el 60 % en esa curva y llega a más del 80 % en la curva 4, que se aborda más rápido. El pico depende de la velocidad: a más velocidad hay más carga aerodinámica, más agarre y se puede frenar más fuerte.
`,
    practice: {
      kind: "case",
      caseId: "caso-1",
      label: "Piloto alumno",
      steps: [
        "Abre el **Caso 1**. Mira la frenada de la curva 3 en las gráficas de velocidad y freno.",
        "Apunta el metro donde empieza a frenar la referencia (azul) y donde empieza el piloto (naranja).",
        "Apunta el pico de freno de cada uno.",
        "¿La velocidad mínima es parecida o distinta? Con eso, ¿pierde el tiempo en la frenada o en la curva?",
      ],
    },
    quiz: [
      {
        q: "¿Por qué se gana tanto en la frenada?",
        options: ["Porque es la parte más larga de la vuelta", "Porque el coche cambia mucho de velocidad en muy poco espacio", "Porque el motor descansa", "Porque se gasta menos combustible"],
        answer: 1,
        why: "Una frenada dura poco pero la velocidad cae mucho; cada metro a destiempo se recorre mucho más lento.",
      },
      {
        q: "Un piloto sin confianza normalmente...",
        options: ["Frena más tarde y más fuerte", "Frena antes y más suave", "No frena", "Frena igual"],
        answer: 1,
        why: "Busca margen: empieza antes y aprieta menos, alargando la frenada.",
      },
      {
        q: "Dos vueltas tienen la misma velocidad mínima, pero B empieza a frenar 20 m antes. ¿Dónde pierde B?",
        options: ["En la recta siguiente", "En la frenada", "En el vértice", "No pierde"],
        answer: 1,
        why: "Llega igual de rápido al vértice pero ha ido más lento antes: el tiempo se pierde en la frenada.",
      },
    ],
  },
  {
    id: "w02-s2",
    title: "Punto de frenada y presión máxima",
    minutes: 45,
    body: `
Hoy aprendes a medir una frenada con precisión y a convertir la diferencia en una orden para el piloto.

## Medir el punto de frenada

En el visor, pon el ratón donde la gráfica de freno empieza a subir y lee la distancia en la leyenda. Hazlo para A y para B. La diferencia en metros es tu dato principal.

- **B frena antes** (menos metros) → está dejando tiempo.
- **B frena después** → o es mejor que la referencia, o se va a pasar en la curva (lo verás en la velocidad mínima y en si la vuelta es válida).

## La presión máxima

El pico de freno dice cuánto se atreve el piloto a apretar. A alta velocidad el coche tiene mucha carga aerodinámica y aguanta presiones muy altas. Según baja la velocidad, la carga cae y el neumático aguanta menos, así que el piloto **tiene que ir soltando**.

Si B frena antes **y** con un pico más bajo, el diagnóstico es claro: está frenando con miedo, más largo y más suave de lo que el coche permite.

## La deceleración en g

Hay un canal que lo dice todo sin depender del pedal: **ax**, la aceleración longitudinal. En una frenada es negativa (el coche decelera). Cuanto más negativa, más fuerte frena de verdad. Una frenada al límite en un F1 pasa de −4 g a alta velocidad. Si el pico de ax de B es más pequeño, B no está usando todo el agarre disponible.

## De metros a una orden

En el laboratorio, el piloto alumno entiende órdenes con tres intensidades: **un poco**, **bastante** y **mucho**. En las frenadas de RISE, como guía:

| Diferencia en el punto de frenada | Orden |
|---|---|
| unos 10 m | frena más tarde, un poco |
| unos 20 m | frena más tarde, bastante |
| unos 30 m o más | frena más tarde, mucho |

Es una guía, no una regla exacta: en curvas más lentas la misma orden mueve menos metros. Por eso siempre hay que **comprobar** con otra vuelta.

> Cuidado con pasarte. Si le dices que frene más tarde de lo que el coche permite, llegará demasiado rápido a la curva: se irá largo, perderá la salida e incluso puede salirse de pista.
`,
    practice: {
      kind: "case",
      caseId: "caso-1",
      label: "Piloto alumno",
      steps: [
        "En el **Caso 1**, mide la diferencia en metros del punto de frenada en las dos curvas donde pierde tiempo.",
        "Compara también los picos de freno.",
        "Con la tabla de la lección, decide qué orden darías en cada curva. Escríbelas en *Tus apuntes*, todavía sin mandarlas.",
      ],
    },
    quiz: [
      {
        q: "B frena 30 m antes y con un pico de 40 % en lugar de 60 %. ¿Diagnóstico?",
        options: ["Frena con miedo: antes y más suave", "Frena demasiado fuerte", "Problema de motor", "Va perfecto"],
        answer: 0,
        why: "Empieza antes y aprieta menos: una frenada larga y tímida.",
      },
      {
        q: "¿Qué canal mide lo fuerte que decelera el coche, sin depender del pedal?",
        options: ["speed", "ax", "steer", "gear"],
        answer: 1,
        why: "ax es la aceleración longitudinal en g; negativa al frenar.",
      },
      {
        q: "¿Por qué el piloto tiene que ir soltando el freno al bajar la velocidad?",
        options: ["Para ahorrar pastillas", "Porque cae la carga aerodinámica y el neumático aguanta menos", "Porque lo dice el reglamento", "Para cambiar de marcha"],
        answer: 1,
        why: "Menos velocidad = menos carga = menos agarre: con la misma presión las ruedas se bloquearían.",
      },
    ],
  },
  {
    id: "w02-s3",
    title: "Soltar el freno: el trail braking",
    minutes: 40,
    body: `
La frenada no termina de golpe. Los buenos pilotos **siguen frenando un poco mientras empiezan a girar** y van soltando el pedal poco a poco hasta el vértice. Esto se llama **trail braking** (frenada arrastrada).

## Por qué funciona

Un neumático tiene un agarre limitado que se reparte entre frenar y girar. Piensa en un círculo: puedes usar todo el agarre para frenar, todo para girar o una mezcla. Este círculo se llama **círculo de fricción** (o de adherencia).

- Al principio de la frenada, en recta: todo el agarre para frenar.
- Según entras en la curva: un poco menos de freno, un poco más de giro.
- En el vértice: casi todo para girar.

Si sueltas el freno de golpe antes de girar, durante un momento no usas todo el agarre (ni frenas ni giras al máximo). Si lo vas soltando mientras giras, usas el círculo entero todo el rato.

## En los datos

El trail braking se ve en la **bajada del freno**: en lugar de caer a 0 en vertical, baja en rampa mientras el volante sube. Si superpones freno y volante, se cruzan como una X.

También ayuda a que el coche gire: al frenar, el peso pasa a las ruedas delanteras, que tienen más agarre para girar. Por eso un piloto que suelta el freno muy pronto suele tener **subviraje** en la entrada (el coche no quiere girar).

## Demasiado trail braking

Si el piloto frena demasiado mientras gira, se pasa del círculo de fricción: las ruedas delanteras se saturan (subviraje) o, si el peso se va mucho hacia delante, la trasera se queda sin carga y el coche puede sobrevirar. Lo verás con canales de neumáticos en las semanas 7 y 8.

## Lo que verás en el laboratorio

El autopiloto del LC26 siempre suelta el freno de forma progresiva. Los fallos del piloto alumno en esta parte del curso son sobre **cuándo** frena y **cuánto** aprieta, no sobre la forma de la bajada. Pero aprende a mirarla: en coches de verdad es una de las cosas que más diferencia a un piloto bueno de uno muy bueno.
`,
    practice: {
      kind: "case",
      caseId: "caso-1",
      label: "Piloto alumno",
      steps: [
        "En el **Caso 1**, mira la frenada de la curva 3 en la gráfica de freno y la de volante a la vez.",
        "¿El freno baja de golpe o en rampa? ¿Cuándo empieza a girar el volante?",
        "Haz lo mismo en la curva 4. Apunta si ves la X entre freno y volante.",
      ],
    },
    quiz: [
      {
        q: "¿Qué es el trail braking?",
        options: ["Frenar dos veces", "Seguir frenando un poco mientras se empieza a girar", "Frenar con el pie izquierdo", "Frenar solo en recta"],
        answer: 1,
        why: "Es soltar el freno poco a poco mientras se gira hacia el vértice.",
      },
      {
        q: "¿Qué idea explica por qué funciona?",
        options: ["El círculo de fricción", "La ley de Ohm", "El efecto suelo", "La relación de marchas"],
        answer: 0,
        why: "El agarre se reparte entre frenar y girar; con trail braking se usa entero todo el rato.",
      },
      {
        q: "Un piloto suelta el freno de golpe antes de girar. ¿Qué problema es típico?",
        options: ["Sobreviraje en la salida", "Subviraje en la entrada", "Motor pasado de vueltas", "Ninguno"],
        answer: 1,
        why: "Sin freno el peso vuelve atrás, las ruedas delanteras pierden carga y el coche no quiere girar.",
      },
    ],
  },
  {
    id: "w02-s4",
    title: "Practica: Caso 1",
    minutes: 50,
    body: `
Hoy das tus primeras órdenes como ingeniero. Vas a resolver el Caso 1 con lo que has aprendido esta semana.

## El método, paso a paso

1. **Dónde**: mira «Tiempo perdido por curva». Quédate con las curvas que pierden más de unas centésimas.
2. **Por qué**: en cada una, mira velocidad, freno y velocidad mínima. ¿Frena antes? ¿Pasa más lento? ¿Acelera tarde?
3. **Cuánto**: mide la diferencia en el punto de frenada en metros.
4. **Orden**: elige curva, acción e intensidad. Una orden por curva con problema.
5. **Comprobar**: manda al piloto y mira la nueva vuelta. ¿Ha bajado el tiempo perdido en esas curvas?

## Cómo funcionan las órdenes

- Las órdenes **se suman**: si en la ronda 1 dices "frena más tarde, un poco" y en la ronda 2 otra vez "un poco", el piloto ya lleva "bastante".
- Si te pasas, el piloto comete el error contrario: frenará demasiado tarde, llegará pasado y perderá tiempo (o se saldrá).
- Para deshacer, da la orden contraria: "frena antes".
- El caso está resuelto cuando iguala la referencia (a menos de 0,02 s) con una vuelta válida.

> Objetivo: resolverlo en 2 rondas o menos. Si lo resuelves a la primera, mejor: es lo que haría un buen ingeniero con poco tiempo de pista.

## Después

Cuando lo resuelvas, apunta en tus apuntes qué órdenes diste y cuántas rondas necesitaste. Si tuviste que corregir, piensa por qué: ¿mediste mal los metros o la guía de la tabla no encajaba en esa curva?
`,
    practice: {
      kind: "case",
      caseId: "caso-1",
      label: "Piloto alumno",
      steps: [
        "Abre el **Caso 1**.",
        "Sigue los 5 pasos del método. Añade una orden por cada curva con problema.",
        "Pulsa **Mandar al piloto a pista** y analiza la nueva vuelta.",
        "Repite hasta que salga el mensaje de caso resuelto.",
      ],
    },
    quiz: [
      {
        q: "En la ronda 1 dices «frena más tarde, un poco» en una curva y en la ronda 2 otra vez «un poco». ¿Cuánto lleva?",
        options: ["Un poco", "Bastante", "Mucho", "Nada"],
        answer: 1,
        why: "Las órdenes se suman: un poco + un poco = bastante.",
      },
      {
        q: "Si te pasas diciéndole que frene más tarde, ¿qué pasa?",
        options: ["Va más rápido siempre", "Llega pasado a la curva y pierde tiempo o se sale", "No cambia nada", "Frena antes"],
        answer: 1,
        why: "Frenar más tarde de lo que permite el coche es entrar pasado: peor salida, o fuera de pista.",
      },
    ],
  },
  {
    id: "w02-s5",
    title: "Repaso de la frenada",
    minutes: 40,
    body: `
Repaso de la semana con las ideas que tienes que llevarte.

## Las cinco ideas

1. **La frenada es donde más se gana**: mucha diferencia de velocidad en muy poco espacio.
2. **Un piloto inseguro frena antes y más suave**: mira punto de frenada y pico a la vez.
3. **Si la velocidad mínima es igual y B frena antes, el tiempo se pierde en la frenada.**
4. **Trail braking**: soltar el freno mientras se gira para usar todo el círculo de fricción.
5. **Comprobar siempre**: una orden es una hipótesis hasta que la vuelta siguiente la confirma.

## Errores típicos del ingeniero

- **Mirar solo el tiempo total**: no dice dónde ni por qué.
- **Dar órdenes vagas**: "frena mejor" no sirve; "en la curva 3 frena unos 20 m más tarde" sí.
- **Corregir de más**: es mejor quedarse corto y ajustar en la siguiente ronda que pasarse y provocar el error contrario.
- **Cambiar muchas cosas a la vez**: si cambias cinco cosas y la vuelta mejora, no sabes cuál ha funcionado. En el Caso 1 son dos curvas con el mismo problema, así que está bien dar las dos órdenes juntas.

## Para pensar

En un coche de verdad, el punto de frenada cambia con el combustible (más peso = frenar antes), con el desgaste de los neumáticos y con el viento. Un ingeniero no da un punto fijo para siempre: lo ajusta durante la carrera. Lo verás en la semana 14.
`,
    practice: {
      kind: "none",
      steps: [
        "Repasa tus apuntes de la semana y escribe las cinco ideas con tus palabras.",
        "Si no resolviste el Caso 1, termínalo antes de la semana 3.",
      ],
    },
    quiz: [
      {
        q: "¿Qué orden es mejor?",
        options: ["Frena mejor", "Ve más rápido en el sector 1", "En la curva 3 frena unos 20 m más tarde", "Haz lo mismo que la referencia"],
        answer: 2,
        why: "Dónde, qué y cuánto.",
      },
      {
        q: "¿Por qué es mejor quedarse corto que pasarse corrigiendo?",
        options: ["Porque pasarse provoca el error contrario y puede sacar al piloto de pista", "Porque así hay más rondas", "No es mejor", "Por el combustible"],
        answer: 0,
        why: "Quedarse corto se arregla con otra orden; pasarse cuesta tiempo y puede invalidar la vuelta.",
      },
      {
        q: "Un coche con más combustible...",
        options: ["Frena antes", "Frena después", "Frena igual", "No puede frenar"],
        answer: 0,
        why: "Más peso = más energía que disipar = la frenada empieza antes.",
      },
    ],
  },
];

export default lessons;
