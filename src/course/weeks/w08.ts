import type { WeekContent } from "../types";

const FIG_PASADO = `<figure><svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<text x="10" y="16" fill="#9a9ca5" font-size="11">Velocidad</text>
<line x1="40" y1="215" x2="620" y2="215" stroke="#2a2d35"/>
<path d="M40,30 L150,30 C200,60 240,150 290,180 L330,182 C370,180 420,120 520,70 L620,45" fill="none" stroke="#338ced" stroke-width="2.2"/>
<path d="M40,30 L150,30 C205,55 248,138 290,168 L320,176 C360,186 400,160 440,128 C480,100 540,80 620,52" fill="none" stroke="#e76624" stroke-width="2.2"/>
<text x="196" y="122" fill="#e76624">1. llega más rápido</text>
<text x="302" y="204" fill="#e76624">2. se va largo: no puede acelerar</text>
<text x="430" y="160" fill="#e76624">3. sale más lento</text>
<text x="470" y="44" fill="#338ced">A</text><text x="590" y="74" fill="#e76624">B</text>
<line x1="150" y1="225" x2="290" y2="225" stroke="#c8f31d" stroke-width="3"/><text x="170" y="242" fill="#c8f31d" font-size="11">aquí B gana</text>
<line x1="300" y1="225" x2="600" y2="225" stroke="#e76624" stroke-width="3"/><text x="400" y="242" fill="#e76624" font-size="11">aquí B pierde (y a veces se sale)</text>
</svg><figcaption>La firma de «entrar pasado»: gana en la frenada, pierde en la salida. El delta baja y luego sube, y la vuelta puede no valer.</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w08-s1",
      title: "Límites de pista y vueltas válidas",
      concept: `
Una vuelta rápida no sirve de nada si **no es válida**. Esta semana estudias los errores que engañan: los que hacen que un piloto parezca más rápido de lo que es. Empezamos por las reglas.

## Qué es una vuelta válida

En casi todas las categorías, la pista está delimitada por las **líneas blancas** de los bordes. La regla de la F1 (y de la mayoría de campeonatos) es:

> Un coche está **dentro de la pista** mientras al menos una parte del coche toque la pista o la línea blanca. Si las **cuatro ruedas** pasan por completo al otro lado de la línea, ha excedido los límites de pista.

Las consecuencias habituales:

- **En clasificación**: se **anula la vuelta**. No cuenta para la parrilla.
- **En carrera**: avisos (bandera blanca y negra) y, a partir de cierto número, **penalizaciones de tiempo** (5 s, 10 s...).
- **En entrenamientos**: se anula la vuelta para la tabla de tiempos.

En nuestro laboratorio, el simulador marca cada vuelta como válida o inválida con una regla parecida. En la tabla de intentos de cada caso lo verás.

## Por qué los pilotos se salen

Salirse de la pista "a propósito" suele dar tiempo: la trazada se hace más abierta (más radio, recuerda $r = R_i + w/(1-\\cos(\\theta/2))$) y se puede llevar más velocidad. Por eso los pilotos buscan **el límite exacto** del ancho de la pista, y por eso los organizadores ponen pianos, grava o sensores.

Pero la mayoría de las salidas no son intencionadas: son **consecuencia de un error**, sobre todo de **entrar demasiado rápido** a una curva. El coche no puede girar a esa velocidad, se va largo y pisa fuera a la salida.

## Ganar tiempo en una vuelta inválida

Mira este ejemplo real del laboratorio. El piloto del **Caso 4** marca **1:34.422**: ¡0,24 s más rápido que la referencia! Pero la vuelta es **inválida**. ¿Dónde gana y dónde se sale?

| Zona | Lo que hace B | Delta |
|---|---|---|
| Frenada de la T4 | Frena en el mismo sitio, pero con menos presión (72 % frente a 86 %); lleva 6 km/h más en toda la frenada | −0,18 s |
| Salida de la T4 | Se va largo, levanta el gas, sale 9 km/h más lento | +0,09 s |
| Frenada de la T14 | Levanta antes, frena con menos presión y lleva 4-6 km/h más hasta el vértice | −0,19 s |

En suma, gana 0,24 s **porque se sale de los límites**. Con la trayectoria que pide esa velocidad, el coche no cabe en la pista.

## La lección para el ingeniero

