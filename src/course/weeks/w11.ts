import type { WeekContent } from "../types";
import { FIG_BAL_T3, FIG_OS_T4 } from "../figs2";

const FIG_US_OS = `<figure><svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<defs><marker id="b11a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#9a9ca5"/></marker></defs>
<text x="105" y="20" fill="#e8e9ec" text-anchor="middle">Neutro</text>
<path d="M40,230 Q40,90 170,60" fill="none" stroke="#9a9ca5" stroke-width="2" stroke-dasharray="5 4"/>
<path d="M40,230 Q40,90 170,60" fill="none" stroke="#c8f31d" stroke-width="2.5"/>
<text x="105" y="245" fill="#9a9ca5" font-size="11" text-anchor="middle">sigue la línea</text>
<text x="320" y="20" fill="#e8e9ec" text-anchor="middle">Subviraje</text>
<path d="M255,230 Q255,90 385,60" fill="none" stroke="#9a9ca5" stroke-width="2" stroke-dasharray="5 4"/>
<path d="M255,230 Q262,120 395,100" fill="none" stroke="#e76624" stroke-width="2.5"/>
<text x="320" y="245" fill="#9a9ca5" font-size="11" text-anchor="middle">el morro se va hacia fuera</text>
<text x="535" y="20" fill="#e8e9ec" text-anchor="middle">Sobreviraje</text>
<path d="M470,230 Q470,90 600,60" fill="none" stroke="#9a9ca5" stroke-width="2" stroke-dasharray="5 4"/>
<path d="M470,230 Q468,80 580,40" fill="none" stroke="#e05a7a" stroke-width="2.5"/>
<text x="535" y="245" fill="#9a9ca5" font-size="11" text-anchor="middle">la cola se va hacia fuera</text>
</svg><figcaption>Gris discontinuo: la trazada que quiere el piloto. Color: la que hace el coche. En subviraje gira menos de lo que pide el volante; en sobreviraje gira más.</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w11-s1",
      title: "Subviraje y sobreviraje",
      concept: `
"El coche no gira" y "se me va la parte de atrás" son las dos frases que más oye un ingeniero de pista. La primera es **subviraje**; la segunda, **sobreviraje**. Esta semana aprendes a verlos en los datos, a decir **dónde** y **por qué** pasan, y a separar lo que es culpa del coche de lo que es culpa del piloto.

## Las definiciones

${FIG_US_OS}

- **Subviraje** (*understeer*): las ruedas **delanteras** llegan antes a su límite que las traseras. El coche gira menos de lo que pide el volante; el morro "empuja" hacia fuera.
- **Sobreviraje** (*oversteer*): las **traseras** llegan antes a su límite. El coche gira más de lo que pide el volante; la cola se abre. Si no se corrige, trompo.
- **Neutro**: los dos ejes llegan a la vez. Es lo más rápido, pero también lo más delicado.

## En ángulos de deriva

Recuerda de la semana 9: para hacer fuerza lateral, cada neumático necesita un **ángulo de deriva** α. Si las delanteras necesitan más ángulo que las traseras ($\\alpha_F > \\alpha_R$), el coche subvira; si es al revés, sobrevira.

$$\\alpha_F > \\alpha_R \\Rightarrow \\text{subviraje} \\qquad \\alpha_F < \\alpha_R \\Rightarrow \\text{sobreviraje}$$

En la T3 de la vuelta de referencia, en el vértice: $\\alpha_F = 7{,}0°$ y $\\alpha_R = 3{,}1°$. **El LC26 subvira en la T3.**

## Por qué un coche de carreras se prepara un poco subvirador

El subviraje es **estable**: si el piloto se pasa, el coche se va recto y pierde tiempo, pero no trompea. El sobreviraje es **inestable**: si el piloto se pasa, el coche gira cada vez más, y el trompo llega en décimas de segundo. Por eso:

- Casi todos los coches de calle subviran mucho, a propósito.
- Los coches de carreras se ajustan **ligeramente** subviradores, y los pilotos más rápidos aguantan un coche más neutro o incluso un poco sobrevirador a la entrada (gira mejor).

