import type { WeekContent } from "../types";
import { FIG_GG } from "../figs";

const FIG_ROZ = `<figure><svg viewBox="0 0 640 200" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<defs><marker id="r1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#e8e9ec"/></marker>
<marker id="r2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#e76624"/></marker>
<marker id="r3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#338ced"/></marker></defs>
<line x1="40" y1="150" x2="600" y2="150" stroke="#3a3e48" stroke-width="2"/>
<rect x="230" y="95" width="140" height="55" rx="6" fill="#1c1f26" stroke="#3a3e48"/><text x="300" y="127" fill="#e8e9ec" text-anchor="middle">neumático</text>
<line x1="300" y1="95" x2="300" y2="30" stroke="#338ced" stroke-width="2.5" marker-end="url(#r3)" transform="rotate(180 300 95)"/>
<text x="310" y="180" fill="#338ced">N: carga vertical (peso + carga aero)</text>
<line x1="370" y1="122" x2="470" y2="122" stroke="#e8e9ec" stroke-width="2.5" marker-end="url(#r1)"/><text x="478" y="126" fill="#e8e9ec">te empujan</text>
<line x1="230" y1="146" x2="130" y2="146" stroke="#e76624" stroke-width="2.5" marker-end="url(#r2)"/><text x="40" y="136" fill="#e76624">F máx = μ · N</text>
</svg><figcaption>El rozamiento: la fuerza máxima que puede hacer un neumático es su coeficiente de agarre μ por la carga que lo aprieta contra el suelo.</figcaption></figure>`;

const FIG_CIRCULO = `<figure><svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<defs><marker id="c1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#c8f31d"/></marker></defs>
<circle cx="200" cy="130" r="100" fill="#1c1f26" stroke="#338ced" stroke-width="2"/>
<line x1="90" y1="130" x2="310" y2="130" stroke="#2a2d35"/><line x1="200" y1="20" x2="200" y2="240" stroke="#2a2d35"/>
<line x1="200" y1="130" x2="200" y2="32" stroke="#c8f31d" stroke-width="2.5" marker-end="url(#c1)"/>
<line x1="200" y1="130" x2="270" y2="60" stroke="#c8f31d" stroke-width="2.5" marker-end="url(#c1)"/>
<line x1="200" y1="130" x2="298" y2="130" stroke="#c8f31d" stroke-width="2.5" marker-end="url(#c1)"/>
<text x="206" y="18" fill="#e76624">frenar</text><text x="206" y="252" fill="#9a9ca5">acelerar</text><text x="316" y="134" fill="#9a9ca5">girar</text>
<text x="380" y="60" fill="#e8e9ec">1. Recta: todo el agarre para frenar</text>
<text x="380" y="100" fill="#e8e9ec">2. Entrada: un poco de cada (trail braking)</text>
<text x="380" y="140" fill="#e8e9ec">3. Vértice: todo para girar</text>
<text x="380" y="190" fill="#9a9ca5">Dentro del círculo: hay agarre sin usar</text>
<text x="380" y="212" fill="#9a9ca5">Fuera del círculo: el neumático desliza</text>
</svg><figcaption>El círculo de fricción: frenar y girar comparten el mismo agarre. El vector total no puede salirse del círculo.</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w03-s1",
      title: "Rozamiento y coeficiente de agarre",
      concept: `
Todo lo que hace un coche de carreras (frenar, girar, acelerar) lo hace a través de **cuatro trozos de goma del tamaño de una mano** que tocan el asfalto. Esta semana entiendes la física de ese contacto. Es la base de todo lo que viene después: pilotaje, reglaje, aerodinámica y estrategia.

## La ley del rozamiento

${FIG_ROZ}

La fuerza máxima que puede hacer un neumático antes de deslizar es:

$$F_{\\max} = \\mu \\cdot N$$

- $N$ es la **carga vertical**: la fuerza con la que el neumático está apretado contra el suelo, en newtons.
- $\\mu$ (mu) es el **coeficiente de agarre**: un número sin unidades que dice lo "pegajoso" que es el contacto.

| Contacto | μ aproximado |
|---|---|
| Neumático de calle sobre asfalto seco | 0,8 - 1,0 |
| Neumático de carreras, frío | 1,1 - 1,2 |
| Neumático de carreras en su temperatura | 1,4 - 1,8 |
| Asfalto mojado con neumático de lluvia | 0,6 - 0,9 |
| Hielo | 0,1 |

Un neumático de calle no puede pasar de μ ≈ 1. Por eso un coche de calle no supera 1 g ni frenando ni en curva.

## De la fuerza a la aceleración

Si solo hay peso ($N = mg$), la aceleración máxima es:

$$a_{\\max} = \\frac{F_{\\max}}{m} = \\frac{\\mu\\, m g}{m} = \\mu\\, g$$

¡La masa se cancela! Un coche sin alerones puede acelerar, frenar o girar como mucho a $\\mu$ g. Con un neumático de carreras ($\\mu \\approx 1{,}5$), unos 1,5 g.

Pero el LC26 frena a **4 g**. ¿Cómo es posible? Por la **carga aerodinámica**:

$$N = m g + F_{\\text{aero}}$$

$$a_{\\max} = \\mu\\,\\frac{m g + F_{\\text{aero}}}{m} = \\mu\\, g\\left(1 + \\frac{F_{\\text{aero}}}{m g}\\right)$$

Los alerones y el suelo **aprietan el coche contra el asfalto** sin añadir masa. Más carga vertical, más agarre, y la masa que hay que frenar es la misma.

## La carga aerodinámica del LC26

Con los datos de la vuelta de referencia (masa ≈ 800 kg con piloto y gasolina, peso ≈ 7850 N):

