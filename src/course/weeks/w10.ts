import type { Lesson } from "../types";

const lessons: Lesson[] = [
  {
    id: "w10-s1",
    title: "El efecto suelo",
    minutes: 45,
    body: `
En un F1 de 2026, la mayor parte de la carga **no la dan los alerones**, sino el **fondo del coche**. Es el **efecto suelo**.

## Cómo funciona

Imagina el aire que pasa entre el fondo del coche y el asfalto. El hueco es estrecho (unos pocos centímetros). Para que pase todo el aire, tiene que ir **más rápido**. Por Bernoulli: aire más rápido = **presión más baja** debajo del coche. La presión normal de arriba empuja el coche contra el suelo.

Es como un alerón gigante, del tamaño de todo el coche, muy cerca del suelo.

## Las piezas

- **Fondo plano**: la superficie bajo el coche.
- **Canales Venturi** (en los coches actuales): túneles en el fondo que se estrechan y luego se abren, para acelerar el aire.
- **Difusor**: la parte trasera del fondo, que se levanta. Frena el aire de forma suave para que salga a la presión normal. Cuanto mejor frena el aire el difusor, más rápido puede ir el aire debajo del coche y más carga.

## La altura importa mucho

Cuanto más **bajo** va el coche, más se acelera el aire debajo y **más carga**. Pero:

- Si va **demasiado bajo**, el flujo se "atasca", el aire se despega en el difusor y la carga **cae de golpe** (es una forma de entrar en pérdida).
- El coche **toca el suelo** y pierde carga y velocidad.
- En coches de efecto suelo puede aparecer el **porpoising**: el coche baja, gana carga, baja más, entra en pérdida, sube... y rebota a alta velocidad.

## Por qué es tan eficiente

El efecto suelo da mucha carga con **poca resistencia**: es mucho más eficiente que un alerón. Por eso los reglamentos lo limitan.

## En nuestro túnel

Marca **Suelo móvil debajo**: aparece el suelo (que se mueve a la velocidad del aire, como la pista bajo el coche). Con la **Altura al suelo** controlas el hueco. Aviso: por el Reynolds bajo del túnel, el efecto suelo solo sale bien alrededor de **10° de ángulo**. A ángulos bajos el túnel da resultados al revés que un coche real.
`,
    practice: {
      kind: "tunnel",
      label: "Túnel de viento",
      steps: [
        "Abre el **Túnel de viento** con el alerón por defecto (10°). Apunta la carga sin suelo.",
        "Marca **Suelo móvil debajo**. Prueba la altura a 1, 0,5, 0,3 y 0,15 cuerdas. Espera a **Estable** en cada una.",
        "Apunta la carga en cada altura. ¿Sube al bajar? ¿Hay una altura a partir de la que deja de subir?",
        "Mira la vista **Presión**: ¿dónde está la succión con el suelo cerca?",
      ],
    },
    quiz: [
      {
        q: "¿Por qué el efecto suelo genera carga?",
        options: ["Por el peso del coche", "El aire se acelera bajo el coche y la presión baja", "Por el motor", "Por los neumáticos"],
        answer: 1,
        why: "Bernoulli otra vez: hueco estrecho, aire rápido, presión baja.",
      },
      {
        q: "¿Qué hace el difusor?",
        options: ["Enfría el motor", "Frena el aire de forma suave a la salida para que corra más debajo del coche", "Da potencia", "Nada"],
        answer: 1,
        why: "Un buen difusor permite más velocidad (y menos presión) bajo el coche.",
      },
      {
        q: "El coche va demasiado bajo. ¿Qué puede pasar?",
        options: ["Más carga siempre", "El flujo se despega, la carga cae, toca el suelo o rebota", "Nada", "Más velocidad punta"],
        answer: 1,
        why: "Hay un límite: por debajo, el efecto suelo entra en pérdida.",
      },
    ],
  },
  {
    id: "w10-s2",
    title: "Flaps y alerones de varios elementos",
    minutes: 45,
    body: `
## El problema

Quieres más carga. Subes el ángulo... y el alerón entra en pérdida. ¿Cómo conseguir más carga sin despegar el aire?

## La solución: el flap

Se divide el alerón en dos (o más) piezas con una **ranura** entre ellas:

- El **elemento principal** (delante).
- El **flap** (detrás), más pequeño y más inclinado.

Por la ranura pasa aire con mucha energía desde la cara de presión a la de succión. Ese aire **"sopla" la capa límite** del flap y la mantiene pegada aunque el flap esté muy inclinado. Además, el flap hace que el elemento principal trabaje mejor.

Resultado: **mucha más carga máxima** que un alerón de una pieza, con un ángulo total que en una sola pieza entraría en pérdida.

## En los coches

- El **alerón delantero** de un F1 tiene varios elementos.
- El **alerón trasero** tiene dos: el principal y el flap. El **DRS** (o el alerón móvil de 2026) abre el flap en las rectas: se pierde carga pero se quita mucha resistencia.
- Los **clics** del alerón cambian sobre todo el ángulo del flap.

## El precio

Más carga = más resistencia. Un flap muy inclinado es una "pared" para el aire. Por eso en circuitos rápidos los flaps van planos.
`,
    practice: {
      kind: "tunnel",
      label: "Túnel de viento",
      steps: [
        "Abre el **Túnel de viento** con el alerón por defecto. Apunta CL y CD.",
        "Marca **Añadir flap** con el **Ángulo del flap** a 20°. Espera a **Estable** y apunta.",
        "Prueba el flap a 10°, 30° y 40°. ¿Cuándo deja de compensar? Mira las **Líneas de corriente** en la ranura.",
      ],
    },
    quiz: [
      {
        q: "¿Para qué sirve la ranura entre el elemento principal y el flap?",
        options: ["Para que pese menos", "Para soplar la capa límite del flap y que no se despegue", "Para el DRS", "Para refrigerar"],
        answer: 1,
        why: "El aire con energía de la ranura mantiene el flujo pegado.",
      },
      {
        q: "¿Qué hace el DRS (o el alerón móvil) en recta?",
        options: ["Más carga", "Abre el flap: menos resistencia y menos carga", "Frena", "Nada"],
        answer: 1,
        why: "En recta la carga sobra y la resistencia molesta.",
      },
    ],
  },
  {
    id: "w10-s3",
    title: "Resistencia y eficiencia",
    minutes: 40,
    body: `
## De dónde sale la resistencia

- **Resistencia de fricción**: el aire "roza" la superficie.
- **Resistencia de forma (presión)**: el aire choca delante y deja una estela de baja presión detrás. Es la que más pesa en un coche.
- **Resistencia inducida**: la que viene de generar carga. En las puntas del alerón, el aire de alta presión intenta pasar al lado de baja presión y forma **torbellinos**. Más carga = más torbellinos = más resistencia. Por eso los alerones llevan **placas laterales**.

## Cuánto cuesta en el LC26

Con el reglaje base, a 250 km/h el LC26 genera unos **1350 kg de carga** y unos **500 kg de resistencia**. Una eficiencia de **2,7**: cada kilo de resistencia trae 2,7 kilos de carga.

A 300 km/h: **1950 kg** de carga y **720 kg** de resistencia. El motor tiene que vencer esos 720 kg empujando: por eso hay una **velocidad punta**, donde toda la potencia se va en empujar el aire.

## La regla de la potencia

La fuerza de resistencia va con v². Pero la **potencia** necesaria para vencerla va con **v³** (fuerza × velocidad). Para ir un 10 % más rápido en punta hace falta un 33 % más de potencia... o un 25 % menos de resistencia.

## Eficiencia: la palabra clave

Lo que se busca casi siempre no es "más carga" sino **más carga por cada unidad de resistencia**. Un cambio que da +5 % de carga y +5 % de resistencia deja la eficiencia igual: puede valer o no según el circuito. Un cambio que da +5 % de carga con la misma resistencia es **siempre** bueno.

> Por eso el efecto suelo es tan valioso: da carga casi sin resistencia.
`,
    practice: {
      kind: "aero",
      label: "Ingeniero aero",
      steps: [
        "Abre el **Ingeniero aero** (no hace falta probar en pista).",
        "Mira las tres cajas: **Carga a 250 km/h**, **Resistencia a 250 km/h** y **Eficiencia**.",
        "Prueba los tres paquetes (Poca carga, Equilibrado, Mucha carga). Apunta carga, resistencia y eficiencia de cada uno.",
        "¿Cuál es el más eficiente? ¿Es el que más carga da?",
      ],
    },
    quiz: [
      {
        q: "¿De dónde sale la resistencia inducida?",
        options: ["Del rozamiento", "De generar carga: torbellinos en las puntas", "Del motor", "De los neumáticos"],
        answer: 1,
        why: "El aire intenta pasar de alta a baja presión por las puntas.",
      },
      {
        q: "Un cambio da +5 % de carga con la misma resistencia. ¿Es bueno?",
        options: ["Siempre", "Nunca", "Solo en Mónaco", "Depende del piloto"],
        answer: 0,
        why: "Más carga sin coste: la eficiencia sube.",
      },
      {
        q: "La potencia para vencer la resistencia va con...",
        options: ["v", "v²", "v³", "No depende de v"],
        answer: 2,
        why: "Potencia = fuerza (v²) × velocidad.",
      },
    ],
  },
  {
    id: "w10-s4",
    title: "Practica: barrido de ángulos",
    minutes: 50,
    body: `
Hoy comparas tres configuraciones con barridos completos, como en un túnel de verdad.

## El plan de pruebas

1. **Alerón simple** (por defecto, sin flap, sin suelo).
2. **Con flap** a 20°.
3. **Con suelo** a 0,3 cuerdas (sin flap).

Para cada una: barrido completo y anota CL máximo, el ángulo donde ocurre y la mejor eficiencia aproximada.

## Cómo comparar

La gráfica guarda las tres últimas pruebas. Mira:

- ¿Cuál da **más carga máxima**?
- ¿Cuál **entra en pérdida antes** (a menos ángulo)?
- ¿Cuál tiene **más resistencia** a 10°?

## Recuerda las limitaciones

El túnel es 2D y a Reynolds bajo. Con suelo, solo los ángulos alrededor de 10° son fiables. Si ves algo raro a 0-4° con suelo, es el túnel, no la física real.

## Para tus apuntes

Una tabla con las tres configuraciones y una frase: *¿cuál pondrías en un circuito rápido y cuál en uno lento?*
`,
    practice: {
      kind: "tunnel",
      label: "Túnel de viento",
      steps: [
        "Haz el barrido del **alerón por defecto**.",
        "Marca **Añadir flap** (20°) y haz otro barrido.",
        "Quita el flap, marca **Suelo móvil debajo** (0,3 cuerdas) y haz el tercero.",
        "Compara las tres curvas y rellena la tabla en tus apuntes.",
      ],
    },
    quiz: [
      {
        q: "¿Por qué hay que cambiar una sola cosa entre pruebas?",
        options: ["Para ir más rápido", "Para saber qué causa cada diferencia", "Por el túnel", "No hace falta"],
        answer: 1,
        why: "Es el mismo método de una cosa cada vez que usas con el piloto.",
      },
    ],
  },
  {
    id: "w10-s5",
    title: "Repaso",
    minutes: 40,
    body: `
## Resumen de la semana

1. **Efecto suelo**: el aire se acelera bajo el coche y la presión baja. Mucha carga y poca resistencia.
2. La **altura** manda: más bajo = más carga, hasta que el flujo se atasca o el coche toca.
3. **Difusor**: frena el aire a la salida para que corra más debajo.
4. **Flaps**: más carga máxima sin entrar en pérdida, gracias al aire de la ranura.
5. **Resistencia**: fricción, forma e inducida. La potencia para vencerla va con v³.
6. **Eficiencia** (carga / resistencia) es la palabra clave.

## Del túnel al coche

Hasta ahora has estudiado **una pieza**. La semana que viene pasas al **coche entero**: cómo la carga y la resistencia de todo el LC26 cambian el tiempo por vuelta, y qué es el **balance aerodinámico**.
`,
    practice: { kind: "none", steps: ["Escribe con tus palabras por qué el efecto suelo es más eficiente que un alerón.", "Repasa la tabla de la sesión 4."] },
    quiz: [
      {
        q: "¿Qué da más eficiencia, en general?",
        options: ["Un alerón muy inclinado", "El efecto suelo", "Un flap a 45°", "Ninguno"],
        answer: 1,
        why: "Carga con poca resistencia.",
      },
      {
        q: "¿Qué es el porpoising?",
        options: ["Un tipo de neumático", "El coche rebota porque el efecto suelo entra y sale de pérdida", "Un reglaje", "Una curva"],
        answer: 1,
        why: "Baja, gana carga, baja más, entra en pérdida, sube, y vuelta a empezar.",
      },
    ],
  },
];

export default lessons;