1. **Mira siempre la validez** antes de celebrar una vuelta rápida.
2. **Una vuelta inválida no es una referencia**: no la uses para comparar ni para la vuelta teórica (semana 7).
3. **Pregúntate por qué es inválida**: casi siempre hay un error de pilotaje detrás (entrar pasado, acelerar de más) que en una vuelta válida costaría tiempo.
4. **En clasificación, la consistencia vale más que el riesgo**: una vuelta 0,1 s más lenta pero válida es infinitamente mejor que una rapidísima anulada.

<div class="example">

**Una cuenta de probabilidades.** Si un piloto arriesga y tiene un 70 % de hacer la vuelta válida ganando 0,15 s, frente a un 98 % de hacerla válida sin arriesgar, ¿qué le conviene? Si la vuelta anulada significa salir 10 posiciones más atrás, el valor esperado del riesgo es muy negativo. Los ingenieros de estrategia hacen este tipo de cuentas antes de cada clasificación.

</div>
`,
      video: {
        query: "F1 track limits explained rule four wheels white line",
        why: "Para ver cómo se aplica la regla de límites de pista y por qué es tan polémica.",
        watch: ["La regla de las cuatro ruedas fuera de la línea blanca.", "Cómo se detecta (cámaras, sensores en los pianos).", "Ejemplos de vueltas anuladas en clasificación."],
      },
      practice: {
        kind: "case",
        caseId: "caso-4",
        steps: [
          "Abre el **Caso 4** (ya lo empezaste en la semana 7; si no, pulsa **Empezar el caso**).",
          "En la tabla de intentos, mira el tiempo y la validez.",
          "Con el **Delta**, localiza las zonas donde B **gana** tiempo (el delta baja) y donde **pierde** (sube).",
          "En la T4, compara **Freno**, **Velocidad** y **Acelerador** de A y B desde 2180 hasta 2500 m.",
          "En el grupo **Balance y aero**, mira el **Subviraje** de A y B en la salida de la T4 (2380-2420 m).",
        ],
      },
      checks: [
        { q: "¿Cuál es el pico de freno de B en la T4? (A: 86 %)", kind: "number", answer: 72, tol: 3, unit: "%", why: "Un 72 %: frena en el mismo sitio pero con menos presión, así que llega más rápido." },
        { q: "A 2306 m, ¿cuánta velocidad más que A lleva B?", kind: "number", answer: 6, tol: 2, unit: "km/h", why: "107 frente a 101 km/h: 6 km/h más en plena frenada." },
        { q: "¿Qué subviraje máximo tiene B en la salida de la T4 (2380-2420 m)?", kind: "number", answer: 100, tol: 5, unit: "", why: "100 (el máximo de la escala): el coche no gira con esa velocidad. A llega a unos 73." },
        { q: "¿Cuánto pierde B en la salida de la T4 (de ~2420 a ~2520 m)?", kind: "number", answer: 0.1, tol: 0.03, unit: "s", why: "Unos 0,1 s: el delta pasa de −0,18 a −0,08 s." },
      ],
      quiz: [
        { q: "En F1, un coche excede los límites de pista cuando...", options: ["Toca la línea blanca", "Las cuatro ruedas pasan por completo la línea blanca", "Pisa un piano", "Adelanta"], answer: 1, why: "Si alguna parte toca la línea, sigue dentro." },
        { q: "En clasificación, exceder los límites significa...", options: ["Nada", "Se anula la vuelta", "Se gana tiempo", "Descalificación siempre"], answer: 1, why: "La vuelta no cuenta." },
        { q: "¿Se puede usar una vuelta inválida como referencia?", options: ["Sí", "No"], answer: 1, why: "No representa lo que el coche puede hacer dentro de la pista." },
        { q: "¿Por qué salirse suele dar tiempo?", options: ["Porque la trazada tiene más radio", "Porque el asfalto es mejor", "Por el reglamento", "No da tiempo"], answer: 0, why: "Más ancho = más radio = más velocidad." },
      ],
      cards: [
        { front: "Regla de límites de pista (F1)", back: "Cuatro ruedas por completo fuera de la línea blanca = fuera de la pista." },
        { front: "Caso 4", back: "1:34.422, 0,24 s más rápido que la referencia... e inválida. Gana en las frenadas de T4 y T14, pierde en la salida de la T4." },
        { front: "4 lecciones sobre vueltas inválidas", back: "Mira la validez · no es referencia · busca el error detrás · en clasificación, la consistencia vale más que el riesgo." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w08-s2",
      title: "Entrar pasado",
      concept: `