| Velocidad | Carga aerodinámica | Comparada con el peso |
|---|---|---|
| 100 km/h | 1 860 N | 0,24 veces |
| 150 km/h | 4 670 N | 0,6 veces |
| 200 km/h | 8 730 N | 1,1 veces |
| 250 km/h | 13 640 N | 1,7 veces |

A partir de unos 190 km/h, la carga aerodinámica es mayor que el peso del coche: en teoría podría ir **por el techo de un túnel**.

## Calcular μ con la telemetría

Podemos medir el μ del LC26 con sus propios datos. En la frenada más fuerte (T4, a 268 km/h):

- Deceleración: $a = 4{,}07\\,g = 39{,}9$ m/s²
- Fuerza de frenada: $F = m a = 800 \\times 39{,}9 = 31\\,900$ N
- Carga vertical: $N \\approx 7850 + 14\\,000 = 21\\,850$ N

$$\\mu \\approx \\frac{31\\,900}{21\\,850} \\approx 1{,}46$$

<div class="example">

**Lo mismo en la curva más lenta.** En el vértice de la T3 (61 km/h): $a_y = 1{,}61\\,g$, carga aerodinámica de solo 660 N.

$$\\mu \\approx \\frac{800 \\times 1{,}61 \\times 9{,}81}{7850 + 660} = \\frac{12\\,640}{8510} \\approx 1{,}49$$

El mismo μ ≈ 1,5 frenando a 268 km/h y girando a 61 km/h. La física cuadra.

</div>

(La cuenta es aproximada: también frena el aire, y en realidad μ baja un poco cuando sube mucho la carga. Lo verás en la semana 9.)

## Qué hace subir o bajar μ

- **Temperatura del neumático**: cada compuesto tiene una ventana (semana 10). Frío o pasado, μ cae.
- **Compuesto**: los blandos agarran más y duran menos.
- **Asfalto**: rugosidad, temperatura, goma acumulada en la trazada.
- **Agua**: μ cae mucho.
- **Desgaste**: un neumático gastado agarra menos.
- **Carga**: cuanta más carga, un poco menos de μ (*sensibilidad a la carga*, semana 9).
`,
      video: {
        query: "how F1 tyres grip friction coefficient downforce explained",
        why: "Para ver cómo se combinan el agarre del neumático y la carga aerodinámica.",
        watch: ["Por qué un neumático de carreras agarra más que uno de calle.", "Qué significa que un F1 podría ir por el techo.", "Cómo afecta la temperatura al agarre."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1** y mira la vuelta **A** en el grupo **Balance y aero**: la gráfica **Carga aerodinámica**.",
          "Mira cómo sube y baja la carga aerodinámica con la velocidad a lo largo de la vuelta.",
          "Busca la carga aerodinámica justo en el vértice de la T3 (1319 m) y en la recta a 250 km/h (hacia 1530 m).",
          "Con la fórmula $\\mu = m a / N$, calcula el μ en el vértice de la T3 con tus números.",
        ],
      },
      checks: [
        { q: "¿Cuánta carga aerodinámica hay en el vértice de la T3 (61 km/h)? Aproximado, en N.", kind: "number", answer: 660, tol: 250, unit: "N", why: "Unos 660 N: a 61 km/h casi no hay carga aerodinámica. La curva se toma con agarre mecánico." },
        { q: "¿Y a unos 250 km/h, en la recta tras la T3?", kind: "number", answer: 11000, tol: 2500, unit: "N", hint: "Hacia 1530 m.", why: "Unos 10 500-11 500 N en esa zona. Más que el peso del coche." },
        { q: "Si un coche sin alerones tiene neumáticos con μ = 1,5, ¿qué aceleración lateral máxima puede tener?", kind: "number", answer: 1.5, tol: 0.05, unit: "g", why: "a = μ·g: 1,5 g. La masa se cancela." },
        { q: "¿Por qué la carga aerodinámica aumenta la aceleración máxima y en cambio añadir masa no?", kind: "choice", options: ["Porque la carga aero aumenta N sin aumentar la masa que hay que acelerar", "Porque la masa no afecta al agarre", "Porque el aire es más ligero", "Las dos cosas aumentan la aceleración"], answer: 0, why: "Con más masa sube N, pero también la masa a mover: se cancela. La carga aero solo sube N." },
      ],
      quiz: [
        { q: "La fuerza máxima de un neumático es...", options: ["μ + N", "μ · N", "N / μ", "μ²"], answer: 1, why: "F = μ·N." },
        { q: "Sin carga aerodinámica, la aceleración máxima es...", options: ["μ · g", "μ / g", "μ · m", "Infinita"], answer: 0, why: "a = μ·g; la masa se cancela." },
        { q: "El μ medido del LC26 en la telemetría es de unos...", options: ["0,5", "1,0", "1,5", "4"], answer: 2, why: "≈1,46-1,49 en la T4 y en la T3." },
        { q: "¿A qué velocidad, más o menos, la carga aerodinámica del LC26 supera su peso?", options: ["60 km/h", "190 km/h", "300 km/h", "Nunca"], answer: 1, why: "Hacia 190-200 km/h." },
      ],
      cards: [
        { front: "Ley del rozamiento", back: "F_máx = μ · N" },
        { front: "Aceleración máxima sin alerones", back: "a = μ · g (la masa se cancela)" },
        { front: "Aceleración máxima con carga aero", back: "a = μ · g · (1 + F_aero / (m·g))" },
        { front: "μ del LC26 medido en RISE", back: "≈ 1,5 (1,46 frenando en la T4, 1,49 en el vértice de la T3)." },
        { front: "Carga aerodinámica del LC26 a 250 km/h", back: "≈ 13 600 N, 1,7 veces su peso." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w03-s2",
      title: "El círculo de fricción",
      concept: `
