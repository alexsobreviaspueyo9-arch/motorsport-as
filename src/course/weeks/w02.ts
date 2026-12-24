import type { WeekContent } from "../types";
import { FIG_T3, FIG_DELTA_C1, FIG_GEARS } from "../figs";

const FIG_PENDIENTE = `<figure><svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<line x1="40" y1="190" x2="620" y2="190" stroke="#2a2d35"/><line x1="40" y1="20" x2="40" y2="190" stroke="#2a2d35"/>
<path d="M40,170 C120,165 160,60 260,45 L330,42 C360,42 380,150 420,165 L450,168 C500,160 560,70 620,55" fill="none" stroke="#338ced" stroke-width="2.2"/>
<line x1="95" y1="150" x2="175" y2="80" stroke="#c8f31d" stroke-width="1.5" stroke-dasharray="4 3"/><text x="70" y="70" fill="#c8f31d">sube mucho: acelera fuerte</text>
<line x1="270" y1="44" x2="330" y2="42" stroke="#9a9ca5" stroke-width="1.5" stroke-dasharray="4 3"/><text x="250" y="30" fill="#9a9ca5">plana: velocidad constante</text>
<line x1="360" y1="70" x2="405" y2="150" stroke="#e76624" stroke-width="1.5" stroke-dasharray="4 3"/><text x="410" y="110" fill="#e76624">baja muy rápido: frenada</text>
<text x="44" y="208" fill="#6d7079" font-size="11">distancia →</text><text x="8" y="30" fill="#6d7079" font-size="11">v</text>
</svg><figcaption>La pendiente de la gráfica de velocidad es la aceleración. Fíjate en que la frenada es mucho más empinada que la aceleración.</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w02-s1",
      title: "Velocidad y aceleración",
      concept: `
La gráfica de velocidad es la más importante de la telemetría: si solo pudieras mirar una, mirarías esa. Hoy aprendes a leerla de verdad, y a sacar de su **forma** cuánto acelera o frena el coche.

## La pendiente es la aceleración

La aceleración es cuánto cambia la velocidad por unidad de tiempo:

$$a = \\frac{dv}{dt} \\approx \\frac{\\Delta v}{\\Delta t}$$

En una gráfica de velocidad contra el tiempo, la aceleración es la **pendiente**: cuanto más empinada, más fuerte acelera (si sube) o frena (si baja).

${FIG_PENDIENTE}

Pero nuestras gráficas van contra la **distancia**. Ahí la pendiente no es exactamente la aceleración. La relación es:

$$a = \\frac{dv}{dt} = \\frac{dv}{dx}\\cdot\\frac{dx}{dt} = v\\,\\frac{dv}{dx}$$

Es decir: con la misma pendiente en metros, a más velocidad hay más aceleración. A 300 km/h, una bajada que parece suave en la gráfica es en realidad una frenada brutal, porque el coche recorre muchos metros por segundo. Por eso, para leer la aceleración de verdad, se mira directamente el canal **ax**, que la mide en g.

Una fórmula útil que sale de aquí, para una aceleración constante:

$$v_2^2 = v_1^2 + 2\\,a\\,\\Delta x$$

La usarás mucho en la semana 3 para calcular distancias de frenada.

## Frenar es mucho más fuerte que acelerar

Mira la gráfica de velocidad de cualquier vuelta: las bajadas son **mucho más empinadas** que las subidas. En la vuelta de referencia del LC26:

| | Máximo |
|---|---|
| Acelerando | +1,77 g |
| Frenando | −4,07 g |

¿Por qué? Porque al frenar, los **cuatro neumáticos** frenan y además la **resistencia del aire** ayuda. Al acelerar, solo empujan las **dos ruedas traseras**, el motor tiene una potencia limitada y el aire frena.

## La aceleración cae con la velocidad

Esto es lo más interesante de hoy. Mira cómo acelera el LC26 a la salida de la T3 (datos reales de la vuelta de referencia):

| Velocidad | Aceleración |
|---|---|
| 100 km/h | 1,5 g |
| 190 km/h | 1,5 g |
| 255 km/h | 0,48 g |
| 300 km/h | 0,30 g |
| 314 km/h | 0 g |

A baja velocidad, el límite es el **agarre** de las ruedas traseras: si el piloto pisa más, patinan. Por eso pisa solo un 70-80 % del gas. A alta velocidad, el límite es la **potencia**. La fuerza que puede dar un motor de potencia $P$ a velocidad $v$ es:

$$F_{\\text{motor}} = \\frac{P}{v}$$

Cuanto más rápido vas, menos fuerza tiene el motor para empujar. Y a la vez la resistencia del aire crece con el cuadrado de la velocidad:

$$F_{\\text{aire}} = \\tfrac{1}{2}\\,\\rho\\,C_d A\\,v^2$$

Cuando las dos fuerzas se igualan, el coche ya no puede acelerar más: es la **velocidad punta**. En el LC26 pasa a 314 km/h. Lo estudiarás a fondo en la semana 13.

<div class="example">

**Cuánto se tarda en cada tramo.** En la recta tras la T3, el LC26 pasa de 100 a 200 km/h en **2,2 s**, pero de 200 a 300 km/h tarda **5,2 s**. Los mismos 100 km/h más cuestan más del doble de tiempo, porque la potencia y el aire mandan.

</div>

## Leer la forma de la velocidad

Con esto ya puedes leer cualquier gráfica de velocidad:

- **Valles**: curvas. Cuanto más hondo, más lenta.
- **Bajadas empinadas antes de un valle**: frenadas. Empiezan donde la línea se rompe hacia abajo.
- **Subidas que se van aplanando**: aceleración. Al principio sube rápido (límite de agarre) y se va aplanando (límite de potencia y aire).
- **Mesetas arriba**: velocidad punta.
- **Pequeños dientes en la subida**: cambios de marcha (el empuje se corta un instante).
`,
      video: {
        query: "F1 acceleration vs braking g force explained",
        why: "Para ver con imágenes por qué un F1 frena con 4-5 g y acelera con poco más de 1 g.",
        watch: ["Las cifras de 0-100, 0-200 y 200-0 km/h de un F1.", "Por qué el aire ayuda a frenar.", "Qué limita la aceleración a baja velocidad (tracción) y a alta (potencia y aire)."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1** y mira la vuelta **A** (azul) en **Velocidad** y **Aceleración longitudinal**.",
          "Ve a la salida de la T3 (hacia 1340 m) y recorre la recta hasta la T4 (2190 m). Mira cómo cae la aceleración según sube la velocidad.",
          "Busca los instantes en que el coche pasa por 100, 200 y 300 km/h y apunta el tiempo de vuelta en cada uno (aparece en la leyenda al pasar el ratón).",
          "Compara la frenada de la T4 (2194 m) con la aceleración de antes: ¿qué pendiente es mayor?",
        ],
      },
      checks: [
        { q: "¿Qué aceleración longitudinal tiene el coche hacia los 1435 m (unos 190 km/h)?", kind: "number", answer: 1.5, tol: 0.15, unit: "g", why: "Unos 1,5 g. A esta velocidad todavía manda el agarre de las ruedas traseras." },
        { q: "¿Y hacia los 1830 m (unos 300 km/h)?", kind: "number", answer: 0.3, tol: 0.1, unit: "g", why: "Unos 0,3 g: cinco veces menos. A 300 km/h mandan la potencia y el aire." },
        { q: "¿Cuántos segundos tarda en pasar de 200 a 300 km/h en esa recta?", kind: "number", answer: 5.2, tol: 0.4, unit: "s", hint: "Busca el tiempo de vuelta cuando pasa por 200 km/h (hacia 1450 m) y por 300 km/h (hacia 1830 m).", why: "De 25,8 s a 31,0 s: unos 5,2 s. De 100 a 200 tardó solo 2,2 s." },
        { q: "¿Por qué el coche deja de acelerar a 314 km/h?", kind: "choice", options: ["Porque se acaba la recta", "Porque la fuerza del motor (P/v) se iguala con la resistencia del aire", "Porque el piloto levanta", "Porque las ruedas patinan"], answer: 1, why: "La fuerza del motor baja con la velocidad y el aire crece con v²: cuando se igualan, se acabó." },
      ],
      quiz: [
        { q: "En una gráfica de velocidad contra el tiempo, la aceleración es...", options: ["La altura", "La pendiente", "El área", "El color"], answer: 1, why: "a = dv/dt: la pendiente." },
        { q: "¿Por qué frena mucho más de lo que acelera?", options: ["Porque frenan cuatro ruedas y el aire ayuda; acelerando empujan dos y el aire frena", "Por el reglamento", "Porque el motor es pequeño", "No es verdad"], answer: 0, why: "Más ruedas trabajando y el aire a favor." },
        { q: "La fuerza que da un motor de potencia P a velocidad v es...", options: ["P·v", "P/v", "P·v²", "Constante"], answer: 1, why: "F = P/v: cuanto más rápido, menos fuerza." },
        { q: "La resistencia del aire crece con...", options: ["v", "v²", "√v", "No depende de v"], answer: 1, why: "F = ½·ρ·CdA·v²." },
      ],
      cards: [
        { front: "Relación entre aceleración y pendiente contra la distancia", back: "a = v · dv/dx. Con la misma pendiente, más velocidad = más aceleración." },
        { front: "v₂² = v₁² + 2·a·Δx", back: "Relación entre velocidades, aceleración (constante) y distancia." },
        { front: "Fuerza del motor a velocidad v", back: "F = P / v. Cae con la velocidad." },
        { front: "Resistencia aerodinámica", back: "F = ½ · ρ · CdA · v²" },
        { front: "LC26: 100→200 y 200→300 km/h", back: "2,2 s y 5,2 s." },
        { front: "¿Qué limita la aceleración a baja y a alta velocidad?", back: "Baja: el agarre de las ruedas traseras (tracción). Alta: la potencia y la resistencia del aire." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w02-s2",
      title: "Acelerador y freno progresivo",
      concept: `
El acelerador y el freno son las dos entradas más importantes del piloto. Parecen sencillas (pisar o no pisar), pero en un piloto bueno son **progresivas**: se dosifican con precisión de milímetros. Hoy aprendes a leer su forma.

## El freno: cuatro fases

Una frenada fuerte de un piloto profesional tiene siempre la misma forma:

1. **Ataque.** El pedal sube de 0 al pico en muy poco tiempo (una o dos décimas). Cuanto más rápido llegue al pico, menos tiempo se pierde.
2. **Pico.** La presión máxima, justo al principio, cuando el coche va más rápido y tiene más carga aerodinámica (y por tanto más agarre).
3. **Descenso.** La presión baja poco a poco según baja la velocidad: con menos velocidad hay menos carga, menos agarre, y si mantuviera la presión las ruedas se bloquearían.
4. **Suelta.** El pedal llega a cero, normalmente ya dentro de la curva mientras el piloto gira (es el **trail braking**, semana 4).