**Entrar pasado** (*overdriving*, en inglés: "pilotar por encima del límite") es el error de los pilotos rápidos. Es el contrario de frenar de más: el piloto lleva **más velocidad** de la que el coche puede usar. Y es traicionero porque, en el delta, **parece** que gana tiempo... hasta que lo pierde después.

${FIG_PASADO}

## La física: por qué no compensa

Recuerda la velocidad máxima en curva: $v_{\\max} = \\sqrt{\\mu g r}$. Si el piloto llega más rápido:

1. **No puede girar con el radio de la trazada**: necesita un radio mayor ($r = v^2/a_{y,\\max}$). El coche se va **hacia fuera**: subviraje.
2. **Se va largo**: el vértice se retrasa o desaparece, y a la salida necesita todo el ancho (o más) de la pista.
3. **No puede acelerar**: con el coche deslizando y el volante muy girado, el círculo de fricción no deja agarre para el gas. **Levanta el pie**.
4. **Sale más lento**: y eso, recuerda, se paga en toda la recta.

Además, el neumático que desliza se **calienta y se gasta** más (semana 10).

<div class="example">

**Cuánto radio necesita entrando un 7 % más rápido.** Si una curva se toma a $v$ con radio $r$, a $1{,}07\\,v$ con la misma aceleración lateral máxima se necesita:

$$r' = \\frac{(1{,}07 v)^2}{a_{y,\\max}} = 1{,}145\\, r$$

Un **14,5 % más de radio**. En una curva de 33 m (la T14), son casi 5 m más. Si no caben en la pista, el coche se sale.

</div>

## La firma en los datos

| Canal | Qué se ve |
|---|---|
| **Delta** | Baja en la frenada (gana) y sube en la salida (pierde). Forma de **V** o de **escalón al revés**. |
| **Freno** | Frena en el mismo sitio o más tarde, con un pico **más bajo**. |
| **Velocidad** | Más alta en la frenada y la entrada; más baja a la salida. |
| **Subviraje** | Muy alto en la entrada y el vértice. |
| **Acelerador** | Levanta (o tarda en pisar) a la salida. |
| **Validez** | A menudo, inválida. |

En la T4 del Caso 4: el subviraje llega a **100** (frente a 73 de la referencia), el gas cae al **6-7 %** entre 2402 y 2414 m (la referencia lleva un 36-38 %), y a 2438 m va a 128 km/h frente a 137.

## Diferenciarlo de un coche que subvira

Un coche **subvirador** (por reglaje) también da subviraje alto y salidas lentas. ¿Cómo saber si es el piloto o el coche?

- **Velocidad en la entrada**: si B llega **más rápido** que la referencia, es el piloto (entra pasado). Si llega igual o más lento y aun así subvira, es el coche.
- **En todas las curvas o en una**: un problema de reglaje afecta a todas las curvas parecidas; un error del piloto, a curvas concretas.
- **Consistencia**: si el piloto entra pasado solo en algunas vueltas, es pilotaje.

Lo verás a fondo en la semana 11 ("¿Piloto o coche?").

## La orden

La orden es **«Entra más despacio»**. Cada paso baja aproximadamente un **3,5 %** la velocidad objetivo en esa curva (es la contraria de «Lleva más velocidad en la curva»).

Para estimar los pasos:

$$\\text{exceso} = \\frac{v_B}{v_A} - 1, \\qquad \\text{pasos} \\approx \\frac{\\text{exceso}}{0{,}035}$$

midiendo $v_B/v_A$ en la **entrada y el vértice** (donde B va más rápido), no en la salida.