Un neumático tiene un agarre limitado ($\\mu N$). Ese agarre se puede usar para frenar, para girar, para acelerar o para **una mezcla**. Pero no para todo a la vez al máximo. Esta idea, el **círculo de fricción**, explica casi toda la técnica de pilotaje.

## Fuerzas que se suman como vectores

Un neumático puede hacer fuerza en dos direcciones: **longitudinal** ($F_x$, frenar o acelerar) y **lateral** ($F_y$, girar). Las dos se suman como vectores, y el total no puede pasar del límite:

$$\\sqrt{F_x^2 + F_y^2} \\le \\mu N$$

Dividiendo entre la masa, lo mismo en aceleraciones:

$$\\sqrt{a_x^2 + a_y^2} \\le a_{\\max}$$

${FIG_CIRCULO}

Si un piloto usa el 100 % del agarre para frenar, no le queda nada para girar. Si usa el 80 % para frenar, le queda:

$$a_y = a_{\\max}\\sqrt{1 - 0{,}8^2} = 0{,}6\\, a_{\\max}$$

¡El 60 % para girar! Con solo soltar un 20 % de freno, ya tiene más de la mitad del agarre lateral. Esta es la razón del **trail braking**.

## El piloto perfecto vive en el borde

Un piloto perfecto está **siempre en el borde del círculo**: en cada instante usa el 100 % del agarre disponible, solo cambia cómo lo reparte.

1. **Frenada en recta**: arriba del todo (todo freno).
2. **Entrada**: el vector gira hacia el lado. Suelta freno mientras gira.
3. **Vértice**: en el lado (todo giro).
4. **Salida**: el vector gira hacia abajo (gas).

Un piloto menos bueno hace las cosas **por separado**: frena en recta, suelta el freno, gira, endereza, acelera. En las transiciones, el vector está **dentro** del círculo: hay agarre que no usa. Ese agarre sin usar es tiempo perdido.

## En realidad es una elipse (y cambia de tamaño)

El círculo es una simplificación. En la realidad:

- **Es más una elipse**: los neumáticos suelen dar algo más de agarre frenando que girando.
- **Acelerando es más pequeño**: el motor solo empuja con dos ruedas y tiene potencia limitada. El LC26 llega a −4 g frenando pero solo a +1,8 g acelerando.
- **Cambia con la velocidad**: a más velocidad, más carga aerodinámica y círculo más grande.
- **Cada rueda tiene el suyo**, con su propia carga (semana 9).

## Cómo se ve en los datos

En la T3 de la referencia, mira cómo se cruzan la frenada y el giro:

| Distancia | ax | ay | Total $\\sqrt{a_x^2+a_y^2}$ |
|---|---|---|---|
| 1219 m (frenada) | −2,96 | −0,33 | 2,98 g |
| 1284 m | −1,75 | −0,27 | 1,77 g |
| 1300 m (entrada) | −0,72 | −0,86 | 1,12 g |
| 1308 m | −0,44 | −1,71 | 1,77 g |
| 1319 m (vértice) | −0,05 | −1,60 | 1,60 g |

El total baja a lo largo de la frenada porque baja la velocidad (y con ella la carga aerodinámica): **el círculo se va encogiendo**. En la entrada (1300 m) hay un pequeño bache, a 1,12 g: es el momento de la transición, donde incluso la IA de referencia deja un poco de agarre sin usar.

<div class="example">

**Cuánto agarre queda para girar.** Si en un punto el coche puede dar 3 g en total y el piloto frena a 2,4 g:

$$a_y = \\sqrt{3^2 - 2{,}4^2} = \\sqrt{9 - 5{,}76} = 1{,}8\\ g$$

Le quedan 1,8 g para girar: el 60 % del total, usando el 80 % para frenar.

</div>

## Lo que significa para el ingeniero

