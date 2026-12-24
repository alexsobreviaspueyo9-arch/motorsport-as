import type { Lesson } from "../types";

const lessons: Lesson[] = [
  {
    id: "w06-s1",
    title: "Límites de pista y vueltas válidas",
    minutes: 40,
    body: `
Hasta ahora todas las vueltas que has visto eran válidas. Esta semana aparece un concepto que en las carreras de verdad decide clasificaciones: **la vuelta inválida**.

## Qué son los límites de pista

La pista está marcada por **líneas blancas** a los lados. La regla general (también en Fórmula 1): el coche tiene que tener **al menos una parte dentro** de la línea. Si las cuatro ruedas la cruzan, el piloto se ha salido de los límites.

¿Por qué importa? Porque salirse de la pista suele ser **más rápido**: el piloto abre la curva, lleva más velocidad y gana tiempo. Si no se castigara, todo el mundo lo haría.

## Qué pasa si se sale

- En **clasificación**, la vuelta se anula: no cuenta el tiempo.
- En **carrera**, avisos y luego penalizaciones.

## En el laboratorio

Nuestro simulador comprueba los límites en cada vuelta. En la tabla de intentos del piloto alumno verás si cada vuelta es **válida** o no. Para resolver un caso, la vuelta tiene que ser válida: **una vuelta rápida que no vale no sirve para nada**.

> Esto cambia cómo tienes que leer los tiempos. Una vuelta inválida puede ser más rápida que la referencia. No te dejes engañar.

## Cómo se ve en los datos

Cuando el piloto se pasa en una curva:

- La velocidad mínima es **más alta** que la de la referencia.
- El coche gira **menos** de lo que necesita la curva y se va hacia fuera.
- En el **mapa**, la trayectoria naranja se sale por fuera de la azul.
- A veces la salida es más lenta: el piloto tiene que corregir.

Mira siempre el mapa cuando la velocidad en curva de B sea **más alta** que la de A. Es la pista más clara.
`,
    practice: {
      kind: "case",
      caseId: "caso-4",
      label: "Piloto alumno",
      steps: [
        "Abre el **Caso 4** y pulsa **Empezar el caso**.",
        "Mira primero el tiempo y si la vuelta es válida.",
        "Busca en el visor dónde B va más rápido que A. Mira el mapa en esas zonas.",
        "Apunta lo que ves. Todavía no des órdenes.",
      ],
    },
    quiz: [
      {
        q: "¿Cuándo se sale un coche de los límites de pista?",
        options: ["Cuando pisa la línea", "Cuando las cuatro ruedas cruzan la línea blanca", "Cuando toca un piano", "Nunca"],
        answer: 1,
        why: "Basta con que una parte del coche siga dentro.",
      },
      {
        q: "Una vuelta inválida es 0,3 s más rápida que la referencia. ¿Está bien?",
        options: ["Sí, es más rápida", "No: no cuenta", "Depende del piloto", "Sí, si es en carrera"],
        answer: 1,
        why: "Una vuelta que no vale no sirve, por rápida que sea.",
      },
      {
        q: "¿Cuál es la pista más clara de un piloto que se sale?",
        options: [
          "Más freno",
          "Velocidad en curva más alta que la referencia y trayectoria por fuera en el mapa",
          "Una marcha más",
          "Menos acelerador en la recta",
        ],
        answer: 1,
        why: "Lleva demasiada velocidad, no puede girar lo suficiente y se va hacia fuera.",
      },
    ],
  },
  {
    id: "w06-s2",
    title: "Entrar pasado: rápido no siempre es mejor",
    minutes: 45,
    body: `
El cuarto fallo de la tabla es el más traicionero: **entrar pasado**. El piloto lleva más velocidad de la que la curva permite.

## Por qué pasa

En la semana 3 viste que la velocidad máxima en una curva depende del agarre: **v² = agarre × radio**. Si el piloto entra más rápido, necesita más agarre del que hay. El neumático no puede, y el coche:

- **Se abre** (subviraje): gira menos y se va hacia fuera.
- O el piloto tiene que **corregir**: menos gas, más volante, a veces un toque de freno en plena curva.

## Por qué es traicionero

Porque **parece bueno**:

- La velocidad mínima es más alta que la de la referencia.
- Hasta el vértice, el delta incluso **baja** (B gana tiempo).

Pero después:

- O la salida es peor (el delta sube y se come lo ganado)...
- ... o la vuelta es más rápida, **pero inválida**, porque se ha salido de los límites.

## Cómo reconocerlo

| Lo que ves | Diagnóstico |
|---|---|
| Velocidad mínima **más alta** que la referencia | Sospecha: entra pasado |
| Delta baja en la entrada y sube en la salida | Entra pasado, pierde en la salida |
| Vuelta más rápida pero inválida | Entra pasado y se sale |
| Trayectoria por fuera en el mapa | Confirmado |

## La orden

**«Entra más despacio»**. Cuidado con la cantidad: si te pasas, se convierte en el error contrario (lento en curva). Un buen piloto va **justo al límite**, ni por encima ni por debajo.

> Esto es muy real. Un piloto que se queja de que "el coche no gira" a veces simplemente está entrando demasiado rápido. El ingeniero lo ve en los datos antes de tocar el reglaje.
`,
    practice: {
      kind: "case",
      caseId: "caso-4",
      label: "Piloto alumno",
      steps: [
        "En el **Caso 4**, compara la velocidad mínima de A y B en cada curva.",
        "¿Dónde es B más rápido? Mira el delta en esas curvas: ¿baja en la entrada?",
        "Mira el mapa: ¿la línea naranja va por fuera?",
      ],
    },
    quiz: [
      {
        q: "B tiene una velocidad mínima más alta que A en una curva. ¿Qué sospechas?",
        options: ["Que B es mejor", "Que B entra pasado", "Que B frena antes", "Nada"],
        answer: 1,
        why: "Con el mismo coche, más velocidad que la referencia suele ser pasarse del límite.",
      },
      {
        q: "¿Por qué es traicionero entrar pasado?",
        options: ["Porque es lento", "Porque parece bueno: más velocidad mínima y el delta baja en la entrada", "Porque gasta frenos", "No lo es"],
        answer: 1,
        why: "La ganancia en la entrada esconde la pérdida en la salida o la vuelta inválida.",
      },
      {
        q: "Corriges de más un «entra pasado». ¿Qué error aparece?",
        options: ["Acelera tarde", "Lento en curva", "Frena antes", "Ninguno"],
        answer: 1,
        why: "Pasarse corrigiendo lleva al error contrario.",
      },
    ],
  },
  {
    id: "w06-s3",
    title: "Dos errores en la misma curva",
    minutes: 45,
    body: `
Hasta ahora, cada curva con problemas tenía **un** error. En la realidad, a menudo hay **dos a la vez**, y se mezclan.

## El ejemplo típico

Un piloto **frena antes** de tiempo... y además **acelera tarde**. En el delta:

- Sube un poco en la frenada (frena antes).
- Sube otra vez después del vértice (acelera tarde).

Es decir, la montaña del delta tiene **dos cuestas** separadas por una zona más plana alrededor del vértice.

## Por qué es difícil

1. **Las pérdidas se suman.** Si solo arreglas una, la curva sigue perdiendo y puedes pensar que tu orden no ha funcionado.
2. **Un error puede tapar otro.** Si el piloto frena antes, llega a la curva más lento... y eso puede hacer que la salida también parezca lenta aunque el gas esté bien. Tienes que comprobar **cada fase por separado**: punto de frenada, velocidad mínima, momento del gas.

## El método por fases

Para cada curva con pérdida, comprueba las tres fases contra la referencia:

1. **Frenada**: ¿empieza a frenar en el mismo punto? ¿Con la misma fuerza?
2. **Vértice**: ¿misma velocidad mínima?
3. **Salida**: ¿vuelve al gas en el mismo punto?

Apunta cada fase como **bien / mal**. Si hay dos "mal", hay dos órdenes.

## ¿Las dos a la vez o una cada vez?

- Si estás **seguro** de las dos: dalas a la vez y ahorras una ronda.
- Si dudas de una: da primero la segura, mira el resultado y luego decide.

> Fíjate en que este método es el mismo de siempre, solo que aplicado fase a fase. No hay trucos nuevos: es disciplina.
`,
    practice: {
      kind: "case",
      caseId: "caso-9",
      label: "Piloto alumno",
      steps: [
        "Abre el **Caso 9** y pulsa **Empezar el caso**.",
        "Encuentra la curva que pierde y comprueba sus tres fases: frenada, vértice y salida.",
        "Apunta cada fase como bien o mal. Todavía no des órdenes.",
      ],
    },
    quiz: [
      {
        q: "El delta tiene dos cuestas en la misma curva: una en la frenada y otra después del vértice. ¿Cuántos errores?",
        options: ["Uno", "Probablemente dos", "Ninguno", "Tres"],
        answer: 1,
        why: "Cada cuesta apunta a una fase distinta.",
      },
      {
        q: "Arreglas uno de dos errores en una curva. ¿Qué pasa con la pérdida?",
        options: ["Desaparece", "Baja, pero no desaparece", "Sube", "No cambia nada"],
        answer: 1,
        why: "Las pérdidas se suman: queda la del otro error.",
      },
      {
        q: "¿Qué tres fases compruebas en cada curva?",
        options: ["Frenada, vértice y salida", "Recta, curva y recta", "Gas, freno y volante", "Marcha, rpm y velocidad"],
        answer: 0,
        why: "Es el método por fases.",
      },
    ],
  },
  {
    id: "w06-s4",
    title: "Practica: Caso 4",
    minutes: 45,
    body: `
El **Caso 4** es diferente a todos los anteriores. Lee su descripción con atención: este piloto marca buenos tiempos.

## Qué hacer

1. No te fíes del tiempo. Mira primero si la vuelta es **válida**.
2. Busca las curvas donde B va **más rápido** que A, no más lento.
3. Usa el mapa para confirmar.
4. Da la orden y comprueba: el objetivo es una vuelta **válida** a menos de 0,02 s de la referencia.

## Qué vas a ver al corregir

Puede que, al corregir bien, **el tiempo suba** respecto al primer intento. No pasa nada: estás cambiando una vuelta rápida que no vale por una que sí vale. Esto le pasa a muchos ingenieros de verdad: tienen que convencer al piloto de que vaya "más lento" para ir más rápido de verdad.

## Para tus apuntes

Escribe una frase que le dirías al piloto para explicarle por qué tiene que entrar más despacio, aunque él crea que va más rápido.
`,
    practice: {
      kind: "case",
      caseId: "caso-4",
      label: "Piloto alumno",
      steps: ["Resuelve el **Caso 4**.", "Comprueba en cada ronda que la vuelta sea válida.", "Escribe la frase para el piloto en tus apuntes."],
    },
    quiz: [
      {
        q: "Al corregir bien el Caso 4, el tiempo sube respecto al primer intento. ¿Has fallado?",
        options: ["Sí", "No: has pasado de una vuelta inválida a una válida", "Depende", "Hay que volver atrás"],
        answer: 1,
        why: "Una vuelta válida un poco más lenta vale más que una rápida anulada.",
      },
    ],
  },
  {
    id: "w06-s5",
    title: "Practica: Caso 9",
    minutes: 50,
    body: `
Último caso del bloque de pilotaje: una curva con **dos errores a la vez**.

## Qué hacer

Aplica el método por fases de la sesión 3. Si el primer arreglo no resuelve toda la pérdida, no pienses que te has equivocado: mira qué fase sigue mal.

## Resumen del bloque de pilotaje (semanas 1-6)

Ya tienes el kit completo de un ingeniero de pista para el pilotaje:

| Fallo | Cómo se ve | Orden |
|---|---|---|
| Frena antes | Escalón en el delta en la frenada; freno más suave | Frena más tarde |
| Lento en curva | Velocidad mínima más baja; menos ay | Lleva más velocidad en la curva |
| Acelera tarde | Meseta tras el vértice; delta sube en la recta | Acelera antes |
| Entra pasado | Mínima más alta; trayectoria por fuera; vuelta inválida | Entra más despacio |

Y el método:

1. Delta: **dónde**.
2. Fases: **por qué**.
3. Prioriza.
4. Orden con dónde, qué y cuánto.
5. Comprueba (incluida la validez).

## Lo que viene

En las semanas 7 y 8 dejas al piloto y miras el **coche**: neumáticos y balance. Después, tres semanas de aerodinámica.
`,
    practice: {
      kind: "case",
      caseId: "caso-9",
      label: "Piloto alumno",
      steps: ["Resuelve el **Caso 9** con el método por fases.", "Copia la tabla del resumen en tus apuntes: es tu chuleta para el resto del curso."],
    },
    quiz: [
      {
        q: "Mínima más alta que la referencia y vuelta inválida. ¿Fallo?",
        options: ["Frena antes", "Lento en curva", "Acelera tarde", "Entra pasado"],
        answer: 3,
        why: "Es la firma de entrar pasado.",
      },
      {
        q: "¿Cuál es el orden del método?",
        options: [
          "Orden, delta, fases",
          "Delta (dónde), fases (por qué), priorizar, orden, comprobar",
          "Comprobar, orden, delta",
          "Fases, orden, delta",
        ],
        answer: 1,
        why: "Es el método de todo el bloque.",
      },
    ],
  },
];

export default lessons;
