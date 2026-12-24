import type { Lesson } from "../types";

const lessons: Lesson[] = [
  {
    id: "w13-s1",
    title: "Un método de trabajo",
    minutes: 45,
    body: `
Llevas doce semanas aprendiendo piezas sueltas: pilotaje, neumáticos, balance, aerodinámica. Esta semana las juntas en **un solo método**, el de un ingeniero de pista de verdad.

## El ciclo de una sesión

En un fin de semana de carreras, cada salida a pista sigue el mismo ciclo:

1. **Objetivo**: ¿qué quiero aprender o mejorar en esta salida?
2. **Salida a pista**: el piloto da vueltas y se graban los datos.
3. **Análisis**: telemetría y lo que cuenta el piloto.
4. **Decisión**: una orden al piloto, un cambio de reglaje, o los dos.
5. **Vuelta al punto 1.**

## El análisis, paso a paso

Esta es la lista que usarás en el examen. Cópiala.

1. **Tiempo total y validez.** ¿Cuánto se pierde? ¿La vuelta vale?
2. **Delta: dónde.** Las cuestas arriba. Ordena las curvas por tiempo perdido.
3. **Para cada curva, por fases:**
   - Frenada: punto y fuerza.
   - Vértice: velocidad mínima (más baja = lento; más alta = ¿entra pasado?).
   - Salida: cuándo vuelve al gas.
4. **¿Es el piloto o el coche?**
   - Si la referencia, con el mismo coche, lo hace mejor → **piloto**.
   - Si el problema aparece en muchas curvas del mismo tipo y la referencia también lo sufre → **coche**.
5. **Prioriza**: tiempo, seguridad del diagnóstico, facilidad, riesgo.
6. **Decide** con dónde, qué y cuánto.
7. **Comprueba.**

## Las trampas que ya conoces

- Una vuelta rápida **inválida** no vale.
- **Entrar pasado** parece rápido en la entrada.
- **Dos errores** en la misma curva: si el primer arreglo no basta, mira la otra fase.
- **Corregir de más** lleva al error contrario.
- **Una salida mala** se paga toda la recta.
`,
    practice: {
      kind: "none",
      steps: ["Copia la lista del análisis en tus apuntes. La vas a usar en los casos 7, 3 y en el examen.", "Al lado de cada trampa, escribe en qué caso la viste."],
    },
    quiz: [
      {
        q: "¿Qué es lo primero que miras de una vuelta?",
        options: ["El volante", "El tiempo total y si es válida", "La temperatura", "La marcha"],
        answer: 1,
        why: "Si la vuelta no vale, el tiempo no sirve.",
      },
      {
        q: "La referencia, con el mismo coche, frena 20 m más tarde. ¿Piloto o coche?",
        options: ["Piloto", "Coche", "Los dos", "No se sabe"],
        answer: 0,
        why: "Si el mismo coche puede, es cosa del piloto.",
      },
    ],
  },
  {
    id: "w13-s2",
    title: "Comunicación con el piloto",
    minutes: 40,
    body: `
El mejor análisis no sirve de nada si el piloto no lo entiende o no se lo cree. La comunicación es la mitad del trabajo de un ingeniero de pista.

## Por radio (en pista)

El piloto va a 300 km/h, con el corazón a 170 pulsaciones. Los mensajes tienen que ser:

- **Cortos**: una idea por mensaje.
- **Concretos**: curva + acción. *"Curva 3, puedes frenar más tarde."*
- **En el momento adecuado**: en una recta, nunca en una zona de frenada.
- **Positivos cuando se puede**: *"Sector 2 muy bien, el 1 tiene más"* funciona mejor que *"el sector 1 es lento"*.

## En el debrief (en el box)

Aquí sí hay tiempo. Un buen debrief:

1. **Primero escucha al piloto**: qué ha sentido, dónde cree que pierde. A veces nota cosas que los datos no ven a simple vista.
2. **Enseña los datos**: dos o tres gráficas, no veinte. Velocidad y delta suelen bastar.
3. **Acuerda el plan** con el piloto: si no se lo cree, no lo hará.
4. **Resume** al final: qué va a cambiar en la próxima salida.

## Cuando el piloto y los datos no coinciden

El piloto dice *"el coche subvira"*. Los datos dicen que entra 10 km/h más rápido que la referencia. ¿Qué haces?

No le digas *"te equivocas"*. Enséñale la velocidad mínima comparada con la referencia y pregúntale: *"¿y si probamos a entrar un poco más despacio para ver si gira mejor?"*. Que lo descubra él.

> Un ingeniero no da órdenes: **convence**. El piloto es quien conduce.
`,
    practice: {
      kind: "none",
      steps: [
        "Elige uno de los casos que ya resolviste. Escribe en tus apuntes los mensajes de radio que le darías al piloto (cortos y concretos).",
        "Escribe también cómo le explicarías el problema en el debrief: qué gráficas le enseñarías.",
      ],
    },
    quiz: [
      {
        q: "¿Cuál es un buen mensaje de radio?",
        options: ["Estás perdiendo mucho tiempo en varias curvas, revisa tu pilotaje", "Curva 3, puedes frenar más tarde", "Ve más rápido", "Todo mal en el sector 1"],
        answer: 1,
        why: "Corto, concreto: curva y acción.",
      },
      {
        q: "¿Qué haces primero en un debrief?",
        options: ["Enseñar todas las gráficas", "Escuchar al piloto", "Cambiar el reglaje", "Dar órdenes"],
        answer: 1,
        why: "El piloto siente cosas que ayudan a leer los datos.",
      },
    ],
  },
  {
    id: "w13-s3",
    title: "Practica: Caso 7",
    minutes: 50,
    body: `
El **Caso 7** está en el tramo más largo de RISE: una zona de muchas curvas seguidas que el laboratorio trata como un solo tramo.

## Por qué es difícil

En una zona de curvas enlazadas:

- Un error en una curva **se arrastra** a la siguiente: si sales lento de una, entras lento en la otra.
- El delta sube de forma más **repartida**, sin un escalón claro.
- Puede haber **más de un tipo de error** en el mismo tramo.

## Qué hacer

1. Usa la lista del análisis de la sesión 1.
2. En el tramo, compara curva a curva la velocidad mínima y el momento del gas. Usa el mapa para saber en qué curva estás.
3. Pregúntate: ¿la pérdida está **en** las curvas o **entre** ellas (después de cada vértice)?
4. Si sospechas dos errores, recuerda la semana 6: método por fases.

## Al terminar

Escribe un mensaje de radio y un resumen de debrief para este piloto.
`,
    practice: {
      kind: "case",
      caseId: "caso-7",
      label: "Piloto alumno",
      steps: ["Abre el **Caso 7** y aplica la lista del análisis.", "Objetivo: 3 rondas o menos.", "Escribe el mensaje de radio y el debrief en tus apuntes."],
    },
    quiz: [
      {
        q: "En curvas enlazadas, ¿por qué un error se arrastra?",
        options: ["No se arrastra", "Salir lento de una curva hace entrar lento en la siguiente", "Por los neumáticos", "Por el motor"],
        answer: 1,
        why: "Las curvas están tan juntas que la salida de una es la entrada de la otra.",
      },
    ],
  },
  {
    id: "w13-s4",
    title: "Practica: Caso 3",
    minutes: 50,
    body: `
El **Caso 3** tiene **tres curvas con problemas**, y cada una con un error distinto. Es el caso más completo antes del examen.

## Qué hacer

1. Lista del análisis completa.
2. Ordena las tres curvas por tiempo perdido.
3. Diagnostica cada una por fases. Cuidado: en una de ellas, el piloto podría estar **ganando** tiempo en una parte de la curva. Ya sabes qué significa eso.
4. Decide si das las tres órdenes a la vez o por partes. Justifícalo.
5. Comprueba la **validez** en cada ronda.

## Cronométrate

En el examen no habrá límite de tiempo, pero un ingeniero rápido es un ingeniero útil: entre dos salidas a pista en una sesión de libres hay pocos minutos. Apunta cuánto tardas desde que abres el caso hasta que lo resuelves.
`,
    practice: {
      kind: "case",
      caseId: "caso-3",
      label: "Piloto alumno",
      steps: ["Abre el **Caso 3** y cronométrate.", "Aplica la lista del análisis.", "Apunta el tiempo que tardaste y las rondas que necesitaste."],
    },
    quiz: [
      {
        q: "En una curva, el piloto gana tiempo en la entrada y la vuelta es inválida. ¿Qué sospechas?",
        options: ["Que es muy bueno", "Que entra pasado", "Que frena antes", "Nada"],
        answer: 1,
        why: "Ganar en la entrada con una vuelta inválida es la firma de entrar pasado.",
      },
    ],
  },
  {
    id: "w13-s5",
    title: "Debrief de una sesión",
    minutes: 45,
    body: `
Hoy escribes un **informe de sesión** completo, como el que un ingeniero de pista entrega al final de cada día.

## La estructura

1. **Resumen** (3 líneas): qué se hizo y el resultado principal.
2. **Pilotaje**: qué errores tenía el piloto, cómo se vieron en los datos, qué órdenes se dieron y cuánto se ganó.
3. **Coche**: balance, neumáticos, aerodinámica. ¿Hay algo que cambiar en el reglaje?
4. **Próximos pasos**: qué se hará en la siguiente sesión.

## El ejemplo

Usa los casos 7 y 3 de esta semana como si fueran dos salidas a pista del mismo piloto.

## Consejos

- **Números siempre**: "frenaba 30 m antes" vale más que "frenaba pronto".
- **Lo importante primero**: quien lee el informe puede no tener tiempo de leerlo entero.
- **Honestidad**: si una orden no funcionó, se dice. Es lo que permite aprender.

## Resumen de la semana

1. Un **método** que se repite: objetivo, pista, análisis, decisión.
2. La **lista del análisis** de 7 pasos.
3. **Comunicar**: radio corta y concreta; debrief que escucha, enseña poco y acuerda.
4. **Informe**: resumen, pilotaje, coche, próximos pasos.
`,
    practice: { kind: "none", steps: ["Escribe el informe de sesión de los casos 7 y 3 en tus apuntes, con la estructura de 4 partes."] },
    quiz: [
      {
        q: "¿Qué va primero en un informe de sesión?",
        options: ["Todos los datos", "Un resumen corto con el resultado principal", "Las gráficas", "El reglaje"],
        answer: 1,
        why: "Lo importante primero.",
      },
      {
        q: "Una orden no funcionó. ¿La pones en el informe?",
        options: ["No, queda mal", "Sí: así se aprende", "Solo si preguntan", "Da igual"],
        answer: 1,
        why: "La honestidad permite no repetir el error.",
      },
    ],
  },
];

export default lessons;
