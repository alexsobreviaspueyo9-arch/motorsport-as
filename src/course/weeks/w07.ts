import type { WeekContent } from "../types";

/** Mapa de minisectores del Caso 2 (pérdida de B en cada uno, 20 minisectores de 267 m) */
const MS = [0.003, 0, 0, 0, 0.001, 0.031, 0, 0.134, 0.665, 0.006, -0.002, -0.007, 0.132, 0.322, 0.004, 0.004, 0.001, 0, 0, 0.003];
const FIG_MINIS = `<figure><svg viewBox="0 0 640 170" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="11">
${MS.map((v, i) => {
  const x = 20 + i * 30, h = Math.max(2, Math.abs(v) / 0.7 * 100), up = v >= 0;
  const col = v > 0.05 ? "#e76624" : v < -0.005 ? "#c8f31d" : "#3a3e48";
  return `<rect x="${x}" y="${up ? 120 - h : 120}" width="26" height="${h}" rx="3" fill="${col}"/><text x="${x + 13}" y="138" fill="#6d7079" text-anchor="middle">${i + 1}</text>` +
    (Math.abs(v) > 0.05 ? `<text x="${x + 13}" y="${116 - h}" fill="#e8e9ec" text-anchor="middle">+${v.toFixed(2)}</text>` : "");
}).join("")}
<line x1="18" y1="120" x2="622" y2="120" stroke="#6d7079"/>
<text x="20" y="160" fill="#9a9ca5">minisector (267 m cada uno) · altura = tiempo que pierde B frente a A en ese minisector</text>
</svg><figcaption>Caso 2 en minisectores: casi todo es gris (igual). La pérdida está en cuatro minisectores: 8-9 (la T4) y 13-14 (la T6-7).</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w07-s1",
      title: "Minisectores",
      concept: `
Hasta ahora has analizado curva a curva. Esta semana das un paso atrás y miras la **vuelta entera** como lo haría un ingeniero de rendimiento: con números que permiten comparar, sumar y priorizar. La primera herramienta son los **minisectores**.

## Sectores y minisectores

Los circuitos se dividen oficialmente en **3 sectores**, con un cronómetro en cada frontera. Es la información que ves en la televisión (los colores morado, verde y amarillo). Pero 3 sectores son demasiado gruesos para un ingeniero: cada sector tiene varias curvas.

Por eso se usan **minisectores**: trozos mucho más pequeños, normalmente entre 15 y 50 por vuelta. Hay dos formas de hacerlos:

1. **Por distancia fija**: la vuelta en $N$ trozos iguales. Sencillo y objetivo.
2. **Por curvas**: un minisector por cada zona (frenada, curva, recta). Más útil para dar órdenes, pero hay que definirlo a mano.

El tiempo de un minisector entre $d_1$ y $d_2$:

$$t_{\\text{ms}} = t(d_2) - t(d_1)$$

Y la diferencia entre dos vueltas en ese minisector:

$$\\Delta t_{\\text{ms}} = \\big(t_B(d_2) - t_B(d_1)\\big) - \\big(t_A(d_2) - t_A(d_1)\\big) = \\Delta t(d_2) - \\Delta t(d_1)$$

¡Es exactamente **la subida del delta** en ese trozo! Los minisectores son el delta "troceado".

## El Caso 2 en minisectores

Dividiendo RISE en 20 minisectores de 267 m:

${FIG_MINIS}

| Minisector | Metros | Zona | B pierde |
|---|---|---|---|
| 8 | 1869-2136 | Final de la recta a la T4 | +0,13 s |
| 9 | 2136-2403 | Frenada y curva T4 | +0,67 s |
| 13 | 3204-3471 | Frenada y curva T6-7 | +0,13 s |
| 14 | 3471-3738 | Salida de la T6-7 | +0,32 s |
| El resto (16) | | | ±0,03 s |

En una sola tabla ves que **el 98 % del tiempo** está en 4 de 20 minisectores.

## Por qué los minisectores son tan útiles

- **Son números**: se pueden ordenar, sumar, poner en una tabla de colores. El delta es una curva; los minisectores son una lista.
- **Se comparan entre muchas vueltas**: con 30 vueltas de una sesión, puedes ver en qué minisectores es **consistente** el piloto y en cuáles no.
- **Son la base de la vuelta teórica** (mañana).
- **Separan zonas**: en el Caso 2, el minisector 8 es una recta (B levanta en una curva rápida que A hace a fondo) y el 9 es la curva lenta. Son dos cosas distintas en la misma "zona T4".

