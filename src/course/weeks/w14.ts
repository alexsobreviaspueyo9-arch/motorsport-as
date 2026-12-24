import type { Lesson } from "../types";

const lessons: Lesson[] = [
  {
    id: "w14-s1",
    title: "Vuelta rápida y ritmo",
    minutes: 40,
    body: `
Hasta ahora has trabajado con **una vuelta**. Pero las carreras no se ganan con una vuelta: se ganan con **muchas vueltas seguidas**. Esta semana miras más allá.

## Dos tipos de rendimiento

- **Vuelta rápida** (clasificación): neumáticos nuevos, poco combustible, el piloto al 100 % en una sola vuelta. Lo que has estudiado hasta ahora.
- **Ritmo de carrera**: 20, 30, 50 vueltas seguidas. El coche pesa más al principio (combustible), los neumáticos se gastan, el piloto tiene que cuidarlos.

Un coche puede ser muy rápido a una vuelta y lento en carrera, o al revés.

## Cómo se mide el ritmo

Se apuntan los tiempos de una **tanda larga** (*long run*) y se miran:

1. **La media** de los tiempos (quitando vueltas raras: tráfico, errores).
2. **La tendencia**: ¿los tiempos suben vuelta a vuelta? ¿Cuánto?
3. **La dispersión**: ¿cuánto varían de una vuelta a otra?

## Un ejemplo

| Vuelta | Tiempo |
|---|---|
| 1 | 1:35.2 |
| 2 | 1:35.0 |
| 3 | 1:35.1 |
| 4 | 1:35.3 |
| 5 | 1:35.4 |
| 6 | 1:35.6 |

El piloto va **cada vez más lento**, unas 0,1 s por vuelta a partir de la 3. Puede ser por los neumáticos (degradación), por temperatura, o por cansancio. Para saberlo, hay que mirar la telemetría de la vuelta 2 frente a la 6, igual que comparas dos pilotos.

> Comparar una vuelta del mismo piloto con otra suya es una de las herramientas más potentes: el piloto es el mismo, así que las diferencias vienen del coche o del estado de los neumáticos.
`,
    practice: {
      kind: "none",
      steps: [
        "Con la tabla del ejemplo, calcula la media de las 6 vueltas y cuánto sube el tiempo por vuelta de la 3 a la 6.",
        "Escribe qué canales mirarías para saber si es por los neumáticos.",
      ],
    },
    quiz: [
      {
        q: "¿Qué diferencia hay entre vuelta rápida y ritmo?",
        options: ["Ninguna", "Una vuelta al límite frente a muchas seguidas con combustible y desgaste", "El circuito", "El piloto"],
        answer: 1,
        why: "En carrera cambian el peso y los neumáticos.",
      },
      {
        q: "Los tiempos suben 0,1 s por vuelta. ¿Qué comparas?",
        options: ["Nada", "La telemetría de una vuelta temprana con una tardía", "El reglaje con otro equipo", "Los colores"],
        answer: 1,
        why: "Mismo piloto: las diferencias vienen del coche o de los neumáticos.",
      },
    ],
  },
  {
    id: "w14-s2",
    title: "Consistencia entre vueltas",
    minutes: 40,
    body: `
## Qué es la consistencia

Un piloto **consistente** hace casi el mismo tiempo vuelta tras vuelta: sus frenadas, sus velocidades mínimas y sus puntos de gas casi no cambian. Un piloto **inconsistente** a veces hace una vuelta muy rápida y otras veces pierde medio segundo.

En carrera, la consistencia vale más que una vuelta brillante: 30 vueltas a 1:35.0 son mejores que 30 vueltas entre 1:34.5 y 1:36.0.

## Cómo se ve en los datos

Superpones varias vueltas del mismo piloto (no solo dos):

- **Frenadas**: ¿empieza a frenar siempre en el mismo punto? Una dispersión de 5 m es buena; 20 m es mucha.
- **Velocidad mínima**: ¿varía mucho de una vuelta a otra en la misma curva?
- **Delta entre su mejor vuelta y las demás**: ¿pierde siempre en el mismo sitio (→ hay algo que no domina) o en sitios distintos (→ errores aleatorios)?

## Qué significa cada patrón

| Patrón | Interpretación |
|---|---|
| Pierde siempre en la misma curva | Hay algo de esa curva que no domina, o el coche no le da confianza ahí |
| Pierde en sitios distintos cada vuelta | Errores aleatorios: cansancio, concentración, tráfico |
| Va perdiendo cada vez más en todas partes | Neumáticos o temperatura |

## Nuestro laboratorio

El piloto del laboratorio es una IA **perfectamente consistente**: si le das las mismas órdenes, hace exactamente la misma vuelta. Por eso cada diferencia que ves viene de tus órdenes. En la vida real no es así: siempre hay algo de ruido, y una parte del trabajo es separar el ruido de la señal.

> Regla práctica: no saques conclusiones de una sola vuelta. Mira al menos dos o tres antes de cambiar algo.
`,
    practice: {
      kind: "none",
      steps: [
        "Piensa en un piloto que pierde 0,3 s en la curva 3 en todas las vueltas, y otro que pierde 0,3 s de media pero cada vuelta en una curva distinta.",
        "Escribe qué le dirías a cada uno.",
      ],
    },
    quiz: [
      {
        q: "Un piloto pierde siempre en la misma curva. ¿Qué indica?",
        options: ["Mala suerte", "Algo de esa curva que no domina o el coche no le da confianza ahí", "Neumáticos gastados", "Nada"],
        answer: 1,
        why: "Un patrón repetido es una señal, no ruido.",
      },
      {
        q: "¿Por qué no hay que sacar conclusiones de una sola vuelta real?",
        options: ["Porque siempre hay algo de ruido entre vueltas", "Porque lo dice el reglamento", "Porque la telemetría falla", "Sí se puede"],
        answer: 0,
        why: "Un piloto real nunca repite exactamente la misma vuelta.",
      },
    ],
  },
  {
    id: "w14-s3",
    title: "Combustible y peso",
    minutes: 40,
    body: `
## El combustible pesa

Un F1 empieza una carrera con hasta **100 kg de combustible** y lo va gastando: unos 1,5-2 kg por vuelta. Al final de la carrera el coche es casi 100 kg más ligero.

## Cuánto tiempo cuesta el peso

Más peso significa:

- Más inercia: acelera y frena peor.
- Más carga en los neumáticos en curva (necesitan más agarre para la misma velocidad).

Una regla aproximada que usan los equipos de F1: **10 kg de más cuestan alrededor de 0,3 s por vuelta** (depende del circuito; en uno largo, más).

## Consecuencia: el "efecto combustible"

Si un coche gasta 1,8 kg por vuelta, cada vuelta es unos **0,05 s más rápido** solo por llevar menos peso. Por eso, en una tanda larga:

- Si los tiempos **se mantienen iguales**, en realidad los neumáticos se están gastando: el combustible tapa la degradación.
- Para ver la degradación real, hay que **corregir por combustible**: restar a cada vuelta lo que ha ganado por peso.

## Un ejemplo

| Vuelta | Tiempo | Corrección (0,05 s/vuelta) | Tiempo corregido |
|---|---|---|---|
| 1 | 1:35.00 | 0,00 | 1:35.00 |
| 5 | 1:35.00 | +0,20 | 1:35.20 |
| 10 | 1:35.10 | +0,45 | 1:35.55 |

Parecía que el piloto iba igual, pero corregido por combustible pierde **0,55 s** en 10 vueltas por los neumáticos.

## En nuestro laboratorio

El LC26 del laboratorio no gasta combustible en las pruebas, así que esta parte es teórica. Pero la cuenta es la misma que harías en un equipo de verdad.
`,
    practice: {
      kind: "none",
      steps: [
        "Un coche gasta 2 kg por vuelta y 10 kg cuestan 0,3 s. ¿Cuánto más rápido es cada vuelta solo por el combustible?",
        "Con eso, corrige estos tiempos: vuelta 1 = 1:35.0, vuelta 11 = 1:35.2. ¿Cuánto se ha degradado el neumático en esas 10 vueltas?",
      ],
    },
    quiz: [
      {
        q: "Los tiempos se mantienen iguales en una tanda larga. ¿Qué pasa con los neumáticos?",
        options: ["Nada", "Se están gastando: el combustible tapa la degradación", "Mejoran", "No se sabe nunca"],
        answer: 1,
        why: "El coche es cada vez más ligero; si no mejora, algo empeora.",
      },
      {
        q: "Regla aproximada: 10 kg de más cuestan...",
        options: ["0,03 s por vuelta", "0,3 s por vuelta", "3 s por vuelta", "Nada"],
        answer: 1,
        why: "Es una regla típica en F1, aunque depende del circuito.",
      },
    ],
  },
  {
    id: "w14-s4",
    title: "Degradación de neumáticos",
    minutes: 45,
    body: `
## Qué es

Un neumático pierde agarre con el uso. Hay dos tipos principales de degradación:

- **Térmica**: la goma se calienta demasiado (por encima de su ventana, semana 7) y pierde agarre. Si se deja enfriar, se recupera en parte.
- **Por desgaste**: se pierde goma. No se recupera.

Además, hay fenómenos concretos:

- **Graining**: trocitos de goma se despegan y se pegan otra vez a la superficie, como bolitas. Pasa con la goma fría que desliza. Suele limpiarse solo tras unas vueltas.
- **Blistering**: el interior de la goma se calienta tanto que se forman burbujas. Grave.

## Cómo se ve en los datos

Comparando una vuelta temprana con una tardía del mismo piloto:

- **Velocidad mínima más baja** en las curvas: menos agarre lateral.
- **Frenadas antes**: menos agarre para frenar.
- **Más deriva** para la misma velocidad: el neumático tiene que trabajar más para hacer la misma fuerza.
- **Temperaturas más altas** (degradación térmica).
- **Más slip ratio** a la salida: más patinazos.
- **El balance cambia**: si se gastan más las delanteras, más subviraje; si las traseras, más sobreviraje.

## Qué puede hacer el ingeniero

- **Pedir al piloto que cuide**: frenar algo antes, salir más suave, deslizar menos. Se pierde un poco por vuelta pero el neumático dura más.
- **Ajustar el reglaje** para que el eje que más sufre trabaje menos.
- **Decidir cuándo parar** a cambiar neumáticos (sesión 5).

> En el LC26 del laboratorio ya viste que las traseras van unos 10 °C más calientes que las delanteras. En una carrera larga, ¿qué eje crees que se degradaría antes?
`,
    practice: {
      kind: "case",
      caseId: "caso-1",
      label: "Piloto alumno",
      steps: [
        "Abre el **Caso 1**. En el visor pulsa **Neumáticos** y mira la temperatura delante y detrás.",
        "Contesta en tus apuntes la pregunta del final de la lección y explica por qué.",
        "Escribe qué canales mirarías para detectar que las traseras se degradan.",
      ],
    },
    quiz: [
      {
        q: "¿Cuál se recupera si el neumático se enfría?",
        options: ["Degradación térmica", "Desgaste", "Blistering", "Ninguna"],
        answer: 0,
        why: "La térmica depende de la temperatura; el desgaste es goma perdida.",
      },
      {
        q: "Las traseras se degradan. ¿Qué pasa con el balance?",
        options: ["Más subviraje", "Más sobreviraje", "Nada", "Más velocidad punta"],
        answer: 1,
        why: "Las traseras pierden agarre antes que las delanteras.",
      },
    ],
  },
  {
    id: "w14-s5",
    title: "Decidir con datos",
    minutes: 45,
    body: `
Última sesión antes del examen. Juntas todo para tomar una decisión de carrera: **¿cuándo parar a cambiar neumáticos?**

## El problema

- Parar en el box cuesta **tiempo fijo**: entrar por el pit lane, cambiar ruedas y salir. En muchos circuitos, unos **20-25 segundos**.
- No parar cuesta **tiempo que crece**: cada vuelta con neumáticos gastados es más lenta que la anterior.

## La cuenta

Supón:

- Neumáticos nuevos: 1:35.0 (corregido por combustible).
- Degradación: **+0,1 s por vuelta** con cada vuelta de uso.
- Parada: **22 s**.

Al cabo de *n* vueltas con el mismo neumático, la última vuelta es *0,1 × n* segundos más lenta que con neumáticos nuevos. El tiempo total perdido por degradación crece cada vez más rápido.

Con estos números, en una carrera de 50 vueltas:

- **Sin parar**: se pierden 0,1 × (0 + 1 + ... + 49) ≈ **122 s** por degradación.
- **Una parada en la vuelta 25**: dos tandas de 25 vueltas = 2 × 0,1 × (0 + ... + 24) = **60 s** + 22 s de parada = **82 s**.
- **Dos paradas** (tandas de unas 17 vueltas): unos 3 × 0,1 × (0 + ... + 16) ≈ 41 s + 44 s = **85 s**.

La mejor opción aquí es **una parada**. Con una degradación mayor, ganarían dos paradas; con una menor, quizá ninguna.

## Lo que hay detrás

Esta cuenta es simple, pero es exactamente cómo empiezan los ingenieros de estrategia. Después añaden el tráfico, los coches de seguridad, los distintos compuestos de neumático...

Lo importante: **las decisiones se toman con números**, no con intuición. Y los números salen de la telemetría que ya sabes leer.

## Resumen de la semana

1. **Ritmo** ≠ vuelta rápida.
2. **Consistencia**: separar señal de ruido.
3. **Combustible**: hay que corregir los tiempos.
4. **Degradación**: térmica y por desgaste, y cómo se ve en los datos.
5. **Estrategia**: comparar tiempo de parada con tiempo perdido por degradación.
`,
    practice: {
      kind: "none",
      steps: [
        "Repite la cuenta de la estrategia con una degradación de 0,2 s por vuelta. ¿Cuántas paradas son mejores ahora?",
        "Y con 0,05 s por vuelta.",
      ],
    },
    quiz: [
      {
        q: "Si la degradación es mayor, ¿qué pasa con el número ideal de paradas?",
        options: ["Baja", "Sube", "No cambia", "Siempre es una"],
        answer: 1,
        why: "Cada vuelta con neumáticos viejos cuesta más: compensa parar más veces.",
      },
      {
        q: "¿Qué se compara para decidir una parada?",
        options: ["El color de los neumáticos", "El tiempo de parada con el tiempo perdido por degradación", "Lo que diga el piloto", "El clima"],
        answer: 1,
        why: "Es la base de la estrategia.",
      },
    ],
  },
];

export default lessons;