## Los canales de balance del laboratorio

El registrador del LC26 graba dos canales, de 0 a 100 %:

- **understeer**: cuánto están las delanteras pasadas de su pico de agarre **mientras las traseras aún aguantan**.
- **oversteer**: lo mismo, al revés.

Se encienden solo **cerca del límite**: si las ruedas van por debajo del 85 % de su pico, valen 0 aunque haya algo de diferencia entre ejes. Son un "chivato" de qué eje manda en cada momento.

<div class="example">

**La vuelta de referencia, entera.** Subviraje por encima del 30 % en la T3 (1300 m), la T4 (2350-2400 m), al final de la T6-7 (3400 m) y en las curvas enlazadas T8-13 (4250-4300 m). Sobreviraje solo en dos picos cortos: la salida de la T4 al abrir gas (2407 m, 38 %) y el vértice de la T14 (4993 m, 40 %). **Diagnóstico: un coche subvirador en curvas lentas, con dos momentos de sobreviraje de tracción.**

</div>
`,
      video: {
        query: "understeer vs oversteer explained racing car",
        why: "Busca un vídeo con animaciones de subviraje y sobreviraje (Driver61, Chris Harris o similar).",
        watch: ["Qué eje pierde agarre en cada caso.", "Por qué el sobreviraje es inestable.", "Cómo corrige el piloto cada uno (contravolante, levantar)."],
      },
      practice: {
        kind: "case",
        caseId: "caso-4",
        steps: [
          "Abre el **Caso 4**, vuelta **A**, grupo **Balance y aero**: localiza los picos del canal **Subviraje** y **Sobreviraje** en toda la vuelta.",
          "Apunta en qué curvas sale subviraje y en cuáles sobreviraje.",
          "Ahora mira la vuelta **B** (el piloto alumno entra pasado en la T4 y la T14). ¿Cambia el subviraje en la salida de la T4?",
          "Mira los ángulos de deriva delante y detrás en el vértice de la T3 (grupo Neumáticos): ¿cuál es mayor?",
        ],
      },
      checks: [
        { q: "En el vértice de la T3, ¿cuánto vale α delantero?", kind: "number", answer: 7.0, tol: 0.3, unit: "°", why: "7,0° delante frente a 3,1° detrás: subviraje." },
        { q: "¿Qué eje manda en la T3 de la vuelta de referencia?", kind: "choice", options: ["El delantero: subviraje", "El trasero: sobreviraje", "Ninguno: neutro"], answer: 0, why: "α_F > α_R y el canal de subviraje llega al 57 %." },
        { q: "¿Dónde aparece el pico de sobreviraje de la salida de la T4? (distancia)", kind: "number", answer: 2407, tol: 15, unit: "m", why: "A 2407 m, justo al abrir gas: sobreviraje de tracción." },
        { q: "En el Caso 4 (entra pasado), el subviraje medio en la salida de la T4...", kind: "choice", options: ["Baja", "Sube (de 17 % a 28 %)", "Desaparece"], answer: 1, why: "Entrar demasiado rápido carga las delanteras más allá de su límite." },
      ],
      quiz: [
        { q: "Subviraje es...", options: ["Las traseras pierden agarre primero", "Las delanteras pierden agarre primero", "Frenar tarde", "Ir lento"], answer: 1, why: "El morro se va fuera." },
        { q: "¿Por qué el sobreviraje es peligroso?", options: ["Es más lento", "Es inestable: el coche gira cada vez más", "Gasta frenos", "No lo es"], answer: 1, why: "Trompo en décimas." },
        { q: "α_F > α_R significa...", options: ["Sobreviraje", "Subviraje", "Neutro", "Bloqueo"], answer: 1, why: "Las delanteras necesitan más ángulo." },
        { q: "Los canales understeer/oversteer del laboratorio valen 0...", options: ["Siempre", "Lejos del límite (por debajo del 85 % del pico)", "En recta solo", "Nunca"], answer: 1, why: "Son chivatos de límite." },
      ],
      cards: [
        { front: "Subviraje", back: "Las delanteras llegan antes al límite (α_F > α_R). Estable: el coche se va recto." },
        { front: "Sobreviraje", back: "Las traseras llegan antes al límite (α_F < α_R). Inestable: trompo si no se corrige." },
        { front: "Balance del LC26 en RISE", back: "Subvirador en curvas lentas (T3 57 %), con picos de sobreviraje de tracción en la salida de T4 y en T14." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w11-s2",
      title: "Volante, guiñada y aceleración lateral",
      concept: `