## El tamaño importa

- Minisectores **demasiado grandes**: mezclan una frenada con la curva y la salida, y no sabes qué fase falla.
- Minisectores **demasiado pequeños**: cada uno dura 1-2 décimas, y el ruido (pequeñas diferencias sin importancia) parece importante.

Una regla práctica: **cada minisector debería durar 2-6 segundos** y contener una sola fase importante.

<div class="example">

**Los colores de la televisión.** En la F1, cada sector se pinta de **morado** (el mejor de todos los pilotos), **verde** (el mejor personal del piloto) o **amarillo** (peor que su mejor). Los equipos hacen lo mismo con minisectores, pero mucho más finos, y con una escala de colores según cuánto se pierde o gana.

</div>
`,
      video: {
        query: "F1 mini sectors explained timing purple green yellow",
        why: "Para entender cómo se cronometran los sectores y minisectores en la F1 y qué significan los colores.",
        watch: ["Cuántos sectores y minisectores tiene un circuito de F1.", "Qué significan morado, verde y amarillo.", "Cómo usan los equipos los minisectores para ver dónde son rápidos sus rivales."],
      },
      practice: {
        kind: "case",
        caseId: "caso-2",
        steps: [
          "Abre el **Caso 2** (el que diagnosticaste el viernes).",
          "Con el **Delta**, calcula tú mismo la pérdida en los minisectores 8, 9, 13 y 14 de la tabla: valor del delta al final menos al principio.",
          "Mira qué pasa en el minisector 8 (1869-2136 m): ¿qué hace B en **Velocidad** y **Freno** que no hace A?",
          "Mira la tabla **Tiempo perdido por curva** del caso. ¿Cuadran tus minisectores con las curvas del laboratorio?",
        ],
      },
      checks: [
        { q: "¿Cuánto pierde B en el minisector 9 (2136-2403 m)?", kind: "number", answer: 0.67, tol: 0.05, unit: "s", why: "Unos 0,67 s: la frenada y la curva de la T4." },
        { q: "¿Y en el 14 (3471-3738 m)?", kind: "number", answer: 0.32, tol: 0.05, unit: "s", why: "Unos 0,32 s: la salida de la T6-7, donde B espera sin acelerar." },
        { q: "En el minisector 8 (final de la recta), ¿qué hace B?", kind: "choice", options: ["Frena (hacia 2031 m) en una curva rápida que A hace a fondo", "Acelera antes", "Va más rápido", "Nada"], answer: 0, why: "B levanta y frena (pico del 68-93 %) de 310 a 279 km/h. Es el mismo fallo de paso por curva que en la T4: el tramo T4 del laboratorio incluye esa curva rápida." },
        { q: "Si un minisector dura 0,15 s, ¿es un buen tamaño?", kind: "choice", options: ["Sí", "No: demasiado pequeño, el ruido parece importante"], answer: 1, why: "La regla práctica es 2-6 s por minisector." },
      ],
      quiz: [
        { q: "La diferencia entre dos vueltas en un minisector es...", options: ["La altura del delta", "La subida del delta en ese trozo", "La velocidad media", "El tiempo de vuelta"], answer: 1, why: "Δt(d₂) − Δt(d₁)." },
        { q: "¿Por qué no bastan los 3 sectores oficiales?", options: ["Porque son demasiado gruesos", "Porque están mal", "Porque no existen", "Sí bastan"], answer: 0, why: "Cada sector tiene varias curvas." },
        { q: "En la televisión, un sector morado significa...", options: ["El peor", "El mejor de todos los pilotos", "El mejor personal", "Sin tiempo"], answer: 1, why: "Morado = mejor absoluto." },
        { q: "Duración recomendada de un minisector:", options: ["0,1 s", "2-6 s", "30 s", "Una vuelta"], answer: 1, why: "Una fase importante por minisector." },
      ],
      cards: [
        { front: "Minisector", back: "Trozo de la vuelta (15-50 por vuelta). Δt_ms = subida del delta en ese trozo." },
        { front: "Tamaño de un minisector", back: "2-6 s, con una sola fase importante dentro." },
        { front: "Caso 2 en minisectores", back: "Ms 8 (+0,13, levanta en curva rápida), 9 (+0,67, T4), 13 (+0,13), 14 (+0,32, salida T6-7)." },
        { front: "Colores de la F1", back: "Morado: mejor absoluto. Verde: mejor personal. Amarillo: peor que su mejor." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w07-s2",
      title: "La vuelta teórica óptima",
      concept: `
