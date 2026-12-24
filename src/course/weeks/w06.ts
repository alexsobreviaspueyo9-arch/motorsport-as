import type { WeekContent } from "../types";

const FIG_SALIDA = `<figure><svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<line x1="40" y1="200" x2="620" y2="200" stroke="#2a2d35"/><line x1="40" y1="20" x2="40" y2="200" stroke="#2a2d35"/>
<path d="M40,185 C90,185 110,120 180,90 C260,58 360,42 620,36" fill="none" stroke="#338ced" stroke-width="2.2"/>
<path d="M40,185 L95,185 C140,185 160,128 220,100 C300,66 380,48 620,38" fill="none" stroke="#e76624" stroke-width="2.2"/>
<path d="M180,90 L180,112" stroke="#e8e9ec" stroke-dasharray="2 2"/><text x="186" y="108" fill="#e8e9ec" font-size="11">Δv grande al principio...</text>
<path d="M520,38 L520,46" stroke="#e8e9ec"/><text x="430" y="66" fill="#e8e9ec" font-size="11">...y pequeño al final, pero dura toda la recta</text>
<text x="44" y="216" fill="#9a9ca5" font-size="11">vértice</text><text x="560" y="216" fill="#9a9ca5" font-size="11">fin de recta</text>
<text x="48" y="172" fill="#e76624" font-size="11">B espera</text>
</svg><figcaption>Una salida tarde: B (naranja) tarda en acelerar y va más lento durante toda la recta. La diferencia se cierra poco a poco, cuando manda la potencia.</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w06-s1",
      title: "Volver al acelerador",
      concept: `
Ya sabes corregir la frenada y el paso por curva. La última fase es la **salida**: el momento en que el piloto vuelve al acelerador. Es la fase que más tiempo puede costar, porque un error aquí **se arrastra por toda la recta**.

## El punto de gas

Igual que existe el punto de frenada, existe el **punto de gas**: el metro donde el piloto vuelve a pisar el acelerador después del vértice. Hay dos medidas:

1. **Primer toque**: cuando el gas pasa del 0 % (en la referencia, en el vértice o justo antes).
2. **Gas fuerte**: cuando supera, por ejemplo, el 50 % (el coche ya acelera de verdad).

<div class="example">

**La salida de la T3 de la referencia** (datos reales):

| Distancia | Velocidad | Gas | Volante |
|---|---|---|---|
| 1311 m | 62 km/h | 1 % | 72 % |
| 1320 m | 61 km/h | 11 % | 76 % |
| 1330 m | 63 km/h | 15 % | 75 % |
| 1340 m | 70 km/h | 54 % | 27 % |
| 1350 m | 92 km/h | 86 % | 2 % |
| 1360 m | 110 km/h | 70 % | 0 % |

Toca el gas justo en el vértice, lo mantiene bajo (10-15 %) mientras el volante sigue muy girado y, en cuanto endereza (1340 m), pisa fuerte. En 20 m pasa de 63 a 92 km/h.

</div>

## La regla del volante y el gas

Mira la tabla: el gas sube **a medida que el volante baja**. No es casualidad: es el círculo de fricción otra vez.

$$\\sqrt{a_x^2 + a_y^2} \\le a_{\\max}$$

Con mucho volante, el neumático trasero usa casi todo su agarre para girar ($a_y$ alto). Si el piloto pisa a fondo, pide también mucho $a_x$: el total se sale del círculo, las ruedas traseras patinan y el coche **sobrevira**. Así que el piloto va "intercambiando" volante por gas.

Una forma práctica de verlo: **cuanto antes endereza el volante, antes puede pisar a fondo**. Por eso el vértice tardío (semana 5) ayuda: deja el coche más recto antes.

## Los errores de la salida

| Error | Huella en los datos | Orden |
|---|---|---|
| **Acelerar tarde** | El gas sube metros después que la referencia; la velocidad se queda plana tras el vértice | Acelera antes |
| **Acelerar de más (antes de tiempo)** | Gas alto con mucho volante; patinan las traseras (slip ratio alto); sobreviraje; correcciones de volante | Acelera más tarde |
| **Gas a tirones** | El gas sube y baja varias veces | El piloto no confía en el coche (puede ser reglaje) |
| **Salida lenta por vértice lento** | El gas va bien, pero la velocidad es menor desde el vértice | Es un problema de curva (semana 5) |

## Cómo se ve "acelerar tarde"

La firma es muy clara:

- **Velocidad plana** después del vértice: el coche "espera" sin ganar velocidad.
- **Gas a cero o muy bajo** donde la referencia ya pisa.
- Después, el gas sube de golpe (a veces más fuerte que la referencia, para compensar).
- **Delta subiendo muy rápido** justo después del vértice, y luego plano en la recta.

