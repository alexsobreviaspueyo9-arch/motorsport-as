import type { WeekContent } from "../types";

/** Figura: el ciclo de trabajo del ingeniero */
const FIG_CICLO = `<figure><svg viewBox="0 0 640 210" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="13">
<defs><marker id="a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#9a9ca5"/></marker></defs>
<g fill="#1c1f26" stroke="#3a3e48">
<rect x="20" y="30" width="105" height="56" rx="8"/><rect x="145" y="30" width="105" height="56" rx="8"/><rect x="270" y="30" width="105" height="56" rx="8"/>
<rect x="395" y="30" width="105" height="56" rx="8"/><rect x="520" y="30" width="105" height="56" rx="8"/></g>
<g fill="#e8e9ec" text-anchor="middle"><text x="72" y="55">1. Comparar</text><text x="72" y="73" fill="#9a9ca5" font-size="11">A contra B</text>
<text x="197" y="55">2. Dónde</text><text x="197" y="73" fill="#9a9ca5" font-size="11">delta de tiempo</text>
<text x="322" y="55">3. Por qué</text><text x="322" y="73" fill="#9a9ca5" font-size="11">frenada, curva, salida</text>
<text x="447" y="55">4. Decidir</text><text x="447" y="73" fill="#9a9ca5" font-size="11">orden o reglaje</text>
<text x="572" y="55">5. Comprobar</text><text x="572" y="73" fill="#9a9ca5" font-size="11">otra vuelta</text></g>
<g stroke="#9a9ca5" stroke-width="1.5" marker-end="url(#a1)"><line x1="125" y1="58" x2="143" y2="58"/><line x1="250" y1="58" x2="268" y2="58"/><line x1="375" y1="58" x2="393" y2="58"/><line x1="500" y1="58" x2="518" y2="58"/>
<path d="M572,86 C572,170 72,170 72,88" fill="none"/></g>
<text x="322" y="182" fill="#9a9ca5" text-anchor="middle" font-size="12">y vuelta a empezar: cada salida a pista es una vuelta del ciclo</text>
</svg><figcaption>El método de trabajo de un ingeniero de pista. Lo vas a repetir en todo el curso.</figcaption></figure>`;

/** Figura: ejes del coche */
const FIG_EJES = `<figure><svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="13">
<defs><marker id="a2b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#338ced"/></marker><marker id="a2o" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#e76624"/></marker><marker id="a2g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#c8f31d"/></marker></defs>
<!-- coche visto desde arriba -->
<rect x="250" y="70" width="140" height="120" rx="30" fill="#1c1f26" stroke="#3a3e48"/>
<rect x="232" y="78" width="22" height="38" rx="4" fill="#3a3e48"/><rect x="386" y="78" width="22" height="38" rx="4" fill="#3a3e48"/>
<rect x="232" y="146" width="22" height="38" rx="4" fill="#3a3e48"/><rect x="386" y="146" width="22" height="38" rx="4" fill="#3a3e48"/>
<text x="320" y="135" fill="#9a9ca5" text-anchor="middle" font-size="11">visto desde arriba</text>
<g fill="#e8e9ec" font-size="11"><text x="226" y="74" text-anchor="end">FL</text><text x="414" y="74">FR</text><text x="226" y="198" text-anchor="end">RL</text><text x="414" y="198">RR</text></g>
<g color="#338ced" stroke="#338ced" stroke-width="2.5"><line x1="320" y1="130" x2="320" y2="22" marker-end="url(#a2b)"/></g>
<text x="330" y="26" fill="#338ced">x: longitudinal (ax &gt; 0 acelerando)</text>
<g color="#e76624" stroke="#e76624" stroke-width="2.5"><line x1="320" y1="130" x2="520" y2="130" marker-end="url(#a2o)"/></g>
<text x="420" y="120" fill="#e76624">y: lateral (ay &gt; 0 = derecha)</text>
<path d="M286,226 A40,14 0 1 0 354,226" fill="none" stroke="#c8f31d" stroke-width="2" marker-end="url(#a2g)"/>
<text x="372" y="236" fill="#c8f31d">guiñada (yaw): girar sobre sí mismo</text>
</svg><figcaption>Los ejes del coche y el nombre de cada rueda. Así se nombran en toda la telemetría.</figcaption></figure>`;

/** Figura: muestreo de una señal */
const FIG_MUESTREO = `<figure><svg viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<line x1="30" y1="110" x2="620" y2="110" stroke="#2a2d35"/>
<path d="M30,110 C60,40 90,40 120,110 S180,180 210,110 S270,40 300,110 S360,180 390,110 S450,40 480,110 S540,180 570,110 S600,60 620,80" fill="none" stroke="#338ced" stroke-width="2"/>
<g fill="#e76624"><circle cx="30" cy="110" r="4"/><circle cx="105" cy="57" r="4"/><circle cx="180" cy="165" r="4"/><circle cx="255" cy="57" r="4"/><circle cx="330" cy="165" r="4"/><circle cx="405" cy="57" r="4"/><circle cx="480" cy="110" r="4"/><circle cx="555" cy="165" r="4"/></g>
<text x="30" y="210" fill="#338ced">— lo que pasa de verdad</text><text x="220" y="210" fill="#e76624">● lo que graba el sensor (una muestra cada Δt)</text>
<text x="30" y="20" fill="#9a9ca5">Bien muestreada: con 2 o más muestras por oscilación, la forma se puede reconstruir</text>
</svg><figcaption>Muestrear es apuntar el valor de una señal cada cierto tiempo. Si las muestras son pocas, se pierde lo que pasa entre ellas.</figcaption></figure>`;

/** Figura: distancia frente a tiempo */
const FIG_DIST = `<figure><svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<text x="20" y="18" fill="#9a9ca5">Contra el TIEMPO: la curva de B llega más tarde y todo queda desplazado</text>
<line x1="20" y1="100" x2="620" y2="100" stroke="#2a2d35"/>
<path d="M20,40 L180,40 L240,90 L280,90 L360,40 L620,40" fill="none" stroke="#338ced" stroke-width="2"/>
<path d="M20,40 L200,40 L270,90 L320,90 L410,40 L620,40" fill="none" stroke="#e76624" stroke-width="2"/>
<text x="20" y="138" fill="#9a9ca5">Contra la DISTANCIA: las dos vueltas pasan por el mismo sitio a la vez y se ve la diferencia real</text>
<line x1="20" y1="220" x2="620" y2="220" stroke="#2a2d35"/>
<path d="M20,160 L180,160 L240,210 L280,210 L360,160 L620,160" fill="none" stroke="#338ced" stroke-width="2"/>
<path d="M20,160 L165,160 L240,214 L280,214 L370,160 L620,160" fill="none" stroke="#e76624" stroke-width="2"/>
<text x="140" y="240" fill="#e76624">B frena antes</text><text x="250" y="240" fill="#e76624">y pasa más lento</text>
</svg><figcaption>Velocidad de dos vueltas en una misma curva. Contra el tiempo parecen distintas por todas partes; contra la distancia se ve exactamente dónde.</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w01-s1",
      title: "Qué es la telemetría y cómo trabaja un ingeniero",
      concept: `