> Fíjate: aunque la vuelta sea más rápida, **la orden es ir más despacio**. Es una de las órdenes más difíciles de dar a un piloto, y una de las más importantes.
`,
      video: {
        query: "overdriving racing explained entry speed too fast slow exit",
        why: "Busca un vídeo sobre «overdriving»: por qué ir más rápido en la entrada hace la vuelta más lenta.",
        watch: ["Cómo el coche se va largo cuando se entra demasiado rápido.", "Por qué la salida es más lenta.", "Cómo aprenden los pilotos a «ir más lento para ir más rápido» (slow in, fast out)."],
      },
      practice: {
        kind: "case",
        caseId: "caso-4",
        steps: [
          "Abre el **Caso 4** y haz zoom en la **T14** (4780 a 5070 m).",
          "Compara **Freno**, **Velocidad** y **Acelerador** de A y B. ¿Dónde levanta B? ¿Con qué pico frena?",
          "Mide $v_B/v_A$ en tres puntos de la entrada y el vértice (4916, 4952 y 4988 m) y haz la media.",
          "Haz lo mismo en la **T4** (2282, 2306 y 2330 m).",
          "Calcula cuántos pasos de «Entra más despacio» necesitarías en cada curva. Apúntalo, sin mandarlo.",
        ],
      },
      checks: [
        { q: "En la T14, a 4952 m, ¿qué velocidad lleva B? (A: 95 km/h)", kind: "number", answer: 101, tol: 2, unit: "km/h", why: "101 km/h: un 6 % más rápido que A en plena entrada." },
        { q: "Velocidad mínima de B en la T14 (A: 78 km/h):", kind: "number", answer: 81, tol: 2, unit: "km/h", why: "Unos 80-81 km/h: casi un 4 % más que la referencia." },
        { q: "Si v_B/v_A ≈ 1,06 en la entrada, ¿cuántos pasos de «Entra más despacio» (3,5 % cada uno) necesitas, redondeando?", kind: "number", answer: 2, tol: 0, unit: "pasos", why: "0,06 / 0,035 ≈ 1,7 → 2 pasos («bastante»)." },
        { q: "Entrando un 7 % más rápido, ¿cuánto más radio necesita el coche?", kind: "number", answer: 14.5, tol: 0.5, unit: "%", why: "1,07² = 1,145: un 14,5 % más." },
      ],
      quiz: [
        { q: "La firma de entrar pasado en el delta es...", options: ["Sube todo el rato", "Baja en la frenada y sube en la salida", "Plano", "Baja todo el rato"], answer: 1, why: "Gana en la entrada, pierde en la salida." },
        { q: "¿Por qué no puede acelerar un coche que entra pasado?", options: ["Por el motor", "Porque desliza con mucho volante y el círculo de fricción no deja agarre para el gas", "Por el reglamento", "Sí puede"], answer: 1, why: "Todo el agarre se va en girar." },
        { q: "B llega más rápido que la referencia y subvira mucho. Es más probable que sea...", options: ["El coche", "El piloto (entra pasado)", "El neumático", "La pista"], answer: 1, why: "Si llegara igual de rápido y subvirara, sería el coche." },
        { q: "La orden para entrar pasado es...", options: ["Frena más tarde", "Entra más despacio", "Acelera antes", "Lleva más velocidad"], answer: 1, why: "Aunque la vuelta sea más rápida." },
      ],
      cards: [
        { front: "Firma de «entrar pasado»", back: "Delta baja en la entrada y sube en la salida; pico de freno más bajo; subviraje alto; levanta el gas; a menudo vuelta inválida." },
        { front: "Radio necesario entrando k veces más rápido", back: "r' = k² · r (1,07 → +14,5 %)." },
        { front: "Un paso de «Entra más despacio»", back: "≈ 3,5 % menos de velocidad objetivo en la curva. Pasos ≈ (v_B/v_A − 1) / 0,035, medido en entrada y vértice." },
        { front: "¿Piloto o coche? (subviraje)", back: "Llega más rápido = piloto. Llega igual y subvira = coche. Todas las curvas = coche. Algunas = piloto." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w08-s3",
      title: "Dos errores en la misma curva",
      concept: `
En el Caso 7 viste dos errores en la misma **zona**. Hoy vas un paso más allá: dos errores en la misma **curva**, uno en la entrada y otro en la salida. El reto es que el delta los mezcla, y si corriges solo uno, el otro puede quedar escondido.

## Cómo se suman dos errores

Si un piloto frena de más **y** acelera tarde en la misma curva, la pérdida total es aproximadamente la suma de las dos:

$$\\Delta t_{\\text{curva}} \\approx \\Delta t_{\\text{frenada}} + \\Delta t_{\\text{salida}}$$

Pero en el delta solo ves **una subida**, que empieza en la frenada y termina en la recta. Para separarlas, tienes que mirar **dónde** sube el delta:

| Tramo | Si sube aquí... |
|---|---|
| De la frenada al vértice | Error de entrada (frenada o curva) |
| Del vértice a 100-200 m después | Error de salida |

Y, sobre todo, **mirar los canales** de cada fase: el freno para la entrada y el gas para la salida.

## El error que se esconde

Aquí está la trampa. Imagina que corriges la frenada y la vuelta mejora 0,25 s. Es tentador pensar que ya está. Pero si miras el delta de esa curva, todavía sube un poco: queda el error de salida, que antes estaba **tapado** por el de la frenada (era más pequeño y estaba mezclado).