## Cómo responde el piloto alumno

La orden **«Acelera antes»** acerca al vértice el punto donde el piloto vuelve a acelerar fuerte. Cada paso son unos **20 metros**. La orden contraria es **«Acelera más tarde»**.

Para estimar los pasos, mide cuántos metros después que la referencia empieza B a acelerar fuerte (por ejemplo, cuando su gas supera el 50 %):

$$\\text{pasos} \\approx \\frac{d_{B,\\text{gas}} - d_{A,\\text{gas}}}{20\\ \\text{m}}$$
`,
      video: {
        query: "racing corner exit throttle application explained",
        why: "Busca un vídeo sobre cómo se aplica el gas a la salida de las curvas, con telemetría o con explicación de pilotaje.",
        watch: ["Cómo sube el gas mientras baja el volante.", "Qué pasa cuando un piloto acelera demasiado pronto (sobreviraje).", "Por qué se dice que la salida es la fase más importante."],
      },
      practice: {
        kind: "case",
        caseId: "caso-5",
        steps: [
          "Abre el **Caso 5** y pulsa **Empezar el caso**.",
          "Mira el **Delta** y busca dónde sube. ¿Cuántas zonas hay y cuánto pierde en cada una?",
          "Haz zoom en la salida de la **T3** (1300 a 1450 m): compara **Velocidad**, **Acelerador** y **Volante** de A y B.",
          "Busca el punto donde el gas de A supera el 50 % y el de B. Apunta los dos metros.",
          "Haz lo mismo en la salida de la **T4** (2330 a 2450 m).",
        ],
      },
      checks: [
        { q: "¿En qué metro supera el gas de A el 50 % a la salida de la T3?", kind: "number", answer: 1340, tol: 5, unit: "m", why: "Hacia 1340 m, cuando el volante baja al 27 %." },
        { q: "¿Y el de B?", kind: "number", answer: 1378, tol: 6, unit: "m", why: "Hacia 1378 m: unos 38 m más tarde. Mientras, B se queda a 63-64 km/h sin acelerar." },
        { q: "¿Cuánto pierde B en la salida de la T3 (de ~1300 a ~1550 m)?", kind: "number", answer: 1.37, tol: 0.08, unit: "s", why: "Unos 1,37 s: ¡casi un segundo y medio por unos 40 m de espera en la curva más lenta!" },
        { q: "¿Qué hace la velocidad de B entre 1340 y 1375 m?", kind: "choice", options: ["Sube como la de A", "Se queda plana en unos 63 km/h", "Baja mucho", "Es más alta que la de A"], answer: 1, why: "B espera sin acelerar: velocidad plana." },
      ],
      quiz: [
        { q: "¿Por qué el gas sube a medida que baja el volante?", options: ["Por costumbre", "Por el círculo de fricción: con mucho volante no queda agarre para acelerar", "Por el motor", "Por el reglamento"], answer: 1, why: "√(ax² + ay²) ≤ a_max." },
        { q: "La huella de «acelerar tarde» es...", options: ["Velocidad plana tras el vértice y gas bajo donde la referencia ya pisa", "Slip ratio alto", "Freno en la salida", "Más velocidad en el vértice"], answer: 0, why: "El coche espera." },
        { q: "Gas alto con mucho volante, slip ratio trasero alto y correcciones de volante:", options: ["Acelera tarde", "Acelera de más", "Frena tarde", "Perfecto"], answer: 1, why: "Patina atrás: sobreviraje." },
        { q: "Un paso de «Acelera antes» son unos...", options: ["2 m", "20 m", "200 m", "Nada"], answer: 1, why: "≈20 m." },
      ],
      cards: [
        { front: "Punto de gas", back: "Dónde vuelve el piloto al acelerador tras el vértice: primer toque y gas fuerte (> 50 %)." },
        { front: "Regla del volante y el gas", back: "El gas sube a medida que baja el volante (círculo de fricción). Enderezar antes = acelerar antes." },
        { front: "Huella de «acelerar tarde»", back: "Velocidad plana tras el vértice, gas bajo donde la referencia ya pisa, delta subiendo justo después del vértice." },
        { front: "Un paso de «Acelera antes»", back: "≈ 20 m. Pasos ≈ (metros de retraso del gas fuerte) / 20." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w06-s2",
      title: "El límite de tracción",
      concept: `
¿Por qué no puede el piloto pisar a fondo nada más pasar el vértice? Porque las ruedas traseras **patinarían**. Hoy entiendes la física de la tracción: cuánta fuerza pueden transmitir las ruedas motrices y cuándo manda el agarre y cuándo la potencia.

## Las ruedas motrices

En el LC26, como en todos los F1, solo empujan las **ruedas traseras**. La fuerza máxima de tracción es:

$$F_{\\text{tracción,máx}} = \\mu \\, N_{\\text{trasero}}$$

Y la carga sobre el eje trasero, al acelerar, **aumenta** por la transferencia de carga (al revés que al frenar):

$$N_{\\text{trasero}} = N_{\\text{trasero, estático}} + F_{\\text{aero,trasero}} + \\frac{m\\, a_x\\, h}{L}$$

Al acelerar, el coche se "sienta" atrás: las ruedas traseras ganan carga y algo de agarre. Es una pequeña ayuda.

## Agarre o potencia: quién manda

La fuerza que el motor puede poner en las ruedas es:

$$F_{\\text{motor}} = \\frac{P}{v}$$

A baja velocidad, $P/v$ es enorme (en teoría infinita a 0 km/h): el motor puede dar mucha más fuerza de la que aguantan los neumáticos. **Manda el agarre**: si el piloto pisa a fondo, patina.

A alta velocidad, $P/v$ es pequeña: el neumático aguanta todo lo que el motor da. **Manda la potencia**: se puede pisar a fondo.

Entre las dos zonas hay una **velocidad de cruce**:

$$\\mu\\, N_{\\text{trasero}} = \\frac{P}{v} \\quad\\Longrightarrow\\quad v_{\\text{cruce}} = \\frac{P}{\\mu\\, N_{\\text{trasero}}}$$

<div class="example">

**El cruce en el LC26.** Mira cómo acelera a la salida de la T3 (semana 2):

| Velocidad | Aceleración | Gas |
|---|---|---|
| 100 km/h | 1,5 g | 79 % |
| 190 km/h | 1,5 g | 83 % |
| 230 km/h | 0,73 g | 74 % |
| 255 km/h | 0,48 g | 94 % |

Hasta unos 190-200 km/h la aceleración es constante (≈1,5 g) y el gas **no llega al 100 %**: manda el agarre. A partir de ahí, la aceleración cae con la velocidad: manda la potencia. Con $a = 1{,}5$ g a 190 km/h (52,8 m/s), la potencia que llega a las ruedas es de unos:

$$P \\approx (m a + F_{\\text{aire}})\\, v = (800 \\times 14{,}7 + 1700) \\times 52{,}8 \\approx 710\\ \\text{kW}$$

Unos **950 CV**: el motor de combustión más la parte eléctrica de un coche de 2026.

</div>

## El slip ratio

Cuando un neumático transmite fuerza de tracción, gira un poco **más rápido** de lo que avanza el coche. Ese "exceso" es el **slip ratio**:

$$\\kappa = \\frac{\\omega r - v}{v}$$

- $\\kappa = 0$: la rueda rueda libre.
- $\\kappa$ positivo pequeño (0,05-0,10): la rueda tracciona en su mejor zona.
- $\\kappa$ grande (> 0,15-0,2): la rueda **patina**: el agarre cae y el coche se va de atrás.
- $\\kappa$ negativo: frenando (y $-1$ = rueda bloqueada).

En la salida de la T3 de la referencia, el slip ratio trasero se mantiene entre **0,04 y 0,08**: tracción buena, sin patinar. Lo estudiarás a fondo en la semana 9.

## El control de tracción

En muchas categorías (no en F1 desde 2008) hay **control de tracción**: un sistema que corta motor si las ruedas patinan. Sin él, todo depende del pie derecho del piloto. Por eso en la telemetría se mira tanto la forma del gas: un piloto bueno **dosifica** para mantener el slip ratio en su mejor zona.

## Qué decide el ingeniero

Con esta física, el ingeniero puede ayudar desde el coche, no solo desde el pilotaje:

- **Más carga atrás** (alerón trasero): más $N_{\\text{trasero}}$, más tracción a baja velocidad.
- **Diferencial** (semana 12): reparte la fuerza entre las dos ruedas traseras; mal ajustado, la interior patina.
- **Mapa de motor y entrega eléctrica** (semana 13): una entrega más suave a bajas rpm.
- **Marchas**: una primera más larga da menos fuerza en la rueda.
`,
      video: {
        query: "traction limit wheelspin explained F1 rear tyres corner exit",
        why: "Para ver qué pasa cuando las ruedas traseras de un F1 patinan a la salida de una curva lenta.",
        watch: ["Cómo dosifica el piloto el gas en las curvas lentas.", "Qué pasa cuando las ruedas traseras patinan (onboards de lluvia lo enseñan muy bien).", "Por qué no hay control de tracción en F1."],
      },
      practice: {
        kind: "case",
        caseId: "caso-5",
        steps: [
          "Abre el **Caso 5** y haz zoom en la recta de la **T3** a la **T4** (1340 a 2190 m) de la vuelta A.",
          "Mira juntos **Acelerador** y **Aceleración longitudinal**. ¿Hasta qué velocidad no llega el gas al 100 %?",
          "En el grupo **Neumáticos**, mira el **Slip ratio trasero** a la salida de la T3 en A y en B.",
          "Calcula la velocidad de cruce con la fórmula de la lección (usa P = 710 kW, μ = 1,5 y N_trasero ≈ 9000 N).",
        ],
      },
      checks: [
        { q: "¿Qué slip ratio trasero (máximo) tiene A a la salida de la T3 (1320-1400 m)?", kind: "number", answer: 0.08, tol: 0.03, unit: "", why: "Unos 0,07-0,08: tracción buena, sin patinar." },
        { q: "Velocidad de cruce con P = 710 kW, μ = 1,5 y N_trasero = 9000 N:", kind: "number", answer: 189, tol: 6, unit: "km/h", hint: "v = P / (μ·N), en m/s; después × 3,6.", why: "710 000 / 13 500 = 52,6 m/s = 189 km/h. Encaja con lo que se ve en los datos." },
        { q: "Por debajo de la velocidad de cruce, ¿qué limita la aceleración?", kind: "choice", options: ["La potencia", "El agarre de las ruedas traseras", "Los frenos", "El aire"], answer: 1, why: "El motor da más fuerza de la que aguantan los neumáticos." },
        { q: "Si un reglaje pone más carga aerodinámica atrás, la tracción en las curvas lentas...", kind: "choice", options: ["Mejora un poco", "Empeora", "No cambia"], answer: 0, why: "Más N_trasero = más μN. Aunque a baja velocidad hay poca carga aero, ayuda algo." },
      ],
      quiz: [
        { q: "La fuerza de tracción máxima es...", options: ["P·v", "μ·N_trasero", "m·g", "P/μ"], answer: 1, why: "Solo empujan las traseras." },
        { q: "Al acelerar, la carga sobre el eje trasero...", options: ["Baja", "Sube (transferencia de carga)", "No cambia", "Se anula"], answer: 1, why: "El coche se sienta atrás." },
        { q: "El slip ratio de una rueda bloqueada es...", options: ["0", "1", "−1", "0,1"], answer: 2, why: "κ = (ωr − v)/v con ω = 0." },
        { q: "¿Por qué el gas del LC26 no llega al 100 % a 150 km/h?", options: ["Ahorro de gasolina", "Manda el agarre: a fondo patinaría", "Avería", "Reglamento"], answer: 1, why: "Por debajo de ~190 km/h." },
      ],
      cards: [
        { front: "Tracción máxima", back: "F = μ · N_trasero, con N_trasero = estático + aero trasera + m·a·h/L." },
        { front: "Velocidad de cruce agarre/potencia", back: "v = P / (μ · N_trasero). LC26: ~190 km/h." },
        { front: "Slip ratio", back: "κ = (ω·r − v) / v. Tracción óptima ~0,05-0,10; > 0,15-0,2 patina; −1 bloqueo." },
        { front: "Potencia del LC26 en rueda (estimada con la telemetría)", back: "≈ 710 kW (≈ 950 CV)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w06-s3",
      title: "La salida se paga en la recta",
      concept: `
Es una de las frases más repetidas del motorsport: **la salida se paga en la recta**. Hoy la conviertes en números y entiendes por qué el mismo error cuesta muy distinto según la curva.

${FIG_SALIDA}

## El tiempo perdido en una recta

Si un coche sale de una curva con una velocidad $\\Delta v_0$ menor, esa diferencia **no desaparece de golpe**. Se va cerrando poco a poco durante la aceleración:

- Mientras **manda el agarre** (por debajo de ~190 km/h), los dos coches aceleran igual (≈1,5 g) y la diferencia de velocidad se mantiene casi constante, aunque **en distancia** se nota cada vez menos.
- Cuando **manda la potencia**, el coche más rápido acelera menos ($F = P/v$) y el más lento acelera más: la diferencia se va cerrando.
- Al final de una recta larga, los dos llegan casi a la misma velocidad punta.

El tiempo total perdido es la suma a lo largo de toda la recta:

$$\\Delta t = \\int_0^L \\left(\\frac{1}{v_B(x)} - \\frac{1}{v_A(x)}\\right) dx \\approx \\int_0^L \\frac{\\Delta v(x)}{v(x)^2}\\, dx$$

La mayor parte de la pérdida está al **principio**, donde $v$ es pequeña ($1/v^2$ grande) y $\\Delta v$ es grande. Pero la recta entera suma.

## Por qué el mismo error cuesta distinto

En el Caso 5, el piloto acelera tarde en la T3 y en la T4. El error es el mismo (unos 40-60 m de retraso), pero mira lo que cuesta:

| Curva | Tiempo perdido | Por qué |
|---|---|---|
| T3 | ~1,37 s | Curva muy lenta (61 km/h) y B se queda parado a 63 km/h unos 40 m; después viene la recta más larga |
| T4 | ~0,04 s neto | A ya acelera suave (la tracción a 85 km/h con el coche girando es limitada) y B recupera parte en la T5 |

En la T3 la pérdida es enorme por dos razones: B espera a **velocidad muy baja** (cada metro a 63 km/h cuesta 57 ms) y después viene una aceleración larga. En la T4, la referencia ya acelera con poco gas (20-30 %) durante la salida, así que esperar un poco más cuesta menos... y además B, al pisar más tarde pero más fuerte, sale con algo más de velocidad hacia la T5 y recupera parte.

> Lección para el ingeniero: **el tamaño del error no dice cuánto cuesta**. Siempre mide en el delta.

## El efecto en el resto de la vuelta

Una salida mala también afecta a lo que viene después:

- **Velocidad punta**: si la recta es corta, el coche llega a la frenada siguiente más lento. Puede frenar un poco más tarde, pero no compensa.
- **Adelantamientos**: en carrera, una buena salida es lo que permite ponerse a rebufo y adelantar en la frenada siguiente. Un coche que sale mal es un coche que no puede atacar.
- **Neumáticos**: acelerar de más (patinar) gasta y calienta los neumáticos traseros. En una carrera, eso se paga muchas vueltas después (semana 10).

## Prioridades del ingeniero

Cuando un piloto tiene varios errores, ¿por dónde empezar? Una regla práctica:

1. **Lo que más tiempo cuesta** (mirando el delta, no el tamaño del error).
2. **Lo más fácil de corregir sin riesgo** (frenadas antes que curvas rápidas).
3. **Las salidas a rectas largas**.

<div class="example">

**Cuánto cuesta esperar a baja velocidad.** Cada metro recorrido a 63 km/h (17,5 m/s) cuesta $1/17{,}5 = 57$ ms. Si la referencia en ese mismo tramo ya va a 100 km/h (27,8 m/s), solo cuesta $1/27{,}8 = 36$ ms. Diferencia: **21 ms por metro**. En 40 m de espera: 0,84 s... y todavía falta toda la aceleración posterior, con B siempre por detrás en velocidad.

</div>
`,
      video: {
        query: "F1 corner exit importance straight line speed overtaking",
        why: "Busca explicaciones de por qué la salida de la curva antes de una recta larga es clave para adelantar.",
        watch: ["Cómo una buena salida permite ponerse a rebufo.", "Qué curvas de un circuito se consideran «críticas» por la recta que viene después.", "Cómo se compara la velocidad de salida entre pilotos."],
      },
      practice: {
        kind: "case",
        caseId: "caso-5",
        steps: [
          "Abre el **Caso 5**. Mira la velocidad de A y B a lo largo de toda la recta de la **T3** a la **T4** (1340 a 2190 m).",
          "Mide la diferencia de velocidad (A − B) en 1380, 1450, 1550 y 2000 m. ¿Cómo se va cerrando?",
          "Mira el **Delta** en la misma zona: ¿dónde sube más?",
          "Compara con la salida de la **T4** (2330 a 2600 m): ¿cuánto pierde y por qué menos?",
        ],
      },
      checks: [
        { q: "A 1400 m, ¿cuánta velocidad le saca A a B?", kind: "number", answer: 35, tol: 5, unit: "km/h", why: "152 − 117 = 35 km/h." },
        { q: "¿Y a 1500 m?", kind: "number", answer: 6, tol: 3, unit: "km/h", why: "233 − 227 = 6 km/h. La diferencia se cierra rápido, porque B pisa a fondo mientras A sigue dosificando." },
        { q: "¿Dónde sube más el delta en la salida de la T3?", kind: "choice", options: ["Entre 1340 y 1400 m, mientras B espera a baja velocidad", "Al final de la recta, cerca de 2100 m", "Igual en toda la recta"], answer: 0, why: "A baja velocidad cada metro cuesta mucho (1/v²)." },
        { q: "¿Cuánto pierde B en la salida de la T4, en neto (de 2330 a 2600 m)?", kind: "number", answer: 0.04, tol: 0.03, unit: "s", why: "Unos 0,04 s netos: pierde ~0,13 s y recupera ~0,09 s al salir más rápido hacia la T5." },
      ],
      quiz: [
        { q: "¿Dónde se concentra la pérdida de una salida lenta?", options: ["Al final de la recta", "Al principio, donde la velocidad es baja y Δv grande", "Igual en todas partes", "En la frenada siguiente"], answer: 1, why: "Δt ∝ Δv/v²." },
        { q: "El mismo error de salida cuesta más en...", options: ["Una curva rápida con recta corta", "Una curva lenta antes de una recta larga", "Igual en todas", "Nunca cuesta"], answer: 1, why: "Velocidad baja y mucha recta." },
        { q: "¿Qué decide el orden de corrección de los errores?", options: ["El tamaño del error", "El tiempo que cuesta (delta) y el riesgo", "El orden de las curvas", "El azar"], answer: 1, why: "Primero lo que más cuesta y menos riesgo tiene." },
        { q: "Cada metro a 63 km/h cuesta...", options: ["5,7 ms", "57 ms", "570 ms", "0,57 ms"], answer: 1, why: "1/17,5 m/s = 57 ms." },
      ],
      cards: [
        { front: "La salida se paga en la recta", back: "Δt = ∫ Δv / v² dx. La pérdida se concentra al principio, pero dura toda la recta." },
        { front: "Caso 5: T3 frente a T4", back: "Mismo error (acelerar tarde), T3 ≈ 1,37 s y T4 ≈ 0,04 s neto. El tamaño del error no dice cuánto cuesta." },
        { front: "Prioridades del ingeniero", back: "1. Lo que más cuesta (delta). 2. Lo más fácil y sin riesgo. 3. Salidas a rectas largas." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w06-s4",
      title: "Práctica: Caso 5",
      concept: `