Un coche de carreras moderno lleva **más de 300 sensores**. Miden la velocidad de cada rueda, la presión en los frenos, cuánto pisa el piloto el acelerador, la posición del volante, las fuerzas que sufre el coche, la temperatura de cada neumático, la altura del coche sobre el asfalto... Muchos de ellos, cientos de veces por segundo.

**Telemetría** significa literalmente "medir a distancia" (del griego *tele*, lejos, y *metron*, medida). En motorsport es el conjunto de esos datos: el coche **contando con números** todo lo que ha hecho. En Fórmula 1 se envían por radio al box mientras el coche está en pista; en otras categorías se descargan al volver al garaje. La idea es la misma.

## Por qué existe

Un piloto siente el coche, pero tiene tres límites:

1. **Memoria.** Una vuelta tiene 14 curvas y dura minuto y medio. Nadie recuerda con precisión en qué metro frenó en cada una.
2. **Percepción.** Lo que el piloto *cree* que hace y lo que hace de verdad no siempre coincide. Un piloto puede jurar que frena en el mismo sitio que su compañero y estar frenando 15 metros antes.
3. **Lo que no se siente.** La temperatura interior de un neumático, la carga aerodinámica o la energía de la batería no se pueden sentir con el cuerpo.

La telemetría resuelve las tres. **No opina**: dice exactamente qué pasó.

## Qué hace un ingeniero con ella

En un equipo hay varios ingenieros que viven de los datos. Lo verás en detalle en la semana 18, pero de momento:

- El **ingeniero de pista** (*race engineer*) habla con el piloto y decide el reglaje del coche en el fin de semana.
- El **ingeniero de rendimiento** o **de telemetría** (*performance engineer*, *data engineer*) analiza los datos vuelta a vuelta y le dice al ingeniero de pista dónde se gana o se pierde tiempo.
- Los **aerodinamicistas**, los **ingenieros de vehículo** o los de **estrategia** usan los mismos datos para sus áreas.

Todos convierten los datos en **decisiones** de dos tipos:

1. **Consejos al piloto**: *"en la curva 3 estás frenando 30 metros antes que en tu mejor vuelta"*.
2. **Cambios en el coche**: *"el coche subvira en las curvas lentas: ablandemos la barra delantera"*.

En este curso harás las dos cosas. La primera, entrenando al **piloto alumno**: una IA que conduce el LC26 con fallos escondidos que tú tienes que descubrir y corregir. La segunda, con los ingenieros de **aerodinámica** y de **mecánica** del laboratorio.

## El método de trabajo

Todos los ingenieros siguen el mismo ciclo, que vas a repetir cientos de veces:

${FIG_CICLO}

1. **Comparar.** Una vuelta sola dice muy poco. ¿Es 1:35 rápido o lento? Depende. Lo útil es **ponerla al lado de otra**: la mejor vuelta del piloto, la de su compañero, la de la temporada pasada. En este curso: azul = referencia (**A**), naranja = la vuelta que estudias (**B**).
2. **Encontrar dónde se pierde.** No en "toda la vuelta": en sitios concretos. Para eso está el **delta de tiempo** (semana 2).
3. **Entender por qué.** ¿Frena antes? ¿Pasa más lento por la curva? ¿Acelera tarde? Es el trabajo de las semanas 4 a 8.
4. **Decidir.** Una orden clara al piloto o un cambio en el coche.
5. **Comprobar.** Otra vuelta y vuelta al paso 1. Una decisión que no se comprueba es una opinión.

> Fíjate en que el paso 1 ya es comparar. Si alguna vez te encuentras mirando una vuelta sola, pregúntate: ¿contra qué la comparo?

## Nuestro laboratorio

Todo lo que harás aquí es real en el sentido que importa:

- **El coche**: el LC26, un monoplaza del estilo de la Fórmula 1 de 2026, con motor híbrido, aerodinámica activa y neumáticos que se calientan y se gastan.
- **La física**: se simula **500 veces por segundo**, con modelos de neumático, suspensión, aerodinámica y motor como los que usan los simuladores profesionales.
- **La telemetría**: se graba igual que en un coche real, **50 veces por segundo**, con 38 canales.
- **El circuito**: **RISE Motordrome**, en su versión corta: **5,34 km** y **14 curvas**. Tiene de todo: rectas de más de 300 km/h, horquillas a 60 km/h y curvas rápidas a 250 km/h.

Las herramientas, cada una en su pestaña:

| Herramienta | Para qué |
|---|---|
| **Piloto alumno** | Casos para entrenar a la IA como ingeniero de pista |
| **Telemetría** | Tus sesiones y vueltas, con el visor para compararlas |
| **Túnel de viento** | Un túnel 2D para entender cómo funciona un alerón |
| **Ingeniero aero** | Cambiar alerones y alturas del LC26 y probarlo en pista |
| **Ingeniero de mecánica** y **Estrategia** | Reglaje mecánico, tandas largas y estrategia de carrera |

<div class="example">

**La vuelta de referencia en números.** La vuelta limpia del LC26 en RISE (la línea azul de todos los casos) dura **1:34.666**. En ella el coche llega a **314 km/h**, baja a **61 km/h** en la curva más lenta, frena con hasta **4 g** de deceleración y gira con hasta **3,3 g** de aceleración lateral. Un coche de calle normal no pasa de 1 g en ninguna de las dos.

</div>

## Qué vas a aprender en este curso

19 semanas, de menos a más:

1. **Leer la telemetría** (semanas 1-3): canales, trazas, la física del agarre.
2. **Entrenar a un piloto** (semanas 4-8): frenada, paso por curva, salida, análisis de vuelta.
3. **Entender el coche** (semanas 9-13): neumáticos, balance, mecánica, motor y energía.
4. **Aerodinámica** (semanas 14-16): del perfil en el túnel al coche en pista.
5. **Estrategia y equipo** (semanas 17-18): carreras, paradas y cómo trabaja un equipo por dentro.
6. **Examen** (semana 19).
`,
      video: {
        query: "F1 race engineer data telemetry explained",
        why: "Vas a ver a ingenieros de verdad trabajando con telemetría en el muro y en el garaje. Es lo que vas a hacer tú en este curso, a escala.",
        watch: [
          "Cuántas pantallas mira un ingeniero y qué hay en ellas (casi siempre: velocidad contra distancia y dos vueltas superpuestas).",
          "Cómo habla el ingeniero con el piloto: mensajes cortos y concretos.",
          "La diferencia entre el ingeniero de pista y el de rendimiento.",
        ],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1** y pulsa **Empezar el caso**. Tarda unos 20 segundos: la IA da una vuelta de referencia y otra con sus fallos.",
          "No le des órdenes todavía. Baja hasta el visor y mira solo la línea **azul** (A): es la vuelta de referencia.",
          "Pasa el ratón por la gráfica de **Velocidad** y mira cómo se mueve el punto blanco por el mapa. Recorre la vuelta entera, de la salida a la meta.",
          "Encuentra la velocidad más alta y la más baja de la vuelta, y en qué metro está cada una.",
          "Mira la tabla de intentos: apunta el tiempo de A y de B.",
        ],
      },
      checks: [
        { q: "¿Cuál es la velocidad máxima de la vuelta de referencia (A)?", kind: "number", answer: 314, tol: 3, unit: "km/h", hint: "Es el pico más alto de la gráfica de velocidad, al final de la recta más larga.", why: "313,8 km/h, al final de la recta que va de la salida de la T3 a la frenada de la T4, hacia los 2130 m." },
        { q: "¿En qué metro de la vuelta llega a esa velocidad máxima?", kind: "number", answer: 2130, tol: 40, unit: "m", why: "Hacia los 2130 m, justo antes de la frenada más fuerte de la vuelta (la de la T4, a 2194 m)." },
        { q: "¿Cuál es la velocidad mínima de la vuelta?", kind: "number", answer: 61, tol: 3, unit: "km/h", why: "60,5 km/h, en la horquilla de la T3. Es la curva más lenta del circuito." },
        { q: "¿Cuánto más lenta es la vuelta B que la A?", kind: "number", answer: 0.452, tol: 0.01, unit: "s", hint: "Resta los dos tiempos de la tabla de intentos.", why: "1:35.118 − 1:34.666 = 0,452 s. Durante las próximas semanas aprenderás a encontrar exactamente dónde se pierde ese tiempo." },
      ],
      quiz: [
        { q: "¿Qué es lo primero que hace un ingeniero con una vuelta?", options: ["Cambiar el reglaje", "Compararla con otra", "Mirar solo el tiempo final", "Preguntar al piloto"], answer: 1, why: "Una vuelta sola dice muy poco. Comparada con otra muestra dónde y por qué se pierde tiempo." },
        { q: "¿Por qué no basta con lo que cuenta el piloto?", options: ["Porque miente", "Por memoria, percepción y lo que no se puede sentir", "Porque no sabe de coches", "Sí basta"], answer: 1, why: "Son los tres límites: no recuerda cada metro, lo que cree que hace no siempre coincide, y hay cosas (temperaturas, energía) que no siente." },
        { q: "¿Cuántas veces por segundo graba la telemetría del laboratorio?", options: ["1", "10", "50", "500"], answer: 2, why: "50 veces por segundo. La física se simula a 500, pero la telemetría se graba a 50, como en muchos coches reales." },
        { q: "¿Qué dos tipos de decisión salen de la telemetría?", options: ["Precio y patrocinio", "Consejos al piloto y cambios en el coche", "Neumáticos y gasolina", "Ninguna"], answer: 1, why: "Todo el trabajo del ingeniero acaba en una de las dos." },
        { q: "¿Qué paso del método viene después de «encontrar dónde se pierde»?", options: ["Comparar", "Entender por qué", "Comprobar", "Decidir"], answer: 1, why: "Comparar, dónde, por qué, decidir, comprobar." },
      ],
      cards: [
        { front: "¿Qué significa «telemetría»?", back: "Medir a distancia. En motorsport: los datos que graban los sensores del coche." },
        { front: "Los 5 pasos del método del ingeniero", back: "Comparar → dónde se pierde → por qué → decidir → comprobar." },
        { front: "En el visor del curso, ¿qué color es la referencia?", back: "Azul = A (referencia). Naranja = B (la vuelta que estudias)." },
        { front: "Tres límites del piloto que la telemetría resuelve", back: "Memoria, percepción y lo que no se puede sentir (temperaturas, energía, carga)." },
        { front: "Vuelta de referencia del LC26 en RISE", back: "1:34.666 · 314 km/h de punta · 61 km/h mínimo (T3) · hasta 4 g frenando y 3,3 g en curva." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w01-s2",
      title: "Canales, unidades y los ejes del coche",
      concept: `
Cada cosa que mide un sensor se guarda en un **canal**: una lista de números, uno por cada instante. "Velocidad" es un canal, "freno" es otro, "temperatura del neumático delantero izquierdo" es otro. Nuestra telemetría tiene **38 canales**. Hoy aprendes a leerlos.

## Los ejes del coche

Antes de los canales, hay que saber hacia dónde apunta cada cosa. Todos los ingenieros usan los mismos ejes:

${FIG_EJES}

- **x (longitudinal)**: hacia delante. La **aceleración longitudinal** (*ax*) es positiva al acelerar y negativa al frenar.
- **y (lateral)**: hacia un lado. En nuestra telemetría, la **aceleración lateral** (*ay*) es positiva cuando el coche gira hacia la **derecha**.
- **z (vertical)**: hacia arriba. La carga aerodinámica empuja en este eje, hacia abajo.
- **Guiñada** (*yaw*): girar sobre el eje vertical, como una peonza. La **velocidad de guiñada** (*yaw rate*) dice cuántos grados por segundo gira el coche.

Las ruedas se nombran siempre igual: **FL** (*front left*, delante izquierda), **FR** (delante derecha), **RL** (detrás izquierda) y **RR** (detrás derecha).

## La aceleración en g

La aceleración se mide en **g**: múltiplos de la gravedad, $g = 9{,}81\\ \\text{m/s}^2$. 1 g es lo que sientes de pie: tu propio peso. 4 g de frenada significa que el cuerpo del piloto es empujado hacia delante con **cuatro veces su peso**. Un piloto de 70 kg siente que lo empujan con 280 kg contra el cinturón.

La relación entre aceleración y velocidad:

$$a = \\frac{\\Delta v}{\\Delta t}$$

Si un coche pasa de 300 a 100 km/h (de 83,3 a 27,8 m/s) en 1,6 s:

$$a = \\frac{27{,}8 - 83{,}3}{1{,}6} = -34{,}7\\ \\text{m/s}^2 = -3{,}5\\ g$$

## Los canales de nuestra telemetría

Los agrupamos en familias. No hace falta memorizarlos: el visor los enseña en tres grupos (**Pilotaje**, **Neumáticos**, **Balance y aero**).

**Lo que hace el piloto (entradas):**

| Canal | Unidad | Qué es |
|---|---|---|
| throttle | 0 a 1 (0 a 100 %) | Cuánto pisa el acelerador |
| brake | 0 a 1 (0 a 100 %) | Cuánto pisa el freno. **Progresivo**: no es solo "sí o no" |
| steer | −1 a 1 | Ángulo del volante sobre el máximo. + = derecha |
| gear | −1 a 8 | Marcha (−1 marcha atrás, 0 punto muerto) |

**Lo que hace el coche (respuestas):**

| Canal | Unidad | Qué es |
|---|---|---|
| speed | km/h | Velocidad |
| rpm | rpm | Revoluciones del motor |
| ax, ay | g | Aceleraciones longitudinal y lateral |
| yawRate | °/s | Velocidad de guiñada |

**Los neumáticos y los frenos (una por rueda: FL, FR, RL, RR):**

| Canal | Unidad | Qué es |
|---|---|---|
| slipAngle | ° | Ángulo de deriva (semana 9) |
| slipRatio | — | Cuánto patina o bloquea (semana 9) |
| tyreLoad | N | Carga vertical sobre la rueda |
| tyreTemp | °C | Temperatura del neumático |
| brakeTemp | °C | Temperatura del disco de freno |

