import type { WeekContent } from "../types";

const FIG_SUELO = `<figure><svg viewBox="0 0 640 200" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<path d="M60,70 L420,70 Q500,70 560,40 L560,60 Q500,95 420,95 L300,95 Q250,110 200,110 L130,110 Q90,110 60,95 Z" fill="#2a2d35" stroke="#e8e9ec" stroke-width="1.5"/>
<line x1="30" y1="160" x2="620" y2="160" stroke="#6d7079" stroke-width="2"/>
<text x="40" y="180" fill="#9a9ca5" font-size="11">pista (se mueve a la velocidad del coche)</text>
<path d="M50,140 L120,140 Q180,128 250,128 L330,128 Q420,132 520,110" fill="none" stroke="#338ced" stroke-width="2" stroke-dasharray="6 4"/>
<text x="140" y="145" fill="#338ced" font-size="11">garganta (Venturi): aire muy rápido, presión muy baja</text>
<text x="430" y="125" fill="#c8f31d" font-size="11">difusor: el aire se frena</text>
<text x="70" y="60" fill="#e8e9ec" font-size="11">fondo plano con túneles de Venturi</text>
</svg><figcaption>El efecto suelo: el hueco entre el fondo y la pista se estrecha (garganta) y luego se abre (difusor). El aire se acelera en la garganta y la presión cae: toda la superficie del fondo empuja el coche hacia el suelo.</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w15-s1",
      title: "El efecto suelo",
      concept: `
En un coche de 2022-2026, la mayor parte de la carga **no viene de los alerones**: viene del **fondo** del coche. Es el **efecto suelo**, y es lo más importante que tiene que entender un aerodinamicista de F1 moderna.

${FIG_SUELO}

## Cómo funciona

1. El fondo del coche y la pista forman un **conducto**. Si el hueco se estrecha, por continuidad el aire tiene que ir más rápido:

$$A_1 v_1 = A_2 v_2$$

2. Por Bernoulli, aire más rápido = presión más baja. Toda el área del fondo (unos 4-5 m²) está en succión.
3. El **difusor** (la parte de atrás que sube) frena el aire de forma gradual para devolverlo a la presión de fuera. Un buen difusor "tira" del aire y hace que corra todavía más rápido por debajo.

## Por qué es tan eficiente

Un alerón genera carga desviando el aire y deja vórtices y estela: mucha **resistencia**. El fondo genera la carga con una superficie que ya existe, casi sin desviar aire: **mucha carga con poca resistencia**. Por eso los reglamentos de 2022 y 2026 apuestan por el suelo: los coches dejan menos estela sucia y pueden seguirse mejor.

## Altura: cuanto más cerca, más carga... hasta que no

<div class="example">

**El LC26** (datos del ingeniero aero, a 250 km/h):

| Altura respecto a la base | Carga | Resistencia | Eficiencia |
|---|---|---|---|
| 0 mm | ~1350 kg | ~500 kg | 2,70 |
| −8 mm | ~1525 kg | ~501 kg | **3,05** |
| −15 mm | ~1585 kg | — | — |

Bajar 8 mm da **175 kg más de carga con la misma resistencia**: carga gratis. Pero de −8 a −15 mm se gana mucho menos (60 kg), y en pista la vuelta **ya no mejora** (1:34.39 frente a 1:34.38).

</div>

Muy cerca del suelo pasan cosas malas:

- El conducto se "ahoga" y el flujo se despega en el difusor: la carga **cae de golpe** (como una pérdida).
- El coche **toca el suelo** en baches y frenadas: el tablón del fondo se desgasta (hay un límite reglamentario) y se pierde carga.
- **Porpoising**: el coche baja, gana carga, baja más, se ahoga, pierde carga, sube... y rebota a varias veces por segundo. Fue el gran problema de 2022.

## La sensibilidad a la altura