Si el piloto juntara su mejor minisector de cada zona en una sola vuelta, ¿cuánto marcaría? Es la **vuelta teórica óptima** (o *ideal lap*, *potential lap*). Es uno de los números más importantes de una sesión: dice cuánto tiempo hay "dentro" del piloto y del coche.

## La definición

Con $V$ vueltas y $N$ minisectores:

$$t_{\\text{teórica}} = \\sum_{i=1}^{N} \\min_{v=1..V} t_{v,i}$$

Es decir: para cada minisector, el mejor tiempo de todas las vueltas, y se suman.

Siempre se cumple:

$$t_{\\text{teórica}} \\le t_{\\text{mejor vuelta}}$$

La diferencia entre las dos es el **tiempo que el piloto tiene pero no ha juntado**. Si es grande, el piloto es rápido en sitios distintos en cada vuelta: falta consistencia. Si es pequeña, el piloto ya está cerca de su máximo con ese coche.

## Un ejemplo con nuestros datos (y su trampa)

Junta la vuelta de referencia (A) con la del **Caso 4** (el piloto "demasiado valiente", que entra pasado en la T4 y la T14). En 20 minisectores:

| Minisector | Zona | A | Caso 4 − A |
|---|---|---|---|
| 9 | Frenada T4 | 6,602 s | **−0,172 s** |
| 10 | Salida T4 | 5,088 s | +0,090 s |
| 19 | Frenada T14 | 7,304 s | **−0,188 s** |
| (resto) | | | ≈ 0 |

El Caso 4 es más rápido en los minisectores 9 y 19, porque frena más tarde. La vuelta teórica, juntando lo mejor de cada una:

$$t_{\\text{teórica}} = 94{,}655 - 0{,}172 - 0{,}188 \\approx 94{,}30\\ \\text{s}$$

¡Casi 4 décimas más rápida que la referencia! Pero hay **dos trampas**:

1. **La vuelta del Caso 4 no es válida**: se sale de pista. Un minisector de una vuelta inválida **no cuenta**.
2. **Los minisectores no son independientes**: en el 9 el Caso 4 gana 0,17 s entrando pasado, pero en el 10 pierde 0,09 s porque sale peor. La teórica coge el 9 del Caso 4 y el 10 de A... pero **no se puede tener las dos cosas**: si entras pasado, sales peor.

> La vuelta teórica es una **estimación optimista**. Es útil para saber cuánto hay, pero hay que mirar siempre de qué vueltas sale cada minisector.

## Reglas de una buena vuelta teórica

- Solo vueltas **válidas** y en **condiciones parecidas** (mismo combustible, neumáticos parecidos).
- Fronteras de minisector **en las rectas**, no en mitad de una curva: así la velocidad de entrada al minisector siguiente es parecida en todas las vueltas.
- Mirar **la continuidad**: si el mejor minisector de salida viene de una vuelta con una entrada lenta, puede que no se pueda combinar con la mejor entrada.

## Para qué la usa el equipo

- **Objetivo del piloto**: "tu teórica es 1:34.30, tu mejor 1:34.67: hay casi 4 décimas en la T4 y la T14".
- **Comparar reglajes**: la mejor vuelta depende de si el piloto acertó todo; la teórica es más estable para comparar dos coches.
- **Estrategia de clasificación**: si la teórica de un rival es mucho mejor que su mejor vuelta, puede mejorar en el siguiente intento.

<div class="example">

**La teórica en el laboratorio.** En los casos del piloto alumno, cada intento es una vuelta. Si en el intento 2 arreglas la T3 pero estropeas la T14, y en el intento 3 al revés, la teórica de tus intentos te dice que el caso está resuelto "a trozos": solo falta juntarlo con las órdenes correctas en las dos curvas a la vez.