**El conjunto:**

| Canal | Unidad | Qué es |
|---|---|---|
| understeer, oversteer | 0 a 100 | Cuánto subvira o sobrevira (semana 11) |
| downforce, drag | N | Carga y resistencia aerodinámica |
| x, z | m | Posición en el circuito (para el mapa) |
| lapDist | m | Distancia recorrida en la vuelta |
| t | ms | Tiempo de vuelta |

## Entradas y respuestas: la idea más importante de hoy

Fíjate en la diferencia entre los dos primeros grupos:

- **Entradas**: lo que el piloto **pide** (acelerador, freno, volante).
- **Respuestas**: lo que el coche **hace** (velocidad, aceleraciones, guiñada).

Un buen análisis siempre compara las dos. Si el piloto gira mucho el volante (entrada) pero el coche gira poco (respuesta), el coche no obedece: es **subviraje**. Si el piloto pisa el freno al 100 % pero la deceleración es pequeña, las ruedas se están bloqueando. Toda la ingeniería de pista vive en esa diferencia.

<div class="example">

**Un ejemplo con números del LC26.** En la frenada de la T4 (a 2194 m), el piloto pisa el freno hasta el **86 %** (entrada) y el coche decelera a **4,07 g** (respuesta). En la de la T3 (a 1202 m) pisa solo hasta el **61 %** y decelera a **2,96 g**. ¿Por qué frena menos en la T3? Porque llega a menos velocidad (250 frente a 307 km/h) y con menos carga aerodinámica: si pisara más, bloquearía. Lo entenderás del todo en la semana 3.

</div>

## Unidades: cuidado con las trampas

- La velocidad en km/h para leer, pero en **m/s** para calcular. Divide entre 3,6: 300 km/h = 83,3 m/s.
- El freno y el acelerador de 0 a 1 en los datos, pero el visor los enseña en %.
- La carga en **newtons** (N). 1 kg pesa 9,81 N; para pasar de N a kg, divide entre 9,81. Una carga aerodinámica de 18 600 N son unos 1900 kg.
`,
      video: {
        query: "F1 car sensors telemetry channels explained",
        why: "Para ver dónde van físicamente los sensores en un coche real y qué miden.",
        watch: ["Dónde está el sensor de velocidad (en las ruedas) y el de aceleraciones (cerca del centro de gravedad).", "Qué sensores miden la temperatura de los neumáticos (cámaras infrarrojas que miran la goma).", "Cuántos datos genera un coche en un fin de semana."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1** (si ya lo empezaste, verás tus vueltas; si no, pulsa **Empezar el caso**).",
          "En el visor, grupo **Pilotaje**: mira la vuelta azul (A) en **Freno**, **Aceleración longitudinal** y **Aceleración lateral**.",
          "Busca la frenada más fuerte de la vuelta: el pico de freno más alto y el valle más hondo de la aceleración longitudinal.",
          "Busca la curva con más aceleración lateral. Usa el mapa para ver qué curva es y hacia qué lado gira.",
          "Pulsa el grupo **Neumáticos** y luego **Balance y aero** solo para ver qué hay. Esos canales los estudiarás más adelante.",
        ],
      },
      checks: [
        { q: "¿Cuál es el pico de freno más alto de la vuelta A?", kind: "number", answer: 86, tol: 2, unit: "%", why: "86 %, en la frenada de la T4 (hacia 2194 m), que viene de 307 km/h." },
        { q: "¿Cuál es la deceleración máxima de la vuelta A? (el valor más negativo de la aceleración longitudinal)", kind: "number", answer: -4.07, tol: 0.1, unit: "g", why: "−4,07 g en la misma frenada de la T4. El piloto siente cuatro veces su peso empujándolo hacia delante." },
        { q: "¿Cuál es la aceleración lateral máxima, en valor absoluto?", kind: "number", answer: 3.35, tol: 0.1, unit: "g", why: "3,35 g. Más de tres veces la gravedad, de lado: el cuello del piloto aguanta su cabeza y su casco como si pesaran más de 20 kg." },
        { q: "¿Cuál es la aceleración longitudinal máxima positiva (acelerando)?", kind: "number", answer: 1.77, tol: 0.1, unit: "g", hint: "Busca el valor más alto de la gráfica de aceleración longitudinal, a la salida de una curva lenta.", why: "1,77 g. Frenando llega a −4 g pero acelerando solo a 1,8 g: el motor no puede empujar tanto como frenan los frenos (lo verás en la semana 3)." },
        { q: "En el gráfico de aceleración lateral, un valor positivo significa que el coche gira...", kind: "choice", options: ["Hacia la izquierda", "Hacia la derecha", "Hacia arriba", "No gira"], answer: 1, why: "En nuestra telemetría, ay > 0 = curva a derecha. Compruébalo en el mapa con una curva cualquiera." },
      ],
      quiz: [
        { q: "¿Qué es un canal de telemetría?", options: ["Un vídeo", "Una lista de valores de un sensor, uno por instante", "La radio del piloto", "Un tipo de neumático"], answer: 1, why: "Cada sensor (o cálculo) da un canal." },
        { q: "4 g de frenada a un piloto de 70 kg es como si lo empujaran con...", options: ["70 kg", "140 kg", "280 kg", "4 kg"], answer: 2, why: "4 × 70 = 280 kg." },
        { q: "300 km/h en m/s son...", options: ["30 m/s", "83,3 m/s", "108 m/s", "300 m/s"], answer: 1, why: "300 / 3,6 = 83,3 m/s." },
        { q: "Mucho volante y el coche gira poco. Comparando entrada y respuesta, ¿qué pasa?", options: ["Sobreviraje", "Subviraje", "Bloqueo", "Todo bien"], answer: 1, why: "El coche no obedece al volante: el morro no agarra." },
        { q: "¿Qué rueda es la RL?", options: ["Delante izquierda", "Detrás izquierda", "Delante derecha", "Detrás derecha"], answer: 1, why: "R = rear (detrás), L = left (izquierda)." },
      ],
      cards: [
        { front: "Signo de ax y de ay en nuestra telemetría", back: "ax > 0 acelerando, < 0 frenando. ay > 0 = girando a la derecha." },
        { front: "¿Qué es 1 g?", back: "La aceleración de la gravedad, 9,81 m/s². Lo que pesas de pie." },
        { front: "De km/h a m/s", back: "Divide entre 3,6. 300 km/h = 83,3 m/s." },
        { front: "Entradas frente a respuestas", back: "Entradas: lo que pide el piloto (gas, freno, volante). Respuestas: lo que hace el coche (velocidad, g, guiñada). El análisis vive en la diferencia." },
        { front: "Frenada máxima y curva máxima del LC26 en RISE", back: "−4,07 g en la T4 y 3,35 g de aceleración lateral." },
        { front: "De newtons a kilos", back: "Divide entre 9,81. 18 600 N ≈ 1900 kg." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w01-s3",
      title: "Frecuencia de muestreo y Nyquist",
      concept: `