Por eso los coches de efecto suelo llevan suspensiones **muy rígidas** (lo viste en la semana 12: 5,5 Hz): la plataforma tiene que estar a una altura casi constante. El aerodinamicista y el ingeniero de mecánica trabajan juntos en esto.
`,
      video: {
        query: "F1 ground effect explained venturi tunnels porpoising 2022",
        why: "Busca un vídeo sobre el efecto suelo de los F1 de 2022 en adelante y el porpoising.",
        watch: ["Los túneles de Venturi y el difusor.", "Por qué el suelo es más eficiente que los alerones.", "Qué es el porpoising y cómo se arregló."],
      },
      practice: {
        kind: "tunnel",
        steps: [
          "Abre el **Túnel de viento** con el alerón por defecto (10°). Apunta la carga **sin suelo**.",
          "Marca **Suelo móvil debajo**. Pon la **Altura al suelo** a 1, 0,5, 0,3 y 0,15 cuerdas. Apunta la carga en cada una.",
          "Mira la vista **Velocidad**: ¿qué pasa con el aire en el hueco entre el alerón y el suelo al bajar?",
          "Aviso: por el Reynolds bajo del túnel, el efecto suelo solo sale bien hacia 10° de ángulo. A ángulos bajos puede salir al revés: es una limitación del túnel, no de la física.",
        ],
      },
      checks: [
        { q: "Si el hueco pasa de 10 a 6 cm de alto (mismo ancho), ¿cuánto más rápido va el aire?", kind: "number", answer: 1.67, tol: 0.02, unit: "veces", why: "Continuidad: 10/6 = 1,67." },
        { q: "Eficiencia del LC26 con −8 mm:", kind: "number", answer: 3.05, tol: 0.03, unit: "", why: "1525/501 ≈ 3,05." },
        { q: "En el túnel, al acercar el alerón al suelo (a 10°), la carga...", kind: "choice", options: ["Sube", "Baja", "Igual"], answer: 0, why: "Efecto suelo: el aire se acelera en el hueco." },
        { q: "Porpoising es...", kind: "choice", options: ["Un adelantamiento", "Un rebote del coche por la carga que cambia con la altura", "Un tipo de neumático"], answer: 1, why: "El gran problema de 2022." },
      ],
      quiz: [
        { q: "La mayor parte de la carga de un F1 moderno viene de...", options: ["El alerón delantero", "El fondo (efecto suelo)", "El alerón trasero", "Los neumáticos"], answer: 1, why: "Venturi + difusor." },
        { q: "El efecto suelo es eficiente porque...", options: ["Es más pesado", "Da mucha carga con poca resistencia", "No existe", "Usa el motor"], answer: 1, why: "Usa una superficie que ya está." },
        { q: "El difusor...", options: ["Acelera el aire", "Frena el aire gradualmente a la salida", "Calienta el aire", "Bloquea el aire"], answer: 1, why: "Recupera presión." },
        { q: "Los coches de efecto suelo llevan suspensiones...", options: ["Muy blandas", "Muy rígidas", "Sin muelles", "Neumáticas"], answer: 1, why: "Plataforma estable." },
      ],
      cards: [
        { front: "Efecto suelo", back: "El hueco fondo-pista se estrecha: el aire se acelera, la presión cae, el fondo succiona. Difusor: frena el aire a la salida." },
        { front: "LC26 bajando 8 mm", back: "+175 kg de carga a 250 km/h con la misma resistencia (eficiencia 2,70 → 3,05)." },
        { front: "Porpoising", back: "Rebote: baja → más carga → se ahoga → pierde carga → sube. Muy sensible a la altura." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w15-s2",
      title: "Flaps",
      concept: `
Un alerón de una sola pieza entra en pérdida enseguida si lo inclinas mucho. La solución, inventada para los aviones: partirlo en **varios elementos** con una **ranura** entre ellos.

## Cómo ayuda la ranura

El aire de la cara de presión (más presión) se cuela por la ranura hacia la cara de succión del **flap** y le da energía a su capa límite. Esa capa "recargada" aguanta mejor el gradiente adverso y **no se despega**. Resultado:

- Mucho más **$C_{L,\\text{máx}}$**: de ~1,5 con un elemento a 3 o más con dos o tres.
- Se puede llegar a ángulos totales mucho mayores sin pérdida.
- El elemento principal también mejora: el flap le "aspira" el aire del borde de salida (efecto de circulación).

## Los alerones de un F1

- **Alerón delantero**: hasta 4 elementos. Además de carga, prepara el aire para el resto del coche (lo dirige alrededor de las ruedas y hacia el fondo).
- **Alerón trasero**: 2 elementos, el principal y el flap. El **DRS** (hasta 2025) y la **aerodinámica activa** de 2026 abren el flap en las rectas: se pierde carga y, sobre todo, mucha resistencia.