</div>
`,
      video: {
        query: "F1 ideal lap theoretical best lap explained qualifying",
        why: "Busca cómo se calcula la vuelta ideal en la F1 (las retransmisiones la enseñan a veces en clasificación).",
        watch: ["Cómo se suma el mejor sector de cada vuelta.", "Cuánta diferencia suele haber entre la mejor vuelta y la ideal.", "Por qué la ideal es optimista."],
      },
      practice: {
        kind: "case",
        caseId: "caso-4",
        steps: [
          "Abre el **Caso 4** y pulsa **Empezar el caso**. No le des órdenes: solo vas a medir.",
          "Mira en la tabla de intentos si la vuelta es **válida** y su tiempo.",
          "Con el **Delta**, mide la diferencia de B frente a A en la frenada de la T4 (2136-2403 m), en la salida (2403-2670 m) y en la frenada de la T14 (4806-5072 m).",
          "Calcula la vuelta teórica juntando lo mejor de A y B en esos tres trozos. ¿Sería real?",
        ],
      },
      checks: [
        { q: "¿Cuál es el tiempo de vuelta de B en el Caso 4?", kind: "number", answer: 94.42, tol: 0.05, unit: "s", why: "1:34.422: más rápido que la referencia (1:34.666)... pero inválido." },
        { q: "¿Es válida la vuelta de B?", kind: "choice", options: ["Sí", "No"], answer: 1, why: "No: entra pasado y se sale de pista." },
        { q: "¿Cuánto gana B frente a A en la frenada de la T14 (4806-5072 m)?", kind: "number", answer: 0.19, tol: 0.04, unit: "s", why: "Unos 0,19 s, frenando más tarde." },
        { q: "¿Es real una vuelta teórica que coge la frenada de la T4 del Caso 4 y la salida de la T4 de A?", kind: "choice", options: ["Sí", "No: si entras pasado, sales peor; los minisectores no son independientes (y la vuelta es inválida)"], answer: 1, why: "Las dos trampas a la vez." },
      ],
      quiz: [
        { q: "La vuelta teórica es...", options: ["La mejor vuelta", "La suma del mejor tiempo de cada minisector", "La media", "La peor"], answer: 1, why: "Σ min por minisector." },
        { q: "Siempre se cumple que la teórica es...", options: ["Mayor que la mejor vuelta", "Menor o igual que la mejor vuelta", "Igual", "No se puede saber"], answer: 1, why: "Coge lo mejor de cada trozo." },
        { q: "¿Puede entrar en la teórica un minisector de una vuelta inválida?", options: ["Sí", "No"], answer: 1, why: "No cuenta." },
        { q: "¿Dónde conviene poner las fronteras de los minisectores?", options: ["En mitad de las curvas", "En las rectas", "En la meta solo", "Da igual"], answer: 1, why: "Para que la entrada al siguiente sea parecida." },
      ],
      cards: [
        { front: "Vuelta teórica", back: "t = Σ min(t por minisector). Siempre ≤ la mejor vuelta. La diferencia = tiempo no juntado." },
        { front: "Dos trampas de la teórica", back: "1. Solo vueltas válidas y comparables. 2. Los minisectores no son independientes (entrar pasado mejora uno y empeora el siguiente)." },
        { front: "Caso 4 frente a A en minisectores", back: "Gana 0,17 s en la frenada de la T4 y 0,19 s en la de la T14, pierde 0,09 s en la salida de la T4. Vuelta inválida." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w07-s3",
      title: "Priorizar y dar órdenes claras",
      concept: `
Encontrar los problemas es la mitad del trabajo. La otra mitad es **decidir qué arreglar primero** y **decírselo al piloto** de forma que lo entienda y lo pueda hacer a 300 km/h. Hoy aprendes las dos cosas, que son también la base del trabajo de un **project manager** (semana 18).

## Priorizar: tiempo, riesgo y esfuerzo

Con la tabla de minisectores delante, cada problema tiene tres atributos:

1. **Tiempo**: cuánto cuesta (del delta).
2. **Riesgo**: qué puede salir mal al corregirlo (salirse en una curva rápida, gastar neumáticos...).
3. **Esfuerzo**: cuánto le cuesta al piloto (una frenada es fácil de cambiar; la confianza en una curva rápida, no).

Una forma sencilla de ordenar es una **puntuación**:

$$\\text{prioridad} = \\frac{\\text{tiempo}}{\\text{riesgo} \\times \\text{esfuerzo}}$$

con riesgo y esfuerzo en una escala del 1 al 3. No es ciencia exacta, pero obliga a pensar en los tres.

<div class="example">

**Priorizar el Caso 2.**

| Problema | Tiempo | Riesgo | Esfuerzo | Prioridad |
|---|---|---|---|---|
| T4: pasa lento (incluida la curva rápida de 2031 m) | 0,85 s | 2 (curva rápida) | 2 | 0,21 |
| T6-7: acelera tarde | 0,45 s | 1 | 1 | 0,45 |

Aunque la T4 cuesta más, la T6-7 es más fácil y segura: es buena candidata para la primera salida. Si el tiempo en pista lo permite, se hacen las dos a la vez.

</div>

## La regla de Pareto