> Después de corregir un error, **vuelve a analizar la curva entera**. No des por hecho que el resto ya estaba bien.

## Un orden lógico

Cuando hay dos errores en la misma curva, ¿cuál corregir primero?

1. **El de entrada (frenada o curva)**: cambia la velocidad con la que se llega a la salida.
2. **Después, el de salida**: con la entrada corregida, el punto de gas correcto puede ser distinto.

Si los corriges a la vez, también puede funcionar, pero entonces no sabrás qué parte de la mejora es de cada orden. Para aprender, mejor uno cada vez.

<div class="example">

**El Caso 9 en números.** En la T4:

- **Frenada**: B frena a **2155 m** con un pico del **57 %**. A frena a **2194 m** con un **86 %**. B frena 39 m antes y mucho más suave.
- **Salida**: el gas de B tarda más en subir tras el vértice.
- Pérdida total en la T4: **~0,31 s**. Ninguna otra curva pierde tiempo.

¿Qué parte es de cada error? Lo descubrirás el viernes corrigiendo primero uno y mirando qué queda.

</div>

## La interacción con el riesgo

Hay combinaciones peligrosas. Si un piloto entra pasado **y** acelera de más, el coche llega deslizando de delante y después patina de atrás: subviraje en la entrada, sobreviraje en la salida. Es la receta de un trompo. El ingeniero debe corregir primero lo que **más riesgo** tiene, aunque no sea lo que más tiempo cuesta.

## Resumen de los errores que conoces

| Fase | Error | Contrario |
|---|---|---|
| Frenada | Frena de más | Entra pasado (frena tarde o flojo) |
| Curva | No se atreve (lento) | Entra pasado (rápido) |
| Salida | Acelera tarde | Acelera de más (patina) |

Con estas seis piezas puedes describir casi cualquier error de pilotaje de una curva. Y casi siempre aparecen **combinadas**.
`,
      video: {
        query: "racing combined errors corner analysis telemetry two mistakes",
        why: "Busca análisis de vueltas donde se vea más de un error en la misma curva (entrada y salida).",
        watch: ["Cómo separan los analistas la entrada de la salida en una misma curva.", "Cómo un error en la entrada provoca otro en la salida.", "Qué corrigen primero."],
      },
      practice: {
        kind: "case",
        caseId: "caso-9",
        steps: [
          "Abre el **Caso 9** y pulsa **Empezar el caso**.",
          "Con el **Delta**, confirma que todo el tiempo está en la T4. Mide cuánto sube el delta entre la frenada y el vértice (2150-2345 m) y entre el vértice y la T5 (2345-2600 m).",
          "Compara el **Freno** de A y B: punto, pico.",
          "Compara el **Acelerador** de A y B tras el vértice (2330-2500 m).",
          "Escribe el diagnóstico con los dos errores y estima los pasos de cada orden. **No las mandes todavía**.",
        ],
      },
      checks: [
        { q: "¿En qué metro empieza a frenar B en la T4?", kind: "number", answer: 2155, tol: 8, unit: "m", why: "Hacia 2155 m: 39 m antes que A." },
        { q: "¿Con qué pico de freno?", kind: "number", answer: 57, tol: 4, unit: "%", why: "Un 57 %, frente al 86 % de A." },
        { q: "¿Cuánto pierde en total en la T4?", kind: "number", answer: 0.31, tol: 0.05, unit: "s", why: "Unos 0,31 s, sumando entrada y salida." },
        { q: "¿Qué dos órdenes necesita la T4?", kind: "choice", options: ["Frena más tarde y acelera antes", "Entra más despacio y acelera más tarde", "Lleva más velocidad y frena antes", "Solo frena más tarde"], answer: 0, why: "Frena de más y acelera tarde." },
      ],
      quiz: [
        { q: "Si el delta sube entre el vértice y 150 m después, el error es de...", options: ["Entrada", "Salida", "Recta", "Nada"], answer: 1, why: "El tramo tras el vértice es la salida." },
        { q: "Tras corregir un error en una curva, debes...", options: ["Pasar a otra curva", "Volver a analizar la curva entera", "Reiniciar", "Nada"], answer: 1, why: "Puede quedar otro error escondido." },
        { q: "¿Qué se corrige primero, la entrada o la salida?", options: ["La salida", "La entrada, porque cambia la velocidad a la que se llega a la salida", "Da igual", "Ninguna"], answer: 1, why: "La salida depende de la entrada." },
        { q: "Entrar pasado y acelerar de más a la vez es...", options: ["Rápido", "Peligroso: subviraje en la entrada y sobreviraje en la salida", "Imposible", "Normal"], answer: 1, why: "Receta de un trompo." },
      ],
      cards: [
        { front: "Dos errores en la misma curva", back: "Δt ≈ Δt_entrada + Δt_salida. Sepáralos por dónde sube el delta y con el freno y el gas." },
        { front: "Los 6 errores de una curva", back: "Frena de más / entra pasado · lento en curva / pasado en curva · acelera tarde / acelera de más." },
        { front: "Caso 9", back: "T4: frena 39 m antes con 57 % (frena de más) y acelera tarde. ~0,31 s." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w08-s4",
      title: "Práctica: Caso 4",
      concept: `