Hoy resuelves el **Caso 5**: un piloto que frena bien, pasa bien por las curvas, pero acelera tarde en dos salidas.

## El diagnóstico, completo

| Curva | Qué hace B | Retraso del gas fuerte | Pérdida |
|---|---|---|---|
| T3 | Se queda a 63 km/h sin gas de 1340 a 1375 m | ~38 m | ~1,37 s |
| T4 | Gas más bajo de 2350 a 2385 m, después más fuerte | ~? (mídelo) | ~0,04 s neto |

## Elegir la intensidad

Con pasos de ~20 m:

$$\\text{pasos} \\approx \\frac{\\Delta d_{\\text{gas}}}{20\\ \\text{m}}$$

En la T3, 38 m dan unos 2 pasos. **Pero ojo**: el punto donde el gas supera el 50 % no es exactamente el parámetro que controla el piloto. El piloto alumno decide cuántos metros **después del vértice** se queda a la velocidad del vértice antes de ir a fondo, y la referencia también tiene su propio margen. Así que trata tu estimación como un **punto de partida** y ajusta con la tabla de intentos.

## Una trampa en la T4

En la T4 la pérdida neta es pequeña, porque B recupera algo en la T5. Puede parecer que no merece la pena corregirla. Pero el caso solo se resuelve si te quedas a **0,02 s o menos** de la referencia: tienes que corregir las dos.

Además, en un piloto real, "recuperar en la curva siguiente" no es gratis: significa que llega a la T5 con otra velocidad, y eso cambia todo lo que viene después.

## Si te pasas

Si le pides que acelere **demasiado pronto**, pisará fuerte con el volante muy girado: el slip ratio trasero se disparará, el coche sobrevirará y perderá tiempo (o la vuelta). Míralo en el grupo **Neumáticos** (slip ratio trasero) y en **Balance y aero** (sobreviraje).

## El informe