## El precio

Un flap muy inclinado da más carga, pero:

- Más **resistencia** (mucha más a partir de cierto ángulo).
- Si se pasa de ángulo, el flap entra en pérdida por su cuenta: el aire ya no puede seguirlo aunque tenga la ranura.

<div class="example">

**El modo recta del LC26.** En la vuelta de referencia, el canal **drag** muestra el coeficiente de resistencia ($F/v^2$) pasando de 0,89 a **0,61** N/(m/s)² en las rectas: un **32 % menos** de resistencia con los alerones abiertos. La carga baja de unos 2,8 a 2,2-2,4. A 300 km/h eso son unos **1940 N menos de resistencia**: 162 kW que el motor no tiene que gastar.

</div>
`,
      video: {
        query: "multi element wing slot flap explained F1 DRS",
        why: "Busca una explicación de los alerones de varios elementos (ranura, flap) y del DRS.",
        watch: ["Por qué la ranura retrasa la pérdida.", "Cuántos elementos tienen los alerones de un F1.", "Qué hace el DRS (o el alerón activo de 2026)."],
      },
      practice: {
        kind: "tunnel",
        steps: [
          "Abre el **Túnel de viento** con el alerón por defecto (10°), apunta carga y resistencia.",
          "Marca **Añadir flap** con el **Ángulo del flap** a 20°. Espera a Estable y apunta.",
          "Prueba el flap a 10°, 30° y 40°. ¿Cuándo deja de compensar? Mira las **Líneas de corriente** en la ranura.",
          "Haz un **Barrido de ángulos** con flap a 20° y compáralo con el barrido sin flap: ¿cambia el ángulo de pérdida?",
        ],
      },
      checks: [
        { q: "Resistencia ahorrada a 300 km/h si el coeficiente baja de 0,89 a 0,61 N/(m/s)²:", kind: "number", answer: 1944, tol: 30, unit: "N", why: "(0,89 − 0,61) × 83,3² = 1944 N." },
        { q: "¿Qué le pasa al ángulo de pérdida con el flap?", kind: "choice", options: ["Llega antes", "Llega más tarde (o la carga máxima es mayor)", "No cambia"], answer: 1, why: "La ranura recarga la capa límite." },
        { q: "Con el flap a 40°, normalmente...", kind: "choice", options: ["Es lo mejor", "El flap se despega y la resistencia se dispara", "No hay aire"], answer: 1, why: "Demasiado ángulo incluso para el flap." },
      ],
      quiz: [
        { q: "La ranura entre elementos sirve para...", options: ["Refrigerar", "Dar energía a la capa límite del flap y retrasar la pérdida", "Decorar", "Frenar"], answer: 1, why: "Aire de la cara de presión." },
        { q: "El DRS o la aero activa...", options: ["Da más carga en curva", "Abre el flap en recta para quitar resistencia", "Frena el coche", "Enfría el motor"], answer: 1, why: "Menos resistencia." },
        { q: "El alerón delantero de un F1 además...", options: ["Lleva el motor", "Dirige el aire al resto del coche", "No hace nada", "Es el freno"], answer: 1, why: "Prepara el flujo." },
      ],
      cards: [
        { front: "Flap y ranura", back: "El aire de alta presión pasa por la ranura y recarga la capa límite del flap: más C_L máx sin pérdida." },
        { front: "Modo recta del LC26", back: "Resistencia −32 % (k 0,89 → 0,61) y algo menos de carga en las rectas." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w15-s3",
      title: "Resistencia y eficiencia",
      concept: `
## Los tipos de resistencia

$$C_D = C_{D,\\text{forma}} + C_{D,\\text{fricción}} + C_{D,\\text{inducida}}$$

- **De forma** (presión): la estela detrás del coche. Un cuerpo romo deja una estela grande. Las ruedas descubiertas de un F1 son una gran parte de ella.
- **De fricción**: el aire rozando la superficie. Pequeña en un coche.
- **Inducida**: el "precio" de generar carga, por los vórtices: $C_{D,i} \\propto C_L^2$.

## El coche entero

