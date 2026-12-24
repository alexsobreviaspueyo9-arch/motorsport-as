import type { WeekContent } from "../types";

/** Carreras simuladas en el laboratorio (24 dic 2026): 25 vueltas de RISE, parada de 22 s */
const RACES: [string, string, string, string, string][] = [
  ["Medio 25 (sin parar)", "0", "39:16,216", "39:16,216", "—"],
  ["Duro 25 (sin parar)", "0", "39:21,482", "39:21,482", "+5,3 s"],
  ["Blando 12 → Blando 13", "1", "39:10,706", "39:32,706", "+16,5 s"],
  ["Blando 10 → Medio 15", "1", "39:13,258", "39:35,258", "+19,0 s"],
  ["Medio 13 → Blando 12", "1", "39:13,218", "39:35,218", "+19,0 s"],
  ["Blando 25 (sin parar)", "0", "39:51,762", "39:51,762", "+35,5 s"],
  ["Blando 8 → 8 → 9", "2", "39:10,388", "39:54,388", "+38,2 s"],
];
const RACE_TABLE = `| Estrategia | Paradas | Tiempo en pista | Total (con paradas) | Frente a la mejor |\n|---|---|---|---|---|\n${RACES.map((r) => `| ${r.join(" | ")} |`).join("\n")}`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w17-s1",
      title: "Ritmo de carrera y consistencia",
      concept: `
Esta semana eres **ingeniero de estrategia**. Es un puesto muy cercano a lo que hace un project manager: decidir con datos incompletos, bajo presión de tiempo, comparando opciones por su coste y su riesgo.

## Vuelta rápida frente a ritmo de carrera

- **Vuelta rápida** (clasificación): poco combustible, neumáticos nuevos, todo al límite una vuelta.
- **Ritmo de carrera**: la media de muchas vueltas con combustible, neumáticos que se gastan y tráfico.

Un coche puede ser el más rápido a una vuelta y no en carrera (gasta más los neumáticos, o se calienta en el aire sucio). La carrera se gana con el **tiempo total**:

$$T_{\\text{carrera}} = \\sum_{n=1}^{N} t_n + N_{\\text{paradas}} \\cdot t_{\\text{parada}}$$

## La consistencia

Un piloto real no da dos vueltas iguales. Se mide con la **desviación típica**:

$$\\sigma = \\sqrt{\\frac{1}{N-1}\\sum (t_n - \\bar t)^2}$$

Un piloto de F1 en una tanda limpia tiene una σ de 0,1-0,2 s; un piloto aficionado, de 0,5-1 s. La consistencia importa por dos razones: el tiempo total y la **previsibilidad**. Un estratega planifica mejor con un piloto consistente.

<div class="example">

**Nuestro laboratorio es perfecto.** El autopiloto del LC26 es determinista: con el mismo coche y el mismo estado de neumáticos y combustible, da siempre el mismo tiempo. Eso tiene una ventaja enorme para aprender: cualquier diferencia viene del coche, los neumáticos o la estrategia, no del piloto. En la realidad, el ingeniero tiene que separar todo eso del ruido del piloto, y por eso hace muchas vueltas y mira medias y tendencias.

</div>

## Cómo se compara el ritmo de dos coches

1. Coger las vueltas "limpias" (sin tráfico, sin errores, sin vuelta de salida).
2. Corregir por combustible (semana 10).
3. Comparar las **medias** y las **pendientes** (degradación).
4. Mirar la σ: una diferencia de 0,1 s con σ = 0,3 s no es significativa con pocas vueltas.

Para saber si una diferencia es real, una regla rápida: el error de la media es $\\sigma/\\sqrt{N}$. Con σ = 0,3 s y 9 vueltas, ±0,1 s.
`,
      video: {
        query: "F1 race pace analysis explained long run consistency",
        why: "Busca un análisis de ritmo de carrera de F1 (por ejemplo, de un canal de datos como F1 Tempo o Peter Windsor).",
        watch: ["Cómo se limpian las vueltas.", "Cómo se compara el ritmo de dos pilotos.", "Por qué la vuelta rápida no siempre dice quién ganará."],
      },
      practice: {
        kind: "strategy",
        steps: [
          "Abre la pestaña **Estrategia**, modo **Tanda larga**, y simula 8 vueltas con **medios**.",
          "Corrige por combustible (0,024 s/kg) y calcula la media de las vueltas 2 a 8.",
          "Calcula la desviación típica de los tiempos corregidos: ¿es casi cero? ¿Por qué?",
          "Imagina un piloto real con σ = 0,25 s: ¿cuántas vueltas necesitarías para medir su ritmo con un error de ±0,05 s?",
        ],
      },
      checks: [
        { q: "Error de la media con σ = 0,25 s y 25 vueltas:", kind: "number", answer: 0.05, tol: 0.005, unit: "s", why: "0,25/√25 = 0,05 s." },
        { q: "Vueltas necesarias para ±0,05 s con σ = 0,25 s:", kind: "number", answer: 25, tol: 1, unit: "", why: "N = (σ/0,05)² = 25." },
        { q: "¿Por qué la σ del autopiloto es casi cero?", kind: "choice", options: ["Porque va lento", "Porque es determinista: mismo estado, mismo tiempo", "Por error"], answer: 1, why: "Solo cambian combustible y neumáticos." },
      ],
      quiz: [
        { q: "La carrera se gana con...", options: ["La vuelta rápida", "El tiempo total", "La velocidad punta", "La salida"], answer: 1, why: "Suma de vueltas + paradas." },
        { q: "La consistencia se mide con...", options: ["La media", "La desviación típica", "El máximo", "La moda"], answer: 1, why: "σ." },
        { q: "El error de la media de N vueltas es...", options: ["σ·N", "σ/√N", "σ/N²", "N/σ"], answer: 1, why: "Estadística básica." },
      ],
      cards: [
        { front: "Tiempo de carrera", back: "T = Σ t_n + paradas × t_parada" },
        { front: "Consistencia", back: "σ de los tiempos. F1: 0,1-0,2 s. Error de la media: σ/√N." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w17-s2",
      title: "Combustible y peso",
      concept: `
## Cuánto cuesta cada kilo

En la semana 10 estimaste el efecto del combustible con las tandas largas (~0,024 s/kg). Hoy lo mides directamente: el laboratorio deja salir con más o menos combustible.

| Combustible extra | Vuelta 1 | Vuelta 2 | Frente a la base (vuelta 1) |
|---|---|---|---|
| −20 kg | 94,284 | 94,116 | −0,456 s |
| 0 (base, 37,4 kg) | 94,740 | 94,590 | — |
| +20 kg | 95,190 | 95,032 | +0,450 s |
| +40 kg | 95,614 | 95,454 | +0,874 s |

$$k_{\\text{comb}} = \\frac{0{,}874}{40} = 0{,}022\\ \\text{s/kg}$$

Casi lineal. La regla de la F1 (0,03 s/kg) es del mismo orden; depende del circuito (más en los que tienen muchas frenadas y aceleraciones).

## Por qué pesa tanto

Más masa significa:

- Más fuerza para **acelerar** ($F = ma$).
- Más distancia de **frenada** (la carga aero no crece con el peso).
- Menos velocidad en **curva**: el agarre aero $\\mu k v^2$ no crece con la masa, pero la fuerza centrífuga $m v^2/R$ sí.

## La cuenta del combustible

El LC26 gasta **1,26 kg por vuelta** en RISE. Para una carrera de 25 vueltas:

$$m_{\\text{comb}} = 25 \\times 1{,}26 + \\text{margen} = 31{,}5 + \\text{margen}$$

El reglamento obliga a llegar con una muestra en el depósito (en F1, 1 litro) y nadie quiere quedarse sin combustible en la última vuelta. Pero cada kilo de más se paga **en todas las vueltas** mientras se lleva.

<div class="example">

**Cuánto cuesta un margen de 5 kg.** El primer kilo extra se lleva toda la carrera; como el combustible se va quemando de forma uniforme, el coste medio de llevar 5 kg de más durante 25 vueltas es:

$$\\Delta T = 5 \\times 0{,}022 \\times 25 = 2{,}75\\ \\text{s}$$

(Los 5 kg extra no se queman: llegan al final.) Casi 3 segundos de carrera. Por eso los equipos calculan el combustible con mucha precisión, y a veces piden al piloto **ahorrar** (levantar antes de frenar, *lift and coast*) para salir con menos.

</div>

## Ahorrar combustible: lift and coast

Levantar el pie 100-200 m antes del punto de frenada y dejar que el coche ruede gasta mucho menos combustible y pierde poco tiempo, porque el coche ya iba a frenar. Además, en 2026, el MGU-K recupera energía mientras el coche rueda. Es uno de los primeros mensajes de radio que oirás en cualquier carrera.
`,
      video: {
        query: "F1 fuel load lap time effect lift and coast explained",
        why: "Busca un vídeo sobre el efecto del combustible en el tiempo por vuelta y el «lift and coast».",
        watch: ["Cuánto cuesta cada kilo de combustible.", "Qué es lift and coast.", "Por qué los equipos no llenan el depósito."],
      },
      practice: {
        kind: "strategy",
        steps: [
          "Abre la pestaña **Estrategia**, modo **Tanda larga**, y simula 3 vueltas con **medios**.",
          "Compara el combustible de cada vuelta: ¿cuánto baja por vuelta?",
          "Con la tabla de la lección, calcula cuánto cuesta en una carrera de 25 vueltas salir con 10 kg de más.",
          "Calcula el combustible mínimo para 25 vueltas con un margen de 1,5 kg.",
        ],
      },
      checks: [
        { q: "Coste por kilo medido en el laboratorio:", kind: "number", answer: 0.022, tol: 0.002, unit: "s/kg", why: "0,874/40 = 0,022 s/kg." },
        { q: "Coste de llevar 10 kg de más durante 25 vueltas:", kind: "number", answer: 5.5, tol: 0.3, unit: "s", why: "10 × 0,022 × 25 = 5,5 s." },
        { q: "Combustible mínimo para 25 vueltas con 1,5 kg de margen:", kind: "number", answer: 33, tol: 0.1, unit: "kg", why: "25 × 1,26 + 1,5 = 33 kg." },
      ],
      quiz: [
        { q: "El combustible afecta al tiempo...", options: ["Casi nada", "Unas centésimas por kilo y vuelta", "Segundos por kilo", "Solo en la salida"], answer: 1, why: "~0,022 s/kg." },
        { q: "Lift and coast es...", options: ["Frenar más tarde", "Levantar antes de frenar para ahorrar", "Acelerar antes", "Una parada"], answer: 1, why: "Ahorro de combustible." },
        { q: "Más masa reduce la velocidad en curva porque...", options: ["La carga aero no crece con la masa", "El motor pierde potencia", "Los frenos se calientan", "No la reduce"], answer: 0, why: "Centrífuga ∝ m; agarre aero no." },
      ],
      cards: [
        { front: "Efecto del combustible en el LC26", back: "≈ 0,022 s por kg y vuelta (medido: +40 kg = +0,87 s)." },
        { front: "Combustible para una carrera", back: "vueltas × consumo + margen. LC26 en RISE: 1,26 kg/vuelta." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w17-s3",
      title: "Cuándo parar",
      concept: `
La decisión estratégica básica: **¿cuántas paradas, cuándo y con qué neumáticos?**

## El balance de una parada

Una parada cuesta el **tiempo perdido en el pit lane** (entrar, pasar a velocidad limitada, cambiar ruedas, salir). En F1 son unos 20-25 s según el circuito. En nuestro laboratorio, **22 s**.

Una parada compensa si los neumáticos nuevos ganan más tiempo del que cuesta la parada:

$$\\sum_{n} \\big(t_{\\text{viejo}}(n) - t_{\\text{nuevo}}(n)\\big) > t_{\\text{parada}}$$

Con una degradación lineal $d$ (s por vuelta de neumático), después de una parada en la vuelta $p$ de una carrera de $N$ vueltas, se ganan aproximadamente:

$$\\Delta \\approx d \\cdot p \\cdot (N - p)$$

El máximo es parar a mitad de carrera: $d N^2/4$. La parada compensa si $d N^2/4 > t_{\\text{parada}}$.

<div class="example">

**¿Una parada en RISE?** Con una degradación de unos 0,01 s/vuelta (nuestros neumáticos casi no se degradan antes del precipicio) y 25 vueltas:

$$\\Delta_{\\text{máx}} = 0{,}01 \\times 25^2 / 4 = 1{,}6\\ \\text{s}$$

Mucho menos que 22 s. **Parar no compensa salvo para evitar el precipicio.** En un circuito de F1 con mucha degradación (0,1 s/vuelta, 60 vueltas): $0{,}1 \\times 3600/4 = 90$ s. Ahí sí compensa, incluso dos veces.

</div>

## Las carreras simuladas

${RACE_TABLE}

Lecturas:

1. **Medio sin parar** gana: no llega al precipicio y no paga parada.
2. **Blando + blando** es el más rápido **en pista** (5,5 s menos que el medio), pero la parada de 22 s se lo come. Compensaría con una parada de menos de 5,5 s, que no existe.
3. **Blando sin parar** se cae por el precipicio en la vuelta 21: tres vueltas inválidas y 35 s perdidos.
4. **Dos paradas** es lo peor: 44 s en el pit lane.
5. **El orden** (blando primero o medio primero) casi no cambia el total aquí.

## La regla de los dos compuestos

En la F1 real, en carrera seca hay que usar **al menos dos compuestos distintos**: el "medio sin parar" no estaría permitido. Entonces la pregunta pasa a ser *qué dos compuestos y cuándo cambiar*. Nuestro laboratorio no tiene esa regla, pero puedes simularla tú.
`,
      video: {
        query: "F1 pit stop strategy explained one stop vs two stop",
        why: "Busca una explicación de cómo se decide entre una y dos paradas en F1.",
        watch: ["Cuánto cuesta una parada en tiempo.", "Cómo influye la degradación en el número de paradas.", "La regla de los dos compuestos."],
      },
      practice: {
        kind: "strategy",
        steps: [
          "Abre la pestaña **Estrategia**, modo **Carrera**. Simula **Medio 25** sin paradas (unos 2 minutos).",
          "Simula **Blando 12 → Blando 13** con una parada de 22 s y compara el total y el tiempo en pista.",
          "Cambia el **tiempo perdido por parada** a 5 s y repite: ¿cambia la estrategia ganadora?",
          "Diseña tu estrategia con la regla de los dos compuestos y simúlala.",
        ],
      },
      checks: [
        { q: "Diferencia de tiempo en pista entre Blando 12 → 13 y Medio 25:", kind: "number", answer: 5.5, tol: 0.2, unit: "s", why: "2356,216 − 2350,706 = 5,51 s." },
        { q: "¿A partir de qué tiempo de parada compensaría Blando 12 → 13?", kind: "number", answer: 5.5, tol: 0.3, unit: "s", why: "Por debajo de 5,5 s: imposible en la realidad." },
        { q: "d = 0,08 s/vuelta, N = 50, parada 22 s. ¿Compensa parar una vez? (Δmáx = dN²/4)", kind: "choice", options: ["Sí: 50 s > 22 s", "No"], answer: 0, why: "0,08 × 2500/4 = 50 s." },
      ],
      quiz: [
        { q: "Una parada compensa si...", options: ["Siempre", "Lo que ganan los neumáticos nuevos supera el tiempo de la parada", "Nunca", "Si llueve"], answer: 1, why: "Balance." },
        { q: "Con degradación lineal, el mejor momento para una sola parada es...", options: ["La vuelta 1", "La mitad de la carrera", "La última vuelta", "Da igual"], answer: 1, why: "Máximo de p(N−p)." },
        { q: "En RISE, la estrategia más rápida a 25 vueltas es...", options: ["Blando sin parar", "Medio sin parar", "Dos paradas", "Blando + blando"], answer: 1, why: "39:16,2." },
      ],
      cards: [
        { front: "Ganancia de una parada (degradación lineal)", back: "Δ ≈ d·p·(N − p); máximo d·N²/4 a mitad de carrera." },
        { front: "RISE, 25 vueltas, parada 22 s", back: "Gana Medio sin parar. Blando+blando es 5,5 s más rápido en pista pero pierde 22 s en boxes." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w17-s4",
      title: "Undercut y overcut",
      concept: `
Cuando dos coches van juntos en pista, adelantar es difícil. La estrategia puede adelantar por ti, en los boxes.

## El undercut

El coche de **detrás** para **antes**. Sale con neumáticos nuevos y hace vueltas más rápidas mientras el de delante sigue con neumáticos gastados. Cuando el de delante para una o dos vueltas después, sale... por detrás.

El undercut funciona si:

$$\\underbrace{(t_{\\text{viejo}} - t_{\\text{nuevo}}) \\times n_{\\text{vueltas}}}_{\\text{lo que gana con neumáticos nuevos}} > \\text{distancia entre los dos coches}$$

Depende de dos cosas:

1. **La ventaja del neumático nuevo**: grande si hay mucha degradación, y si el neumático nuevo se calienta rápido.
2. **La distancia**: si el de delante va a 1 s, basta con ganar 1 s.

## El overcut

Lo contrario: el coche de detrás se queda **más tiempo** fuera. Funciona cuando:

- El neumático nuevo tarda en calentarse (la vuelta de salida es lenta).
- La degradación es pequeña (el viejo aguanta bien).
- El coche que paró sale en **tráfico**.
- Con menos combustible, el que sigue fuera va más rápido.

<div class="example">

**Undercut en nuestro laboratorio.** En la vuelta 13, el blando nuevo (recién puesto) hizo **94,046 s**. El blando viejo, en la misma vuelta de la carrera sin parar, **94,070 s**. La ventaja es de solo **0,024 s por vuelta**: casi nada, porque nuestros neumáticos casi no se degradan antes del precipicio.

Con esa ventaja, para ganar 1 s de distancia harían falta $1/0{,}024 = 42$ vueltas: **el undercut no funciona** en RISE con el LC26. Solo funcionaría cerca del precipicio (vuelta 20 con blandos), cuando el neumático viejo pierde segundos por vuelta. Entonces, el que para primero gana mucho... y el que se queda fuera puede perderlo todo.

</div>

## Lo que pesa en la decisión real

- La **ventana** de parada: cuándo se puede parar sin salir en tráfico.
- El **coche de seguridad** o el VSC: una parada durante un coche de seguridad cuesta la mitad o menos (los demás van despacio).
- **Lo que hacen los rivales**: a veces se para para "cubrir" un undercut del de detrás.
- **El riesgo**: una parada lenta o un error en la vuelta de salida.

El estratega lleva todo esto en un **modelo de carrera** que actualiza cada vuelta. Es un trabajo de datos, probabilidades y decisiones rápidas: muy parecido a la gestión de un proyecto con incertidumbre.
`,
      video: {
        query: "F1 undercut overcut explained strategy",
        why: "Busca una explicación del undercut y el overcut con un ejemplo de carrera real.",
        watch: ["Cuándo funciona el undercut.", "Cuándo funciona el overcut.", "El papel del coche de seguridad en las paradas."],
      },
      practice: {
        kind: "strategy",
        steps: [
          "Abre la pestaña **Estrategia**, modo **Carrera**. Simula **Blando 18 → Medio 7** y **Blando 20 → Medio 5**.",
          "Compara las vueltas 19 a 22 de cada una: ¿cuánto gana el neumático nuevo cuando el viejo se acerca al precipicio?",
          "Calcula cuántas vueltas de undercut harían falta para recuperar 2 s en cada caso.",
          "Escribe en tus apuntes cuándo usarías undercut y cuándo overcut en RISE.",
        ],
      },
      checks: [
        { q: "Ventaja del blando nuevo frente al viejo en la vuelta 13:", kind: "number", answer: 0.024, tol: 0.005, unit: "s", why: "94,070 − 94,046." },
        { q: "Vueltas para recuperar 1 s con 0,024 s/vuelta:", kind: "number", answer: 42, tol: 2, unit: "", why: "1/0,024 ≈ 42." },
        { q: "El overcut funciona mejor cuando...", kind: "choice", options: ["La degradación es grande", "La degradación es pequeña y el neumático nuevo tarda en calentarse", "Llueve siempre"], answer: 1, why: "El viejo aguanta y el nuevo pierde en la vuelta de salida." },
      ],
      quiz: [
        { q: "Undercut es...", options: ["Parar más tarde", "Parar antes que el rival para ganarle con neumáticos nuevos", "Adelantar por fuera", "No parar"], answer: 1, why: "El de detrás para primero." },
        { q: "Una parada con coche de seguridad...", options: ["Cuesta más", "Cuesta menos", "Está prohibida", "Igual"], answer: 1, why: "Los demás van despacio." },
        { q: "En RISE, el undercut casi no funciona porque...", options: ["Las paradas son cortas", "La degradación es muy pequeña antes del precipicio", "No hay boxes", "Hay mucho tráfico"], answer: 1, why: "0,024 s/vuelta." },
      ],
      cards: [
        { front: "Undercut", back: "Parar antes: funciona si (t_viejo − t_nuevo) × vueltas > distancia al rival." },
        { front: "Overcut", back: "Quedarse fuera: funciona con poca degradación, neumático nuevo frío o tráfico a la salida." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w17-s5",
      title: "Práctica: simulador de estrategia",
      concept: `
## El reto de estrategia

Una carrera de **25 vueltas** en RISE con el LC26, parada de **22 s**, y la regla de la F1: **al menos dos compuestos distintos**. Encuentra la estrategia más rápida.

Pasos de un estratega:

1. **Modelo**: con lo que sabes de cada compuesto (ritmo, desgaste, precipicio), escribe una estimación del tiempo total de 3 o 4 estrategias **antes** de simular.
2. **Simulación**: simula las dos o tres mejores.
3. **Comparación**: tabla con tiempo en pista, paradas, total, riesgo.
4. **Decisión**: elige una y un plan B.

## El plan B

Una buena estrategia tiene siempre alternativas:

- Si hay un coche de seguridad en la vuelta 8, ¿paras?
- Si el piloto se queja de los traseros en la vuelta 15, ¿adelantas la parada?
- Si el rival de detrás para primero (undercut), ¿le cubres?

<div class="example">

**Cómo presentar la estrategia al equipo** (en una reunión antes de la carrera):

> "Plan A: medio 13 → blando 12, parada en la vuelta 13 (ventana 11-15). Total estimado 39:35. Plan B: si hay coche de seguridad entre las vueltas 8 y 15, paramos en esa vuelta. Riesgo principal: con el blando no pasar de la vuelta 18-19 de tanda (precipicio hacia el 70 % de desgaste trasero)."

Objetivo, plan, ventana, alternativas y riesgos: en cinco líneas. Igual que un informe de project manager.

</div>
`,
      video: {
        query: "F1 strategy team race weekend how strategists work simulations",
        why: "Busca un vídeo sobre cómo trabajan los estrategas de F1 (simulaciones Monte Carlo, la sala de estrategia).",
        watch: ["Cuántas simulaciones hacen.", "Quién toma la decisión en carrera.", "Cómo comunican el plan al piloto."],
      },
      practice: {
        kind: "strategy",
        steps: [
          "Escribe en tus apuntes una estimación del tiempo total de 3 estrategias con dos compuestos (sin simular).",
          "Abre la pestaña **Estrategia**, modo **Carrera**, y simula las dos mejores.",
          "Compara con tu estimación: ¿en qué te equivocaste?",
          "Escribe el plan A, el plan B y los riesgos en cinco líneas.",
        ],
      },
      checks: [
        { q: "La mejor estrategia con dos compuestos que conocemos tarda unos 39:35 (2375 s). ¿Cuánto más que el medio sin parar?", kind: "number", answer: 19, tol: 0.5, unit: "s", why: "2375,2 − 2356,2 = 19 s: lo que cuesta la regla de los dos compuestos en RISE." },
      ],
      quiz: [
        { q: "Un buen plan de estrategia incluye...", options: ["Solo el plan A", "Plan A, ventana, plan B y riesgos", "Nada escrito", "Solo la vuelta de parada"], answer: 1, why: "Como un informe de PM." },
        { q: "Si sale un coche de seguridad dentro de tu ventana...", options: ["Nunca se para", "Suele compensar parar (la parada cuesta menos)", "Hay que retirarse", "Da igual"], answer: 1, why: "Parada barata." },
      ],
      cards: [{ front: "Presentar una estrategia", back: "Objetivo · plan A con ventana · plan B · riesgos. Cinco líneas." }],
    },
  ],
  test: [
    { q: "El tiempo de carrera es...", options: ["La vuelta rápida × vueltas", "Σ vueltas + paradas × tiempo de parada", "La media", "La punta"], answer: 1, why: "Total." },
    { q: "El error de la media con σ = 0,3 s y 9 vueltas:", options: ["±0,03 s", "±0,1 s", "±0,3 s", "±2,7 s"], answer: 1, why: "0,3/3." },
    { q: "Cada kg de combustible cuesta en el LC26...", options: ["0,0022 s", "0,022 s", "0,22 s", "2,2 s"], answer: 1, why: "Medido." },
    { q: "Lift and coast sirve para...", options: ["Adelantar", "Ahorrar combustible y energía", "Calentar neumáticos", "Frenar más tarde"], answer: 1, why: "Ahorro." },
    { q: "Con degradación lineal, la ganancia máxima de una parada es...", options: ["d·N", "d·N²/4", "d/N", "N/d"], answer: 1, why: "A mitad de carrera." },
    { q: "En RISE a 25 vueltas gana...", options: ["Blando sin parar", "Medio sin parar", "Dos paradas", "Duro + blando"], answer: 1, why: "39:16,2." },
    { q: "Blando + blando pierde porque...", options: ["Es más lento en pista", "La parada (22 s) cuesta más de lo que gana (5,5 s)", "Se sale", "No hay blandos"], answer: 1, why: "Balance." },
    { q: "Undercut:", options: ["Parar antes que el rival", "Parar después", "No parar", "Adelantar en pista"], answer: 0, why: "Neumáticos nuevos antes." },
    { q: "El undercut funciona mejor con...", options: ["Poca degradación", "Mucha degradación", "Lluvia", "Más combustible"], answer: 1, why: "Gran ventaja del nuevo." },
    { q: "La regla de los dos compuestos en RISE cuesta unos...", options: ["0 s", "~19 s", "~60 s", "~2 s"], answer: 1, why: "Obliga a parar." },
  ],
};

export default content;