$$\\text{agarre disponible} \\approx \\mu\\,(m g + F_{\\text{aero}}),\\qquad F_{\\text{aero}} \\propto v^2$$

Esta fórmula explica el descenso: la carga aerodinámica cae con el cuadrado de la velocidad, así que el agarre disponible para frenar cae a lo largo de la frenada.

<div class="example">

**La frenada de la T3 de la referencia, número a número** (datos reales):

| Distancia | Tiempo | Velocidad | Freno | Deceleración |
|---|---|---|---|---|
| 1199 m | 18,0 s | 250 km/h | 0 % | — |
| 1206 m | 18,1 s | 244 km/h | 58 % | −2,2 g |
| 1219 m | 18,3 s | 223 km/h | **61 %** | **−2,96 g** |
| 1255 m | 19,0 s | 159 km/h | 47 % | −2,3 g |
| 1284 m | 19,8 s | 102 km/h | 38 % | −1,75 g |
| 1300 m | 20,5 s | 71 km/h | 12 % | −0,7 g |
| 1310 m | 21,0 s | 63 km/h | 0 % | — |

El ataque dura una décima, el pico llega enseguida y después baja suavemente durante 3 segundos. Es una frenada de libro.

</div>

## El acelerador: dosificar la tracción

A la salida de una curva lenta, el piloto no puede pisar a fondo: las ruedas traseras patinarían. Así que **dosifica**:

1. **Primer toque** en el vértice o justo después: un 10-20 %, para estabilizar el coche.
2. **Rampa**: sube según el coche se endereza y gana velocidad.
3. **A fondo** (o casi) cuando el volante está recto y la velocidad es suficiente para que el motor no pueda hacer patinar las ruedas.

En la T3 de la referencia, el gas empieza a 1311 m (justo en el vértice) con un 1 %, sube a un 15-20 % mientras el coche sigue girando, y salta al 60-80 % a partir de 1340 m, cuando el volante vuelve a estar casi recto.

## Las caídas del gas en los cambios

Si haces zoom en el acelerador en una recta, verás que **cae a cero un instante** en algunos cambios de marcha (por ejemplo a 1361 y 1411 m tras la T3). Es el corte de inyección del cambio: el sistema corta el motor unas centésimas para que el cambio entre suave. No es el piloto levantando el pie.

## Cuidado: freno y gas a la vez

En un coche de carreras normal, el piloto casi nunca pisa freno y gas a la vez. Si en la telemetría ves los dos pisados a la vez, puede ser:

- Una técnica concreta (en algunos coches se pisa un poco de gas en la frenada para estabilizar).
- Un error o un problema de sensores.

En nuestra telemetría, cuando hay freno el gas está a cero.

## Lo que dice la forma

| Lo que ves | Qué significa |
|---|---|
| El freno tarda en llegar al pico (ataque lento) | Piloto inseguro: tantea el agarre |
| Pico bajo y frenada larga | Frena con miedo: pierde tiempo |
| El freno cae a cero de golpe antes de girar | No hace trail braking: el coche puede subvirar en la entrada |
| Gas a tirones (sube y baja) | El coche patina o el piloto no está cómodo |
| Gas a fondo muy tarde | Pierde la salida, y eso se paga en toda la recta |
`,
      video: {
        query: "F1 brake pressure trace explained onboard telemetry",
        why: "Busca un vídeo donde se vea la traza del freno de un piloto de F1 (muchos análisis de onboard la enseñan en pantalla).",
        watch: ["Lo rápido que sube el freno al principio.", "Cómo va soltando el pedal mientras gira.", "Cómo dosifica el gas a la salida de las curvas lentas."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1**. Haz zoom en la frenada de la **T3** (de 1150 a 1350 m) en **Freno** y **Velocidad**.",
          "Mira las cuatro fases en la vuelta A: ataque, pico, descenso y suelta. Apunta en qué metro está cada una.",
          "Ahora mira la vuelta **B** en la misma frenada: ¿dónde empieza?, ¿qué pico tiene?, ¿qué forma tiene?",
          "Haz zoom en el **Acelerador** a la salida de la T3 (1300 a 1450 m) y busca las caídas de los cambios de marcha.",
        ],
      },
      checks: [
        { q: "¿Cuál es el pico de freno de B en la T3?", kind: "number", answer: 40, tol: 3, unit: "%", why: "Un 40 %, frente al 61 % de A. Frena antes y más flojo." },
        { q: "¿En qué metro suelta A del todo el freno en la T3?", kind: "number", answer: 1310, tol: 6, unit: "m", why: "Hacia 1310 m, prácticamente en el vértice. Lo ha ido soltando mientras giraba." },
        { q: "¿En qué metro vuelve A a tocar el acelerador en la T3?", kind: "number", answer: 1311, tol: 6, unit: "m", why: "Hacia 1311 m: justo cuando suelta el freno, con un toque muy pequeño." },
        { q: "Con la forma de la frenada de B en la T3 (antes y con pico más bajo), ¿qué diagnóstico darías?", kind: "choice", options: ["Frena con miedo: antes y más flojo de lo que el coche permite", "Frena demasiado fuerte", "No frena", "Frena perfecto"], answer: 0, why: "Es el patrón típico de un piloto inseguro. Lo corregirás en la semana 4." },
      ],
      quiz: [
        { q: "¿Por qué el freno va bajando a lo largo de la frenada?", options: ["Porque el piloto se cansa", "Porque cae la carga aerodinámica (∝ v²) y con ella el agarre", "Para ahorrar pastillas", "Por el reglamento"], answer: 1, why: "Menos velocidad, menos carga, menos agarre: con la misma presión bloquearía." },
        { q: "¿Qué indica un ataque lento del freno?", options: ["Confianza", "Inseguridad: el piloto tantea", "Frenos fríos", "Nada"], answer: 1, why: "Un piloto seguro llega al pico en una o dos décimas." },
        { q: "El gas cae a cero un instante en una recta. Lo más probable es...", options: ["El piloto levanta", "El corte del cambio de marcha", "Un fallo de motor", "Una frenada"], answer: 1, why: "El sistema corta unas centésimas para que el cambio entre suave." },
        { q: "¿Por qué el piloto no pisa a fondo a la salida de una curva lenta?", options: ["Por ahorrar", "Porque las ruedas traseras patinarían", "Por el reglamento", "Sí pisa a fondo"], answer: 1, why: "A baja velocidad, el motor tiene más fuerza que agarre las ruedas." },
      ],
      cards: [
        { front: "Las 4 fases de una frenada", back: "Ataque (rápido) → pico (al principio) → descenso (cae la carga aero) → suelta (ya girando)." },
        { front: "Pico de freno en la T3: A y B (Caso 1)", back: "A: 61 % a 1202 m. B: 40 % a 1168 m." },
        { front: "Las 3 fases del acelerador a la salida", back: "Primer toque (estabilizar) → rampa (según se endereza) → a fondo (volante recto)." },
        { front: "Pico bajo + frenada larga significa...", back: "Frena con miedo: pierde tiempo." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w02-s3",
      title: "Marchas y rpm",
      concept: `