En casi todos los análisis, **unos pocos problemas explican casi todo el tiempo**. En el Caso 2, 4 de 20 minisectores tienen el 98 % de la pérdida. Es la **regla del 80/20** (Pareto): el 20 % de las causas producen el 80 % de los efectos. Un buen ingeniero no se pierde en los 16 minisectores con ±0,01 s.

## Órdenes claras: cómo habla un ingeniero

Un piloto a 300 km/h, con el corazón a 170 pulsaciones, no puede procesar un párrafo. Las órdenes buenas son:

1. **Concretas**: una curva, una acción. "*En la 4, lleva más velocidad*", no "*tienes que mejorar en la zona media*".
2. **Medibles**: con un dato si es posible. "*Tu compañero no frena en la 5*", "*puedes frenar 10 metros más tarde en la 3*".
3. **Pocas**: dos o tres por parada, como mucho. El resto, en la siguiente.
4. **En positivo**: "*frena más tarde*" mejor que "*no frenes tan pronto*".
5. **Con su porqué** (si hay tiempo, en el box): el piloto confía más si entiende la razón.

## Estructura de un mensaje en el box

Cuando el piloto entra al box entre tandas, el ingeniero tiene un par de minutos. Estructura típica:

1. **El resultado**: "*1:35.9, a 1,3 de la referencia*".
2. **Lo bueno**: "*las frenadas están perfectas*". (Importa: el piloto necesita confianza.)
3. **Las 2 cosas a cambiar**, ordenadas: "*Uno: en la 6-7 acelera antes, estás esperando unos 60 metros. Dos: en la 4, la curva rápida antes de la frenada se hace a fondo*".
4. **El objetivo**: "*con eso deberías bajar de 1:35*".

> En el laboratorio, cada salida a pista es una "parada en el box": decide qué órdenes mandar juntas y cuáles dejar para la siguiente.

## Lo que no hay que hacer

- Dar 8 órdenes a la vez: el piloto no hará ninguna bien.
- Corregir algo que no cuesta tiempo (ruido).
- Cambiar el coche y el pilotaje a la vez: si mejora o empeora, no sabrás por qué.
- Criticar sin dar una acción.
`,
      video: {
        query: "F1 team radio engineer driver best messages explained",
        why: "Escucha radios reales y fíjate en cómo están construidos los mensajes de los ingenieros.",
        watch: ["Lo cortos que son.", "Si llevan un dato concreto (curva, metros, décimas).", "Cómo cambia el tono cuando el piloto está frustrado."],
      },
      practice: {
        kind: "case",
        caseId: "caso-2",
        steps: [
          "Abre el **Caso 2**. Con tus minisectores y la tabla del caso, haz en tus apuntes la tabla de prioridades (tiempo, riesgo, esfuerzo).",
          "Escribe el mensaje que darías en el box con la estructura de la lección (resultado, lo bueno, dos cosas, objetivo).",
          "Calcula cuántos pasos necesitarías en cada curva: en la T4, compara velocidades de A y B en la curva rápida (2050 m) y en el vértice (2340 m); en la T6-7, mide el retraso del gas.",
          "**No mandes órdenes todavía**: el jueves resolverás el caso.",
        ],
      },
      checks: [
        { q: "En la curva rápida de 2050 m, ¿a qué velocidad pasa B? (A: 313 km/h a fondo)", kind: "number", answer: 280, tol: 4, unit: "km/h", why: "Unos 279-280 km/h: un 11 % más lento." },
        { q: "¿En qué metro supera el gas de B el 50 % a la salida de la T6-7? (A: hacia 3450 m)", kind: "number", answer: 3480, tol: 8, unit: "m", why: "Hacia 3480 m: B espera a ~101 km/h unos 30-40 m más que A." },
        { q: "Según la regla de Pareto, en el Caso 2...", kind: "choice", options: ["Hay que corregir los 20 minisectores", "4 de 20 minisectores tienen casi todo el tiempo", "No hay que corregir nada"], answer: 1, why: "El 98 % está en 4 minisectores." },
        { q: "¿Cuál de estas órdenes es mejor?", kind: "choice", options: ["«Tienes que mejorar en la zona media»", "«En la 6-7 acelera antes, estás esperando unos 60 metros»", "«No vayas tan lento»", "«Todo mal»"], answer: 1, why: "Concreta, medible y en positivo." },
      ],
      quiz: [
        { q: "La prioridad de un problema depende de...", options: ["Solo el tiempo", "Tiempo, riesgo y esfuerzo", "El orden de las curvas", "El piloto"], answer: 1, why: "Prioridad ≈ tiempo / (riesgo × esfuerzo)." },
        { q: "¿Cuántas órdenes se dan en una parada?", options: ["Todas", "2-3 como mucho", "Ninguna", "10"], answer: 1, why: "El piloto no procesa más." },
        { q: "¿Por qué se dice primero lo bueno?", options: ["Por educación", "Porque el piloto necesita confianza", "No se dice", "Por el reglamento"], answer: 1, why: "Un piloto con confianza rinde más." },
        { q: "¿Por qué no cambiar coche y pilotaje a la vez?", options: ["Es ilegal", "Porque no sabrás qué causó la mejora o el empeoramiento", "Porque es caro", "Sí se debe"], answer: 1, why: "Un cambio cada vez." },
      ],
      cards: [
        { front: "Prioridad de un problema", back: "≈ tiempo / (riesgo × esfuerzo)." },
        { front: "Regla de Pareto en telemetría", back: "Pocos problemas (≈20 %) explican casi todo el tiempo (≈80 %)." },
        { front: "5 reglas de una orden clara", back: "Concreta, medible, pocas, en positivo, con su porqué." },
        { front: "Estructura del mensaje en el box", back: "Resultado → lo bueno → 2 cosas a cambiar → objetivo." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w07-s4",
      title: "Práctica: Caso 2",
      concept: `
