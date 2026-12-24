import type { Lesson } from "../types";

const lessons: Lesson[] = [
  {
    id: "w05-s1",
    title: "El delta de tiempo",
    minutes: 40,
    body: `
Llevas cuatro semanas mirando el delta de reojo. Esta semana pasa a ser tu herramienta principal.

## Qué es exactamente

El **delta** responde a una pregunta: *en este punto de la vuelta, ¿cuánto tiempo le saca B a A (o A a B)?*

Se calcula metro a metro: en cada distancia de la vuelta, se mira cuánto tiempo llevaba cada coche desde la salida y se restan.

- **Delta positivo**: B va **por detrás** (ha tardado más en llegar a ese punto).
- **Delta negativo**: B va **por delante**.
- **Delta al final de la vuelta** = diferencia de tiempo por vuelta.

## Lo importante no es el valor, es la pendiente

Un delta de +0,5 s en la mitad de la vuelta no te dice dónde se perdió ese medio segundo. Lo que te lo dice es **dónde sube la línea**:

- **Sube**: en ese tramo B pierde tiempo.
- **Baja**: en ese tramo B gana tiempo.
- **Plana**: los dos van igual de rápido.

> Regla de oro: lee el delta como una montaña. Las cuestas arriba son los sitios donde trabajar.

## Por qué funciona

Perder tiempo significa ir más lento durante algún tramo. Si B va 10 km/h más lento durante 100 m a unos 200 km/h, pierde unas centésimas en ese tramo. El delta suma todas esas pequeñas pérdidas en orden. Por eso es tan útil: **convierte diferencias de velocidad en tiempo** y te dice dónde están.

## Cuidado con una trampa

El delta depende de la referencia. Si la referencia es mala en una curva, el delta bajará ahí y parecerá que B es "muy bueno". En nuestro laboratorio la referencia es la vuelta limpia del LC26, así que el delta es fiable. En el mundo real, siempre pregúntate: **¿con quién estoy comparando?**

## Repaso de las formas

| Forma del delta | Error típico |
|---|---|
| Escalón en la frenada, luego plano | Frena antes |
| Sube en la curva | Lento en curva |
| Sube después del vértice y sigue en la recta | Acelera tarde |
`,
    practice: {
      kind: "case",
      caseId: "caso-2",
      label: "Piloto alumno",
      steps: [
        "Abre el **Caso 2** y pulsa **Empezar el caso**.",
        "Antes de mirar «Tiempo perdido por curva», usa solo el delta: marca en tus apuntes las cuestas arriba más grandes.",
        "Pasa el ratón por esas zonas y mira en el mapa en qué curvas están.",
        "Ahora sí, compara con «Tiempo perdido por curva»: ¿coincide?",
      ],
    },
    quiz: [
      {
        q: "El delta sube en un tramo. ¿Qué significa?",
        options: ["B gana tiempo ahí", "B pierde tiempo ahí", "Los dos van igual", "Nada"],
        answer: 1,
        why: "Cuando el delta sube, la diferencia a favor de A crece: B pierde tiempo en ese tramo.",
      },
      {
        q: "¿Qué te dice el valor del delta al final de la vuelta?",
        options: ["Dónde se perdió el tiempo", "La diferencia de tiempo por vuelta", "La velocidad máxima", "El consumo"],
        answer: 1,
        why: "Al final de la vuelta, el delta es la diferencia total.",
      },
      {
        q: "¿Qué hay que mirar para saber dónde se pierde?",
        options: ["El valor del delta", "La pendiente del delta", "Solo el tiempo total", "El color"],
        answer: 1,
        why: "Las cuestas arriba son donde se pierde tiempo.",
      },
    ],
  },
  {
    id: "w05-s2",
    title: "Minisectores y prioridades",
    minutes: 45,
    body: `
Cuando hay varios errores en una vuelta, no se pueden arreglar todos a la vez. El piloto recuerda una o dos cosas por salida a pista, como mucho. El ingeniero tiene que **priorizar**.

## Minisectores

Los equipos cortan la vuelta en tramos pequeños (**minisectores**) y miden cuánto se pierde en cada uno. Nuestra herramienta «Tiempo perdido por curva» hace eso mismo: corta la vuelta por curvas (cada tramo empieza en la frenada y acaba antes de la frenada siguiente) y te da la pérdida de cada uno.

Truco: la pérdida de un tramo es simplemente **lo que sube el delta** entre el principio y el final del tramo.

## Cómo priorizar

Ordena los tramos por tiempo perdido y pregúntate, en este orden:

1. **¿Cuánto tiempo hay?** Lo grande primero.
2. **¿Estoy seguro del diagnóstico?** Una orden equivocada empeora la vuelta. Mejor una orden segura que tres dudosas.
3. **¿Es fácil para el piloto?** "Frena 10 m más tarde" es concreto. "Ve más suave en la entrada" es vago.
4. **¿Hay riesgo?** Pedir más velocidad en una curva rápida es más peligroso que pedir frenar más tarde en una lenta.

## La regla del 80/20

Normalmente, **una o dos curvas concentran la mayor parte del tiempo perdido**. Si arreglas esas, has hecho el 80 % del trabajo. El resto son centésimas que se pulen después.

> En el laboratorio no hay límite de órdenes por ronda, pero acostúmbrate a dar **pocas y buenas**. Es lo que harás con un piloto real.

## Una pérdida pequeña también puede importar

Una curva que pierde 0,05 s parece poco. Pero si pierde 0,05 s en **todas** las vueltas, en una carrera de 50 vueltas son 2,5 s. Por eso, una vez arreglado lo grande, lo pequeño también se trabaja.
`,
    practice: {
      kind: "case",
      caseId: "caso-2",
      label: "Piloto alumno",
      steps: [
        "En el **Caso 2**, ordena las curvas por tiempo perdido.",
        "Para cada curva con pérdida, escribe en tus apuntes: cuánto pierde y qué crees que hace mal (frenada, curva o salida).",
        "Elige cuál arreglarías primero y por qué. Todavía no des órdenes.",
      ],
    },
    quiz: [
      {
        q: "¿Cómo calculas la pérdida de un tramo con el delta?",
        options: ["El valor del delta al principio", "Lo que sube el delta entre el principio y el final del tramo", "La media del delta", "No se puede"],
        answer: 1,
        why: "La subida del delta en el tramo es el tiempo perdido en él.",
      },
      {
        q: "Tienes una orden segura y tres dudosas. ¿Qué haces?",
        options: ["Las cuatro", "La segura", "Las tres dudosas", "Ninguna"],
        answer: 1,
        why: "Una orden equivocada empeora la vuelta. Mejor ir seguro.",
      },
      {
        q: "Una curva pierde 0,05 s por vuelta. En 50 vueltas...",
        options: ["0,05 s", "0,5 s", "2,5 s", "25 s"],
        answer: 2,
        why: "0,05 × 50 = 2,5 s. Lo pequeño se acumula.",
      },
    ],
  },
  {
    id: "w05-s3",
    title: "De los datos a una orden clara",
    minutes: 40,
    body: `
Ya sabes **dónde** y **por qué**. Falta lo más difícil: decirlo de forma que el piloto lo pueda hacer.

## Cómo es una buena orden

Una buena orden tiene tres partes:

1. **Dónde**: la curva (y si es la entrada, el vértice o la salida).
2. **Qué**: una sola acción.
3. **Cuánto**: un número o una referencia en pista.

Ejemplos:

- Mala: *"Estás perdiendo en la curva 3."* (No dice qué hacer.)
- Mala: *"Mejora la curva 3."* (No dice cómo.)
- Buena: *"Curva 3: frena 10 m más tarde, en el cartel de 100."*

## En el laboratorio

Las órdenes del piloto alumno ya tienen esa forma: curva + acción + cantidad (un poco, bastante, mucho). Tu trabajo es elegir bien las tres.

| Acción | Qué cambia |
|---|---|
| Frena más tarde / antes | El punto de frenada (unos 10 m por paso) |
| Más / menos velocidad en curva | La velocidad mínima (unos 3,5 % por paso) |
| Acelera antes / más tarde | Cuándo vuelve al gas (unos 20 m por paso) |

## Una cosa cada vez

Si das dos órdenes en la misma curva y la vuelta empeora, no sabrás cuál de las dos ha fallado. Por eso, cuando no estés seguro, **cambia una cosa, comprueba, y después la siguiente**. Es el método científico aplicado a la pista.

## Comprobar siempre

Después de cada orden, mira tres cosas:

1. ¿Ha bajado la pérdida en esa curva?
2. ¿Ha empeorado otra curva? (A veces arreglar una entrada estropea la salida.)
3. ¿Sigue siendo una vuelta **válida**?

Si la pérdida no baja o se convierte en lo contrario (por ejemplo, el delta ahora **baja** demasiado en la frenada y luego sube), te has pasado: corrige hacia atrás.
`,
    practice: {
      kind: "case",
      caseId: "caso-2",
      label: "Piloto alumno",
      steps: [
        "En el **Caso 2**, escribe tus órdenes con las tres partes: dónde, qué y cuánto.",
        "Da primero solo la orden de la curva que más pierde y pulsa **Mandar al piloto a pista**.",
        "Comprueba los tres puntos: ¿bajó la pérdida?, ¿empeoró otra curva?, ¿vuelta válida?",
      ],
    },
    quiz: [
      {
        q: "¿Cuál es una buena orden?",
        options: ["Mejora la curva 3", "Estás perdiendo en la 3", "Curva 3: frena 10 m más tarde", "Ve más rápido"],
        answer: 2,
        why: "Tiene dónde, qué y cuánto.",
      },
      {
        q: "¿Por qué cambiar una cosa cada vez cuando no estás seguro?",
        options: ["Porque es más rápido", "Para saber qué cambio ha funcionado y cuál no", "Por el reglamento", "No hace falta"],
        answer: 1,
        why: "Si cambias dos cosas a la vez y empeora, no sabes cuál ha fallado.",
      },
    ],
  },
  {
    id: "w05-s4",
    title: "Practica: Caso 2",
    minutes: 50,
    body: `
Primer caso con **dos curvas distintas y dos errores distintos**. Es el primer ejercicio de verdad de análisis completo.

## El método completo

1. **Delta**: busca las cuestas arriba.
2. **Tiempo perdido por curva**: ordénalas.
3. **Diagnóstico de cada curva**: compara frenada, velocidad mínima y salida con la referencia. Usa la tabla de diagnóstico de la semana 4.
4. **Prioriza**: empieza por la que más pierde.
5. **Orden** con las tres partes.
6. **Comprueba** y repite.

## Pistas sin destripar

- Los dos errores no son del mismo tipo. Si la orden que funciona en una curva no funciona en la otra, es normal.
- Fíjate bien en **dónde empieza** la pérdida en cada curva: antes del vértice o después.

## Cuando lo resuelvas

Escribe en tus apuntes un pequeño **debrief**, como haría un ingeniero después de una sesión:

- Qué fallaba en cada curva y cómo lo viste en los datos.
- Qué órdenes diste y cuánto se ganó con cada una.
- Qué harías distinto la próxima vez.
`,
    practice: {
      kind: "case",
      caseId: "caso-2",
      label: "Piloto alumno",
      steps: ["Resuelve el **Caso 2** con el método completo.", "Objetivo: 3 rondas o menos.", "Escribe el debrief en tus apuntes."],
    },
    quiz: [
      {
        q: "La pérdida de una curva empieza después del vértice. ¿Qué fase miras primero?",
        options: ["La frenada", "La salida", "La recta anterior", "Ninguna"],
        answer: 1,
        why: "Si la pérdida empieza después del vértice, el problema está en la salida.",
      },
      {
        q: "¿Qué es un debrief?",
        options: ["Un reglaje", "Un resumen de lo que pasó, lo que se hizo y lo que se aprendió", "Un tipo de neumático", "Una vuelta de calentamiento"],
        answer: 1,
        why: "Es la reunión (o el resumen) después de una sesión.",
      },
    ],
  },
  {
    id: "w05-s5",
    title: "Practica: Caso 6",
    minutes: 50,
    body: `
Segundo caso de análisis completo. Esta vez lo haces **solo, sin pistas**.

## Antes de empezar

Repasa en un minuto la tabla de diagnóstico:

| Lo que ves | Fallo | Orden |
|---|---|---|
| Frena antes y más suave, misma mínima | Frena demasiado pronto | Frena más tarde |
| Mínima más baja, menos ay | Lento en curva | Lleva más velocidad en la curva |
| Meseta tras el vértice, gas tarde | Acelera tarde | Acelera antes |

## Un reto extra

Intenta **predecir** cuánto tiempo vas a ganar con cada orden antes de enviarla. Apúntalo y compáralo con el resultado. Con práctica, un ingeniero sabe de antemano si una orden vale una décima o medio segundo. Esa intuición es lo que le hace rápido tomando decisiones.

## Resumen de la semana

1. El **delta** convierte diferencias de velocidad en tiempo.
2. Lo que importa es su **pendiente**: las cuestas arriba.
3. Se **prioriza** por tiempo, seguridad del diagnóstico, facilidad y riesgo.
4. Una buena orden tiene **dónde, qué y cuánto**.
5. Siempre se **comprueba**.
`,
    practice: {
      kind: "case",
      caseId: "caso-6",
      label: "Piloto alumno",
      steps: [
        "Abre el **Caso 6** y resuélvelo sin pistas.",
        "Antes de cada ronda, apunta cuánto crees que vas a ganar.",
        "Al final, compara tus predicciones con lo que pasó.",
      ],
    },
    quiz: [
      {
        q: "¿Qué cuatro criterios usas para priorizar?",
        options: [
          "Tiempo, seguridad del diagnóstico, facilidad y riesgo",
          "Solo el tiempo",
          "El orden de las curvas",
          "Lo que diga el piloto",
        ],
        answer: 0,
        why: "Son los cuatro de la sesión 2.",
      },
      {
        q: "¿Para qué sirve predecir la ganancia antes de dar una orden?",
        options: ["Para nada", "Para entrenar la intuición y decidir más rápido", "Lo exige el laboratorio", "Para gastar menos"],
        answer: 1,
        why: "Comparar predicción y resultado afina tu criterio.",
      },
    ],
  },
];

export default lessons;
