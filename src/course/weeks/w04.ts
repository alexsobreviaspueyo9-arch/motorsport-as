import type { Lesson } from "../types";

const lessons: Lesson[] = [
  {
    id: "w04-s1",
    title: "Volver al acelerador",
    minutes: 40,
    body: `
Ya sabes leer la frenada y el paso por curva. Falta la tercera parte de cada curva: **la salida**. Esta semana es sobre el momento en que el piloto vuelve a pisar el acelerador.

## El momento clave

Después del vértice, el piloto tiene que pasar de no acelerar a ir a fondo. Hacerlo bien es un equilibrio:

- **Demasiado pronto o demasiado fuerte**: las ruedas traseras patinan o el coche se abre y se sale de la línea. Hay que levantar y se pierde más.
- **Demasiado tarde**: el coche "flota" después del vértice sin acelerar. Se pierden metros preciosos justo antes de una recta.

## Qué se mira en los datos

En la gráfica de acelerador, después de cada vértice:

1. **Cuándo empieza a subir** (el primer toque de gas).
2. **Cómo sube**: un buen piloto lo hace progresivo pero decidido, en rampa.
3. **Cuándo llega al 100 %.**

Y a la vez, en la velocidad: ¿la curva naranja se queda **plana** después del vértice mientras la azul ya sube? Esa meseta es la firma de un piloto que acelera tarde.

> Un detalle importante: el acelerador del LC26 no suele ir al 100 % justo al salir de una curva lenta. La IA lo dosifica porque las ruedas traseras no pueden transmitir toda la potencia a poca velocidad. Lo que importa es **comparar** cuándo y cómo sube en A y en B.

## Cuánto cuesta

Imagina una curva lenta que da a una recta de 1 km. Si el piloto acelera 30 m tarde, sale unos km/h más lento... y esa diferencia **no se recupera hasta la frenada siguiente**. En RISE, una salida mala de una curva lenta puede costar fácilmente más de medio segundo. Es el error que más tiempo cuesta de todos los que vas a ver.

## La orden

En el laboratorio: **«acelera antes»** (o «acelera más tarde» si se pasa). Como guía:

| Lo que ves | Orden |
|---|---|
| El gas llega ~20 m tarde | acelera antes, un poco |
| ~40 m tarde | bastante |
| ~60 m tarde o una meseta muy clara en la velocidad | mucho |
`,
    practice: {
      kind: "case",
      caseId: "caso-5",
      label: "Piloto alumno",
      steps: [
        "Abre el **Caso 5** y pulsa **Empezar el caso**.",
        "Busca dónde pierde tiempo. Mira la velocidad justo después del vértice de esas curvas: ¿ves la meseta?",
        "Mide en metros cuánto más tarde empieza a subir el acelerador naranja respecto al azul.",
        "Todavía no des órdenes: apunta lo que ves.",
      ],
    },
    quiz: [
      {
        q: "¿Cuál es la firma de un piloto que acelera tarde?",
        options: ["Un pico de freno más alto", "Una meseta de velocidad después del vértice", "Más volante", "Una marcha más larga"],
        answer: 1,
        why: "El coche se queda sin acelerar unos metros: la velocidad se queda plana en lugar de subir.",
      },
      {
        q: "¿Por qué acelerar tarde cuesta tanto antes de una recta larga?",
        options: ["Porque gasta más", "Porque la velocidad perdida se arrastra toda la recta", "Porque se calientan los frenos", "No cuesta mucho"],
        answer: 1,
        why: "La diferencia de velocidad a la salida no se recupera hasta la frenada siguiente.",
      },
      {
        q: "¿Qué pasa si se acelera demasiado pronto o fuerte?",
        options: ["Nada", "Patinan las traseras o el coche se abre, y hay que levantar", "Va más rápido siempre", "Se cala el motor"],
        answer: 1,
        why: "Se supera el agarre disponible y al final se pierde más.",
      },
    ],
  },
  {
    id: "w04-s2",
    title: "Tracción: lo que el neumático puede dar",
    minutes: 45,
    body: `
¿Por qué no se puede pisar a fondo al salir de una curva lenta? Por la **tracción**: la capacidad de las ruedas traseras de convertir la potencia del motor en empuje.

## El límite de tracción

Las ruedas motrices (las traseras en el LC26) solo pueden empujar con una fuerza igual a la carga que tienen encima multiplicada por el coeficiente de agarre. Si el motor da más, la rueda **patina**.

A baja velocidad:

- La carga aerodinámica es pequeña (crece con el cuadrado de la velocidad).
- El motor puede dar muchísimo par en marchas cortas.

Resultado: en una curva lenta, **el motor podría dar más de lo que la rueda aguanta**. El piloto (o la IA) tiene que dosificar el acelerador. Por eso verás el gas subiendo en rampa en las salidas lentas y no de golpe.

A alta velocidad pasa lo contrario: hay mucha carga aerodinámica y el límite es la potencia del motor y la resistencia del aire.

## El círculo de fricción otra vez

Al salir de la curva el coche todavía está girando. El neumático reparte su agarre entre girar y acelerar. Cuanto más se endereza el volante, más agarre queda para acelerar. Por eso los pilotos buenos **abren el volante y suben el gas a la vez**, como una X invertida de la frenada.

## Slip ratio: el canal que lo cuenta

La telemetría tiene un canal que mide cuánto patina cada rueda: el **slip ratio** (positivo al traccionar). Un poco de deslizamiento es normal y necesario (así es como agarra un neumático); demasiado significa que la rueda está girando en vacío. Lo estudiarás en la semana 7. Por ahora, quédate con la idea: **el acelerador a la salida está limitado por la tracción**.

## Lo que significa para el ingeniero

Si el piloto acelera tarde, no siempre es miedo: puede ser que el coche no tenga tracción (reglaje, neumáticos gastados). Antes de decirle «acelera antes», pregúntate: ¿la referencia, con el mismo coche, acelera antes? Si sí, el coche puede hacerlo y es cosa del piloto.
`,
    practice: {
      kind: "case",
      caseId: "caso-5",
      label: "Piloto alumno",
      steps: [
        "En el **Caso 5**, mira la gráfica **Aceleración longitudinal** a la salida de las curvas lentas.",
        "Compara A y B: ¿cuándo empieza cada uno a acelerar de verdad (ax positiva)?",
        "Mira el volante a la vez: ¿la referencia sube el gas mientras endereza?",
      ],
    },
    quiz: [
      {
        q: "¿Por qué no se puede pisar a fondo al salir de una curva lenta?",
        options: ["Lo prohíbe el reglamento", "Las ruedas traseras no pueden transmitir toda la potencia: patinarían", "El motor está frío", "Para ahorrar combustible"],
        answer: 1,
        why: "A baja velocidad hay poca carga y el motor da más de lo que el neumático aguanta.",
      },
      {
        q: "A alta velocidad, ¿qué limita la aceleración?",
        options: ["La tracción", "La potencia del motor y la resistencia del aire", "El piloto", "Los frenos"],
        answer: 1,
        why: "Hay mucha carga aerodinámica (mucho agarre) y el límite pasa a ser la potencia contra la resistencia.",
      },
      {
        q: "El piloto acelera tarde. ¿Qué compruebas antes de decirle «acelera antes»?",
        options: ["Que la referencia, con el mismo coche, sí acelera antes", "La temperatura del motor", "Nada", "El combustible"],
        answer: 0,
        why: "Si la referencia puede, el coche puede: es cosa del piloto.",
      },
    ],
  },
  {
    id: "w04-s3",
    title: "Una salida mala se paga en la recta",
    minutes: 40,
    body: `
Esta sesión es un ejercicio de cuentas para que veas, con números, por qué la salida de curva es tan importante.

## El ejemplo

Supón una curva lenta a 60 km/h que da a una recta de 900 m. El piloto A sale bien; el piloto B tarda en acelerar y, 100 m después del vértice, va 35 km/h más lento que A.

Durante la recta, los dos aceleran igual de fuerte, pero **B siempre va por detrás en velocidad**. La diferencia se va haciendo más pequeña (a alta velocidad el motor manda y los dos se acercan a la misma punta), pero nunca desaparece del todo antes de la frenada.

El tiempo perdido es la suma de pequeñas diferencias en cada metro de la recta. Por eso en el delta verás una forma muy característica:

- **Sube fuerte** justo después del vértice (donde la diferencia de velocidad es más grande).
- **Sigue subiendo, cada vez más despacio**, durante toda la recta.
- Se aplana en la frenada siguiente.

Compáralo con un error de frenada: ahí el delta sube de golpe en la zona de frenada y luego se queda **plano** en la recta.

> Aprende estas dos formas del delta. Te dicen el tipo de error antes incluso de mirar los demás canales.

## La forma del delta según el error

| Error | Forma del delta |
|---|---|
| Frena antes | Escalón en la frenada, luego plano |
| Lento en curva | Sube en la curva y sigue subiendo un poco en la recta |
| Acelera tarde | Poco en la curva, mucho después del vértice, y sigue subiendo en la recta |

## La lección para el ingeniero

Cuando tengas varios errores y poco tiempo, **arregla primero las salidas que dan a rectas largas**. Es donde más tiempo hay.
`,
    practice: {
      kind: "case",
      caseId: "caso-5",
      label: "Piloto alumno",
      steps: [
        "En el **Caso 5**, mira la gráfica de **delta** en las zonas con problema.",
        "¿Tiene la forma de «acelera tarde» de la tabla? Dibújala en tus apuntes con palabras: dónde sube fuerte, dónde sube suave.",
        "Compárala con el delta del Caso 1 (frenadas): ¿ves la diferencia?",
      ],
    },
    quiz: [
      {
        q: "El delta sube de golpe en una frenada y luego queda plano en la recta. ¿Error?",
        options: ["Frena antes", "Acelera tarde", "Lento en curva", "Ninguno"],
        answer: 0,
        why: "Escalón en la frenada y plano después: el tiempo se fue en la frenada.",
      },
      {
        q: "El delta apenas sube en la curva, pero sube mucho después del vértice y sigue en la recta. ¿Error?",
        options: ["Frena antes", "Acelera tarde", "Entra pasado", "Ninguno"],
        answer: 1,
        why: "Es la forma típica de una mala salida.",
      },
      {
        q: "Con poco tiempo y varios errores, ¿qué arreglas primero?",
        options: ["La curva más rápida", "Las salidas que dan a rectas largas", "La última curva siempre", "Lo más fácil"],
        answer: 1,
        why: "Ahí es donde más tiempo se gana.",
      },
    ],
  },
  {
    id: "w04-s4",
    title: "Practica: Caso 5",
    minutes: 50,
    body: `
Toca resolver el Caso 5. Es el caso con más tiempo en juego hasta ahora.

## Método

1. **Dónde**: «Tiempo perdido por curva». Verás que una curva pierde mucho más que otra.
2. **Por qué**: velocidad (¿meseta después del vértice?), acelerador (¿cuándo sube?), delta (¿forma de «acelera tarde»?).
3. **Descarta lo demás**: comprueba que el punto de frenada y la velocidad mínima son iguales que en la referencia. Si lo son, el problema no es la frenada ni la curva.
4. **Cuánto**: mide en metros el retraso del acelerador. Usa la tabla de la sesión 1.
5. **Orden** y **comprobar**.

## Un aviso

Cuando un caso tiene dos curvas con problemas, suele pasar que una pierde mucho más que la otra. Es fácil arreglar la grande y olvidarse de la pequeña. Para resolver el caso, el piloto tiene que quedar a menos de 0,02 s de la referencia, así que **la pequeña también cuenta**.

> En el mundo real esto es habitual: el primer 80 % del tiempo se arregla rápido; el último 20 % es lo que separa a un buen ingeniero.

## Después

Escribe en tus apuntes la regla que has aprendido: cómo distinguir un error de salida de uno de frenada y de uno de paso por curva, mirando solo el delta y la velocidad.
`,
    practice: {
      kind: "case",
      caseId: "caso-5",
      label: "Piloto alumno",
      steps: ["Abre el **Caso 5** y sigue el método.", "Objetivo: resolverlo en 2 rondas o menos.", "Apunta las órdenes y cuánto tiempo arreglaste en cada ronda."],
    },
    quiz: [
      {
        q: "Antes de dar una orden de salida, ¿qué descartas?",
        options: ["Que el punto de frenada y la velocidad mínima sean distintos", "El tiempo total", "La marcha", "El mapa"],
        answer: 0,
        why: "Si frenada y mínima son iguales que la referencia, el problema está en la salida.",
      },
      {
        q: "Una curva pierde 0,9 s y otra 0,04 s. Para resolver el caso...",
        options: ["Basta con la grande", "Hay que arreglar las dos", "Solo la pequeña", "Ninguna"],
        answer: 1,
        why: "El caso exige quedar a menos de 0,02 s: la pequeña también cuenta.",
      },
    ],
  },
  {
    id: "w04-s5",
    title: "Repaso de la salida",
    minutes: 40,
    body: `
Has completado el bloque de las **tres fases de una curva**: frenada, paso por curva y salida. Es la base de todo el análisis de pilotaje.

## Resumen de la semana

1. **La salida** es el momento de volver al acelerador: ni demasiado pronto (patina) ni demasiado tarde (meseta).
2. **La tracción** limita el gas a baja velocidad: el motor puede más de lo que la rueda aguanta.
3. **El círculo de fricción** también vale al salir: abrir volante y subir gas a la vez.
4. **Una salida mala se paga toda la recta.** Es el error más caro.
5. **La forma del delta** delata el tipo de error.

## La tabla completa de diagnóstico

| Lo que ves | Fallo | Orden |
|---|---|---|
| Frena antes y más suave, misma velocidad mínima | Frena demasiado pronto | Frena más tarde |
| Velocidad mínima más baja, menos ay | Pasa lento por la curva | Lleva más velocidad en la curva |
| Meseta de velocidad después del vértice, gas tarde | Acelera tarde | Acelera antes |

Falta el cuarto fallo (**entrar pasado**), que es el más traicionero. Lo verás en la semana 6, junto con los errores que se mezclan.

## Antes de la semana 5

La semana que viene aprendes a usar el **delta** como herramienta principal y a decidir prioridades. Repasa las formas del delta de la sesión 3.
`,
    practice: { kind: "none", steps: ["Copia la tabla completa de diagnóstico en tus apuntes.", "Si te quedó algún caso sin resolver (1, 8 o 5), termínalo."] },
    quiz: [
      {
        q: "Meseta de velocidad después del vértice, frenada y mínima iguales. ¿Orden?",
        options: ["Frena más tarde", "Lleva más velocidad en la curva", "Acelera antes", "Entra más despacio"],
        answer: 2,
        why: "Es la firma de acelerar tarde.",
      },
      {
        q: "¿Cuál es, en general, el error más caro?",
        options: ["Frenar un poco antes", "Una mala salida antes de una recta larga", "Una marcha de más", "Un poco de volante de más"],
        answer: 1,
        why: "La velocidad perdida a la salida se arrastra toda la recta.",
      },
    ],
  },
];

export default lessons;