Con el reglaje de serie, el LC26 a 250 km/h genera unos **1350 kg de carga** y **500 kg de resistencia**: una eficiencia de **2,7**. A 300 km/h: 1950 kg de carga y 720 kg de resistencia.

Un F1 real tiene una eficiencia de unos 3-4 en circuitos normales. Un coche de calle deportivo, cerca de 0 (o negativa: sustentación).

## Carga o eficiencia: qué se persigue

Casi nunca se busca "más carga" a secas, sino **más carga por cada kilo de resistencia**:

| Cambio | Carga | Resistencia | ¿Bueno? |
|---|---|---|---|
| A | +5 % | +5 % | Depende del circuito |
| B | +5 % | 0 % | Casi siempre |
| C | 0 % | −5 % | Casi siempre |
| D | −10 % | −15 % | En circuitos de rectas largas |

## La contabilidad de un aerodinamicista

En los equipos se habla en **"puntos"** de carga (1 punto = 1 % de $C_L$, o una cantidad fija según el equipo) y se valora cada pieza nueva con una equivalencia en tiempo: por ejemplo, "10 puntos de carga = 0,1 s/vuelta en este circuito" y "1 % de resistencia = 0,03 s". Así se decide si una pieza va al coche. Es una de las tareas diarias de un ingeniero de aerodinámica, y de un project manager que tiene que priorizar qué piezas se fabrican.

<div class="example">

**Una pieza nueva.** El CFD dice: +8 puntos de carga y +2 % de resistencia. En un circuito con 0,01 s/punto y 0,03 s/% de resistencia:

$$\\Delta t = -8 \\times 0{,}01 + 2 \\times 0{,}03 = -0{,}08 + 0{,}06 = -0{,}02\\ \\text{s}$$

Gana dos centésimas: poco, para lo que cuesta fabricarla. En un circuito lento (0,015 s/punto, 0,02 s/%) ganaría 0,08 s: ahí sí.

</div>
`,
      video: {
        query: "F1 drag reduction aerodynamic efficiency downforce drag trade off explained",
        why: "Busca un vídeo sobre la eficiencia aerodinámica y el compromiso carga-resistencia en F1.",
        watch: ["Qué partes del coche dan más resistencia.", "Por qué se habla de eficiencia y no solo de carga.", "Cómo cambian los paquetes según el circuito."],
      },
      practice: {
        kind: "aero",
        steps: [
          "Abre el **Ingeniero aero**. Mira las cajas **Carga a 250 km/h**, **Resistencia a 250 km/h** y **Eficiencia** con el reglaje base.",
          "Cambia el paquete a **Poca carga** y a **Mucha carga**: apunta las tres cifras de cada uno.",
          "Con el paquete equilibrado, baja la altura 8 mm delante y detrás: ¿cuánto cambia la eficiencia?",
          "¿Qué cambio se parece al cambio «B» de la tabla (más carga, misma resistencia)?",
        ],
      },
      checks: [
        { q: "Eficiencia del paquete Poca carga (1280 kg / 450 kg):", kind: "number", answer: 2.84, tol: 0.03, unit: "", why: "1280/450 = 2,84: el más eficiente." },
        { q: "Una pieza da +10 puntos y +1 % de resistencia; 0,01 s/punto y 0,03 s/%. ¿Cuánto gana?", kind: "number", answer: -0.07, tol: 0.005, unit: "s", why: "−0,10 + 0,03 = −0,07 s." },
        { q: "Bajar el coche 8 mm se parece al cambio...", kind: "choice", options: ["A (+5 % / +5 %)", "B (más carga, misma resistencia)", "D (menos carga, mucha menos resistencia)"], answer: 1, why: "+175 kg sin más resistencia." },
      ],
      quiz: [
        { q: "La resistencia inducida crece con...", options: ["C_L", "C_L²", "La velocidad del motor", "El peso"], answer: 1, why: "Vórtices." },
        { q: "Eficiencia del LC26 de serie:", options: ["0,5", "2,7", "10", "27"], answer: 1, why: "1350/500." },
        { q: "Se suele perseguir...", options: ["Más carga a cualquier precio", "Más carga por kilo de resistencia", "Menos carga siempre", "Más peso"], answer: 1, why: "Eficiencia." },
      ],
      cards: [
        { front: "Tipos de resistencia", back: "Forma (estela) + fricción + inducida (∝ C_L²)." },
        { front: "LC26 de serie a 250 km/h", back: "1350 kg de carga, 500 kg de resistencia, eficiencia 2,7." },
        { front: "Valorar una pieza", back: "Δt = −puntos × (s/punto) + %resistencia × (s/%)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w15-s4",
      title: "Práctica: tres configuraciones",
      concept: `