- Si el piloto **suelta el freno de golpe** antes de girar: el vector pasa por dentro del círculo. Pierde tiempo y además el coche suele **subvirar** en la entrada (semana 11).
- Si **gira mucho mientras frena fuerte**: se sale del círculo. El coche desliza o bloquea una rueda.
- Si **acelera mucho con el volante muy girado**: también se sale, esta vez por detrás. El coche **sobrevira** en la salida.
`,
      video: {
        query: "friction circle traction circle racing explained trail braking",
        why: "Busca un vídeo que dibuje el círculo de fricción y muestre cómo se mueve el punto durante una curva.",
        watch: ["Cómo se mueve el punto por el borde del círculo en una curva bien hecha.", "Qué pasa cuando el piloto hace las cosas por separado.", "Por qué el trail braking aprovecha mejor el agarre."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1** y haz zoom en la **T3** (1200 a 1350 m) en las gráficas de **Aceleración longitudinal** y **Aceleración lateral** de la vuelta A.",
          "Recorre la curva y fíjate en cómo baja ax (en valor absoluto) mientras sube ay.",
          "Elige tres puntos (en la frenada, en la entrada y en el vértice) y calcula el total $\\sqrt{a_x^2 + a_y^2}$.",
          "Haz lo mismo en la **T4** (2190 a 2360 m).",
        ],
      },
      checks: [
        { q: "En la T3, hacia 1308 m, la vuelta A tiene ax ≈ −0,44 g y ay ≈ −1,71 g. ¿Cuál es la aceleración total?", kind: "number", answer: 1.77, tol: 0.05, unit: "g", why: "√(0,44² + 1,71²) = √(0,19 + 2,92) = 1,77 g." },
        { q: "Si el coche puede dar 3 g en total y frena a 2,4 g, ¿cuánto le queda para girar?", kind: "number", answer: 1.8, tol: 0.05, unit: "g", why: "√(9 − 5,76) = 1,8 g." },
        { q: "¿Cuál es la aceleración combinada máxima de toda la vuelta A?", kind: "number", answer: 4.07, tol: 0.1, unit: "g", why: "4,07 g, en la frenada de la T4: casi pura frenada en recta, donde hay más carga aerodinámica." },
        { q: "Un piloto suelta el freno del todo y después empieza a girar. Según el círculo de fricción...", kind: "choice", options: ["Aprovecha mejor el agarre", "Deja agarre sin usar en la transición", "Se sale del círculo", "Da igual"], answer: 1, why: "Durante la transición el vector está dentro del círculo." },
      ],
      quiz: [
        { q: "El círculo de fricción dice que...", options: ["Frenar y girar usan agarres distintos", "Frenar y girar comparten el mismo agarre", "Solo se puede girar", "El agarre es infinito"], answer: 1, why: "√(Fx² + Fy²) ≤ μN." },
        { q: "Usando el 80 % del agarre para frenar, ¿cuánto queda para girar?", options: ["20 %", "40 %", "60 %", "80 %"], answer: 2, why: "√(1 − 0,64) = 0,6." },
        { q: "¿Por qué el círculo es más pequeño acelerando?", options: ["Por el reglamento", "Porque solo empujan dos ruedas y la potencia es limitada", "Por el aire", "No lo es"], answer: 1, why: "El LC26: −4 g frenando, +1,8 g acelerando." },
        { q: "¿Por qué el círculo se encoge a lo largo de una frenada?", options: ["Porque cae la carga aerodinámica", "Porque se calientan los frenos", "Porque gira el volante", "No se encoge"], answer: 0, why: "Menos velocidad, menos carga aero, menos agarre." },
      ],
      cards: [
        { front: "Círculo de fricción", back: "√(Fx² + Fy²) ≤ μ·N. Frenar, girar y acelerar comparten el agarre." },
        { front: "80 % frenando: ¿cuánto queda para girar?", back: "60 % (√(1 − 0,8²))." },
        { front: "El piloto perfecto...", back: "Vive en el borde del círculo: siempre usa el 100 % del agarre y solo cambia cómo lo reparte." },
        { front: "Por qué el círculo es en realidad una elipse que cambia", back: "Más agarre frenando que girando, menos acelerando, y crece con la carga aero (velocidad)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w03-s3",
      title: "El diagrama g-g",
      concept: `
Si dibujas cada muestra de la vuelta como un punto, con la aceleración lateral en horizontal y la longitudinal en vertical, obtienes el **diagrama g-g**. Es el círculo de fricción **de verdad**, medido. Es una de las herramientas favoritas de los ingenieros porque, de un vistazo, dice cuánto agarre usa el piloto y cómo.

## El g-g de la referencia

${FIG_GG}

Cada punto azul es una muestra de la vuelta de referencia (2367 puntos, una de cada dos muestras). Fíjate en la forma:

- **Arriba** (frenando): llega hasta 4 g. Es la parte más grande.
- **A los lados** (girando): hasta 3,3 g a cada lado.
- **Abajo** (acelerando): solo hasta 1,8 g. Es la parte más pequeña.
- **El centro**: muchos puntos cerca del origen. Son las rectas, donde el coche ni frena ni gira y casi no acelera (a 300 km/h acelera solo 0,1-0,3 g).

La forma general es la de una **seta** o un **medio círculo con una base plana**: es la firma típica de un coche con mucha carga aerodinámica.

## Qué se lee en un g-g

1. **El tamaño de la nube**: cuánto agarre usa el piloto. Si la nube de B es más pequeña que la de A, B no está llevando el coche al límite.
2. **El borde**: un piloto bueno tiene un borde **lleno y redondo**. Los puntos se acumulan en el contorno.
3. **Las diagonales**: si la nube tiene forma de **cruz** o de rombo (puntos en los ejes pero vacía en las diagonales), el piloto hace las cosas por separado: frena, suelta, gira. Un buen trail braking **llena las diagonales**.
4. **La simetría**: un coche igual de bueno girando a izquierdas y a derechas da una nube simétrica. Si un lado es más corto, puede ser el circuito (pocas curvas rápidas hacia ese lado) o un problema del coche.

## El g-g y la velocidad

Un g-g de toda la vuelta mezcla curvas lentas y rápidas, y el límite cambia con la velocidad (por la carga aerodinámica). Por eso los ingenieros también lo dibujan **por rangos de velocidad**:

| Rango | Límite lateral típico del LC26 |
|---|---|
| < 100 km/h | ~1,6-1,9 g |
| 100-200 km/h | ~2-3 g |
| > 200 km/h | ~3-3,3 g |

En RISE, la aceleración lateral máxima (3,35 g) está en una curva a 215 km/h, en la zona de curvas enlazadas (hacia 3714 m).

## Un detalle importante: no todas las curvas van al límite

Mira la **T5**, la curva rápida a 225-259 km/h: el coche va con un 75-97 % de gas, sin frenar, y con unos 2,2-2,4 g laterales. Si calculas el μ:

$$\\mu \\approx \\frac{800 \\times 2{,}4 \\times 9{,}81}{7850 + 11\\,900} \\approx 0{,}95$$

Muy por debajo de 1,5. Es decir: **la T5 no va al límite de agarre**. Se hace "a fondo" (o casi): el límite ahí es la potencia, no el neumático. En el g-g, esos puntos quedan **dentro** del contorno, no en el borde. Es normal y está bien: no se puede ir más rápido si el motor no da más.

