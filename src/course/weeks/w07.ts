import type { Lesson } from "../types";

const VISOR = "Abre el **Caso 1** (o cualquier caso) y, en el visor, pulsa el botón **Neumáticos**.";

const lessons: Lesson[] = [
  {
    id: "w07-s1",
    title: "Cómo agarra un neumático",
    minutes: 40,
    body: `
Todo lo que hace un coche de carreras (frenar, girar, acelerar) pasa por **cuatro trozos de goma del tamaño de una hoja de papel**: la parte de cada neumático que toca el suelo, la **huella de contacto**. Esta semana aprendes cómo funcionan.

## De dónde sale el agarre

La goma agarra por dos efectos a la vez:

1. **Adhesión**: a escala microscópica, la goma se "pega" al asfalto. Es como un celo muy débil que se despega y se vuelve a pegar continuamente.
2. **Deformación (histéresis)**: la goma blanda se mete en los huecos del asfalto y, al moverse, tiene que deformarse para salir. Esa deformación absorbe energía y frena el deslizamiento.

Por eso los neumáticos de carreras son blandos, lisos (sin dibujo, con más goma tocando el suelo) y tienen que estar **calientes**: la goma fría es dura y agarra mucho menos.

## Más carga, más agarre... pero no proporcional

Cuanto más se aprieta el neumático contra el suelo (la **carga vertical**), más fuerza puede hacer. Pero no en la misma proporción: si doblas la carga, el agarre **no se dobla**, crece algo menos. Esto se llama **sensibilidad a la carga** y tiene una consecuencia muy importante que verás en la sesión 4: repartir la carga por igual entre las cuatro ruedas da más agarre total que cargar mucho una sola.

## El neumático siempre desliza un poco

Esto sorprende: un neumático **nunca** agarra "pegado" del todo. Para hacer fuerza, siempre desliza un poco:

- Para **girar**, la rueda avanza un poco torcida respecto a hacia dónde apunta: es el **ángulo de deriva** (sesión 2).
- Para **frenar o acelerar**, la rueda gira un poco más despacio o más rápido de lo que avanza el coche: es el **slip ratio** (sesión 3).

Con poco deslizamiento, poca fuerza. Con más, más fuerza... hasta un máximo. Si se pasa del máximo, la fuerza **cae** y el neumático desliza de verdad (bloqueo, patinazo, trompo).

> Un piloto rápido conduce **justo en el pico**: con el deslizamiento que da la fuerza máxima, ni menos ni más.

## Lo que mide nuestra telemetría

Para cada rueda (FL, FR, RL, RR: delante-izquierda, delante-derecha, detrás-izquierda, detrás-derecha):

- Ángulo de deriva, slip ratio, carga vertical y temperatura.
- Y la temperatura de cada disco de freno.

En el visor, el botón **Neumáticos** muestra las medias por eje (delante y detrás), que es lo que más se usa para entender el coche.
`,
    practice: {
      kind: "case",
      caseId: "caso-1",
      label: "Piloto alumno",
      steps: [VISOR, "Recorre las gráficas de arriba abajo, sin intentar entenderlas todavía: deriva, slip ratio, carga y temperaturas.", "Apunta qué gráfica cambia más en las curvas y cuál en las frenadas."],
    },
    quiz: [
      {
        q: "¿Por qué los neumáticos de carreras tienen que estar calientes?",
        options: ["Para durar más", "La goma fría es dura y agarra mucho menos", "Por el reglamento", "No importa"],
        answer: 1,
        why: "La goma caliente es más blanda: se pega y se deforma mejor contra el asfalto.",
      },
      {
        q: "Si doblas la carga sobre un neumático, su agarre...",
        options: ["Se dobla", "Crece, pero menos del doble", "Baja", "No cambia"],
        answer: 1,
        why: "Es la sensibilidad a la carga.",
      },
      {
        q: "¿Un neumático agarra sin deslizar nada?",
        options: ["Sí, siempre", "No: para hacer fuerza siempre desliza un poco", "Solo en recta", "Solo frenando"],
        answer: 1,
        why: "Ángulo de deriva para girar, slip ratio para frenar o acelerar.",
      },
    ],
  },
  {
    id: "w07-s2",
    title: "Ángulo de deriva",
    minutes: 45,
    body: `
## Qué es

Cuando el coche gira, cada neumático apunta en una dirección pero avanza en otra un poco distinta. El ángulo entre las dos es el **ángulo de deriva** (*slip angle*), en grados.

Imagina que empujas un carrito de la compra torcido: las ruedas apuntan hacia un lado pero el carrito sigue yendo recto un poco. La goma se retuerce en la huella y esa torsión es la que empuja el coche hacia el interior de la curva.

## La curva del neumático

Si dibujas la fuerza lateral frente al ángulo de deriva:

1. **Zona lineal** (0 a unos 3°): la fuerza crece casi en línea recta con el ángulo.
2. **Pico** (unos 4 a 8° en un neumático de carreras): la fuerza máxima.
3. **Más allá**: la fuerza se mantiene o cae, el neumático se calienta y se desgasta. Desliza.

## En el LC26

En nuestra vuelta de referencia en RISE:

- Las **delanteras** llegan a unos **7,5°** en las curvas más cerradas.
- Las **traseras**, a unos **5°**.
- En curvas rápidas como la T5 (unos 250 km/h), solo **1-1,5°**: allí la carga aerodinámica da mucho agarre y el neumático trabaja con poco ángulo.

Fíjate: las delanteras derivan más que las traseras. Eso tiene que ver con el **balance** del coche, que es la semana que viene.

## Para qué sirve al ingeniero

- Si el piloto lleva **ángulos más grandes** que la referencia en una curva y la velocidad no es mayor, está **arrastrando** el coche: desgasta y calienta neumáticos sin ganar nada.
- Si lleva **ángulos más pequeños** y va más lento, tiene **agarre sin usar** (como el «lento en curva» de la semana 3).
- Si delante deriva mucho más que detrás, el coche **subvira**. Al revés, **sobrevira**.
`,
    practice: {
      kind: "case",
      caseId: "caso-1",
      label: "Piloto alumno",
      steps: [
        VISOR,
        "Busca los picos de **Deriva delanteras** y **Deriva traseras**. ¿En qué curvas están? (Pasa el ratón y mira el mapa.)",
        "Compara la deriva en la T3 (curva lenta, ~1300 m) y en la T5 (rápida, ~2790 m). ¿Cuál es mayor? ¿Por qué?",
      ],
    },
    quiz: [
      {
        q: "¿Qué es el ángulo de deriva?",
        options: [
          "El ángulo del volante",
          "La diferencia entre hacia dónde apunta la rueda y hacia dónde avanza",
          "La inclinación del coche",
          "El ángulo del alerón",
        ],
        answer: 1,
        why: "Es lo que retuerce la goma y genera la fuerza lateral.",
      },
      {
        q: "En la T5 (rápida) la deriva es menor que en la T3 (lenta). ¿Por qué?",
        options: ["Porque el piloto gira menos", "Porque la carga aerodinámica da mucho agarre a alta velocidad", "Porque los neumáticos están fríos", "Es un error"],
        answer: 1,
        why: "Con mucha carga, el neumático hace mucha fuerza con poco ángulo.",
      },
      {
        q: "Delante deriva mucho más que detrás. ¿Cómo va el coche?",
        options: ["Sobrevira", "Subvira", "Neutro", "No se puede saber"],
        answer: 1,
        why: "Las delanteras trabajan más cerca del límite: el morro no gira lo que quiere el piloto.",
      },
    ],
  },
  {
    id: "w07-s3",
    title: "Slip ratio: frenar y traccionar",
    minutes: 40,
    body: `
## Qué es

El **slip ratio** compara la velocidad a la que gira la rueda con la velocidad a la que avanza el coche:

- **0**: la rueda gira exactamente a la velocidad del coche (rodando libre).
- **Negativo**: la rueda gira más despacio que el coche (**frenando**). −1 es rueda bloqueada.
- **Positivo**: la rueda gira más rápido que el coche (**traccionando**). Valores grandes = patina.

El visor lo muestra en %: −5 % significa que la rueda gira un 5 % más despacio que el coche.

## La curva del neumático (otra vez)

Igual que con la deriva: la fuerza de frenada o tracción crece con el slip ratio hasta un pico (en un neumático de carreras, alrededor del 5-15 %) y después cae. Por eso:

- Una rueda **bloqueada** (−100 %) frena menos que una que desliza un 10 %. Además, no se puede girar con ella y se le hace un plano a la goma.
- Una rueda que **patina** al acelerar empuja menos y calienta la goma.

## En el LC26

En la vuelta de referencia:

- Frenando fuerte (por ejemplo, a la entrada de la T3, unos 1220 m), las delanteras llegan a un **−4 %** y las traseras a un **−2 %**. Frenada limpia, sin bloquear.
- Acelerando, las traseras suelen estar entre **+2 y +4 %**.
- Pero a la salida de la T14 (unos 4990 m, la última curva) la trasera izquierda llega a **+50 %** un instante: **patina**. Es la salida más lenta de la vuelta, con mucho par y poca carga.

## Para qué sirve al ingeniero

- **Picos de slip negativo** en una frenada: el piloto bloquea. Hay que frenar un poco menos fuerte o cambiar el reparto de frenada.
- **Picos de slip positivo** a la salida: patina. El piloto tiene que dosificar el gas, o el coche necesita más tracción (reglaje).
- Es el canal que explica la **tracción** de la semana 4.
`,
    practice: {
      kind: "case",
      caseId: "caso-1",
      label: "Piloto alumno",
      steps: [
        VISOR,
        "En **Slip ratio delanteras**, busca las frenadas: ¿cuánto llega a bajar?",
        "En **Slip ratio traseras**, ve a la salida de la T14 (cerca de la meta). ¿Ves el patinazo?",
        "Mira la media de las dos ruedas traseras: el pico de +50 % es solo de una rueda, así que en la media sale más bajo. Apunta por qué crees que patina la izquierda y no la derecha.",
      ],
    },
    quiz: [
      {
        q: "El slip ratio de una rueda es −100 %. ¿Qué pasa?",
        options: ["Patina acelerando", "Está bloqueada", "Rueda libre", "Nada"],
        answer: 1,
        why: "La rueda no gira aunque el coche avanza.",
      },
      {
        q: "¿Por qué una rueda bloqueada frena menos que una que desliza un 10 %?",
        options: ["No es verdad", "Porque la fuerza del neumático cae después del pico", "Por el ABS", "Porque está fría"],
        answer: 1,
        why: "Pasado el pico, el neumático desliza y hace menos fuerza.",
      },
      {
        q: "Pico de slip positivo grande en una trasera a la salida de una curva lenta. ¿Qué es?",
        options: ["Bloqueo", "Patinazo por exceso de tracción", "Subviraje", "Error del sensor"],
        answer: 1,
        why: "El motor da más de lo que el neumático puede transmitir.",
      },
    ],
  },
  {
    id: "w07-s4",
    title: "Carga vertical y transferencia de pesos",
    minutes: 45,
    body: `
## La carga no está quieta

En una vuelta normal, el LC26 lleva de media más carga detrás que delante (unos 9,5 kN frente a 7,4 kN). Pero la carga de cada rueda cambia todo el rato por dos motivos:

1. **La aerodinámica**: a más velocidad, más carga en todas las ruedas.
2. **La transferencia de pesos**: al frenar, acelerar o girar, la inercia empuja el coche y la carga se mueve de unas ruedas a otras.

## Las tres transferencias

- **Frenando**: la carga va **hacia delante**. El morro se hunde.
- **Acelerando**: la carga va **hacia atrás**. Por eso la tracción mejora al acelerar.
- **Girando**: la carga va **hacia las ruedas de fuera** de la curva.

La cantidad depende de la aceleración (en g), de lo alto que esté el centro de gravedad y de la distancia entre ruedas. Un monoplaza es bajo y ancho justo para que la transferencia sea pequeña.

## En el LC26 (vuelta de referencia)

- **Frenando** en la T3 (~1220 m, −3 g): el eje delantero lleva unos **9,9 kN** y el trasero **8,8 kN**: delante pesa más que detrás.
- **Acelerando** a la salida (~1450 m, +1,3 g): delante **6,6 kN**, detrás **9,5 kN**. Ahora pesa mucho más detrás.
- **Girando** a la derecha en la T2 (~900 m, 2,1 g): las ruedas de la izquierda (las de fuera) llevan **8,6 kN** y las de la derecha solo **3 kN**.

## Por qué importa: la sensibilidad a la carga

Recuerda la sesión 1: el agarre crece **menos** que la carga. En una curva, la rueda de fuera gana carga y la de dentro la pierde, pero **la de fuera gana menos agarre del que pierde la de dentro**. Resultado: cuanta más transferencia lateral, **menos agarre total** tiene ese eje.

Esta es la clave del reglaje mecánico (barras estabilizadoras, muelles): **decide en qué eje ocurre más transferencia** y, por tanto, qué eje pierde más agarre. Es la herramienta para cambiar el balance que verás la semana que viene.
`,
    practice: {
      kind: "case",
      caseId: "caso-1",
      label: "Piloto alumno",
      steps: [
        VISOR,
        "Mira a la vez **Carga eje delantero** y **Carga eje trasero** en una frenada fuerte y en la aceleración siguiente. ¿Se cruzan?",
        "Compara la carga en una recta a 300 km/h y en una curva lenta. ¿Cuánto aporta la aerodinámica?",
      ],
    },
    quiz: [
      {
        q: "Al frenar, ¿hacia dónde va la carga?",
        options: ["Hacia atrás", "Hacia delante", "Hacia fuera", "No se mueve"],
        answer: 1,
        why: "La inercia empuja el coche hacia delante y el morro se hunde.",
      },
      {
        q: "Más transferencia lateral en un eje significa...",
        options: ["Más agarre en ese eje", "Menos agarre total en ese eje", "Nada", "Más velocidad punta"],
        answer: 1,
        why: "Por la sensibilidad a la carga: la rueda de fuera gana menos de lo que pierde la de dentro.",
      },
      {
        q: "¿Por qué un monoplaza es tan bajo y ancho?",
        options: ["Por estética", "Para que la transferencia de pesos sea pequeña", "Para ir más rápido en recta solo", "Por el motor"],
        answer: 1,
        why: "Centro de gravedad bajo y vías anchas reducen la transferencia.",
      },
    ],
  },
  {
    id: "w07-s5",
    title: "Temperatura y ventana de trabajo",
    minutes: 40,
    body: `
## La ventana

Cada neumático funciona bien en un rango de temperatura: su **ventana de trabajo**. Por debajo, la goma está dura y no agarra. Por encima, se ablanda demasiado, se degrada y también pierde agarre. En Fórmula 1 la ventana suele estar alrededor de **90-110 °C** según el compuesto.

## Qué calienta un neumático

- **El deslizamiento**: deriva y slip ratio. Cuanto más desliza, más se calienta.
- **La carga**: un neumático muy cargado trabaja más.
- **La frenada**: el calor del disco pasa en parte a la llanta y al neumático.

Y lo enfría el aire, sobre todo en las rectas.

## En el LC26 (vuelta de referencia)

- **Delanteras**: entre **77 y 92 °C**.
- **Traseras**: entre **88 y 103 °C**. Más calientes: transmiten la potencia y patinan un poco al acelerar.
- Las temperaturas **suben al final de la vuelta** (a partir de unos 4000 m), en la zona de curvas lentas y frenadas seguidas, y **bajan en las rectas largas**.
- **Discos delanteros**: de unos **260 °C** en las rectas a casi **600 °C** después de las frenadas fuertes. Los traseros apenas pasan de 120 °C: casi toda la frenada la hacen los delanteros.

## Lo que el ingeniero busca

- **Delanteras frías y traseras calientes** (como aquí): el coche puede tender a subvirar, porque las delanteras están por debajo de su ventana.
- **Una rueda mucho más caliente que la de su lado**: el circuito carga más un lado (curvas hacia un lado), o el reglaje no es simétrico.
- **Temperatura subiendo vuelta a vuelta**: el piloto está deslizando demasiado. Lo verás en la semana 14 (degradación).

## Resumen de la semana

| Canal | Qué te cuenta |
|---|---|
| Deriva | Cuánto trabaja el neumático girando; balance delante/detrás |
| Slip ratio | Bloqueos (−) y patinazos (+) |
| Carga | Aerodinámica y transferencia de pesos |
| Temperatura | Si el neumático está en su ventana |
`,
    practice: {
      kind: "case",
      caseId: "caso-1",
      label: "Piloto alumno",
      steps: [
        VISOR,
        "Mira **Temperatura delanteras** y **Temperatura traseras** en toda la vuelta: ¿dónde suben y dónde bajan?",
        "Mira **Temperatura discos delanteros**: ¿qué frenada calienta más los discos?",
        "Copia la tabla del resumen en tus apuntes.",
      ],
    },
    quiz: [
      {
        q: "Un neumático está por debajo de su ventana. ¿Qué pasa?",
        options: ["Agarra más", "Está duro y agarra menos", "Dura menos", "Nada"],
        answer: 1,
        why: "La goma fría no se pega ni se deforma bien.",
      },
      {
        q: "¿Por qué los discos delanteros se calientan mucho más que los traseros?",
        options: ["Son de otro material", "Hacen casi toda la frenada, porque la carga va hacia delante", "Les da menos aire", "Es un error"],
        answer: 1,
        why: "Al frenar la carga pasa delante, y el reparto de frenada carga los delanteros.",
      },
      {
        q: "¿Dónde se enfrían los neumáticos?",
        options: ["En las curvas lentas", "En las rectas largas", "En las frenadas", "Nunca"],
        answer: 1,
        why: "En recta deslizan poco y les da mucho aire.",
      },
    ],
  },
];

export default lessons;