Un sensor no mide "todo el rato": mide **a intervalos**. Cada medida es una **muestra**. Cuántas muestras por segundo toma es la **frecuencia de muestreo**, en hercios (Hz). Hoy entiendes por qué ese número importa tanto, y aprendes uno de los teoremas más útiles de la ingeniería de datos.

## Muestrear

${FIG_MUESTREO}

Si un sensor muestrea a $f_s$ hercios, entre dos muestras pasan:

$$\\Delta t = \\frac{1}{f_s}$$

Nuestra telemetría muestrea a **50 Hz**: una muestra cada $\\Delta t = 1/50 = 0{,}02$ s, es decir, cada **20 milisegundos**.

¿Es mucho o poco? Depende de lo rápido que cambie lo que mides. A 300 km/h (83,3 m/s), entre dos muestras el coche recorre:

$$\\Delta x = v \\cdot \\Delta t = 83{,}3 \\times 0{,}02 = 1{,}67\\ \\text{m}$$

Es decir, a 50 Hz "vemos" la posición del coche cada 1,7 metros en la recta más rápida. Para saber dónde frena un piloto, es más que suficiente: los errores de frenada que vas a buscar son de 10, 20 o 30 metros.

## Cuántas muestras tiene una vuelta

Una vuelta de 94,666 s a 50 Hz tiene:

$$N = 94{,}666 \\times 50 + 1 \\approx 4734\\ \\text{muestras}$$

por canal. Con 38 canales, son unos 180 000 números por vuelta. En un coche de F1 real, con cientos de canales y algunos a 1000 Hz o más, una vuelta genera millones de números.

## El teorema de Nyquist

Esta es la pregunta clave: **¿qué es lo más rápido que puedo ver con una frecuencia de muestreo dada?**

La respuesta la dio Harry Nyquist en 1928 (y Claude Shannon la demostró en 1949):

> Para poder reconstruir una señal, hay que muestrearla **al menos al doble** de su frecuencia más alta.

$$f_s \\ge 2 \\cdot f_{\\max} \\qquad\\Longleftrightarrow\\qquad f_{\\max} \\le \\frac{f_s}{2} = f_{\\text{Nyquist}}$$

La mitad de la frecuencia de muestreo se llama **frecuencia de Nyquist**. Con nuestros 50 Hz, la frecuencia de Nyquist es **25 Hz**: podemos ver cualquier cosa que oscile hasta 25 veces por segundo. Lo que vaya más rápido, **no lo vemos bien**.

### ¿Qué pasa si no se cumple? El aliasing

Si muestreas una señal demasiado rápida, no solo la pierdes: **aparece una señal falsa**, más lenta, que no existe. Es el **aliasing**.

Lo has visto en vídeos: las ruedas de un coche que parecen girar hacia atrás. La cámara graba a 25 o 30 fotos por segundo, la rueda gira más rápido, y la imagen "muestreada" parece una rueda lenta girando al revés. Es exactamente el mismo fenómeno.

## Qué cosas pasan a qué frecuencia en un coche

| Fenómeno | Frecuencia típica | ¿Lo vemos a 50 Hz? |
|---|---|---|
| Frenar, acelerar, girar (lo que hace el piloto) | 0,1 a 2 Hz | Sí, de sobra |
| Movimientos del chasis sobre la suspensión | 1 a 3 Hz | Sí |
| Rebote de las ruedas sobre la suspensión | 10 a 20 Hz | Justo |
| Porpoising (rebote aerodinámico) | 4 a 8 Hz | Sí |
| Vibraciones de los pianos | 20 a 60 Hz | No |
| Vibraciones del motor (a 12 000 rpm) | 200 Hz o más | No |

Por eso los equipos muestrean cada sensor a su frecuencia: los de suspensión a 200-1000 Hz, los del motor a 1000 Hz o más, y la temperatura del agua a 1 Hz (no cambia rápido). Muestrear todo a la máxima frecuencia sería desperdiciar espacio y radio.

## Nuestra telemetría, por dentro

Un detalle que conviene saber: el simulador calcula la física a **500 Hz**, pero el registrador toma una foto en cada fotograma de la pantalla (unos 60 por segundo) y después **remuestrea** todo a una rejilla exacta de 50 Hz. Para lo que haremos en el curso (pilotaje, balance, aerodinámica, estrategia) es perfecto.

<div class="example">

**Cuenta rápida: ¿cuánto se equivoca un punto de frenada?** Si el piloto pisa el freno justo entre dos muestras, el error máximo es media muestra: $0{,}01$ s. A 300 km/h son $83{,}3 \\times 0{,}01 = 0{,}83$ m. Comparado con un error de frenada de 30 m, es despreciable.

</div>
`,
      video: {
        query: "Nyquist theorem aliasing explained wagon wheel effect",
        why: "El aliasing se entiende mucho mejor viéndolo. Busca un vídeo que enseñe el efecto de la rueda que gira hacia atrás.",
        watch: ["Por qué una rueda parece girar hacia atrás en vídeo.", "Qué pasa con una señal cuando se muestrea por debajo del doble de su frecuencia.", "Qué es un filtro anti-aliasing (se pone antes del sensor para quitar lo que va demasiado rápido)."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1**. En el visor, **arrastra el ratón** sobre la gráfica de velocidad en una zona pequeña (unos 50 m) para hacer zoom. Haz doble clic para volver.",
          "Haz zoom en la recta más rápida (hacia 2100 m) y en la curva más lenta (hacia 1300 m). Fíjate en cuánto se mueve la velocidad entre un punto y el siguiente.",
          "Haz zoom fuerte en la gráfica de **Marcha** en una zona de cambios. ¿Ves los escalones?",
          "Calcula con la fórmula $\\Delta x = v \\cdot \\Delta t$ cuántos metros hay entre muestras a la velocidad máxima y a la mínima.",
        ],
      },
      checks: [
        { q: "La vuelta A dura 94,666 s y se graba a 50 Hz. ¿Cuántas muestras tiene cada canal? (redondea)", kind: "number", answer: 4734, tol: 3, unit: "muestras", why: "94,666 × 50 = 4733,3, más la muestra del instante 0: 4734." },
        { q: "A la velocidad máxima de la vuelta (314 km/h), ¿cuántos metros recorre el coche entre dos muestras?", kind: "number", answer: 1.74, tol: 0.05, unit: "m", hint: "Pasa a m/s (divide entre 3,6) y multiplica por 0,02 s.", why: "314 / 3,6 = 87,2 m/s; × 0,02 = 1,74 m." },
        { q: "Y a la velocidad mínima (61 km/h)?", kind: "number", answer: 0.34, tol: 0.03, unit: "m", why: "61 / 3,6 = 16,9 m/s; × 0,02 = 0,34 m. En las curvas lentas la telemetría es todavía más precisa en distancia." },
        { q: "¿Cuál es la frecuencia de Nyquist de nuestra telemetría?", kind: "number", answer: 25, tol: 0, unit: "Hz", why: "La mitad de 50 Hz. Lo que oscile más rápido de 25 veces por segundo no se ve bien." },
        { q: "¿Podríamos estudiar las vibraciones del motor a 12 000 rpm con esta telemetría?", kind: "choice", options: ["Sí", "No: 12 000 rpm son 200 Hz, muy por encima de 25 Hz"], answer: 1, why: "12 000 rpm / 60 = 200 vueltas por segundo. Haría falta muestrear a más de 400 Hz." },
      ],
      quiz: [
        { q: "¿Cuánto tiempo pasa entre muestras a 50 Hz?", options: ["0,5 s", "0,05 s", "0,02 s", "0,002 s"], answer: 2, why: "1/50 = 0,02 s = 20 ms." },
        { q: "Según Nyquist, para ver una señal de 10 Hz hay que muestrear al menos a...", options: ["5 Hz", "10 Hz", "20 Hz", "100 Hz"], answer: 2, why: "Al doble de la frecuencia más alta." },
        { q: "¿Qué es el aliasing?", options: ["Un tipo de sensor", "Una señal falsa que aparece al muestrear demasiado despacio", "Un filtro", "Un error del piloto"], answer: 1, why: "Como la rueda que parece girar hacia atrás en un vídeo." },
        { q: "¿Por qué no se muestrea todo a 1000 Hz?", options: ["Está prohibido", "Porque cada fenómeno necesita su frecuencia y lo demás es desperdiciar espacio", "Porque los sensores no pueden", "Sí se hace"], answer: 1, why: "La temperatura del agua no necesita 1000 Hz; la suspensión sí necesita mucho más de 1 Hz." },
      ],
      cards: [
        { front: "Teorema de Nyquist", back: "Hay que muestrear al menos al doble de la frecuencia más alta: f_s ≥ 2·f_max." },
        { front: "Frecuencia de Nyquist de nuestra telemetría", back: "25 Hz (la mitad de 50 Hz)." },
        { front: "Aliasing", back: "Una señal falsa, más lenta, que aparece al muestrear por debajo de Nyquist. Ej.: ruedas que parecen girar hacia atrás en vídeo." },
        { front: "Distancia entre muestras a 300 km/h y 50 Hz", back: "83,3 m/s × 0,02 s ≈ 1,7 m." },
        { front: "¿A cuánto se calcula la física en el laboratorio y a cuánto se graba?", back: "Física a 500 Hz; telemetría remuestreada a 50 Hz." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w01-s4",
      title: "Distancia frente a tiempo",
      concept: `