Un motor de combustión solo da su potencia en un rango de revoluciones estrecho. La caja de cambios sirve para mantenerlo ahí a cualquier velocidad. Hoy aprendes a leer las marchas y las rpm, y a calcular la relación entre ellas.

## El diente de sierra

${FIG_GEARS}

Cuando el coche acelera en una marcha, las rpm suben a la vez que la velocidad. Al llegar arriba (en el LC26, unas **12 000 rpm**), el piloto cambia a la siguiente marcha y las rpm caen (a unas **10 400**). Después vuelven a subir. El resultado es un **diente de sierra**.

En la recta de la T3 a la T4 de la referencia, el LC26 cambia de 1ª a 8ª en unos 570 m:

| Cambio | Distancia | rpm antes | rpm después | Velocidad |
|---|---|---|---|---|
| 1ª → 2ª | 1362 m | 12 139 | 9 603 | 113 km/h |
| 2ª → 3ª | 1388 m | 10 863 | 10 372 | 141 km/h |
| 3ª → 4ª | 1412 m | 11 746 | 10 362 | 164 km/h |
| 4ª → 5ª | 1443 m | 11 425 | 10 530 | 196 km/h |
| 5ª → 6ª | 1493 m | 12 050 | 10 495 | 229 km/h |
| 6ª → 7ª | 1627 m | 12 091 | 10 542 | 267 km/h |
| 7ª → 8ª | 1927 m | 12 111 | 10 593 | 308 km/h |

## La relación entre velocidad y rpm

En una marcha fija, la velocidad y las rpm son proporcionales. La rueda gira $n_{\\text{rueda}} = n_{\\text{motor}}/i$ veces, donde $i$ es la **relación total** de esa marcha (caja × diferencial). La velocidad del coche es:

$$v = \\frac{2\\pi\\, r_{\\text{rueda}}\\; n_{\\text{motor}}}{60 \\cdot i}$$

con $v$ en m/s, $n$ en rpm y $r$ en metros. No hace falta que te sepas los números de la caja: con un punto de la telemetría puedes calcular cuántos km/h da cada marcha por cada 1000 rpm.

<div class="example">

**Ejemplo.** Justo antes de cambiar de 7ª a 8ª, el coche va a 308 km/h a 12 111 rpm. En 7ª:

$$\\frac{308}{12{,}111} = 25{,}4\\ \\text{km/h por cada 1000 rpm}$$

Justo después del cambio, en 8ª, va a la misma velocidad a 10 593 rpm: $308/10{,}593 = 29{,}1$ km/h cada 1000 rpm. La relación entre marchas es $29{,}1/25{,}4 = 1{,}14$: la 8ª es un 14 % más "larga" que la 7ª.

</div>

## ¿Llega al corte en la última marcha?

Esta pregunta es clave para elegir el desarrollo de la caja. En la referencia, el LC26 llega a 314 km/h en 8ª a solo **10 800 rpm**: le sobran unas 1200 rpm. Eso significa que **no lo limita la caja, sino el aire** (la potencia no da para más). Si la 8ª fuera más corta, el coche aceleraría un poco más fuerte en la recta, pero llegaría a la misma punta. Lo estudiarás en la semana 13.

## Cuánto tiempo en cada marcha

Otra lectura útil: qué porcentaje de la vuelta va en cada marcha. En la referencia:

| Marcha | 1ª | 2ª | 3ª | 4ª | 5ª | 6ª | 7ª | 8ª |
|---|---|---|---|---|---|---|---|---|
| % del tiempo | 11 % | 7 % | 4 % | 12 % | 18 % | 23 % | 22 % | 4 % |

Solo un 4 % en 8ª: en RISE solo hay una recta lo bastante larga para meterla.

## Las reducciones