Hoy resuelves el **Caso 2** completo, con todo el método de la semana: minisectores, prioridades y órdenes.

## Tu diagnóstico (repaso)

| Zona | Fase | Qué hace B | Pérdida |
|---|---|---|---|
| T4 (de 1344 a 2425 m) | Paso por curva | Levanta y frena en la curva rápida de 2031 m (280 frente a 313 km/h) y pasa por la T4 a 77 km/h (A: 84,5) | ~0,85 s |
| T6-7 (de 2790 a 3480 m) | Salida | Espera a ~101 km/h tras el vértice; el gas sube unos 30-40 m tarde | ~0,45 s |

## Estimar los pasos

**T4 (paso por curva)**: la relación de velocidades es $280/313 = 0{,}89$ en la curva rápida y $77/84{,}5 = 0{,}91$ en el vértice. Déficit ~10 %. Con pasos del 3,5 %:

$$\\text{pasos} \\approx 0{,}10/0{,}035 \\approx 3$$

**T6-7 (salida)**: el gas fuerte llega unos 30-40 m tarde. Con pasos de 20 m, entre 2 y 3. Recuerda lo que aprendiste en el Caso 5: el retraso medido con el gas al 50 % suele **quedarse corto**.

## Una decisión de ingeniero

Tienes dos opciones:

1. **Las dos órdenes en la misma salida**: son zonas distintas e independientes, así que es razonable.
2. **Primero la T6-7** (fácil y segura) y luego la T4: más salidas, pero más control.

En un fin de semana real, con poco tiempo de pista, la opción 1 es la habitual si confías en tu diagnóstico. Elige y justifica en tu informe.

## Qué comprobar tras cada salida

- La tabla de **tiempo perdido por curva**: ¿ha bajado cada zona a ~0?
- Los **minisectores**: ¿ha aparecido pérdida en algún sitio nuevo?
- La **validez** de la vuelta.
- En la T4: ¿desaparece el freno de 2031 m?
`,
      video: {
        query: "F1 practice session engineer debrief data explained",
        why: "Busca cómo es un debrief entre tandas de entrenamientos libres: qué se decide y en qué orden.",
        watch: ["Cuánto dura una parada en el box y qué se habla.", "Cómo se reparten el trabajo ingeniero de pista y de rendimiento.", "Cómo se decide el plan de la siguiente tanda."],
      },
      practice: {
        kind: "case",
        caseId: "caso-2",
        steps: [
          "Abre el **Caso 2**. Elige la estrategia (todo junto o por partes) y manda las órdenes.",
          "Tras cada salida, revisa la tabla de tiempo perdido, el delta y la validez.",
          "Ajusta hasta que el caso salga **resuelto**.",
          "Escribe tu informe con el mensaje del box, las órdenes, el número de salidas y por qué elegiste esa estrategia.",
        ],
      },
      checks: [
        { q: "¿Cuántos pasos de «Lleva más velocidad en la curva» has necesitado en la T4?", kind: "number", answer: 3, tol: 0, unit: "pasos", why: "Tres (~10,5 %)." },
        { q: "¿Cuántos pasos de «Acelera antes» has necesitado en la T6-7?", kind: "number", answer: 3, tol: 0, unit: "pasos", why: "Tres (~60 m). El retraso medido con el gas al 50 % se quedaba corto, como en el Caso 5." },
        { q: "Tras corregir la T4, ¿frena B en la curva rápida de 2031 m?", kind: "choice", options: ["Sí", "No"], answer: 1, why: "Al corregir el objetivo de velocidad, el freno desaparece." },
      ],
      quiz: [
        { q: "¿Cuándo se mandan dos órdenes en la misma salida?", options: ["Nunca", "Cuando son zonas independientes y confías en el diagnóstico", "Siempre", "Solo en carrera"], answer: 1, why: "Ahorra tiempo de pista." },
        { q: "Si tras una orden aparece pérdida en un minisector nuevo...", options: ["Lo ignoras", "Revisas qué ha cambiado: puede que la orden haya afectado a otra zona", "Das más órdenes", "Reinicias"], answer: 1, why: "Siempre se comprueba todo." },
      ],
      cards: [
        { front: "Caso 2", back: "T4: paso por curva 10 % lento (también en la curva rápida de 2031 m) → 3 pasos. T6-7: acelera tarde → 3 pasos." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w07-s5",
      title: "Práctica: Caso 7",
      concept: `