<div class="example">

**Cómo leería un ingeniero el g-g de un piloto nuevo.** Compara su nube con la de la referencia:

- Llega a 4 g frenando, pero con forma de cruz → frena fuerte pero en recta, sin trail braking.
- Se queda en 2,5 g a los lados en las curvas rápidas → no confía en la carga aerodinámica.
- Abajo, puntos más allá de 1,8 g con mucha dispersión → patina al acelerar.

Tres órdenes concretas sin haber visto una sola curva.

</div>
`,
      video: {
        query: "g-g diagram racing data analysis friction circle telemetry",
        why: "Busca algún ejemplo de diagrama g-g de un coche real o de simracing.",
        watch: ["La forma de la nube de un piloto rápido y de uno lento.", "La diferencia entre una nube redonda y una en cruz.", "Por qué la parte de acelerar es más pequeña."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1** y mira la vuelta **A** en **Aceleración lateral** y **Aceleración longitudinal**.",
          "Busca la aceleración lateral máxima de la vuelta. Usa el mapa para ver en qué curva está y a qué velocidad va.",
          "Mira la **T5** (2500 a 2790 m): apunta la aceleración lateral, el acelerador y la velocidad.",
          "Con la figura de la lección delante, intenta situar en ella la frenada de la T4, el vértice de la T3 y la T5.",
        ],
      },
      checks: [
        { q: "¿A qué velocidad está la aceleración lateral máxima de la vuelta (3,35 g)?", kind: "number", answer: 215, tol: 10, unit: "km/h", why: "A unos 215 km/h, hacia 3714 m, en la zona de curvas enlazadas." },
        { q: "¿Cuál es la aceleración lateral máxima en la T5 (2500-2790 m)?", kind: "number", answer: 2.4, tol: 0.15, unit: "g", why: "Unos 2,4 g, al final de la curva (hacia 2770 m)." },
        { q: "¿Cuánto gas lleva el coche en la mitad de la T5 (hacia 2650 m)?", kind: "number", answer: 97, tol: 3, unit: "%", why: "Un 97 %: la curva se hace prácticamente a fondo." },
        { q: "¿Va la T5 al límite del agarre?", kind: "choice", options: ["Sí, μ ≈ 1,5", "No: μ ≈ 0,95, la limita la potencia", "No se puede saber"], answer: 1, why: "Con 11 900 N de carga aero, 2,4 g da μ ≈ 0,95. Le sobra agarre: no puede ir más rápido porque el motor no da más." },
      ],
      quiz: [
        { q: "¿Qué se dibuja en un diagrama g-g?", options: ["Velocidad contra distancia", "Aceleración lateral contra longitudinal", "rpm contra marcha", "Tiempo contra vuelta"], answer: 1, why: "Cada muestra es un punto (ay, ax)." },
        { q: "Una nube en forma de cruz indica...", options: ["Un piloto perfecto", "Que el piloto frena y gira por separado", "Mucha carga aero", "Un fallo de sensor"], answer: 1, why: "Las diagonales vacías = sin trail braking." },
        { q: "¿Por qué la parte de abajo (acelerar) es la más pequeña?", options: ["Por los frenos", "Porque el motor y la tracción limitan más que los frenos", "Por el aire", "Por el reglamento"], answer: 1, why: "Dos ruedas motrices y potencia limitada." },
        { q: "Puntos dentro del contorno en una curva rápida a fondo significan...", options: ["Error del piloto siempre", "Que el límite es la potencia, no el agarre", "Fallo del coche", "Lluvia"], answer: 1, why: "Como en la T5." },
      ],
      cards: [
        { front: "Diagrama g-g", back: "Nube de puntos (ay, ax) de toda la vuelta. Su contorno es el límite de agarre real." },
        { front: "Nube en cruz", back: "El piloto frena y gira por separado. Faltan las diagonales (trail braking)." },
        { front: "Forma típica del g-g de un coche con mucha carga aero", back: "Una seta: arriba (frenar) grande, a los lados grande, abajo (acelerar) pequeño." },
        { front: "La T5 de RISE", back: "Curva rápida a 225-259 km/h, casi a fondo, 2,4 g. No va al límite de agarre (μ ≈ 0,95)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w03-s4",
      title: "Velocidad máxima en curva",
      concept: `
¿A qué velocidad se puede tomar una curva? Con lo que ya sabes (rozamiento y aceleración lateral) puedes calcularlo. Es una de las fórmulas más útiles del curso: la usan los simuladores de vuelta para predecir tiempos.

## La aceleración centrípeta

Para seguir una curva de radio $r$ a velocidad $v$, el coche necesita una aceleración hacia el centro de la curva:

$$a_y = \\frac{v^2}{r}$$

Esta aceleración la dan los neumáticos con su fuerza lateral. El límite es $a_y \\le \\mu g$ (sin aerodinámica). Igualando:

$$\\frac{v^2}{r} = \\mu g \\quad\\Longrightarrow\\quad \\boxed{v_{\\max} = \\sqrt{\\mu\\, g\\, r}}$$

- La velocidad crece con la **raíz** del radio: una curva con el **doble** de radio se toma solo un **41 %** más rápido ($\\sqrt 2 = 1{,}41$).
- Y con la raíz de μ: un 10 % más de agarre da solo un 5 % más de velocidad.

## Calcular el radio con la telemetría

Al revés, si conoces $v$ y $a_y$, puedes saber el radio de la curva:

$$r = \\frac{v^2}{a_y}$$

<div class="example">