Hoy resuelves el **Caso 4**, el del piloto "demasiado valiente". Es el caso más contraintuitivo del curso: tienes que conseguir que el piloto marque una vuelta **más lenta** que la que marca ahora. Pero **válida**.

## El objetivo

Ahora mismo: **1:34.422, inválida**. El objetivo: una vuelta **válida** a 0,02 s o menos de la referencia (1:34.666). Es decir, el piloto tiene que perder unas 2,5 décimas... y que la vuelta cuente.

Esto pasa en la realidad: un piloto joven y rápido marca tiempos espectaculares en entrenamientos, pero con vueltas anuladas o al límite. En carrera, eso se convierte en penalizaciones, neumáticos destrozados o accidentes. Su ingeniero tiene que **frenarlo** sin quitarle la confianza.

## Tu diagnóstico (de las sesiones anteriores)

| Curva | Qué hace B | $v_B/v_A$ en entrada y vértice |
|---|---|---|
| T4 | Frena con menos presión (72 % frente a 86 %), lleva +6 km/h, subvira (100), levanta a la salida | ~1,06 |
| T14 | Levanta antes, frena con menos presión, lleva +4-6 km/h hasta el vértice | ~1,05-1,06 |

## La orden

**«Entra más despacio»** en las dos curvas. Con un exceso de ~6-7 %, unos 2 pasos en cada una.

## Qué esperar tras la orden

- La vuelta será **más lenta** que 1:34.422. ¡Es lo que buscas!
- El delta en las frenadas de la T4 y la T14 dejará de bajar.
- El subviraje en la salida de la T4 bajará a valores normales.
- El gas a la salida de la T4 subirá como el de la referencia.
- La vuelta será **válida**.

Si te pasas (3 pasos o más), el piloto pasará **más lento** que la referencia por esas curvas y perderá tiempo: el fallo contrario.

## Cómo se lo dirías a un piloto real

> *«Vuelta muy rápida, se nota que tienes ritmo. Pero nos la han anulado: en la 4 y en la 14 estás entrando demasiado rápido, el coche se va largo y te sales a la salida. Entra un poco más despacio en las dos: frena con más presión, igual de tarde. Vas a ver que la salida es mucho mejor y la vuelta cuenta.»*