> *Caso 5. Diagnóstico: acelera tarde en T3 (gas > 50 % 38 m después que la referencia, espera a 63 km/h, −1,37 s) y T4 (…). Órdenes: … Resultado: …*
`,
      video: {
        query: "F1 onboard slow corner exit throttle control Monaco hairpin",
        why: "Una onboard de una horquilla (Mónaco, Montreal, Shanghái) para ver lo delicado que es el gas en las curvas más lentas.",
        watch: ["Cuánto tarda el piloto en pisar a fondo tras el vértice.", "Cómo endereza el volante antes de pisar.", "Si se ven correcciones de volante (señal de que patina)."],
      },
      practice: {
        kind: "case",
        caseId: "caso-5",
        steps: [
          "Abre el **Caso 5**. Mide el retraso del gas fuerte en la **T4** (cuando supera el 50 %) igual que hiciste en la T3.",
          "Decide las órdenes para la **T3** y la **T4** y su intensidad. Manda al piloto a pista.",
          "Comprueba el delta en cada salida, el slip ratio trasero y la validez de la vuelta.",
          "Ajusta hasta que el caso salga **resuelto**. Escribe tu informe.",
        ],
      },
      checks: [
        { q: "¿Qué orden necesitan las dos curvas?", kind: "choice", options: ["Frena más tarde", "Lleva más velocidad en la curva", "Acelera antes", "Acelera más tarde"], answer: 2, why: "Es un fallo de salida." },
        { q: "Una vez resuelto, ¿cuántos pasos de «Acelera antes» has necesitado en la T3?", kind: "number", answer: 3, tol: 0, unit: "pasos", why: "Tres pasos (~60 m). El retraso medido con el gas al 50 % (38 m) se queda corto, porque la referencia también dosifica: por eso hay que comprobar." },
        { q: "¿Y en la T4?", kind: "number", answer: 3, tol: 0, unit: "pasos", why: "También tres: el fallo es del mismo tamaño en las dos curvas aunque cueste muy distinto." },
        { q: "Si te pasas con «Acelera antes», ¿qué canal se dispara?", kind: "choice", options: ["El slip ratio trasero (y el sobreviraje)", "La temperatura de frenos", "Las rpm en recta", "El freno"], answer: 0, why: "Pisa con el volante muy girado y patina atrás." },
      ],
      quiz: [
        { q: "¿Por qué hay que corregir la T4 si solo pierde 0,04 s neto?", options: ["No hace falta", "Porque el caso se resuelve a 0,02 s y porque recuperar después no es gratis", "Por estética", "Por el reglamento"], answer: 1, why: "Todo suma." },
        { q: "¿Por qué la estimación de pasos con el gas al 50 % es solo un punto de partida?", options: ["Porque es aleatoria", "Porque no mide exactamente el parámetro del piloto y la referencia también dosifica", "Porque el piloto no escucha", "Lo es exacta"], answer: 1, why: "Hay que comprobar con la siguiente vuelta." },
      ],
      cards: [
        { front: "Caso 5", back: "Acelera tarde en T3 (−1,37 s) y T4 (−0,04 s neto). Orden: acelera antes, 3 pasos en cada una." },
        { front: "Señal de pasarse con «Acelera antes»", back: "Slip ratio trasero alto y sobreviraje a la salida." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w06-s5",
      title: "Test de la salida",
      concept: `
Cierras el bloque de pilotaje por fases: frenada, paso por curva y salida. Hoy repasas la salida y juntas las tres fases en un solo mapa mental, que vas a usar en las semanas 7 y 8 para casos con varios errores.

## Resumen de la semana

**El punto de gas.** Primer toque y gas fuerte. El gas sube a medida que el volante baja (círculo de fricción).

**El límite de tracción.** $F = \\mu N_{\\text{trasero}}$. Por debajo de la velocidad de cruce ($v = P/(\\mu N)$, ~190 km/h en el LC26) manda el agarre; por encima, la potencia.

**El slip ratio.** $\\kappa = (\\omega r - v)/v$. Tracción óptima ~0,05-0,10.

**La salida se paga en la recta.** $\\Delta t = \\int \\Delta v / v^2\\, dx$. El mismo error cuesta muy distinto según la curva: mide siempre en el delta.

## El mapa de las tres fases

| | Frenada | Paso por curva | Salida |
|---|---|---|---|
| **Canal clave** | Freno, ax | Velocidad mínima, ay | Gas, velocidad tras el vértice |
| **Error típico** | Frena de más | No se atreve | Acelera tarde |
| **Error contrario** | Entra pasado | Entra pasado | Acelera de más (patina) |
| **Orden** | Frena más tarde | Lleva más velocidad | Acelera antes |
| **Paso del piloto alumno** | ~10 % de deceleración | ~3,5 % de velocidad | ~20 m |
| **Física** | $d = (v_1^2 - v_2^2)/2a$ | $v = \\sqrt{\\mu g r}$ | $F = \\mu N$, $F = P/v$ |

## Errores que se parecen

Ahora que conoces las tres fases, cuidado con confundirlas:

- **Vértice lento por frenar de más** frente a **vértice lento por no atreverse**: mira el punto de frenada. Si es el mismo, es la curva.
- **Salida lenta por acelerar tarde** frente a **salida lenta por vértice lento**: mira el gas. Si el gas sube en el mismo sitio pero la velocidad es menor desde el vértice, es la curva.
- **Freno extra en una curva rápida**: casi siempre es un síntoma de paso por curva, no de frenada.

<div class="example">

**Un ejemplo de pregunta de entrevista.** *«El piloto dice que el coche no tracciona en la curva 10. ¿Qué miras?»*

Slip ratio trasero y gas a la salida (¿patina de verdad?), volante (¿pisa con mucho giro?), sobreviraje, comparación con su compañero, y después el coche: diferencial, carga trasera, mapa de motor, presión y temperatura de los neumáticos traseros. Lo verás todo antes de acabar el curso.