**El radio de la T3.** En el vértice: $v = 61$ km/h $= 16{,}9$ m/s, $a_y = 1{,}61\\,g = 15{,}8$ m/s².

$$r = \\frac{16{,}9^2}{15{,}8} = 18\\ \\text{m}$$

Una horquilla de 18 m de radio. Con $\\mu = 1{,}48$ y sin aerodinámica:

$$v_{\\max} = \\sqrt{1{,}48 \\times 9{,}81 \\times 18} = 16{,}2\\ \\text{m/s} = 58\\ \\text{km/h}$$

El coche pasa a 61 km/h. Los 3 km/h que faltan los pone la poca carga aerodinámica que hay a esa velocidad.

</div>

## Con carga aerodinámica

La carga aerodinámica crece con $v^2$. La escribimos como $F_{\\text{aero}} = k\\,v^2$. Para el LC26, a 250 km/h (69,4 m/s) hay 13 640 N, así que:

$$k = \\frac{13\\,640}{69{,}4^2} \\approx 2{,}8\\ \\text{N}/(\\text{m/s})^2$$

Ahora el límite lateral es:

$$m\\frac{v^2}{r} = \\mu\\,(m g + k v^2)$$

Despejando $v$:

$$\\boxed{v_{\\max} = \\sqrt{\\frac{\\mu\\, g\\, r}{1 - \\dfrac{\\mu\\, k\\, r}{m}}}}$$

El denominador es el efecto de la aerodinámica: cuanto mayor es $r$ (curvas rápidas), más importante. Y si $\\mu k r / m \\ge 1$... la fórmula dice que **no hay límite**: la carga crece más rápido que lo que hace falta para girar, y la curva se puede tomar a fondo. Es lo que pasa en las curvas muy rápidas: las limita la potencia, no el agarre.

<div class="example">

**La T3 con aerodinámica.** $\\mu k r / m = 1{,}48 \\times 2{,}8 \\times 18 / 800 = 0{,}093$.

$$v_{\\max} = \\frac{16{,}2}{\\sqrt{1 - 0{,}093}} = 17{,}0\\ \\text{m/s} = 61{,}3\\ \\text{km/h}$$

**¡61 km/h, exactamente lo que hace el coche!** Con tres números (μ, k y r) predices la velocidad de paso.

</div>

## Curvas lentas y curvas rápidas

Con la fórmula ves por qué la carga aerodinámica importa tanto más en las curvas rápidas. Para el LC26 (μ = 1,48, k = 2,8, m = 800):

| Radio | Sin aero | Con aero | Ganancia |
|---|---|---|---|
| 18 m (T3) | 58 km/h | 61 km/h | +5 % |
| 40 m | 87 km/h | 98 km/h | +13 % |
| 100 m | 137 km/h | 198 km/h | +44 % |
| 150 m | 168 km/h | 356 km/h (más que la punta: a fondo) | ¡+112 %! |

A partir de unos 190 m de radio, $\\mu k r / m \\ge 1$: la curva se hace a fondo.

## Los radios de RISE (calculados con $r = v^2 / a_y$)

| Curva | Velocidad mínima | $a_y$ | Radio aproximado |
|---|---|---|---|
| T3 | 61 km/h | 1,61 g | 18 m |
| T14 | 78 km/h | 1,45 g | 33 m |
| T6-7 | 102 km/h | 1,97 g | 41 m |
| T2 | 134 km/h | 2,19 g | 65 m |

(Son aproximados: el piloto no va exactamente al límite en todos los puntos, y la curva no es un círculo perfecto.)
`,
      video: {
        query: "maximum cornering speed formula downforce racing physics",
        why: "Para ver la fórmula de la velocidad en curva aplicada a coches reales.",
        watch: ["La fórmula v = √(μ·g·r) y de dónde sale.", "Cómo cambia con la carga aerodinámica.", "Por qué algunas curvas muy rápidas se hacen a fondo."],
      },
      practice: {
        kind: "aero",
        steps: [
          "Primero, abre el **Caso 1** y mide en la vuelta A la velocidad mínima y la aceleración lateral en el vértice de la **T14** (hacia 4995 m). Calcula el radio con $r = v^2 / a_y$.",
          "Ahora abre el **Ingeniero aero**. Prueba la configuración **Mucha carga** y mira cuánta carga da a 250 km/h comparada con **Equilibrado**.",
          "Con la fórmula con aerodinámica, piensa: ¿en qué curvas de RISE ayudaría más esa carga extra, en la T3 o en la zona de curvas enlazadas (147-175 km/h)?",
          "No hace falta que lo pruebes en pista todavía: lo harás en la semana 16.",
        ],
      },
      checks: [
        { q: "Calcula el radio de la T14: v = 78 km/h y a_y = 1,45 g.", kind: "number", answer: 33, tol: 3, unit: "m", hint: "78 / 3,6 = 21,7 m/s; 1,45 × 9,81 = 14,2 m/s².", why: "21,7² / 14,2 = 33 m." },
        { q: "Sin aerodinámica, con μ = 1,5, ¿a qué velocidad se toma una curva de 50 m de radio?", kind: "number", answer: 98, tol: 3, unit: "km/h", why: "√(1,5 × 9,81 × 50) = 27,1 m/s = 98 km/h." },
        { q: "Si el radio se duplica, la velocidad máxima (sin aero) se multiplica por...", kind: "number", answer: 1.41, tol: 0.02, unit: "", why: "√2 = 1,41." },
        { q: "¿En qué curvas ayuda más la carga aerodinámica?", kind: "choice", options: ["En las lentas, de radio pequeño", "En las rápidas, de radio grande", "Igual en todas"], answer: 1, why: "El término μkr/m crece con r: en las rápidas la aero manda." },
      ],
      quiz: [
        { q: "Aceleración centrípeta en una curva de radio r a velocidad v:", options: ["v / r", "v² / r", "v · r", "r / v²"], answer: 1, why: "a = v²/r." },
        { q: "Velocidad máxima en curva sin aero:", options: ["μ·g·r", "√(μ·g·r)", "μ·g/r", "√(μ/(g·r))"], answer: 1, why: "v = √(μ·g·r)." },
        { q: "El radio de la T3 es de unos...", options: ["5 m", "18 m", "100 m", "500 m"], answer: 1, why: "16,9² / 15,8 ≈ 18 m." },
        { q: "Si μ·k·r/m ≥ 1, la curva...", options: ["Es imposible", "Se puede tomar a fondo: la limita la potencia", "Es muy lenta", "Necesita frenar"], answer: 1, why: "La carga crece más rápido de lo que hace falta para girar." },
      ],
      cards: [
        { front: "Velocidad máxima en curva sin aerodinámica", back: "v = √(μ · g · r)" },
        { front: "Velocidad máxima con carga aero F = k·v²", back: "v = √( μ·g·r / (1 − μ·k·r/m) )" },
        { front: "Radio de una curva con la telemetría", back: "r = v² / a_y" },
        { front: "Radios de RISE", back: "T3 ≈ 18 m, T14 ≈ 33 m, T6-7 ≈ 41 m, T2 ≈ 65 m." },
        { front: "Constante aero del LC26", back: "k ≈ 2,8 N/(m/s)² (13 640 N a 250 km/h)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w03-s5",
      title: "Distancia de frenada",
      concept: `