Hoy comparas tres configuraciones de alerón como lo haría un equipo antes de decidir qué llevar a un circuito.

## Las tres configuraciones

1. **Un elemento, poca carga**: ángulo bajo (4-6°), sin flap. Para circuitos rápidos.
2. **Un elemento, carga media**: el alerón por defecto (10°).
3. **Dos elementos, mucha carga**: 10° con flap a 20°.

## Qué medir

Para cada una, un barrido de ángulos y, en el ángulo elegido: $C_L$, $C_D$, $C_L/C_D$ y el margen hasta la pérdida (cuántos grados quedan hasta el máximo de carga).

## El margen hasta la pérdida importa

En pista, el ángulo efectivo del alerón cambia: al frenar el morro baja, al acelerar la cola baja, y detrás de otro coche llega aire revuelto con otra dirección. Un alerón que trabaja justo en el borde de la pérdida puede **perder la carga de golpe** en una curva rápida. Los aerodinamicistas dejan siempre unos grados de margen.

<div class="example">

**Cómo presentarlo.** Una tabla con una fila por configuración (C_L, C_D, eficiencia, margen) y una recomendación: *"Para RISE, con rectas largas y curvas lentas, la configuración 1 o 2: buena eficiencia y margen suficiente. La 3 da mucha carga, pero la resistencia extra no compensa en un circuito con pocas curvas rápidas."* La semana que viene lo comprobarás con el coche entero en pista.

</div>
`,
      video: {
        query: "F1 low downforce vs high downforce rear wing Monza Monaco comparison",
        why: "Busca una comparación visual de los alerones de Monza y de Mónaco.",
        watch: ["Cuánto cambian los alerones entre circuitos.", "Qué gana y qué pierde cada uno.", "Por qué los equipos llevan varias especificaciones."],
      },
      practice: {
        kind: "tunnel",
        steps: [
          "Abre el **Túnel de viento** y haz un **Barrido de ángulos** de cada configuración: (1) sin flap, (2) sin flap con otra curvatura, (3) con flap a 20°.",
          "Para cada una, elige el ángulo de trabajo y apunta C_L, C_D, eficiencia y margen hasta la pérdida.",
          "Escribe en tus apuntes la tabla y tu recomendación para RISE.",
        ],
      },
      checks: [
        { q: "¿Por qué se deja margen hasta la pérdida?", kind: "choice", options: ["Por estética", "Porque el ángulo efectivo cambia en pista (frenada, aire sucio)", "Por el reglamento"], answer: 1, why: "Para no perder la carga de golpe." },
        { q: "¿Qué configuración tiene más carga máxima en el túnel?", kind: "choice", options: ["Un elemento a poco ángulo", "Dos elementos (con flap)", "Todas igual"], answer: 1, why: "La ranura retrasa la pérdida." },
      ],
      quiz: [
        { q: "Para un circuito de rectas largas se elige...", options: ["Mucha carga", "Poca carga y buena eficiencia", "Sin alerón", "Da igual"], answer: 1, why: "Monza." },
        { q: "El ángulo efectivo de un alerón en pista...", options: ["Es fijo", "Cambia con el cabeceo y el aire de otros coches", "Es cero", "Lo decide el piloto"], answer: 1, why: "Margen hasta la pérdida." },
      ],
      cards: [{ front: "Margen hasta la pérdida", back: "Dejar grados de margen: el ángulo efectivo cambia al frenar, acelerar o ir detrás de otro." }],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w15-s5",
      title: "Test",
      concept: `
## Resumen de la semana

1. **Efecto suelo**: el hueco fondo-pista se estrecha, el aire se acelera, la presión cae. Mucha carga y poca resistencia. El difusor recupera la presión.
2. **Altura**: bajar da carga gratis (LC26: −8 mm, +175 kg)... hasta que el difusor se ahoga, el coche toca o aparece el porpoising.
3. **Flaps**: la ranura recarga la capa límite; más carga máxima sin pérdida.
4. **Aero activa**: el LC26 abre los alerones en recta: −32 % de resistencia.
5. **Eficiencia** $C_L/C_D$: el LC26 de serie, 2,7; con poca carga, 2,84; con −8 mm, 3,05.
6. **Valorar piezas**: puntos de carga y % de resistencia, traducidos a tiempo.