Fíjate en la estructura: **lo bueno primero**, el problema con su **consecuencia**, la acción concreta y el **beneficio**.
`,
      video: {
        query: "slow in fast out racing explained",
        why: "«Slow in, fast out» (entra despacio, sal rápido) es el principio que resume este caso.",
        watch: ["Por qué entrar algo más despacio permite salir más rápido.", "Ejemplos en los que un piloto pierde tiempo por entrar demasiado rápido.", "Cómo se combina con el vértice tardío."],
      },
      practice: {
        kind: "case",
        caseId: "caso-4",
        steps: [
          "Abre el **Caso 4**. Manda «Entra más despacio» en la **T4** y la **T14** con la intensidad que calculaste.",
          "Comprueba: tiempo, **validez**, subviraje en la T4 y gas a la salida.",
          "Ajusta hasta que el caso salga **resuelto** (válida y a ≤ 0,02 s).",
          "Escribe tu informe y el mensaje que le darías al piloto.",
        ],
      },
      checks: [
        { q: "Una vez resuelto, ¿cuántos pasos de «Entra más despacio» has necesitado en la T4?", kind: "number", answer: 2, tol: 0, unit: "pasos", why: "Dos (~7 %): el piloto llevaba un 7 % de más." },
        { q: "¿Y en la T14?", kind: "number", answer: 2, tol: 0, unit: "pasos", why: "También dos." },
        { q: "Tras resolverlo, ¿la vuelta es más rápida o más lenta que la de partida (1:34.422)?", kind: "choice", options: ["Más rápida", "Más lenta, pero válida"], answer: 1, why: "Unos 1:34.67: más lenta que la inválida, pero la única que cuenta." },
      ],
      quiz: [
        { q: "¿Por qué el objetivo del Caso 4 es una vuelta más lenta?", options: ["Por error", "Porque la rápida es inválida: solo cuenta una vuelta válida", "Para ahorrar", "No lo es"], answer: 1, why: "Una vuelta anulada no vale nada." },
        { q: "Al dar la orden de ir más despacio a un piloto rápido, conviene...", options: ["Criticarle", "Empezar por lo bueno y explicar la consecuencia y el beneficio", "No decirle nada", "Gritar"], answer: 1, why: "Sin quitarle la confianza." },
        { q: "«Slow in, fast out» significa...", options: ["Ir lento siempre", "Entrar algo más despacio para salir más rápido", "Frenar antes", "Acelerar tarde"], answer: 1, why: "La salida pesa más que la entrada." },
      ],
      cards: [
        { front: "Caso 4", back: "Entra pasado en T4 y T14 (+6-7 %). «Entra más despacio», 2 pasos en cada una. Vuelta más lenta, pero válida." },
        { front: "Slow in, fast out", back: "Entrar algo más despacio permite salir más rápido: la salida se paga en la recta." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w08-s5",
      title: "Práctica: Caso 9",
      concept: `
Última sesión del bloque de pilotaje. Resuelves el **Caso 9**, dos errores en la T4, y cierras con un repaso de todo lo que has aprendido sobre entrenar a un piloto. A partir de la semana que viene, empiezas a mirar **el coche**.

## El plan para el Caso 9

1. **Primero la frenada** (el error de entrada): frena 39 m antes con un pico del 57 %. Con tus fórmulas de la semana 4, estima los pasos de «Frena más tarde».
2. **Manda solo esa orden** y mira qué queda en la T4. Fíjate en el delta **después del vértice**.
3. **Después la salida**: con la entrada ya corregida, mide el retraso del gas y estima los pasos de «Acelera antes».
4. Comprueba y ajusta.

Hacerlo en dos pasos te enseña cuánto cuesta cada error por separado: apúntalo, es la mejor forma de aprender a "leer" el tamaño de un error en el delta.

## Repaso del bloque de pilotaje (semanas 4-8)

**El método**: delta → fase → canales → orden → comprobar.

**Las órdenes y sus pasos:**

| Orden | Paso aproximado | Cómo estimarlo |
|---|---|---|
| Frena más tarde / antes | ~10 % de deceleración | $1 - d_A/d_B$ |
| Lleva más velocidad / Entra más despacio | ~3,5 % de velocidad | $v_B/v_A$ en la curva |
| Acelera antes / más tarde | ~20 m | Retraso del gas fuerte (suele quedarse corto) |

**Las lecciones más importantes:**

1. **Corrige la causa, no el síntoma** (Caso 8: el freno extra era un problema de velocidad en curva).
2. **El tamaño del error no dice cuánto cuesta**: mide en el delta (Caso 5).
3. **Una vuelta inválida no vale** (Caso 4).
4. **Pocos problemas tienen casi todo el tiempo** (Pareto, Caso 2).
5. **Tras corregir un error, vuelve a analizar la curva entera** (Caso 9).
6. **Comprueba siempre**: una orden sin comprobar es una opinión.

## Lo que viene