La última pieza de la física del agarre: ¿cuántos metros necesita un coche para pasar de una velocidad a otra? Con esto podrás saber si un piloto frena donde debe, y entender por qué la carga aerodinámica hace que un F1 frene en tan pocos metros.

## La fórmula básica

Con una deceleración constante $a$, para pasar de $v_1$ a $v_2$:

$$v_2^2 = v_1^2 - 2\\,a\\,d \\quad\\Longrightarrow\\quad \\boxed{d = \\frac{v_1^2 - v_2^2}{2a}}$$

- La distancia crece con el **cuadrado** de la velocidad: frenar desde 300 km/h cuesta 4 veces más metros que desde 150.
- Y es inversa a la deceleración: frenar el doble de fuerte, la mitad de metros.

Sin aerodinámica, $a = \\mu g$:

$$d = \\frac{v_1^2 - v_2^2}{2\\,\\mu\\, g}$$

<div class="example">

**Un coche de calle frente al LC26.** De 300 a 84 km/h (83,3 a 23,3 m/s):

- Coche de calle, $\\mu = 1$: $d = \\dfrac{83{,}3^2 - 23{,}3^2}{2 \\times 9{,}81} = \\dfrac{6939 - 543}{19{,}6} = 326$ m
- Neumático de carreras sin aero, $\\mu = 1{,}5$: $d = 217$ m
- El LC26 real en la T4 (de 307 a 84 km/h): **151 m**

Ese ahorro de 70 m es la carga aerodinámica.

</div>

## La deceleración no es constante

En un coche con mucha carga aerodinámica, la deceleración **cambia** durante la frenada:

- Al principio (alta velocidad): mucha carga aero, mucho agarre, **deceleración máxima** (4 g en la T4).
- Al final (baja velocidad): poca carga aero, menos agarre, menos deceleración (1-1,5 g).
- Además, la **resistencia del aire** ayuda mucho al principio (a 300 km/h, unos 6 700 N con el ala cerrada: casi 0,9 g por sí sola).

Por eso se usa la **deceleración media**:

$$\\bar a = \\frac{v_1^2 - v_2^2}{2d}$$

En la T4: $\\bar a = \\dfrac{85{,}3^2 - 23{,}3^2}{2 \\times 151} = 22{,}3$ m/s² $= 2{,}27\\,g$. La media es poco más de la mitad del pico.

## Las frenadas de RISE

| Curva | Empieza | De → a | Distancia | Tiempo |
|---|---|---|---|---|
| T3 | 1202 m | 250 → 61 km/h | 117 m | 3,0 s |
| T4 | 2194 m | 307 → 84 km/h | 151 m | 3,7 s |

## Por qué importa tanto el punto de frenada

Ahora puedes calcular cuánto tiempo se pierde frenando antes. Si un piloto frena $\\Delta d$ metros antes, recorre esos metros a mucha menos velocidad de la que podría. Una aproximación:

$$\\Delta t \\approx \\Delta d \\left(\\frac{1}{\\bar v_{\\text{frenando}}} - \\frac{1}{v_{\\text{recta}}}\\right)$$

Pero hay un efecto más: si frena antes y más flojo, llega a la velocidad de la curva **antes de la curva**, y rueda despacio unos metros. En el Caso 1, frenar 34 m antes en la T3 cuesta **0,37 s**: muchísimo para solo 34 metros.

## La regla del cuadrado

La relación $d \\propto v^2$ tiene una consecuencia práctica muy importante para el ingeniero:

| Velocidad de llegada | Distancia (misma deceleración) |
|---|---|
| 200 km/h | 1× |
| 250 km/h | 1,56× |
| 300 km/h | 2,25× |