</div>
`,
      video: {
        query: "F1 telemetry comparison corner entry apex exit analysis",
        why: "Busca un análisis que recorra una curva fase a fase comparando dos pilotos.",
        watch: ["Cómo separan los analistas la entrada, el vértice y la salida.", "Qué canal miran en cada fase.", "Cómo deciden en qué fase está la diferencia."],
      },
      practice: {
        kind: "case",
        caseId: "caso-2",
        steps: [
          "Abre el **Caso 2** y pulsa **Empezar el caso**. Tiene dos fallos en fases distintas.",
          "Encuentra las dos zonas con el **Delta** y, en cada una, decide la fase (frenada, curva o salida) con el mapa de la lección.",
          "Escribe en tus apuntes el diagnóstico de las dos zonas. **No mandes órdenes todavía**: resolverás este caso la semana que viene.",
          "Después haz el **test de la semana**.",
        ],
      },
      checks: [
        { q: "En el Caso 2, ¿cuánto pierde en total el piloto?", kind: "number", answer: 1.29, tol: 0.1, unit: "s", why: "Unos 1,29 s (95,960 frente a 94,666)." },
        { q: "¿En qué zona pierde más?", kind: "choice", options: ["T3", "T4", "T6-7", "T14"], answer: 1, why: "En la T4 (recta y curva): unos 0,68 s." },
        { q: "En la T4 del Caso 2, ¿cuál es la velocidad mínima de B? (A: 84,5 km/h a 2344 m)", kind: "number", answer: 77, tol: 2, unit: "km/h", why: "Unos 77 km/h, hacia 2333 m: pasa más lento por la curva." },
        { q: "La otra zona, ¿de qué fase es?", kind: "choice", options: ["Frenada", "Paso por curva", "Salida (acelera tarde)"], answer: 2, why: "En la T6-7: el gas de B sube más tarde tras el vértice." },
      ],
      quiz: [
        { q: "Canal clave de la salida:", options: ["Freno", "Gas y velocidad tras el vértice", "Temperatura", "Marcha"], answer: 1, why: "El punto de gas." },
        { q: "Velocidad de cruce agarre/potencia del LC26:", options: ["~60 km/h", "~190 km/h", "~300 km/h", "No existe"], answer: 1, why: "P/(μN) ≈ 52 m/s." },
        { q: "Salida lenta con el gas subiendo en el mismo sitio que la referencia:", options: ["Acelera tarde", "Vértice lento", "Frena tarde", "Nada"], answer: 1, why: "El problema viene de la curva." },
      ],
      cards: [
        { front: "Mapa de las tres fases: órdenes", back: "Frenada → frena más tarde. Curva → lleva más velocidad. Salida → acelera antes." },
        { front: "Mapa de las tres fases: pasos del piloto alumno", back: "Frenada ~10 % de deceleración · curva ~3,5 % de velocidad · salida ~20 m." },
        { front: "Salida lenta: ¿gas o curva?", back: "Si el gas sube en el mismo sitio pero la velocidad es menor desde el vértice, el problema es la curva." },
      ],
    },
  ],
  test: [
    { q: "¿Por qué el gas sube a medida que baja el volante?", options: ["Costumbre", "Círculo de fricción", "Motor", "Reglamento"], answer: 1, why: "Con mucho volante no queda agarre para acelerar." },
    { q: "Huella de «acelerar tarde»:", options: ["Velocidad plana tras el vértice", "Slip ratio alto", "Freno en la salida", "Más velocidad en el vértice"], answer: 0, why: "El coche espera." },
    { q: "Fuerza de tracción máxima:", options: ["μ·N_trasero", "P·v", "m·g", "μ/N"], answer: 0, why: "Solo empujan las traseras." },
    { q: "Fuerza del motor a velocidad v:", options: ["P·v", "P/v", "P/v²", "Constante"], answer: 1, why: "F = P/v." },
    { q: "Por debajo de la velocidad de cruce manda...", options: ["La potencia", "El agarre", "El aire", "Los frenos"], answer: 1, why: "El motor da más de lo que aguantan las ruedas." },
    { q: "Slip ratio de tracción óptima:", options: ["−1", "0", "0,05-0,10", "0,5"], answer: 2, why: "Por encima de ~0,15-0,2 patina." },
    { q: "La pérdida de una salida lenta se concentra...", options: ["Al principio de la recta", "Al final", "En la frenada siguiente", "No hay pérdida"], answer: 0, why: "Δv grande y v pequeña." },
    { q: "En el Caso 5, el mismo error cuesta 1,37 s en la T3 y 0,04 s en la T4. Esto enseña que...", options: ["La T4 no importa", "El tamaño del error no dice cuánto cuesta: hay que medir en el delta", "La T3 está mal", "Nada"], answer: 1, why: "Mide siempre en el delta." },
    { q: "Un paso de «Acelera antes» son unos...", options: ["2 m", "20 m", "100 m", "1 %"], answer: 1, why: "≈20 m." },
    { q: "Si te pasas con «Acelera antes», aparece...", options: ["Subviraje", "Patinaje trasero y sobreviraje", "Bloqueo", "Nada"], answer: 1, why: "Pisa con el volante girado." },
  ],
};

export default content;