Todas las gráficas del visor tienen en el eje horizontal la **distancia recorrida** en la vuelta, en metros. No el tiempo. Parece un detalle, pero es una de las decisiones más importantes del análisis de datos en motorsport. Hoy entiendes por qué.

## El problema del tiempo

Imagina dos vueltas del mismo coche. La B es 0,5 s más lenta. Si dibujas la velocidad de las dos **contra el tiempo**:

- En el segundo 18, la vuelta A está frenando para la T3.
- En el segundo 18, la vuelta B todavía va por la recta, porque llega más tarde.

Comparar "el segundo 18 de A" con "el segundo 18 de B" es comparar **dos sitios distintos del circuito**. Y cuanto más avanza la vuelta, más se separan. Al final de la vuelta, B va medio segundo por detrás: a 300 km/h son ¡40 metros!

## La solución: la distancia

Si dibujas las dos vueltas **contra la distancia**, cada punto del eje horizontal es **el mismo sitio del circuito** para las dos. En el metro 1202 las dos vueltas están en el mismo punto exacto de la pista. Ahora sí puedes comparar: ¿a qué velocidad pasa cada una por aquí? ¿Frenan las dos?

${FIG_DIST}

## Cómo se mide la distancia

El canal **lapDist** dice cuántos metros lleva el coche desde la línea de meta, medidos sobre la **línea central** de la pista. Se calcula integrando la velocidad:

$$d(t) = \\int_0^t v(\\tau)\\, d\\tau \\;\\approx\\; \\sum_i v_i \\cdot \\Delta t$$

En un coche real hay un problema: si el piloto hace una trazada más abierta o más cerrada, recorre más o menos metros, y las ruedas patinan un poco. Por eso la distancia de cada vuelta sale ligeramente distinta y los equipos la **corrigen** con balizas en la pista o con el GPS. En nuestro simulador la distancia se mide sobre la línea central, así que siempre cuadra.

## Remuestrear por distancia

Para comparar dos vueltas, el visor hace una operación clave: **remuestrear por distancia**. Crea una rejilla común (un punto cada 2 m: 0, 2, 4, 6... hasta el final de la vuelta) y, para cada vuelta, calcula el valor de cada canal en esos puntos **interpolando** entre las muestras más cercanas.

La interpolación lineal entre dos muestras $(d_1, y_1)$ y $(d_2, y_2)$:

$$y(d) = y_1 + (y_2 - y_1) \\cdot \\frac{d - d_1}{d_2 - d_1}$$

Así, aunque cada vuelta se grabó cada 20 ms (y por tanto en distancias distintas), las dos quedan en los mismos puntos y se pueden superponer y restar.

## El tiempo no desaparece: se convierte en delta

¿Y el tiempo? Sigue ahí, como un canal más (**t**). En cada punto de distancia sabes cuánto tiempo llevaba cada vuelta. Si restas:

$$\\Delta t(d) = t_B(d) - t_A(d)$$

obtienes el **delta de tiempo**: cuánto tiempo le lleva B a A en ese punto del circuito. Es la gráfica más importante del análisis de vueltas, y la estudiarás a fondo la semana que viene.

## Distancia y tiempo, cada uno para lo suyo

| Contra la distancia | Contra el tiempo |
|---|---|
| Comparar vueltas (dónde frena, a qué velocidad pasa) | Ver cuánto dura algo (una frenada, un cambio de marcha) |
| Todo el análisis de pilotaje | Fenómenos rápidos (vibraciones, suspensión) |
| El 95 % de lo que harás | Casos concretos |

<div class="example">

**Una cuenta para fijar la idea.** El piloto B del Caso 1 pierde 0,452 s en la vuelta. Si dibujaras las dos vueltas contra el tiempo, en la meta la vuelta B estaría 0,452 s "retrasada". A la velocidad de la línea de meta (unos 270 km/h = 75 m/s), eso son $75 \\times 0{,}452 = 34$ m de desfase. Imposible comparar nada.