Si un reglaje (por ejemplo, menos carga aerodinámica) hace que el coche llegue **10 km/h más rápido** al final de una recta, el piloto tiene que **frenar antes**. Y además, con menos carga, frena menos fuerte. Son dos efectos que se suman, y lo verás en la semana 16 con el ingeniero aero.
`,
      video: {
        query: "F1 braking distance 300 to 0 km/h explained downforce",
        why: "Para ver con imágenes lo corta que es una frenada de F1 y el papel de la aerodinámica.",
        watch: ["Cuántos metros necesita un F1 para frenar de 300 a 100 km/h.", "Cuánto ayuda el aire al principio de la frenada.", "Por qué la deceleración cae al final de la frenada."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1** y mira la frenada de la **T4** de la vuelta A (2190 a 2360 m) en **Velocidad**, **Freno** y **Aceleración longitudinal**.",
          "Apunta dónde empieza la frenada, la velocidad inicial, dónde llega a la velocidad mínima y cuál es esa velocidad.",
          "Calcula la distancia de frenada y la deceleración media con las fórmulas de la lección.",
          "Compara la deceleración del principio de la frenada con la del final. ¿Por qué son tan distintas?",
          "Haz lo mismo con la frenada de la **T2** (desde ~682 m).",
        ],
      },
      checks: [
        { q: "¿Cuántos metros mide la frenada de la T4 (desde que pisa el freno hasta la velocidad mínima)?", kind: "number", answer: 151, tol: 8, unit: "m", why: "De 2194 a 2344 m: 151 m." },
        { q: "¿Cuál es la deceleración media de esa frenada? (de 307 a 84 km/h en 151 m)", kind: "number", answer: 2.27, tol: 0.1, unit: "g", why: "(85,3² − 23,3²) / (2 × 151) = 22,3 m/s² = 2,27 g." },
        { q: "¿Cuántos metros necesitaría un coche de calle (μ = 1, sin aero) para pasar de 250 a 61 km/h?", kind: "number", answer: 231, tol: 8, unit: "m", why: "(69,4² − 16,9²) / (2 × 9,81) = 231 m. El LC26 lo hace en 117 m." },
        { q: "Si un coche llega 20 % más rápido a una frenada, con la misma deceleración necesita...", kind: "choice", options: ["20 % más de metros", "44 % más de metros", "El doble", "Los mismos"], answer: 1, why: "1,2² = 1,44." },
      ],
      quiz: [
        { q: "Distancia de frenada con deceleración constante:", options: ["(v₁ − v₂)/a", "(v₁² − v₂²)/(2a)", "v₁·a", "a/v²"], answer: 1, why: "De v₂² = v₁² − 2ad." },
        { q: "¿Por qué la deceleración del LC26 cae al final de una frenada?", options: ["Frenos fríos", "Cae la carga aerodinámica y la resistencia del aire", "El piloto se cansa", "No cae"], answer: 1, why: "Las dos dependen de v²." },
        { q: "Frenar desde 300 km/h en vez de 150 km/h (a la misma deceleración) cuesta...", options: ["El doble de metros", "Cuatro veces más metros", "Los mismos", "La mitad"], answer: 1, why: "d ∝ v²." },
        { q: "En el Caso 1, frenar 34 m antes en la T3 cuesta...", options: ["0,01 s", "0,1 s", "0,37 s", "1 s"], answer: 2, why: "Unos 0,37 s." },
      ],
      cards: [
        { front: "Distancia de frenada", back: "d = (v₁² − v₂²) / (2a). Sin aero: a = μ·g." },
        { front: "Deceleración media de una frenada medida", back: "ā = (v₁² − v₂²) / (2d)" },
        { front: "Frenada de la T4 de RISE", back: "307 → 84 km/h en 151 m y 3,7 s. Pico −4,07 g, media 2,27 g." },
        { front: "Regla del cuadrado", back: "Llegar un 20 % más rápido = un 44 % más de metros de frenada." },
      ],
    },
  ],
  test: [
    { q: "La fuerza máxima de un neumático es...", options: ["μ + N", "μ · N", "N / μ", "μ / N"], answer: 1, why: "F = μ·N." },
    { q: "¿Por qué la carga aerodinámica permite frenar a 4 g?", options: ["Aumenta la masa", "Aumenta la carga vertical sin aumentar la masa", "Reduce el μ", "No lo permite"], answer: 1, why: "N sube, m no." },
    { q: "Usando el 80 % del agarre para frenar, queda para girar:", options: ["20 %", "60 %", "80 %", "0 %"], answer: 1, why: "√(1 − 0,64) = 0,6." },
    { q: "Una nube g-g en forma de cruz indica:", options: ["Trail braking perfecto", "Frenar y girar por separado", "Mucha carga", "Lluvia"], answer: 1, why: "Diagonales vacías." },
    { q: "¿Por qué la parte de acelerar del g-g es la más pequeña?", options: ["Tracción y potencia limitadas", "Frenos", "Aire", "Reglamento"], answer: 0, why: "Dos ruedas motrices y potencia finita." },
    { q: "Velocidad máxima en curva sin aero:", options: ["√(μ·g·r)", "μ·g·r", "μ/r", "g·r"], answer: 0, why: "v = √(μ·g·r)." },
    { q: "El radio de una curva con la telemetría:", options: ["v/a_y", "v²/a_y", "a_y/v", "v·a_y"], answer: 1, why: "r = v²/a_y." },
    { q: "La carga aerodinámica ayuda más en las curvas...", options: ["Lentas", "Rápidas", "Igual", "Nunca"], answer: 1, why: "El término μkr/m crece con r." },
    { q: "Frenar desde el doble de velocidad cuesta:", options: ["El doble de metros", "Cuatro veces más metros", "Los mismos", "La mitad"], answer: 1, why: "d ∝ v²." },
    { q: "El μ del LC26 medido con su telemetría es de unos:", options: ["0,8", "1,0", "1,5", "4"], answer: 2, why: "≈1,46-1,49." },
  ],
};

export default content;