El **Caso 7** es el más largo hasta ahora: el piloto pierde **2,6 segundos**, todos en la misma zona, la de las curvas enlazadas (T8 a T13). Y hay **dos errores mezclados en el mismo sitio**. Es un buen examen de todo lo de la semana.

## La zona lenta de RISE

El tramo T8-13 va de 3480 a 4840 m: casi 1,4 km de curvas encadenadas a 140-220 km/h, con toques de freno suaves. Las velocidades mínimas de la referencia:

| Subzona | Vértice | Velocidad mínima |
|---|---|---|
| T8-9 | ~3822 m | 147 km/h |
| T10-11 | ~4301 m | 172 km/h |
| T12-13 | ~4522 m | 174 km/h |

En los minisectores, el Caso 7 pierde en todos los de esta zona: unos 0,7-0,8 s en cada subzona.

## Dos errores en la misma zona

Cuando hay dos errores mezclados, el delta no te los separa: sube en toda la zona. Tienes que mirar las **fases**:

- **Vértices**: ¿pasa más lento? Compara velocidades mínimas.
- **Salidas**: ¿el gas sube más tarde que la referencia **después** del vértice?

Si ves las dos cosas, son dos errores: paso por curva y salida.

## Cuál corregir primero

Aquí hay una sutileza: los dos errores **interactúan**. Si el piloto pasa más lento por el vértice, el punto donde "debería" acelerar también cambia. Una estrategia sensata:

1. Corrige primero el **paso por curva** (el que cambia toda la forma de la velocidad).
2. Mira cómo queda la salida con la nueva velocidad.
3. Corrige la **salida**.

O, si confías en tus medidas, las dos a la vez. Lo que importa es que **compruebes** después de cada salida qué parte del tiempo queda y en qué fase.

## Repaso de la semana