Los canales de balance del laboratorio son cómodos, pero un coche real no los tiene: nadie mide "cuánto subvira". El ingeniero los **calcula** con tres canales que sí tiene cualquier coche: el **volante**, la **velocidad de guiñada** y la **aceleración lateral**. Hoy aprendes cómo.

## El volante que haría falta sin deslizar

Si las ruedas no deslizaran, para describir una curva de radio $R$ con una batalla $L$, las ruedas delanteras tendrían que girar un ángulo:

$$\\delta_{\\text{Ackermann}} = \\frac{L}{R} \\quad (\\text{en radianes})$$

Con deriva, el piloto tiene que girar **más** o **menos** según qué eje deslice más:

$$\\boxed{\\delta = \\frac{L}{R} + (\\alpha_F - \\alpha_R)}$$

Esta es **la ecuación del balance**. Si $\\alpha_F - \\alpha_R > 0$, el piloto necesita más volante del geométrico: subviraje.

<div class="example">

**La T3, con números reales.** En el vértice: 61 km/h (16,9 m/s) y 1,6 g (15,7 m/s²). El radio sale de $a_y = v^2/R$:

$$R = \\frac{v^2}{a_y} = \\frac{16{,}9^2}{15{,}7} = 18{,}2\\ \\text{m}$$

El ángulo geométrico: $\\delta_A = 3{,}4/18{,}2 = 0{,}187$ rad $= 10{,}7°$.

El volante grabado: 76,5 % del tope. En el LC26, el tope son 19,3° de rueda, así que $\\delta = 0{,}765 \\times 19{,}3 = 14{,}8°$.

Diferencia: $14{,}8 - 10{,}7 = 4{,}1°$. Y $\\alpha_F - \\alpha_R = 7{,}0 - 3{,}1 = 3{,}9°$. **Cuadra**: el piloto gira 4° de más porque las delanteras deslizan 4° más que las traseras.

</div>

${FIG_BAL_T3}

## La velocidad de guiñada

La **guiñada** (*yaw*) es el giro del coche alrededor de su eje vertical. Si el coche sigue una curva de radio $R$ a velocidad $v$, la velocidad de guiñada "ideal" es:

$$r = \\frac{v}{R} = \\frac{a_y}{v}$$

En la T3: $r = 16{,}9/18{,}2 = 0{,}93$ rad/s $= 53$ °/s. El canal yawRate grabado: 54 °/s. Cuadra otra vez.

Lo útil es comparar la guiñada **real** con la que pediría el volante:

- Guiñada real **menor** que la del volante → el coche gira menos de lo que pide el piloto: **subviraje**.
- Guiñada real **mayor** → gira más: **sobreviraje**. Si además la guiñada se dispara sin que el volante se mueva, el coche está empezando a trompear.

## El gradiente de subviraje

Si dibujas el volante frente a la aceleración lateral en muchas curvas, sale casi una recta:

$$\\delta = \\frac{L}{R} + K \\cdot a_y$$