</div>
`,
      video: {
        query: "motorsport data analysis distance vs time overlay laps",
        why: "Busca algún vídeo de análisis de datos (MoTeC, Pi Toolbox, Atlas o simuladores como iRacing) donde superpongan dos vueltas.",
        watch: ["Que el eje horizontal sea la distancia (en metros o en % de vuelta).", "Cómo usan el cursor para recorrer las dos vueltas a la vez.", "La gráfica del delta (time variance) debajo o encima de la velocidad."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1**. Ahora sí, mira las dos líneas: **azul (A)** y **naranja (B)**.",
          "Recorre la vuelta con el ratón por la gráfica de velocidad. Busca los sitios donde las dos líneas **se separan**.",
          "En esos sitios, mira también **Freno**: ¿empieza B a frenar en el mismo metro que A?",
          "Mira la primera gráfica, **Delta B − A**: ¿dónde sube?",
        ],
      },
      checks: [
        { q: "¿En qué metro empieza a frenar la vuelta A para la T3? (cuando el freno empieza a subir)", kind: "number", answer: 1202, tol: 8, unit: "m", why: "Hacia 1202 m, a 250 km/h." },
        { q: "¿Y la vuelta B para la misma curva?", kind: "number", answer: 1168, tol: 8, unit: "m", why: "Hacia 1168 m: unos 34 m antes que la referencia." },
        { q: "¿Cuántos segundos de vuelta lleva A cuando empieza esa frenada? (mira el tiempo en el cursor o estima)", kind: "number", answer: 18.0, tol: 0.5, unit: "s", hint: "La vuelta A va de media a unos 56 m/s; o usa la velocidad de la recta.", why: "Unos 18,0 s. A esa altura de la vuelta B ya va algo por detrás: por eso hay que comparar por distancia." },
        { q: "Al final de la vuelta, B va 0,452 s por detrás. A unos 270 km/h, ¿cuántos metros de desfase serían si comparases contra el tiempo?", kind: "number", answer: 34, tol: 3, unit: "m", why: "270 / 3,6 = 75 m/s; × 0,452 = 34 m." },
      ],
      quiz: [
        { q: "¿Por qué se comparan vueltas contra la distancia?", options: ["Porque es más bonito", "Porque cada punto del eje es el mismo sitio del circuito para las dos vueltas", "Porque el tiempo no se graba", "Por el reglamento"], answer: 1, why: "Contra el tiempo, las vueltas se van desfasando." },
        { q: "¿Qué es remuestrear por distancia?", options: ["Grabar más rápido", "Poner las dos vueltas en una rejilla común de metros, interpolando", "Borrar muestras", "Cambiar de circuito"], answer: 1, why: "Así se pueden superponer y restar." },
        { q: "¿Qué es el delta de tiempo?", options: ["La diferencia de velocidad", "t_B − t_A en cada punto de distancia", "El tiempo total", "La diferencia de marcha"], answer: 1, why: "Cuánto tiempo le lleva B a A en ese punto del circuito." },
        { q: "¿Cuándo es mejor mirar contra el tiempo?", options: ["Para comparar frenadas", "Para fenómenos rápidos o cuánto dura algo", "Nunca", "Siempre"], answer: 1, why: "Por ejemplo, la duración de una frenada o vibraciones de la suspensión." },
      ],
      cards: [
        { front: "¿Por qué el eje de las gráficas es la distancia?", back: "Para que cada punto sea el mismo sitio del circuito en las dos vueltas. Contra el tiempo se desfasan." },
        { front: "Delta de tiempo", back: "Δt(d) = t_B(d) − t_A(d): cuánto tiempo le lleva B a A en cada punto de la vuelta." },
        { front: "Interpolación lineal", back: "y(d) = y₁ + (y₂ − y₁)·(d − d₁)/(d₂ − d₁)" },
        { front: "Punto de frenada de la T3: referencia y Caso 1", back: "A: 1202 m. B (Caso 1): 1168 m, unos 34 m antes." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w01-s5",
      title: "Tu primera lectura de una vuelta",
      concept: `
Hoy juntas todo lo de la semana y haces tu **primera lectura completa** de una vuelta, como haría un ingeniero de rendimiento en su primer día. Todavía no vas a corregir al piloto (eso empieza en la semana 4): vas a **describir** con precisión qué pasa.

## El mapa del circuito

Lo primero que memoriza un ingeniero es el circuito: dónde están las rectas, las curvas, las frenadas. RISE (versión corta) tiene **5,34 km** y estas zonas:

| Tramo | Distancia | Qué pasa |
|---|---|---|
| T1 | ~5015 → 516 m (cruza la meta) | Curva rápida tras la meta |
| T2 | 516 → 930 m | Frenada a ~682 m, curva media (~134 km/h) |
| T3 | 930 → 1344 m | Frenada a ~1202 m, **horquilla de 61 km/h** (la más lenta) |
| T4 | 1344 → 2425 m | **Recta larga** (314 km/h) y frenada más fuerte, a ~2194 m (84 km/h) |
| T5 | 2425 → 2790 m | **Curva rápida** a ~225-250 km/h |
| T6-7 | 2790 → 3480 m | Frenada a ~3255 m, curva lenta (~102 km/h) |
| T8-13 | 3480 → ~4840 m | **Zona de curvas enlazadas** (147-175 km/h) |
| T14 | ~4840 → 5015 m | Frenada a ~4844 m, última curva lenta (78 km/h) |

Las curvas se cuentan en el orden en que se recorren desde la salida. Cuando el laboratorio habla de "T3" o "T6-7", se refiere a estos tramos: cada uno empieza en la frenada de su curva y acaba antes de la frenada siguiente.

## Cómo se lee una vuelta: de lo general a lo concreto

1. **El tiempo.** ¿Cuánto dura? ¿Es válida?
2. **La forma de la velocidad.** Picos (finales de recta) y valles (curvas). Cuenta cuántas rectas y cuántas curvas hay.
3. **Las proporciones.** ¿Qué parte de la vuelta va a fondo? ¿Cuánto frena? Un circuito con mucho tiempo a fondo es "de motor"; con mucha curva, "de chasis".
4. **Los extremos.** Velocidad máxima y mínima, frenada más fuerte, curva más rápida.
5. **Las curvas una a una.** Para cada valle de velocidad: dónde empieza la frenada, a qué velocidad mínima pasa, en qué marcha.

## Lo que dice la vuelta de referencia del LC26

- **Tiempo**: 1:34.666, válida.
- **Velocidad media**: $\\bar v = \\dfrac{5339\\ \\text{m}}{94{,}666\\ \\text{s}} = 56{,}4\\ \\text{m/s} = 203\\ \\text{km/h}$
- **Frenando**: el freno está pisado (más de un 2 %) un **20 %** del tiempo de vuelta.
- **A fondo**: el acelerador por encima del 90 % casi la **mitad** del tiempo (49 %). Fíjate en un detalle: casi nunca llega al 100 % exacto (solo un 8 % del tiempo por encima del 98 %). El piloto IA dosifica el gas en las rectas en vez de pisar a tope; por eso, cuando quieras saber si va "a fondo", mira si está por encima del 90 %, no del 100 %.
- **Cambios de marcha**: 56 en una vuelta.
- **Diez zonas de frenada**, de las que cuatro son fuertes (T2, T3, T4 y T14) y el resto toques suaves en la zona de curvas enlazadas.

## Qué es un buen informe de lectura

Los ingenieros escriben lo que ven de forma corta y con números. Por ejemplo, para la T3:

> *T3: frenada a 1202 m desde 250 km/h, pico de freno 61 %, deceleración máxima 2,96 g. Mínima de 61 km/h en primera a 1319 m. La más lenta de la vuelta.*

Fíjate: **dónde, cuánto, en qué marcha**. Sin opiniones. Esa es la base sobre la que después se decide.

<div class="example">

**Lectura comparada (adelanto de lo que viene).** En el Caso 1, la vuelta B pierde 0,452 s. Si comparas la T3 de las dos:

- A: frena a **1202 m** con un pico del **61 %**.
- B: frena a **1168 m** con un pico del **40 %**.
- Las dos pasan por la curva a **61 km/h**.

B frena 34 m antes y más suave, y llega a la curva igual de rápido. Es decir: frena de más. En la semana 4 aprenderás a corregirlo.

</div>

## Resumen de la semana 1

1. La telemetría son los datos del coche. El ingeniero los convierte en **decisiones**.
2. El método: **comparar → dónde → por qué → decidir → comprobar**.
3. Los **ejes**: ax (+ acelerando), ay (+ derecha), guiñada. Las ruedas: FL, FR, RL, RR.
4. **Entradas** (lo que pide el piloto) frente a **respuestas** (lo que hace el coche).
5. **50 Hz**: una muestra cada 20 ms. **Nyquist**: vemos hasta 25 Hz.
6. Se compara **contra la distancia**, y el tiempo se convierte en **delta**.
`,
      video: {
        query: "F1 onboard lap explained track guide corner by corner",
        why: "Ver una vuelta onboard comentada curva a curva te ayuda a relacionar la telemetría con lo que hace el piloto.",
        watch: ["Cuándo frena el piloto y cuándo vuelve a acelerar en cada curva.", "Cuántas marchas reduce en las curvas lentas.", "Si puedes, busca una con la telemetría en pantalla (velocidad, marcha, gas y freno)."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1**. Usa solo la vuelta **A** (azul) para hacer tu lectura.",
          "Recorre la vuelta y escribe en **Tus apuntes** una línea por cada curva lenta (T2, T3, T4 y T14), como en el ejemplo: dónde frena, pico de freno, velocidad mínima y marcha.",
          "Después, compara solo la **T3** de A y de B. Escribe una línea con la diferencia.",
          "Contesta las preguntas de abajo con lo que has medido.",
        ],
      },
      checks: [
        { q: "¿En qué metro empieza la frenada de la T4 en la vuelta A?", kind: "number", answer: 2194, tol: 8, unit: "m", why: "Hacia 2194 m, desde 307 km/h." },
        { q: "¿Cuál es la velocidad mínima de la T4?", kind: "number", answer: 84, tol: 3, unit: "km/h", why: "84 km/h, hacia 2344 m." },
        { q: "¿En qué marcha pasa el coche por la horquilla de la T3?", kind: "number", answer: 1, tol: 0, unit: "ª", why: "En primera. Es la curva más lenta, a 61 km/h." },
        { q: "¿Cuál es la velocidad mínima de la T14 (la última curva)?", kind: "number", answer: 78, tol: 3, unit: "km/h", why: "78 km/h, hacia 4995 m." },
        { q: "En la T3, ¿cuántos metros antes que A empieza a frenar B?", kind: "number", answer: 34, tol: 8, unit: "m", why: "A frena a 1202 m y B a 1168 m: 34 m antes. Es uno de los fallos del Caso 1." },
      ],
      quiz: [
        { q: "¿Cuál es la curva más lenta de RISE?", options: ["T1", "T3", "T5", "T8"], answer: 1, why: "La horquilla de la T3, a 61 km/h." },
        { q: "¿Qué tres datos lleva una buena línea de lectura de una curva?", options: ["Color, forma y nombre", "Dónde frena, cuánto, velocidad mínima y marcha", "Solo el tiempo", "La opinión del piloto"], answer: 1, why: "Dónde, cuánto, en qué marcha. Sin opiniones." },
        { q: "La velocidad media de la vuelta de referencia es de unos...", options: ["120 km/h", "203 km/h", "260 km/h", "314 km/h"], answer: 1, why: "5339 m / 94,666 s = 56,4 m/s = 203 km/h." },
        { q: "En el Caso 1, B frena 34 m antes en la T3 y pasa a la misma velocidad mínima. ¿Qué hace?", options: ["Frena de más", "Entra pasado", "Acelera tarde", "Nada"], answer: 0, why: "Pierde tiempo frenando antes de lo necesario: llega antes a la velocidad de la curva y rueda lento hasta ella." },
      ],
      cards: [
        { front: "Las 4 frenadas fuertes de RISE", back: "T2 (~682 m), T3 (~1202 m), T4 (~2194 m, la más fuerte) y T14 (~4844 m)." },
        { front: "Orden para leer una vuelta", back: "Tiempo → forma de la velocidad → proporciones (gas, freno) → extremos → curva a curva." },
        { front: "Velocidad media de la referencia en RISE", back: "203 km/h (5339 m en 94,666 s)." },
        { front: "Ejemplo de línea de lectura de la T3", back: "Frenada a 1202 m desde 250 km/h, pico 61 %, 2,96 g. Mínima 61 km/h en 1ª a 1319 m." },
      ],
    },
  ],
  test: [
    { q: "¿Qué es lo primero que hace un ingeniero con una vuelta?", options: ["Cambiar el reglaje", "Compararla con otra", "Mirar solo el tiempo", "Preguntar al piloto"], answer: 1, why: "Comparar es el paso 1." },
    { q: "En nuestra telemetría, ay > 0 significa...", options: ["Frenando", "Acelerando", "Girando a la derecha", "Girando a la izquierda"], answer: 2, why: "Aceleración lateral positiva = curva a derecha." },
    { q: "La frecuencia de muestreo de nuestra telemetría es...", options: ["5 Hz", "50 Hz", "500 Hz", "5000 Hz"], answer: 1, why: "50 Hz: una muestra cada 20 ms." },
    { q: "Con 50 Hz, ¿qué es lo más rápido que podemos ver?", options: ["50 Hz", "25 Hz", "100 Hz", "10 Hz"], answer: 1, why: "La frecuencia de Nyquist: la mitad de la de muestreo." },
    { q: "¿Qué es el aliasing?", options: ["Un sensor", "Una señal falsa por muestrear demasiado despacio", "Un tipo de curva", "Un error del piloto"], answer: 1, why: "Como las ruedas que parecen girar hacia atrás en vídeo." },
    { q: "¿Por qué se comparan vueltas contra la distancia?", options: ["Por estética", "Para que cada punto sea el mismo sitio del circuito", "Porque no hay tiempo", "Por el reglamento"], answer: 1, why: "Contra el tiempo se desfasan." },
    { q: "El delta de tiempo es...", options: ["v_B − v_A", "t_B − t_A en cada punto de distancia", "El tiempo total", "La diferencia de marchas"], answer: 1, why: "Cuánto le lleva B a A en cada punto." },
    { q: "4 g de frenada a un piloto de 70 kg equivale a un empuje de...", options: ["70 kg", "140 kg", "280 kg", "17 kg"], answer: 2, why: "4 × 70 kg." },
    { q: "Mucho volante y el coche gira poco: comparando entrada y respuesta...", options: ["Sobreviraje", "Subviraje", "Bloqueo", "Nada"], answer: 1, why: "El coche no obedece al volante." },
    { q: "¿Cuál es la curva más lenta de RISE?", options: ["T1", "T3", "T5", "T14"], answer: 1, why: "La horquilla de la T3, a 61 km/h." },
  ],
};

export default content;