En las frenadas, el piloto reduce marcha a marcha. En la T3 de la referencia, de 6ª a 1ª en unos 45 m (de 1246 a 1290 m). Cada reducción hace **subir** las rpm de golpe (el motor tiene que girar más rápido a la misma velocidad). Si se reduce demasiado pronto, las rpm se pasan del límite o las ruedas traseras se bloquean un instante: lo verás como un pico en el slip ratio trasero (semana 9).
`,
      video: {
        query: "F1 gearbox explained seamless shift 8 speed",
        why: "Para entender cómo es la caja de 8 marchas de un F1 y por qué los cambios tardan solo unas milésimas.",
        watch: ["Qué es un cambio «seamless» (sin cortar el empuje).", "Por qué un F1 tiene 8 marchas y no 5 o 6.", "Qué significa que una marcha sea «larga» o «corta»."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1**. Mira la vuelta **A** en las gráficas de **Marcha** y **rpm**, de la salida de la T3 (1340 m) a la frenada de la T4 (2190 m).",
          "Pasa el ratón justo antes y justo después del cambio de 7ª a 8ª (hacia 1927 m) y apunta velocidad y rpm.",
          "Mira las rpm al final de la recta, a la velocidad máxima. ¿Llegan a 12 000?",
          "Busca las reducciones de la frenada de la T3 y cuenta cuántas marchas reduce.",
        ],
      },
      checks: [
        { q: "¿A cuántas rpm cambia de marcha el LC26 (más o menos)?", kind: "number", answer: 12000, tol: 300, unit: "rpm", why: "Unas 12 000 rpm en casi todos los cambios." },
        { q: "¿A cuántas rpm va el motor a la velocidad máxima de la vuelta, en 8ª?", kind: "number", answer: 10800, tol: 300, unit: "rpm", why: "Unas 10 800 rpm: no llega al corte. Lo limita el aire, no la caja." },
        { q: "En 7ª, a 308 km/h y 12 111 rpm, ¿cuántos km/h da cada 1000 rpm?", kind: "number", answer: 25.4, tol: 0.3, unit: "km/h", why: "308 / 12,111 = 25,4 km/h cada 1000 rpm." },
        { q: "¿Cuál es la marcha más baja que usa en la T3?", kind: "number", answer: 1, tol: 0, unit: "ª", why: "Primera: la T3 es una horquilla de 61 km/h." },
        { q: "¿Qué indica que el coche no llegue al corte en la última marcha?", kind: "choice", options: ["Que la caja limita la velocidad punta", "Que el aire limita la velocidad punta, no la caja", "Que el motor está roto", "Nada"], answer: 1, why: "Si llegara al corte, la caja estaría limitando. Como sobran rpm, la potencia no da para vencer más aire." },
      ],
      quiz: [
        { q: "¿Para qué sirve la caja de cambios?", options: ["Para frenar", "Para mantener el motor en su rango de potencia a cualquier velocidad", "Para ahorrar", "Para girar"], answer: 1, why: "El motor solo da su potencia en un rango estrecho de rpm." },
        { q: "En una marcha fija, velocidad y rpm son...", options: ["Independientes", "Proporcionales", "Inversas", "Aleatorias"], answer: 1, why: "v = 2π·r·n / (60·i)." },
        { q: "¿Qué pasa con las rpm al reducir de marcha?", options: ["Bajan", "Suben de golpe", "No cambian", "Se apaga el motor"], answer: 1, why: "A la misma velocidad, una marcha más corta hace girar más el motor." },
        { q: "¿Qué porcentaje de la vuelta va en 8ª el LC26 en RISE?", options: ["4 %", "20 %", "50 %", "80 %"], answer: 0, why: "Solo una recta es lo bastante larga." },
      ],
      cards: [
        { front: "Velocidad, rpm y relación de cambio", back: "v = 2π · r · n / (60 · i). En una marcha fija, v ∝ rpm." },
        { front: "LC26: rpm de cambio y rpm tras el cambio", back: "Cambia a ~12 000 rpm y cae a ~10 400." },
        { front: "LC26 en 8ª a 314 km/h", back: "~10 800 rpm: no llega al corte. Lo limita el aire." },
        { front: "¿Qué es una marcha «larga»?", back: "Una que da más velocidad por cada 1000 rpm (relación menor)." },
        { front: "Diente de sierra", back: "La forma de las rpm acelerando: suben en cada marcha y caen en cada cambio." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w02-s4",
      title: "Anatomía de una curva",
      concept: `
Cada curva tiene las mismas fases, y cada fase tiene su firma en la telemetría. Si aprendes a separarlas, podrás decir no solo *en qué curva* pierde tiempo un piloto, sino *en qué parte de la curva*. Es el vocabulario básico de un ingeniero de pista.

## Las cuatro fases

${FIG_T3}

1. **Frenada** (en recta). Freno alto, volante casi recto, velocidad cayendo muy rápido. Reducciones de marcha.
2. **Entrada** (*turn-in*). El piloto empieza a girar mientras todavía frena (trail braking). El freno va bajando y el volante subiendo: se cruzan.
3. **Vértice** (*apex*). El punto más cerrado y más lento de la curva: velocidad mínima, volante al máximo, ni freno ni gas (o muy poco gas). Es el instante de **transición** de frenar a acelerar.
4. **Salida** (*exit*). El volante se va enderezando, el gas sube, la velocidad crece. Cambios hacia arriba.

## La T3, fase a fase (datos reales de la referencia)

| Fase | De → a | Qué se ve |
|---|---|---|
| Frenada | 1202 → 1290 m | Freno 61 % → 33 %, de 250 a 91 km/h, 6ª → 1ª |
| Entrada | 1290 → 1310 m | El freno baja de 33 % a 0; el volante pasa de 8 % a 57 % |
| Vértice | ~1319 m | 61 km/h, volante ~76 %, gas al 10 % |
| Salida | 1336 → 1360 m | El volante cae a 20 %, el gas sube al 80 %, de 65 a 112 km/h |