La pendiente $K$ (en grados por g) es el **gradiente de subviraje**. $K > 0$: subvirador. $K = 0$: neutro. $K < 0$: sobrevirador. Es el número con el que un ingeniero resume el balance de un coche en una tarde de pruebas.
`,
      video: {
        query: "steering angle yaw rate lateral acceleration understeer gradient explained",
        why: "Busca una explicación del gradiente de subviraje (por ejemplo, de un curso de dinámica vehicular o de un canal de ingeniería).",
        watch: ["El ángulo de Ackermann L/R.", "Cómo se calcula el gradiente de subviraje en un ensayo en círculo.", "Qué significa K positivo, cero y negativo."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1**, vuelta **A**. Ve al vértice de la **T14** (velocidad mínima hacia los 4990 m).",
          "Lee la velocidad, la aceleración lateral y el volante (grupo Pilotaje) en ese punto.",
          "Calcula R, el ángulo geométrico L/R (L = 3,4 m) y compáralo con el volante × 19,3°.",
          "Calcula la velocidad de guiñada ideal v/R y compárala con el canal de guiñada.",
        ],
      },
      checks: [
        { q: "T14: 78 km/h y 1,5 g en el vértice. ¿Cuánto vale R?", kind: "number", answer: 32, tol: 2, unit: "m", hint: "v = 21,7 m/s; a_y = 1,5 × 9,81", why: "21,7²/14,7 ≈ 32 m." },
        { q: "Con R = 32 m y L = 3,4 m, ¿cuánto vale el ángulo geométrico?", kind: "number", answer: 6.1, tol: 0.3, unit: "°", why: "3,4/32 = 0,106 rad = 6,1°." },
        { q: "Velocidad de guiñada ideal en la T14:", kind: "number", answer: 39, tol: 3, unit: "°/s", why: "21,7/32 = 0,68 rad/s ≈ 39 °/s (el canal marca unos 35: gira algo menos, un poco de subviraje)." },
        { q: "Si el piloto necesita más volante del geométrico, el coche...", kind: "choice", options: ["Sobrevira", "Subvira", "Es neutro"], answer: 1, why: "δ − L/R = α_F − α_R > 0." },
      ],
      quiz: [
        { q: "La ecuación del balance es...", options: ["δ = L/R + (α_F − α_R)", "δ = v/R", "δ = μ g", "δ = L·R"], answer: 0, why: "Geometría más diferencia de derivas." },
        { q: "La velocidad de guiñada ideal es...", options: ["v·R", "v/R", "R/v", "a_y·v"], answer: 1, why: "r = v/R = a_y/v." },
        { q: "El gradiente de subviraje K > 0 significa...", options: ["Sobrevirador", "Subvirador", "Neutro", "Sin datos"], answer: 1, why: "Más volante por cada g." },
        { q: "Guiñada que se dispara sin mover el volante:", options: ["Subviraje", "Inicio de trompo (sobreviraje)", "Normal", "Frenada"], answer: 1, why: "El coche gira solo." },
      ],
      cards: [
        { front: "Ecuación del balance", back: "δ = L/R + (α_F − α_R)" },
        { front: "Guiñada ideal", back: "r = v/R = a_y/v" },
        { front: "Gradiente de subviraje", back: "δ = L/R + K·a_y. K > 0 subvirador, K < 0 sobrevirador." },
        { front: "T3 en números", back: "R 18 m · δ geométrico 10,7° · volante 14,8° · α_F − α_R 3,9°." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w11-s3",
      title: "Balance por fases",
      concept: `
"El coche subvira" no es suficiente. Un ingeniero pregunta siempre **dónde**: ¿a la entrada, en el vértice o a la salida? Cada fase tiene causas distintas y soluciones distintas.

## Las tres fases

| Fase | Qué pasa | Transferencia de carga | Causas típicas de desequilibrio |
|---|---|---|---|
| **Entrada** (frenando y girando) | El piloto suelta el freno poco a poco | Hacia **delante** | Reparto de frenada, diferencial de entrada, frenar en curva |
| **Vértice** (sin pedales o casi) | Velocidad mínima, máximo giro | Lateral | Barras, muelles, balance aero, compuesto |
| **Salida** (acelerando) | El piloto abre gas | Hacia **atrás** | Diferencial de salida, tracción, gas demasiado pronto |

Lo intuitivo:

- **Entrada**: al frenar, se carga el eje delantero y se descarga el trasero. Las delanteras tienen más agarre y las traseras menos: tendencia a **sobrevirar** al entrar. Si el reparto de frenada va muy atrás, las traseras frenan de más y la cola se va.
- **Vértice**: el balance "puro" del coche: barras, muelles y aerodinámica.
- **Salida**: al acelerar, el par del motor pasa por las traseras y les come agarre lateral (círculo de fricción, semana 3). Tendencia a **sobrevirar** si se acelera fuerte; a **subvirar** si el diferencial bloquea mucho y empuja el coche recto.