Hasta ahora, el coche era siempre el mismo y el problema era el piloto. A partir de la semana 9 el foco cambia: los **neumáticos**, el **balance**, el **reglaje mecánico**, el **motor**, la **aerodinámica** y la **estrategia**. Pasas de ingeniero de pista que entrena a un piloto a ingeniero que entiende y ajusta **el coche**.
`,
      video: {
        query: "how F1 engineers coach drivers data driver coaching",
        why: "Busca cómo trabajan los ingenieros y los «driver coaches» con los pilotos usando datos.",
        watch: ["Cómo combinan datos y vídeo onboard.", "Cómo adaptan el mensaje a cada piloto.", "Qué papel tiene el simulador."],
      },
      practice: {
        kind: "case",
        caseId: "caso-9",
        steps: [
          "Abre el **Caso 9**. Manda solo la orden de la **frenada** de la T4.",
          "Mira cuánto tiempo queda en la T4 y dónde sube el delta. Apúntalo.",
          "Manda la orden de la **salida**. Comprueba y ajusta hasta que el caso salga **resuelto**.",
          "Escribe tu informe con lo que costaba cada error por separado.",
          "Haz el **test de la semana**.",
        ],
      },
      checks: [
        { q: "¿Cuántos pasos de «Frena más tarde» has necesitado?", kind: "number", answer: 3, tol: 0, unit: "pasos", why: "Tres: el piloto se guardaba un 30 % de la deceleración." },
        { q: "¿Cuántos pasos de «Acelera antes»?", kind: "number", answer: 3, tol: 0, unit: "pasos", why: "Tres (~60 m)." },
        { q: "Tras corregir solo la frenada, ¿quedaba tiempo en la T4?", kind: "choice", options: ["No, ya estaba resuelto", "Sí, el error de salida, tras el vértice"], answer: 1, why: "El error de salida estaba tapado por el de la frenada." },
      ],
      quiz: [
        { q: "La lección del Caso 8 fue...", options: ["Frenar más tarde", "Corregir la causa, no el síntoma", "Ir más despacio", "Acelerar antes"], answer: 1, why: "El freno extra era un problema de velocidad en curva." },
        { q: "La lección del Caso 5 fue...", options: ["El tamaño del error no dice cuánto cuesta", "Frenar antes", "Las vueltas inválidas", "Pareto"], answer: 0, why: "Mismo error, 1,37 s en la T3 y 0,04 s en la T4." },
        { q: "El método de trabajo del ingeniero es...", options: ["Orden → delta", "Delta → fase → canales → orden → comprobar", "Preguntar al piloto", "Cambiar el reglaje"], answer: 1, why: "Siempre el mismo orden." },
      ],
      cards: [
        { front: "Caso 9", back: "T4: frena más tarde (3) y acelera antes (3). Corregir uno deja ver el otro." },
        { front: "6 lecciones del bloque de pilotaje", back: "Causa no síntoma · tamaño ≠ coste · inválida no vale · Pareto · reanaliza la curva · comprueba siempre." },
      ],
    },
  ],
  test: [
    { q: "En F1, un coche está fuera de la pista cuando...", options: ["Toca la línea blanca", "Las cuatro ruedas pasan por completo la línea", "Pisa un piano", "Adelanta"], answer: 1, why: "Regla de las cuatro ruedas." },
    { q: "Una vuelta inválida...", options: ["Sirve de referencia", "No cuenta y no debe usarse como referencia", "Es la mejor", "Da puntos"], answer: 1, why: "No representa lo posible dentro de la pista." },
    { q: "La firma de entrar pasado en el delta:", options: ["Sube todo", "Baja en la entrada y sube en la salida", "Plano", "Baja todo"], answer: 1, why: "Gana entrando, pierde saliendo." },
    { q: "Entrando un 7 % más rápido se necesita...", options: ["7 % más de radio", "14,5 % más de radio", "El mismo radio", "La mitad"], answer: 1, why: "1,07² = 1,145." },
    { q: "B llega más rápido y subvira mucho:", options: ["Es el coche", "Es el piloto (entra pasado)", "Es la pista", "Es el neumático"], answer: 1, why: "Si llegara igual y subvirara, sería el coche." },
    { q: "La orden para entrar pasado:", options: ["Frena más tarde", "Entra más despacio", "Acelera antes", "Lleva más velocidad"], answer: 1, why: "Aunque la vuelta sea más rápida." },
    { q: "Dos errores en la misma curva: el delta...", options: ["Los separa solo", "Los mezcla en una subida: sepáralos por fases", "No sube", "Baja"], answer: 1, why: "Freno para la entrada, gas para la salida." },
    { q: "¿Qué se corrige primero en una curva con dos errores?", options: ["La salida", "La entrada", "Da igual", "Ninguno"], answer: 1, why: "La salida depende de la entrada." },
    { q: "En el Caso 4, la vuelta resuelta es...", options: ["Más rápida que la inicial", "Más lenta que la inicial, pero válida", "Igual", "Inválida"], answer: 1, why: "La inicial era inválida." },
    { q: "«Slow in, fast out» significa...", options: ["Ir lento siempre", "Entrar algo más despacio para salir más rápido", "Frenar antes", "Acelerar tarde"], answer: 1, why: "La salida pesa más." },
  ],
};

export default content;