Fíjate en un detalle: el volante va en **negativo** en la T3. Es una curva a **izquierdas**. Y la aceleración lateral también es negativa (−1,6 a −1,8 g).

## Qué se pierde en cada fase

Cada fase tiene sus errores típicos, y cada error deja una huella distinta en los datos:

| Fase | Error típico | Huella en los datos |
|---|---|---|
| Frenada | Frenar antes de la cuenta | El freno de B empieza antes; la velocidad baja antes |
| Frenada | Frenar flojo | Pico de freno más bajo, deceleración menor |
| Entrada | Soltar el freno de golpe | El freno cae vertical antes de girar |
| Vértice | Pasar demasiado lento | Velocidad mínima más baja que la referencia |
| Vértice | Entrar demasiado rápido (pasado) | Mínima más alta, pero el coche se va largo y sale mal |
| Salida | Acelerar tarde | El gas sube unos metros más tarde que la referencia |
| Salida | Acelerar de más | Las ruedas traseras patinan, sobreviraje |

En las semanas 4, 5 y 6 estudiarás una por una: frenada, paso por curva y salida.

## Cuánto vale cada fase

Hay una regla clásica de los ingenieros: **una salida mala cuesta más que una entrada mala**. ¿Por qué? Si sales 2 km/h más lento de una curva que lleva a una recta larga, vas 2 km/h más lento **durante toda la recta**. Si entras mal, pierdes tiempo solo en esa curva.

Una cuenta aproximada: si un coche va de media $\\Delta v$ más lento durante una distancia $L$ a una velocidad $v$, pierde:

$$\\Delta t \\approx \\frac{L\\,\\Delta v}{v^2}$$

<div class="example">

**Una salida lenta de la T3.** Si el coche sale de la T3 2 km/h más lento y esa diferencia se va reduciendo a lo largo de la recta de 850 m (digamos que de media va 1 km/h = 0,28 m/s más lento, a unos 250 km/h = 69 m/s de media):

$$\\Delta t \\approx \\frac{850 \\times 0{,}28}{69^2} = 0{,}05\\ \\text{s}$$

Medio décimo por solo 2 km/h. En una vuelta con 14 curvas, eso se acumula.

</div>

## Curvas lentas, medias y rápidas

No todas las curvas se pilotan igual:

- **Lentas** (< 120 km/h, como la T3 o la T14): el límite es la tracción mecánica. Se ganan en la **frenada** y en la **salida**.
- **Medias** (120-200 km/h, como la T2 o la T6-7): equilibrio entre todo.
- **Rápidas** (> 200 km/h, como la T5): el límite es la carga aerodinámica. Se ganan en la **velocidad de paso**; casi no se frena.
`,
      video: {
        query: "racing corner phases braking turn in apex exit explained",
        why: "Busca un vídeo que explique las fases de una curva (por ejemplo de escuelas de pilotaje o de simracing).",
        watch: ["Dónde empieza y acaba cada fase.", "Por qué el vértice es el punto de transición entre frenar y acelerar.", "Por qué se dice que la salida es más importante que la entrada."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1**. Haz zoom en la **T3** (1150 a 1470 m) y mira juntas **Velocidad**, **Acelerador**, **Freno**, **Volante** y **Marcha** de la vuelta A.",
          "Marca en tus apuntes el inicio de cada fase: frenada, entrada, vértice y salida.",
          "Haz lo mismo con la **T14** (4800 a 5100 m).",
          "Compara A y B en la T3 fase a fase: ¿en qué fase se separan?",
        ],
      },
      checks: [
        { q: "¿Cuál es el máximo de volante de A en la T3, en valor absoluto?", kind: "number", answer: 77, tol: 5, unit: "%", hint: "El volante va en negativo (curva a izquierdas). Busca el valor más negativo.", why: "Hacia −0,77, es decir un 77 % del giro máximo, en el vértice." },
        { q: "¿La T3 es una curva a derechas o a izquierdas?", kind: "choice", options: ["Derechas", "Izquierdas"], answer: 1, why: "El volante y la aceleración lateral son negativos: izquierdas." },
        { q: "¿En qué fase de la T3 pierde el tiempo B?", kind: "choice", options: ["Frenada", "Vértice", "Salida"], answer: 0, why: "Frena 34 m antes y más flojo, y pasa por el vértice a la misma velocidad: el tiempo se pierde en la frenada." },
        { q: "¿Cuál es la velocidad mínima de la T14 en la vuelta A?", kind: "number", answer: 78, tol: 3, unit: "km/h", why: "78 km/h, hacia 4995 m. Otra curva lenta." },
      ],
      quiz: [
        { q: "¿Qué pasa en el vértice?", options: ["Freno máximo", "Velocidad mínima y transición de frenar a acelerar", "Velocidad máxima", "Cambio a 8ª"], answer: 1, why: "Es el punto más lento y cerrado." },
        { q: "En la entrada, freno y volante...", options: ["Suben juntos", "Se cruzan: el freno baja y el volante sube", "Están a cero", "Están al máximo"], answer: 1, why: "Es el trail braking." },
        { q: "¿Por qué una salida mala cuesta más que una entrada mala?", options: ["No es verdad", "Porque se va más lento durante toda la recta siguiente", "Por el desgaste", "Por el reglamento"], answer: 1, why: "La diferencia de velocidad se arrastra muchos metros." },
        { q: "En una curva rápida (> 200 km/h), el tiempo se gana sobre todo en...", options: ["La frenada", "La velocidad de paso", "La salida", "El cambio"], answer: 1, why: "Casi no se frena: manda la carga aerodinámica." },
      ],
      cards: [
        { front: "Las 4 fases de una curva", back: "Frenada → entrada (turn-in) → vértice (apex) → salida (exit)." },
        { front: "Huella de «frenar antes»", back: "El freno de B empieza antes y la velocidad cae antes, con la misma mínima." },
        { front: "Huella de «acelerar tarde»", back: "El gas de B sube unos metros más tarde que el de A tras el vértice." },
        { front: "Tiempo perdido por ir Δv más lento durante L metros", back: "Δt ≈ L · Δv / v²" },
        { front: "T3 de RISE", back: "Horquilla a izquierdas: frenada a 1202 m, vértice a 61 km/h en 1ª hacia 1319 m." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w02-s5",
      title: "El delta de tiempo",
      concept: `