## El LC26 por fases

${FIG_OS_T4}

Con los canales de balance de la vuelta de referencia, por fases (media del canal en cada fase):

| Curva | Entrada | Vértice | Salida |
|---|---|---|---|
| T3 | sub. 0 % | **sub. 57 %** | sub. 0 % |
| T4 | sub. 0 % | sub. 15 % | sub. 17 % (+ pico de sobreviraje 38 % al abrir gas) |
| T6-7 | 0 % | sub. 4 % | 0 % |
| T14 | — | sobreviraje 4 % (pico 40 %) | 0 % |

<div class="example">

**Lectura de ingeniero.** El LC26 no tiene problemas a la entrada (el ABS y el reparto de serie funcionan). En las curvas lentas **subvira en el vértice**: le falta agarre delante cuando más gira. Y tiene **sobreviraje de tracción** puntual en las salidas lentas (T4) y en la T14, donde la rueda trasera interior, casi sin carga, patina (slip ratio 0,5).

Las soluciones serían distintas: para el vértice, barra delantera más blanda o más carga aero delante; para la tracción, diferencial o un pedal de gas más progresivo. Lo verás con el ingeniero de mecánica la semana que viene.

</div>

## Cómo se separan las fases en los datos

1. **Entrada**: desde que el piloto empieza a frenar hasta el vértice, con freno > 3 %.
2. **Vértice**: el tramo alrededor de la velocidad mínima, sin freno y con poco gas.
3. **Salida**: desde que el gas pasa del 30 % hasta que llega al 90 %.

En cada fase se mira la media del subviraje y el sobreviraje (o, en un coche real, de $\\delta - L/R$).
`,
      video: {
        query: "corner entry mid corner exit balance race car setup explained",
        why: "Busca una explicación del balance por fases de curva (entrada, vértice, salida) y qué partes del reglaje afectan a cada una.",
        watch: ["Por qué el coche tiende a sobrevirar a la entrada al frenar.", "Qué afecta al vértice (barras, aero).", "El sobreviraje de tracción a la salida."],
      },
      practice: {
        kind: "case",
        caseId: "caso-4",
        steps: [
          "Abre el **Caso 4** (el piloto alumno entra pasado en la T4 y la T14). Compara A y B en la **T4**.",
          "Divide la curva en entrada, vértice y salida con los canales de freno y gas.",
          "En cada fase, compara el subviraje y el sobreviraje de A y de B.",
          "Escribe en tus apuntes: ¿en qué fase cambia más el balance cuando el piloto entra pasado?",
        ],
      },
      checks: [
        { q: "¿En qué fase subvira más el LC26 en la T3?", kind: "choice", options: ["Entrada", "Vértice", "Salida"], answer: 1, why: "57 % en el vértice, 0 en entrada y salida." },
        { q: "Al frenar, la carga se va hacia delante. ¿Qué tendencia crea?", kind: "choice", options: ["Subviraje", "Sobreviraje (traseras descargadas)", "Ninguna"], answer: 1, why: "Las traseras tienen menos agarre." },
        { q: "En el Caso 4, ¿cuánto sube el subviraje medio en la salida de la T4?", kind: "number", answer: 11, tol: 3, unit: "puntos", why: "De 17 % a 28 %: +11 puntos." },
        { q: "Para el sobreviraje de tracción de la salida de la T4, se tocaría...", kind: "choice", options: ["El alerón delantero", "El diferencial (salida) o la forma de dar gas", "La presión del delantero"], answer: 1, why: "Es un problema de tracción en el eje trasero." },
      ],
      quiz: [
        { q: "A la entrada de curva, la carga se transfiere...", options: ["Hacia atrás", "Hacia delante", "No cambia", "Hacia arriba"], answer: 1, why: "Frenada." },
        { q: "El balance en el vértice depende sobre todo de...", options: ["El reparto de frenada", "Barras, muelles y aerodinámica", "El combustible", "El motor"], answer: 1, why: "Es el balance puro." },
        { q: "Sobreviraje de tracción:", options: ["Al frenar", "Al acelerar a la salida", "En recta", "Nunca"], answer: 1, why: "El par come agarre lateral atrás." },
      ],
      cards: [
        { front: "Las tres fases del balance", back: "Entrada (freno, carga delante), vértice (balance puro), salida (gas, carga atrás)." },
        { front: "Causas por fase", back: "Entrada: reparto de frenada, diferencial de entrada. Vértice: barras, muelles, aero. Salida: diferencial de salida, tracción." },
        { front: "LC26 por fases", back: "Sin problemas a la entrada; subviraje en el vértice de curvas lentas; sobreviraje de tracción puntual (T4, T14)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w11-s4",
      title: "¿Piloto o coche?",
      concept: `