- **Minisectores**: el delta troceado. $\\Delta t_{ms} = \\Delta t(d_2) - \\Delta t(d_1)$.
- **Vuelta teórica**: $\\sum \\min t_{v,i}$. Optimista: cuidado con vueltas inválidas y con minisectores que no son independientes.
- **Prioridad** ≈ tiempo / (riesgo × esfuerzo). Pareto: pocos problemas, casi todo el tiempo.
- **Órdenes**: concretas, medibles, pocas, en positivo, con su porqué.
`,
      video: {
        query: "F1 sector 1 Suzuka esses onboard explained",
        why: "Las «eses» de Suzuka son el ejemplo más famoso de curvas enlazadas. Fíjate en cómo cada curva prepara la siguiente.",
        watch: ["Cómo el piloto casi no frena en toda la secuencia.", "Cómo la velocidad de cada curva depende de la anterior.", "Cuánto tiempo se puede perder con un pequeño error al principio."],
      },
      practice: {
        kind: "case",
        caseId: "caso-7",
        steps: [
          "Abre el **Caso 7** y pulsa **Empezar el caso**.",
          "Con el **Delta** y los minisectores, confirma que todo el tiempo está en la zona T8-13.",
          "En cada subzona (T8-9, T10-11, T12-13), compara velocidad mínima y punto de gas de A y B.",
          "Decide las dos órdenes para la zona **T8-13** y su intensidad. Manda al piloto, comprueba y ajusta hasta resolverlo.",
          "Escribe tu informe y haz el **test de la semana**.",
        ],
      },
      checks: [
        { q: "¿Cuánto pierde en total el piloto del Caso 7?", kind: "number", answer: 2.63, tol: 0.1, unit: "s", why: "1:37.292 frente a 1:34.666: 2,63 s." },
        { q: "¿Qué velocidad mínima lleva B en la T8-9? (A: 147 km/h)", kind: "number", answer: 129, tol: 3, unit: "km/h", why: "Unos 129 km/h: un 12 % más lento." },
        { q: "¿Qué dos órdenes necesita la zona T8-13?", kind: "choice", options: ["Frena más tarde y acelera antes", "Lleva más velocidad en la curva y acelera antes", "Entra más despacio y acelera más tarde", "Solo acelera antes"], answer: 1, why: "Pasa lento por los vértices y acelera tarde a la salida." },
        { q: "Una vez resuelto, ¿cuántos pasos de cada orden has necesitado?", kind: "number", answer: 3, tol: 0, unit: "pasos", why: "Tres de cada: el paso por curva (−10,5 %) y la salida (60 m)." },
      ],
      quiz: [
        { q: "Si hay dos errores en la misma zona, el delta...", options: ["Los separa", "Sube en toda la zona: hay que separarlos por fases", "No sube", "Baja"], answer: 1, why: "Mira vértices y salidas por separado." },
        { q: "¿Por qué corregir primero el paso por curva cuando hay también un error de salida?", options: ["Por costumbre", "Porque cambia toda la forma de la velocidad y con ella la salida", "Porque es más fácil", "No importa"], answer: 1, why: "Los dos errores interactúan." },
        { q: "La vuelta teórica es...", options: ["Pesimista", "Optimista", "Exacta", "Inútil"], answer: 1, why: "Junta lo mejor de cada trozo, aunque no siempre se pueda combinar." },
      ],
      cards: [
        { front: "Caso 7", back: "Zona T8-13: pasa ~10-12 % lento y acelera tarde. Lleva más velocidad (3) y acelera antes (3). Pierde 2,63 s." },
        { front: "Vértices de la zona T8-13 de RISE", back: "T8-9 147 km/h · T10-11 172 km/h · T12-13 174 km/h." },
      ],
    },
  ],
  test: [
    { q: "La pérdida en un minisector es...", options: ["La altura del delta", "La subida del delta en ese trozo", "La velocidad media", "El tiempo de vuelta"], answer: 1, why: "Δt(d₂) − Δt(d₁)." },
    { q: "Duración recomendada de un minisector:", options: ["0,1 s", "2-6 s", "30 s", "1 vuelta"], answer: 1, why: "Una fase por minisector." },
    { q: "La vuelta teórica es siempre...", options: ["Mayor que la mejor vuelta", "Menor o igual que la mejor vuelta", "Igual", "La media"], answer: 1, why: "Junta lo mejor." },
    { q: "¿Puede entrar un minisector de una vuelta inválida en la teórica?", options: ["Sí", "No"], answer: 1, why: "No cuenta." },
    { q: "¿Por qué la teórica es optimista?", options: ["Porque los minisectores no son independientes", "Porque está mal calculada", "Porque usa la media", "No lo es"], answer: 0, why: "Entrar pasado mejora un trozo y empeora el siguiente." },
    { q: "Prioridad de un problema ≈", options: ["tiempo / (riesgo × esfuerzo)", "tiempo × riesgo", "esfuerzo", "1"], answer: 0, why: "Tres atributos." },
    { q: "La regla de Pareto dice que...", options: ["Todo pesa igual", "Pocos problemas explican casi todo el tiempo", "Hay que arreglarlo todo", "Nada"], answer: 1, why: "80/20." },
    { q: "¿Cuántas órdenes se dan en una parada?", options: ["Todas", "2-3", "10", "Ninguna"], answer: 1, why: "El piloto no procesa más." },
    { q: "Una buena orden es...", options: ["Larga y detallada", "Concreta, medible y en positivo", "Una crítica", "Vaga"], answer: 1, why: "Como «frena 10 m más tarde en la 3»." },
    { q: "En el Caso 7, el tiempo está en...", options: ["Toda la vuelta", "La zona de curvas enlazadas T8-13", "La T3", "La recta"], answer: 1, why: "2,6 s en la misma zona." },
  ],
};

export default content;