El **delta de tiempo** es la gráfica que más usan los ingenieros. Te dice, en cada metro de la vuelta, cuánto tiempo le lleva una vuelta a otra. Con él pasas de "B es 0,45 s más lenta" a "B pierde 0,37 s en la T3 y 0,11 s en la T14". Hoy aprendes a calcularlo y, sobre todo, a leerlo.

## La definición

$$\\Delta t(d) = t_B(d) - t_A(d)$$

donde $t_A(d)$ es el tiempo que llevaba la vuelta A al pasar por el metro $d$ (y lo mismo para B). Se calcula remuestreando las dos vueltas por distancia (semana 1) y restando el canal de tiempo.

- Si $\\Delta t$ es **positivo**, B va **por detrás** de A en ese punto.
- Al final de la vuelta, $\\Delta t$ es la diferencia de tiempo de vuelta.

## La regla de oro: mira la pendiente, no la altura

Este es el error más común al leer un delta. **La altura** dice cuánto lleva perdido B *desde la salida*. **La pendiente** dice dónde lo está perdiendo *ahora*.

- Delta **sube**: B pierde tiempo en ese tramo.
- Delta **baja**: B gana tiempo en ese tramo.
- Delta **plano**: van igual de rápido (aunque B vaya por detrás).

La pendiente del delta está relacionada con la diferencia de velocidad:

$$\\frac{d(\\Delta t)}{dd} = \\frac{1}{v_B} - \\frac{1}{v_A} \\approx \\frac{v_A - v_B}{v^2}$$

Es decir, el delta sube donde B va más lento que A, y **sube más en las zonas lentas** (porque $v^2$ es pequeño). Ir 10 km/h más lento a 60 km/h cuesta muchísimo más que a 300 km/h.

<div class="example">

**Por qué las curvas lentas pesan tanto.** Ir 5 km/h más lento durante 100 m:

- A 300 km/h (83 m/s): $\\Delta t \\approx \\dfrac{100 \\times 1{,}39}{83^2} = 0{,}020$ s
- A 80 km/h (22 m/s): $\\Delta t \\approx \\dfrac{100 \\times 1{,}39}{22^2} = 0{,}29$ s

¡Catorce veces más en la curva lenta!

</div>

## El delta del Caso 1

${FIG_DELTA_C1}

Lee la gráfica como un ingeniero:

1. **De 0 a 1200 m**: el delta está plano y algo por debajo de cero (−0,013 s). B va incluso un poco más rápido: diferencias minúsculas que no importan.
2. **De 1200 a 1320 m (T3)**: el delta sube de golpe hasta +0,36 s. **Aquí está el problema principal**.
3. **De 1400 a 4800 m**: plano. B va igual de rápido que A, aunque va 0,36 s por detrás.
4. **De 4800 a 4990 m (T14)**: sube otra vez, +0,11 s. **Segundo problema**.
5. **De 5000 a la meta**: baja un poco (−0,03 s). B sale de la T14 con la vuelta "recolocada" y recupera unas centésimas.

Total: **+0,454 s**, que coincide con la diferencia de tiempos de vuelta (0,452 s; la pequeña diferencia es por el remuestreo).

## Del delta a la causa

El delta te dice **dónde**. Para saber **por qué**, miras los otros canales justo en ese tramo. En la T3 del Caso 1:

- **Velocidad**: B empieza a bajar antes (hacia 1168 m en lugar de 1202 m).
- **Freno**: B pisa antes y más flojo (40 % frente a 61 %).
- **Velocidad mínima**: igual (61 km/h).

Conclusión: B pierde 0,37 s **frenando demasiado pronto** en la T3. En la semana 4 le darás la orden para corregirlo.

## Por qué el delta es tan potente

- Te dice **cuánto** vale cada problema. Si un problema vale 0,37 s y otro 0,02 s, sabes por dónde empezar.
- Es **acumulativo**: si arreglas la T3, todo el delta de después baja 0,37 s.
- Funciona con **cualquier pareja** de vueltas: piloto contra compañero, vuelta de hoy contra la de ayer, reglaje A contra reglaje B.