El piloto vuelve al garaje: *"El coche subvira en la T4"*. Antes de tocar el reglaje, el ingeniero tiene que responder una pregunta incómoda: **¿es el coche, o es cómo lo conduce?** Un piloto que entra demasiado rápido provoca subviraje en cualquier coche.

## Las huellas de cada uno

| Síntoma | Si es el **piloto** | Si es el **coche** |
|---|---|---|
| Subviraje en una curva | Velocidad de entrada más alta que otras vueltas; frena más tarde; pasa solo en esa vuelta | Aparece en todas las vueltas y en todas las curvas parecidas, a la velocidad normal |
| Sobreviraje a la salida | Gas brusco (pendiente del gas muy alta), gas antes de enderezar | Aparece con un gas suave y progresivo |
| Bloqueo | Pedal muy brusco, frena girando | Aparece siempre en la misma rueda (reparto de frenada) |

La clave: **comparar** con una referencia. Con otras vueltas del mismo piloto, con el compañero de equipo o con una vuelta de referencia.

## El experimento: piloto contra coche

Tienes dos formas de cambiar el subviraje de la T4 en nuestro laboratorio:

**1. El piloto** (Caso 4: el piloto alumno entra pasado):

| | Referencia | Caso 4 |
|---|---|---|
| Velocidad mínima en la T4 | 84 km/h | 84 km/h |
| Subviraje medio, salida de la T4 | 17 % | **28 %** |
| Sobreviraje en el vértice | 0 % | 5 % |
| Vuelta | 94,666 s | 94,422 s, **inválida** |

**2. El coche** (barra estabilizadora delantera un 50 % más blanda, con el piloto de referencia):

| | Base | Barra delantera −50 % |
|---|---|---|
| Subviraje medio, vértice de la T4 | 15 % | **10 %** |
| Subviraje medio, salida de la T4 | 17 % | **11 %** |
| Subviraje medio en curva, toda la vuelta | 5,7 % | **4,8 %** |
| Vuelta | 94,552 s | **94,510 s** (válida) |

<div class="example">

**Lectura.** Los dos cambian el subviraje, pero de forma distinta. El piloto, al entrar pasado, **aumenta** el subviraje y **además** se sale de pista. La barra blanda lo **reduce** en todas las curvas, sin cambiar la forma de conducir, y gana 0,04 s. Si el piloto dice "subvira" y los datos muestran que entra 5 km/h más rápido que siempre, la respuesta no es la barra: es hablar con el piloto.

</div>

## Cómo se lo dices al piloto

Los pilotos son muy sensibles a que les digan que el problema son ellos. Un buen ingeniero de pista:

1. **Enseña los datos**, no opiniones: "En la vuelta 5 entraste a 92 y en la 3 a 87; en la 5 subvirabas, en la 3 no".
2. **Propone un cambio concreto**: "Prueba a frenar 5 m antes y ver si gira mejor".
3. **Si el problema se repite** con la conducción correcta, entonces se toca el coche.
`,
      video: {
        query: "F1 race engineer driver feedback understeer data debrief",
        why: "Busca un vídeo sobre cómo trabaja un ingeniero de pista con el piloto (debrief) o radios de equipo explicadas.",
        watch: ["Cómo traduce el ingeniero las sensaciones del piloto a datos.", "Cómo se decide si se toca el coche.", "El tono de la comunicación."],
      },
      practice: {
        kind: "mech",
        steps: [
          "Abre la pestaña **Ingeniero de mecánica**.",
          "Pon la **barra estabilizadora delantera** a **−50 %** y lanza la vuelta (tarda unos 30 segundos).",
          "En el visor, compara con la vuelta base el canal **Subviraje** en la T3 y la T4.",
          "Ahora abre el **Caso 4** y compara A y B en la T4. Escribe en tus apuntes las diferencias entre un subviraje del piloto y uno del coche.",
        ],
      },
      checks: [
        { q: "Con la barra delantera −50 %, ¿cuánto baja el subviraje medio en la salida de la T4?", kind: "number", answer: 6, tol: 2, unit: "puntos", why: "De 17 % a 11 %." },
        { q: "¿Cuánto tiempo gana la barra delantera −50 %?", kind: "number", answer: 0.04, tol: 0.02, unit: "s", why: "94,552 → 94,510 s." },
        { q: "El piloto dice que subvira en la T4; los datos dicen que entró 6 km/h más rápido que en las otras vueltas. Lo primero es...", kind: "choice", options: ["Ablandar la barra delantera", "Hablar con el piloto: es su entrada", "Cambiar el alerón"], answer: 1, why: "El síntoma viene de la conducción." },
      ],
      quiz: [
        { q: "Un subviraje que aparece solo en una vuelta y con más velocidad de entrada es...", options: ["Del coche", "Del piloto", "Del neumático", "Del motor"], answer: 1, why: "Comparar con otras vueltas." },
        { q: "Una barra delantera más blanda...", options: ["Aumenta el subviraje", "Reduce el subviraje", "No cambia nada", "Bloquea ruedas"], answer: 1, why: "Más agarre relativo delante." },
        { q: "Al dar feedback al piloto, lo mejor es...", options: ["Opinar", "Enseñar datos y proponer un cambio concreto", "Callarse", "Cambiar el coche sin decir nada"], answer: 1, why: "Datos, no opiniones." },
      ],
      cards: [
        { front: "¿Piloto o coche? La clave", back: "Comparar con una referencia: otras vueltas, el compañero, la vuelta de referencia." },
        { front: "Barra delantera −50 % en el LC26", back: "Subviraje T4 15/17 % → 10/11 %; vuelta 0,04 s más rápida." },
        { front: "Feedback al piloto", back: "Datos (no opiniones) → cambio concreto → si se repite, tocar el coche." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w11-s5",
      title: "Test del balance",
      concept: `
Repaso de la semana y un ejercicio completo de diagnóstico.

## Resumen

- **Subviraje**: delanteras al límite primero ($\\alpha_F > \\alpha_R$). **Sobreviraje**: traseras primero.
- **Ecuación del balance**: $\\delta = L/R + (\\alpha_F - \\alpha_R)$.
- **Guiñada ideal**: $r = v/R = a_y/v$. Real menor → subviraje; mayor → sobreviraje.
- **Gradiente de subviraje**: $\\delta = L/R + K a_y$.
- **Fases**: entrada (freno, carga delante, tendencia a sobrevirar), vértice (balance puro), salida (gas, tracción).
- **Piloto o coche**: comparar siempre con una referencia.

## Ejercicio de diagnóstico

Un informe de ingeniero tiene siempre la misma forma:

1. **Síntoma**: qué dice el piloto o qué se ve.
2. **Dónde**: curva y fase.
3. **Evidencia**: canales y números.
4. **Causa probable**: piloto o coche, y qué parte del coche.
5. **Propuesta**: un cambio concreto y cómo se medirá si funciona.

<div class="example">

**Ejemplo con la vuelta de referencia.**

1. Síntoma: el coche no gira en las curvas lentas.
2. Dónde: vértice de la T3 y de la T4.
3. Evidencia: subviraje 57 % en el vértice de la T3; $\\alpha_F - \\alpha_R = 3{,}9°$; el volante va 4° por encima del geométrico.
4. Causa: el coche (pasa en todas las vueltas a la velocidad normal). Falta agarre delante en curva lenta.
5. Propuesta: barra delantera −50 %. Medida: subviraje en el vértice de la T4 y tiempo de vuelta. Resultado del laboratorio: 15 → 10 %, −0,04 s.