## Pregunta de entrevista

*"Tu pieza nueva da 15 puntos de carga en el CFD, pero en pista el piloto no nota nada y los tiempos no mejoran. ¿Qué miras?"*

Correlación CFD-pista: ¿el coche va a la altura que suponía el CFD? (la carga depende mucho de la altura), ¿el balance ha cambiado y el coche ahora subvira?, ¿la carga llega a velocidades donde sirve?, ¿hay más resistencia de la prevista? En los equipos, la **correlación** entre túnel, CFD y pista es un trabajo entero.
`,
      video: {
        query: "F1 CFD wind tunnel track correlation explained",
        why: "Busca un vídeo sobre la correlación entre CFD, túnel de viento y pista en F1.",
        watch: ["Qué es la correlación.", "Por qué a veces una pieza no funciona en pista.", "Los límites de horas de túnel y CFD del reglamento."],
      },
      practice: { kind: "none", steps: ["Escribe la respuesta a la pregunta de entrevista en tus apuntes, con tus palabras.", "Haz el **test de la semana**."] },
      checks: [{ q: "Carga ganada por el LC26 al bajar 8 mm (a 250 km/h):", kind: "number", answer: 175, tol: 10, unit: "kg", why: "1350 → 1525 kg." }],
      quiz: [
        { q: "Correlación es...", options: ["Un tipo de alerón", "Que el CFD, el túnel y la pista den lo mismo", "Una estrategia", "Un neumático"], answer: 1, why: "Trabajo clave en aero." },
        { q: "Bajar demasiado el coche puede...", options: ["Dar siempre más carga", "Ahogar el difusor y producir porpoising", "Bajar la resistencia a cero", "Nada"], answer: 1, why: "Límite del efecto suelo." },
      ],
      cards: [{ front: "Correlación", back: "CFD ↔ túnel ↔ pista. Si una pieza no funciona en pista: altura real, balance, velocidad, resistencia." }],
    },
  ],
  test: [
    { q: "La mayor parte de la carga de un F1 de 2026 viene de...", options: ["Los alerones", "El fondo (efecto suelo)", "Los neumáticos", "El motor"], answer: 1, why: "Venturi." },
    { q: "Continuidad: si el área baja a la mitad, la velocidad...", options: ["Baja a la mitad", "Se duplica", "Igual", "Se cuadruplica"], answer: 1, why: "A·v constante." },
    { q: "El difusor...", options: ["Acelera el aire", "Frena el aire gradualmente", "Bloquea el aire", "Calienta"], answer: 1, why: "Recupera presión." },
    { q: "El LC26 al bajar 8 mm...", options: ["Pierde carga", "Gana ~175 kg sin más resistencia", "Gana resistencia", "No cambia"], answer: 1, why: "Efecto suelo." },
    { q: "Porpoising:", options: ["Rebote por la carga que cambia con la altura", "Bloqueo de frenos", "Un tipo de alerón", "Un adelantamiento"], answer: 0, why: "2022." },
    { q: "La ranura de un flap...", options: ["Retrasa la pérdida", "Adelanta la pérdida", "No hace nada", "Frena"], answer: 0, why: "Recarga la capa límite." },
    { q: "Modo recta del LC26:", options: ["+32 % de carga", "−32 % de resistencia", "Más peso", "Más rpm"], answer: 1, why: "k 0,89 → 0,61." },
    { q: "La resistencia inducida crece con...", options: ["C_L", "C_L²", "v", "El peso"], answer: 1, why: "Vórtices." },
    { q: "El paquete más eficiente del LC26 es...", options: ["Mucha carga", "Equilibrado", "Poca carga", "Todos igual"], answer: 2, why: "2,84." },
    { q: "+10 puntos de carga y +2 % de resistencia, con 0,01 s/punto y 0,03 s/%:", options: ["−0,04 s", "−0,16 s", "+0,04 s", "0"], answer: 0, why: "−0,10 + 0,06." },
  ],
};

export default content;