> El método de la semana: **delta para encontrar dónde → canales para entender por qué**.
`,
      video: {
        query: "F1 time delta telemetry comparison qualifying lap analysis",
        why: "Busca análisis de clasificación con delta (hay muchos en YouTube comparando la pole con el segundo).",
        watch: ["Cómo dicen dónde se gana o se pierde mirando la pendiente del delta.", "Cómo saltan del delta a la velocidad y al freno para explicar el porqué.", "Qué tipos de curva concentran más diferencia."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1** y mira la gráfica **Delta B − A**, arriba del todo.",
          "Recorre la vuelta y apunta cada tramo donde el delta **sube**. Para cada uno, mide cuánto sube (valor al final del tramo menos valor al principio).",
          "Para cada tramo, baja a **Velocidad** y **Freno** y escribe una línea explicando por qué B pierde ahí.",
          "Mira la tabla **Tiempo perdido por curva** del caso y compara con lo que has medido tú.",
        ],
      },
      checks: [
        { q: "¿Cuánto sube el delta en la T3 (de ~1150 a ~1400 m)?", kind: "number", answer: 0.37, tol: 0.03, unit: "s", why: "De −0,013 a +0,361 s: unos 0,37 s." },
        { q: "¿Cuánto sube en la T14 (de ~4800 a ~5000 m)?", kind: "number", answer: 0.11, tol: 0.03, unit: "s", why: "De 0,362 a 0,473 s: unos 0,11 s." },
        { q: "Entre 2000 y 4000 m el delta está plano en +0,36 s. ¿Qué significa?", kind: "choice", options: ["Que B pierde tiempo ahí", "Que B va igual de rápido; los 0,36 s los perdió antes", "Que B gana tiempo", "Que hay un error"], answer: 1, why: "La altura es lo perdido desde la salida; la pendiente plana significa que no pierde nada en ese tramo." },
        { q: "¿Qué hace B en la T14 para perder tiempo? (mira el freno)", kind: "choice", options: ["Frena antes que A", "Acelera tarde", "Pasa más rápido"], answer: 0, why: "Frena a 4820 m en lugar de 4844 m, con un pico más bajo: el mismo fallo que en la T3." },
      ],
      quiz: [
        { q: "El delta de tiempo baja en un tramo. Eso significa que...", options: ["B pierde tiempo ahí", "B gana tiempo ahí", "Van igual", "Hay un error"], answer: 1, why: "Pendiente negativa = B recupera." },
        { q: "¿Qué dice la altura del delta en un punto?", options: ["Lo que pierde B en ese tramo", "Lo que lleva perdido B desde la salida", "La velocidad", "Nada"], answer: 1, why: "La pendiente dice dónde; la altura, el acumulado." },
        { q: "Ir 5 km/h más lento durante 100 m cuesta más...", options: ["A 300 km/h", "A 80 km/h", "Igual", "Depende de la marcha"], answer: 1, why: "La pérdida va con 1/v²: mucho más en las zonas lentas." },
        { q: "El método de la semana es...", options: ["Canales y luego delta", "Delta para encontrar dónde y canales para el porqué", "Solo el tiempo final", "Preguntar al piloto"], answer: 1, why: "Primero dónde, luego por qué." },
      ],
      cards: [
        { front: "Delta de tiempo", back: "Δt(d) = t_B(d) − t_A(d). Positivo = B va por detrás." },
        { front: "Regla de oro del delta", back: "Mira la pendiente, no la altura. Sube = B pierde ahí. Baja = B gana." },
        { front: "Pendiente del delta", back: "d(Δt)/dd ≈ (v_A − v_B) / v². Pesa mucho más en zonas lentas." },
        { front: "Caso 1: dónde pierde B", back: "T3: +0,37 s (frena antes). T14: +0,11 s (frena antes). Total 0,45 s." },
      ],
    },
  ],
  test: [
    { q: "En una gráfica de velocidad contra distancia, la aceleración es...", options: ["La pendiente sola", "v · dv/dx", "La altura", "El área"], answer: 1, why: "a = v · dv/dx." },
    { q: "¿Qué limita la aceleración del LC26 a 300 km/h?", options: ["El agarre", "La potencia y la resistencia del aire", "Los frenos", "El volante"], answer: 1, why: "F = P/v y el aire crece con v²." },
    { q: "¿Por qué el freno baja a lo largo de la frenada?", options: ["El piloto se cansa", "Cae la carga aerodinámica y con ella el agarre", "Ahorro", "Reglamento"], answer: 1, why: "F_aero ∝ v²." },
    { q: "El gas cae a 0 un instante en plena recta. Lo más probable:", options: ["Levanta el piloto", "Corte del cambio de marcha", "Avería", "Frenada"], answer: 1, why: "Corte de inyección del cambio." },
    { q: "El LC26 llega a la punta en 8ª a 10 800 rpm (corte a ~12 000). ¿Qué limita la punta?", options: ["La caja", "El aire", "El piloto", "Los neumáticos"], answer: 1, why: "Le sobran rpm: la potencia no da para más aire." },
    { q: "¿En qué fase de la curva está la velocidad mínima?", options: ["Frenada", "Entrada", "Vértice", "Salida"], answer: 2, why: "El vértice." },
    { q: "Freno y volante se cruzan como una X en...", options: ["La frenada en recta", "La entrada (trail braking)", "La salida", "La recta"], answer: 1, why: "El freno baja mientras el volante sube." },
    { q: "El delta sube entre 1200 y 1320 m. Significa que...", options: ["B gana ahí", "B pierde ahí", "Van igual", "Error"], answer: 1, why: "Pendiente positiva." },
    { q: "El delta está plano en +0,36 s. Significa que...", options: ["B pierde 0,36 s en ese tramo", "B va igual de rápido en ese tramo", "B gana", "Nada"], answer: 1, why: "La altura es lo acumulado." },
    { q: "¿Dónde pesa más ir un poco más lento?", options: ["En las rectas rápidas", "En las curvas lentas", "Igual", "En la meta"], answer: 1, why: "Δt ∝ 1/v²." },
  ],
};

export default content;