</div>
`,
      video: {
        query: "race engineer debrief report telemetry understeer oversteer",
        why: "Busca cualquier vídeo de un debrief técnico o de análisis de telemetría de un piloto real.",
        watch: ["Cómo ordenan la información.", "Qué canales enseñan.", "Qué cambios proponen."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1**, vuelta **A**, y elige una curva que no sea la T3: la **T6-7** o la **T14**.",
          "Haz un informe de cinco puntos (síntoma, dónde, evidencia, causa, propuesta) en tus apuntes.",
          "Haz el **test de la semana**.",
        ],
      },
      checks: [
        { q: "Un informe de diagnóstico tiene... (número de puntos)", kind: "number", answer: 5, tol: 0, unit: "", why: "Síntoma, dónde, evidencia, causa, propuesta." },
        { q: "En la T14 de la vuelta de referencia, ¿qué aparece en el vértice?", kind: "choice", options: ["Subviraje fuerte", "Un pico corto de sobreviraje con la trasera interior patinando", "Nada"], answer: 1, why: "Pico del 40 % con slip ratio 0,5 en la trasera interior." },
      ],
      quiz: [
        { q: "δ − L/R mide...", options: ["La velocidad", "α_F − α_R: el balance", "La guiñada", "El radio"], answer: 1, why: "La ecuación del balance." },
        { q: "El primer paso de un diagnóstico es...", options: ["Cambiar el coche", "Describir el síntoma", "Llamar al piloto", "Ir más rápido"], answer: 1, why: "Síntoma → dónde → evidencia → causa → propuesta." },
      ],
      cards: [
        { front: "Informe de diagnóstico", back: "Síntoma · dónde (curva y fase) · evidencia · causa · propuesta con su medida." },
      ],
    },
  ],
  test: [
    { q: "Subviraje significa que...", options: ["Las traseras pierden agarre primero", "Las delanteras pierden agarre primero", "El coche frena", "El motor falla"], answer: 1, why: "α_F > α_R." },
    { q: "¿Por qué los coches se preparan un poco subviradores?", options: ["Es más rápido siempre", "Es estable", "Lo exige el reglamento", "Gasta menos"], answer: 1, why: "El sobreviraje es inestable." },
    { q: "La ecuación del balance:", options: ["δ = L/R + (α_F − α_R)", "δ = R/L", "δ = v²/R", "δ = μ"], answer: 0, why: "Geometría + deriva." },
    { q: "Radio de una curva a 61 km/h y 1,6 g:", options: ["~5 m", "~18 m", "~60 m", "~180 m"], answer: 1, why: "16,9²/15,7 ≈ 18 m." },
    { q: "La guiñada ideal es...", options: ["v·R", "v/R", "a_y·R", "L/R"], answer: 1, why: "r = v/R." },
    { q: "K > 0 en el gradiente de subviraje:", options: ["Sobrevirador", "Subvirador", "Neutro", "No existe"], answer: 1, why: "Más volante por g." },
    { q: "Al frenar en la entrada, la tendencia es...", options: ["Subviraje", "Sobreviraje", "Ninguna", "Bloqueo seguro"], answer: 1, why: "Traseras descargadas." },
    { q: "El LC26 en RISE subvira sobre todo...", options: ["A la entrada", "En el vértice de las curvas lentas", "En recta", "Nunca"], answer: 1, why: "T3 57 %." },
    { q: "Subviraje que solo aparece cuando el piloto entra más rápido:", options: ["Coche", "Piloto", "Neumático", "Aero"], answer: 1, why: "Comparar con referencia." },
    { q: "La barra delantera más blanda en el LC26...", options: ["Aumenta el subviraje", "Lo reduce y gana 0,04 s", "No cambia", "Rompe el coche"], answer: 1, why: "15 → 10 % en el vértice de la T4." },
  ],
};

export default content;
