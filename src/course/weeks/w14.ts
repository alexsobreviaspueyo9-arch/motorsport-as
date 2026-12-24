import type { WeekContent } from "../types";

const FIG_PERFIL = `<figure><svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<defs><marker id="a14" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#9a9ca5"/></marker>
<marker id="a14o" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#e76624"/></marker></defs>
<path d="M150,95 C200,80 330,78 470,100 C340,112 210,118 150,95 Z" fill="#2a2d35" stroke="#e8e9ec" stroke-width="1.5" transform="rotate(10 310 100) scale(1,-1) translate(0,-200)"/>
<line x1="40" y1="60" x2="120" y2="60" stroke="#9a9ca5" marker-end="url(#a14)"/><line x1="40" y1="100" x2="120" y2="100" stroke="#9a9ca5" marker-end="url(#a14)"/><line x1="40" y1="140" x2="120" y2="140" stroke="#9a9ca5" marker-end="url(#a14)"/>
<text x="40" y="45" fill="#9a9ca5" font-size="11">aire (velocidad V)</text>
<text x="330" y="60" fill="#e76624" font-size="11">cara de presión (arriba): aire más lento, más presión</text>
<text x="330" y="160" fill="#338ced" font-size="11">cara de succión (abajo): aire más rápido, menos presión</text>
<line x1="310" y1="105" x2="310" y2="195" stroke="#e76624" stroke-width="3" marker-end="url(#a14o)"/><text x="318" y="192" fill="#e76624">carga (hacia el suelo)</text>
<line x1="315" y1="100" x2="395" y2="100" stroke="#c8f31d" stroke-width="2" marker-end="url(#a14o)"/><text x="400" y="104" fill="#c8f31d" font-size="11">resistencia</text>
<text x="160" y="205" fill="#9a9ca5" font-size="11">α = ángulo de ataque entre la cuerda y el aire</text>
</svg><figcaption>Un alerón de coche es un ala de avión dada la vuelta: la cara curva mira al suelo, así que la sustentación empuja hacia abajo (carga).</figcaption></figure>`;

const FIG_CL = `<figure><svg viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<line x1="60" y1="200" x2="610" y2="200" stroke="#2a2d35"/><line x1="60" y1="20" x2="60" y2="200" stroke="#2a2d35"/>
<path d="M60,190 L120,160 L180,130 L240,100 L300,72 L350,55 L385,50 L410,56 L440,90 L480,115 L540,125 L600,128" fill="none" stroke="#338ced" stroke-width="2.5"/>
<path d="M120,160 L300,72" fill="none" stroke="#9a9ca5" stroke-dasharray="4 3"/>
<text x="150" y="105" fill="#9a9ca5" font-size="11">zona lineal: CL ≈ 2π·α</text>
<circle cx="385" cy="50" r="5" fill="#e76624"/><text x="395" y="42" fill="#e76624" font-size="11">CL máximo</text>
<text x="450" y="80" fill="#e05a7a" font-size="11">entrada en pérdida</text>
<text x="335" y="220" fill="#9a9ca5" font-size="11" text-anchor="middle">ángulo de ataque α →</text>
<text x="12" y="16" fill="#9a9ca5" font-size="11">CL (carga)</text>
</svg><figcaption>Curva típica de un perfil: la carga crece con el ángulo de forma casi lineal, llega a un máximo y cae de golpe cuando el aire se despega de la cara de succión.</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w14-s1",
      title: "Presión y velocidad: Bernoulli",
      concept: `
Empieza el bloque de **aerodinámica**: tres semanas, desde la física del aire hasta elegir el reglaje aerodinámico del LC26. Es el campo que más dinero mueve en la F1 y uno de los dos trabajos que te interesan (ingeniero de aerodinámica).

## El aire empuja

El aire tiene masa (1,2 kg por metro cúbico al nivel del mar) y **presión**: unos 101 000 Pa, es decir, unas **10 toneladas por metro cuadrado**, desde todos los lados a la vez. No lo notamos porque se compensa. Un alerón funciona creando una **pequeña diferencia** de presión entre sus dos caras: basta un 1-3 % para generar toneladas de carga.

## La ecuación de Bernoulli

A lo largo de una línea de corriente, en un flujo sin pérdidas:

$$p + \\tfrac{1}{2}\\rho v^2 = \\text{constante}$$

- $p$: presión estática (la que empuja las superficies).
- $\\tfrac{1}{2}\\rho v^2$: **presión dinámica** $q$ (la energía del movimiento).

Si el aire se **acelera**, su presión **baja**. Si se frena, sube.

<div class="example">

**Cuánto vale la presión dinámica.** A 250 km/h (69,4 m/s):

$$q = \\tfrac{1}{2} \\times 1{,}2 \\times 69{,}4^2 = 2890\\ \\text{Pa}$$

Si sobre un alerón de 1 m² la cara de abajo tiene, de media, $-1{,}5\\,q$ y la de arriba $+0{,}5\\,q$, la diferencia es $2q = 5780$ Pa: **590 kg de carga** con un solo metro cuadrado.

</div>

## El coeficiente de presión

Para comparar a cualquier velocidad se usa:

$$C_p = \\frac{p - p_\\infty}{q_\\infty} = 1 - \\left(\\frac{v}{v_\\infty}\\right)^2$$

- $C_p = 1$: punto de remanso (el aire se para del todo, en el borde de ataque).
- $C_p = 0$: el aire va a la velocidad de fuera.
- $C_p < 0$: succión. En la cara de succión de un alerón de F1 se llega a $C_p \\approx -3$ o $-4$.

## Las fuerzas en coeficientes

$$L = \\tfrac{1}{2}\\rho v^2 S\\, C_L \\qquad D = \\tfrac{1}{2}\\rho v^2 S\\, C_D$$

$C_L$ (carga) y $C_D$ (resistencia) no tienen unidades: dicen lo bueno que es un perfil, independientemente de la velocidad y del tamaño. Lo que cambia con la velocidad es $q$: **la carga va con $v^2$**.
`,
      video: {
        query: "Bernoulli principle explained how wings work pressure velocity",
        why: "Busca una explicación de Bernoulli y de cómo un ala crea diferencia de presión (por ejemplo, de un canal de física o de ingeniería aeronáutica).",
        watch: ["Por qué el aire acelerado tiene menos presión.", "Qué es la presión dinámica.", "El mito de los «tiempos de tránsito iguales» (es falso)."],
      },
      practice: {
        kind: "tunnel",
        steps: [
          "Abre el **Túnel de viento** con el alerón por defecto y espera a **Estable**.",
          "Elige la vista **Presión**: localiza el punto de remanso (rojo, en el borde de ataque) y la zona de succión (azul).",
          "Cambia a la vista **Velocidad**: ¿dónde va más rápido el aire? ¿Coincide con la zona de baja presión?",
          "Activa las **Líneas de corriente**: ¿se juntan o se separan donde el aire acelera?",
        ],
      },
      checks: [
        { q: "Presión dinámica a 300 km/h (ρ = 1,2):", kind: "number", answer: 4167, tol: 30, unit: "Pa", why: "0,5 × 1,2 × 83,3² = 4167 Pa." },
        { q: "Si el aire va a 1,5 veces la velocidad de fuera, ¿cuánto vale C_p?", kind: "number", answer: -1.25, tol: 0.02, unit: "", why: "1 − 1,5² = −1,25." },
        { q: "En el túnel, ¿coincide la zona de aire más rápido con la de menos presión?", kind: "choice", options: ["Sí", "No"], answer: 0, why: "Bernoulli: más velocidad, menos presión." },
      ],
      quiz: [
        { q: "Bernoulli dice que si el aire se acelera...", options: ["Su presión sube", "Su presión baja", "No cambia", "Se calienta"], answer: 1, why: "p + ½ρv² constante." },
        { q: "La carga crece con...", options: ["v", "v²", "v³", "No depende de v"], answer: 1, why: "L = ½ρv²SC_L." },
        { q: "C_p = 1 significa...", options: ["Succión máxima", "Aire parado (remanso)", "Aire libre", "Nada"], answer: 1, why: "Borde de ataque." },
      ],
      cards: [
        { front: "Bernoulli", back: "p + ½ρv² = constante: aire más rápido, menos presión." },
        { front: "Presión dinámica", back: "q = ½ρv². A 250 km/h ≈ 2890 Pa." },
        { front: "Carga y resistencia", back: "L = q·S·C_L · D = q·S·C_D" },
        { front: "Coeficiente de presión", back: "C_p = 1 − (v/v∞)². Remanso 1; succión < 0." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w14-s2",
      title: "Cómo genera carga un alerón",
      concept: `
${FIG_PERFIL}

## Dos formas de verlo (las dos son ciertas)

1. **Presiones**: la cara curva (de succión, hacia el suelo) acelera el aire; su presión baja. La otra cara tiene algo más de presión. La diferencia empuja el alerón **hacia abajo**.
2. **Acción y reacción**: el alerón desvía el aire hacia **arriba**. Para cambiar la dirección de una masa de aire hace falta una fuerza; la reacción empuja el alerón hacia abajo.

$$L = \\dot m\\, \\Delta v_{\\perp}$$

## Los parámetros de un perfil

Nuestro túnel usa perfiles **NACA de 4 cifras**. NACA 4412:

- **4**: curvatura máxima del 4 % de la cuerda.
- **4**: esa curvatura está al 40 % de la cuerda.
- **12**: grosor máximo del 12 %.

Efectos:

| Parámetro | Más... |
|---|---|
| **Curvatura** | Más carga a cualquier ángulo (la curva C_L–α sube). Algo más de resistencia. |
| **Ángulo de ataque** | Más carga, hasta la pérdida. |
| **Grosor** | Entra en pérdida de forma más suave y a más ángulo; algo más de resistencia. |

## La teoría del perfil delgado

Para un perfil fino a ángulos pequeños, la teoría da un resultado precioso:

$$C_L \\approx 2\\pi\\, (\\alpha - \\alpha_{L0})$$

con $\\alpha$ en radianes y $\\alpha_{L0}$ el ángulo de carga nula (negativo si hay curvatura: un perfil curvado da carga incluso a 0°).

<div class="example">

**Perfil simétrico a 6°.** $\\alpha = 6° = 0{,}105$ rad. $C_L \\approx 2\\pi \\times 0{,}105 = 0{,}66$.

Con un 4 % de curvatura, $\\alpha_{L0} \\approx -4°$, así que a 6° el ángulo efectivo es 10°: $C_L \\approx 2\\pi \\times 0{,}175 = 1{,}10$.

(En nuestro túnel, por trabajar a un Reynolds muy bajo, los valores salen más bajos; las **tendencias** son las mismas.)

</div>

## Un alerón real es finito

En los extremos de un alerón, el aire de la cara de presión se escapa hacia la de succión y forma **vórtices de punta**. Eso resta carga y añade **resistencia inducida**:

$$C_{D,i} = \\frac{C_L^2}{\\pi\\, e\\, AR}$$

con $AR$ = envergadura²/superficie (alargamiento) y $e \\approx 0{,}7$-$0{,}9$. Por eso los alerones llevan **placas laterales** (*endplates*): reducen la fuga de aire en las puntas.
`,
      video: {
        query: "how F1 front wing rear wing generates downforce explained",
        why: "Busca un vídeo que explique cómo generan carga los alerones de un F1 (placas laterales, vórtices).",
        watch: ["El ala invertida.", "Los vórtices de punta y las placas laterales.", "Cuánta carga da cada alerón."],
      },
      practice: {
        kind: "tunnel",
        steps: [
          "Abre el **Túnel de viento**. Pon la **Curvatura** a 0 % (perfil simétrico) y el **Ángulo de ataque** a 6°. Espera a Estable y apunta la carga.",
          "Sube la curvatura al 4 % y luego al 8 %, con el mismo ángulo. Apunta la carga y la resistencia.",
          "Vuelve al 4 % y cambia el **Grosor** de 12 % a 20 %. ¿Qué cambia?",
          "Pon la curvatura a 0 % y el ángulo a 0°: ¿hay carga? ¿Por qué?",
        ],
      },
      checks: [
        { q: "Teoría del perfil delgado: C_L de un perfil simétrico a 8°:", kind: "number", answer: 0.88, tol: 0.02, unit: "", why: "2π × 0,1396 = 0,877." },
        { q: "Un perfil simétrico a 0°, en el túnel, da...", kind: "choice", options: ["Mucha carga", "Casi nada de carga", "Sustentación hacia arriba"], answer: 1, why: "Sin curvatura ni ángulo no hay asimetría." },
        { q: "Al subir la curvatura con el mismo ángulo, la carga...", kind: "choice", options: ["Sube", "Baja", "Igual"], answer: 0, why: "La curva C_L–α se desplaza hacia arriba." },
      ],
      quiz: [
        { q: "NACA 2412 tiene un grosor de...", options: ["2 %", "4 %", "12 %", "24 %"], answer: 2, why: "Las dos últimas cifras." },
        { q: "C_L ≈ 2π·α es válido...", options: ["Siempre", "A ángulos pequeños, en perfiles delgados", "Solo en pérdida", "Nunca"], answer: 1, why: "Zona lineal." },
        { q: "Las placas laterales sirven para...", options: ["Decorar", "Reducir la fuga de aire en las puntas (vórtices)", "Frenar", "Refrigerar"], answer: 1, why: "Menos resistencia inducida." },
      ],
      cards: [
        { front: "NACA de 4 cifras (ej. 4412)", back: "Curvatura 4 % · al 40 % de la cuerda · grosor 12 %." },
        { front: "Teoría del perfil delgado", back: "C_L ≈ 2π(α − α_L0), α en radianes." },
        { front: "Resistencia inducida", back: "C_Di = C_L² / (π e AR). Por eso hay placas laterales." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w14-s3",
      title: "Ángulo de ataque y pérdida",
      concept: `
${FIG_CL}

## La entrada en pérdida

Al subir el ángulo, el aire de la cara de succión tiene que "subir una cuesta" de presión cada vez más fuerte hacia el borde de salida (el **gradiente adverso**). La capa de aire pegada al perfil, la **capa límite**, pierde energía y en algún momento **se despega**. Detrás queda una zona de aire revuelto: la carga cae de golpe y la resistencia se dispara. Es la **pérdida** (*stall*).

## Tres zonas

1. **Lineal**: la carga crece en proporción al ángulo. La resistencia crece poco.
2. **Máximo** ($C_{L,\\text{máx}}$): el ángulo justo antes de despegarse.
3. **Pérdida**: el aire se despega. La carga baja, la resistencia sube mucho, y el flujo **oscila** (los torbellinos se desprenden alternativamente: en el túnel lo ves como un estado que nunca se estabiliza).

## El número de Reynolds

$$Re = \\frac{\\rho\\, v\\, c}{\\mu}$$

Mide si manda la inercia del aire o su viscosidad. Un alerón de F1 trabaja a $Re \\approx 10^6$; nuestro túnel, a **2400**, porque simular un millón exige muchísima más malla. A Reynolds bajo, la capa límite es más "pegajosa" y gruesa: los valores de $C_L$ salen más bajos y la pérdida más suave. **Las tendencias son reales; los números exactos no.** Es una lección importante para un aerodinamicista: siempre hay que saber qué limita a tu herramienta (túnel, CFD o pista).

## La eficiencia

$$E = \\frac{C_L}{C_D}$$

El ángulo de **mejor eficiencia** está **antes** que el de carga máxima: cerca del máximo, cada grado más da poca carga extra y mucha resistencia.

<div class="example">

**Qué ángulo elegir.** En un circuito de rectas largas (Monza) interesa la eficiencia: un ángulo bajo, cerca del máximo de $C_L/C_D$. En uno lento y revirado (Mónaco) interesa la carga: un ángulo cerca del máximo de $C_L$, **con margen** para no entrar en pérdida cuando el coche cabecea o va detrás de otro.

</div>
`,
      video: {
        query: "airfoil stall explained boundary layer separation angle of attack",
        why: "Busca una explicación visual de la entrada en pérdida y de la separación de la capa límite.",
        watch: ["Qué es la capa límite.", "Por qué se despega a ángulos altos.", "Qué pasa con la carga y la resistencia en la pérdida."],
      },
      practice: {
        kind: "tunnel",
        steps: [
          "Abre el **Túnel de viento** con el alerón por defecto. Pon el **Ángulo de ataque** a 4°, 10°, 16° y 22°.",
          "En cada uno espera a **Estable** (o a que oscile) y apunta carga, resistencia y eficiencia.",
          "Con las **Líneas de corriente** activadas, ¿a qué ángulo ves que el aire se despega de la cara de abajo?",
          "¿En qué ángulo es máxima la carga? ¿Y la eficiencia?",
        ],
      },
      checks: [
        { q: "¿El ángulo de mejor eficiencia está antes o después del de carga máxima?", kind: "choice", options: ["Antes", "Después", "Es el mismo"], answer: 0, why: "Cerca del máximo la resistencia crece mucho más que la carga." },
        { q: "Re de un alerón de 0,3 m de cuerda a 250 km/h (μ = 1,8·10⁻⁵, ρ = 1,2):", kind: "number", answer: 1390000, tol: 30000, unit: "", why: "1,2 × 69,4 × 0,3 / 1,8·10⁻⁵ ≈ 1,39 millones." },
        { q: "En el túnel, a 22°, el estado...", kind: "choice", options: ["Se estabiliza enseguida", "Oscila: el flujo se ha despegado", "No hay aire"], answer: 1, why: "Desprendimiento de torbellinos en pérdida." },
      ],
      quiz: [
        { q: "La pérdida ocurre porque...", options: ["El aire se calienta", "La capa límite se despega de la cara de succión", "El alerón se rompe", "Baja la velocidad"], answer: 1, why: "Gradiente adverso." },
        { q: "El túnel trabaja a Re ≈ 2400. Eso significa que...", options: ["Los números son exactos", "Las tendencias valen, los números exactos no", "No sirve para nada", "Es mejor que la realidad"], answer: 1, why: "Saber los límites de la herramienta." },
        { q: "En Mónaco se busca...", options: ["Mínima resistencia", "Mucha carga, con margen hasta la pérdida", "Ángulo cero", "Nada"], answer: 1, why: "Circuito lento." },
      ],
      cards: [
        { front: "Entrada en pérdida", back: "La capa límite se despega: la carga cae y la resistencia sube." },
        { front: "Número de Reynolds", back: "Re = ρvc/μ. F1 ~10⁶; nuestro túnel ~2400 (tendencias sí, números no)." },
        { front: "Eficiencia", back: "E = C_L/C_D. Su máximo llega antes que el de carga." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w14-s4",
      title: "Práctica: barrido en el túnel",
      concept: `
Hoy haces un **barrido de ángulos**: la prueba básica de cualquier perfil, en túnel o en CFD. Es el primer gráfico que hace un aerodinamicista con un diseño nuevo.

## El protocolo

1. Fijar la geometría (perfil, curvatura, grosor).
2. Recorrer los ángulos de −4° a 20°, esperando a que el flujo se estabilice en cada uno.
3. Dibujar tres curvas: $C_L(\\alpha)$, $C_D(\\alpha)$ y $C_L/C_D(\\alpha)$. A veces también la **polar**: $C_L$ frente a $C_D$.
4. Leer: pendiente de la zona lineal, $C_{L,\\text{máx}}$ y su ángulo, ángulo de mejor eficiencia, comportamiento en pérdida (brusco o suave).

## Comparar diseños

El túnel guarda hasta **tres barridos** en la gráfica. Así puedes comparar, por ejemplo:

- Curvatura 2 %, 4 % y 8 %.
- Grosor 8 %, 12 % y 20 %.

<div class="example">

**Qué esperar** (tendencias):

- **Más curvatura**: toda la curva de carga sube; la pérdida puede llegar algo antes.
- **Más grosor**: la pérdida llega más tarde y es más suave; a ángulos bajos, algo más de resistencia.
- **La polar**: el punto donde una recta desde el origen toca la curva es el de mejor eficiencia.

</div>

## Escribir el resultado como un aerodinamicista

Un informe de túnel tiene: configuración probada, condiciones (Re, velocidad), gráficas, números clave (pendiente, $C_{L,\\text{máx}}$, mejor $E$) y **limitaciones** (Re bajo, 2D, sin suelo). Sin las limitaciones, un informe de aerodinámica no es serio.
`,
      video: {
        query: "wind tunnel testing airfoil angle of attack sweep lift curve drag polar",
        why: "Busca un vídeo de un ensayo en túnel de viento de un perfil (curva de sustentación y polar).",
        watch: ["Cómo se hace un barrido de ángulos.", "Qué es la polar C_L–C_D.", "Cómo se compara un perfil con otro."],
      },
      practice: {
        kind: "tunnel",
        steps: [
          "Abre el **Túnel de viento** y pulsa **Barrido de ángulos** con el alerón por defecto (tarda 1-3 minutos).",
          "Cambia la **Curvatura** al 8 % y haz otro barrido. Después pon el **Grosor** al 20 % y haz un tercero.",
          "Compara las tres curvas: ¿cuál tiene más carga máxima? ¿Cuál entra en pérdida más suave? ¿Cuál tiene mejor eficiencia?",
          "Escribe un informe de túnel de cinco líneas en tus apuntes, con sus limitaciones.",
        ],
      },
      checks: [
        { q: "Más grosor suele hacer que la pérdida sea...", kind: "choice", options: ["Más brusca", "Más suave y a más ángulo", "Igual"], answer: 1, why: "El borde de ataque redondeado ayuda al aire a seguir pegado." },
        { q: "En la polar, el punto de mejor eficiencia es...", kind: "choice", options: ["El de más carga", "Donde la recta desde el origen toca la curva", "El de menos resistencia"], answer: 1, why: "Máximo de C_L/C_D." },
      ],
      quiz: [
        { q: "Un barrido de ángulos da...", options: ["Solo un número", "Las curvas C_L, C_D y C_L/C_D frente al ángulo", "La velocidad punta", "El peso"], answer: 1, why: "La prueba básica." },
        { q: "Un informe de túnel serio incluye...", options: ["Solo lo bueno", "Las limitaciones de la prueba", "El presupuesto", "Nada"], answer: 1, why: "Re, 2D, sin suelo..." },
      ],
      cards: [
        { front: "Barrido de ángulos", back: "C_L(α), C_D(α), C_L/C_D(α) y la polar. Leer pendiente, C_L máx, mejor E y la pérdida." },
        { front: "Informe de túnel", back: "Configuración · condiciones · gráficas · números clave · limitaciones." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w14-s5",
      title: "Test de aerodinámica básica",
      concept: `
## Resumen

1. **Bernoulli**: $p + \\tfrac12 \\rho v^2$ constante. Aire rápido, presión baja.
2. **Fuerzas**: $L = qSC_L$, $D = qSC_D$, con $q = \\tfrac12 \\rho v^2$. La carga va con $v^2$.
3. Un **alerón invertido** acelera el aire por la cara de abajo: succión, carga hacia el suelo.
4. **Teoría del perfil delgado**: $C_L \\approx 2\\pi(\\alpha - \\alpha_{L0})$.
5. **Pérdida**: la capa límite se despega a ángulo alto.
6. **Eficiencia** $C_L/C_D$: su mejor valor llega antes que la carga máxima.
7. **Reynolds**: nuestro túnel trabaja a 2400; tendencias sí, números no.

## Una cuenta de cierre: el coche por el techo

El LC26 con el reglaje de serie genera unos **1350 kg de carga a 250 km/h**. Pesa 800 kg con piloto. ¿A qué velocidad la carga iguala al peso?

$$v = 250 \\times \\sqrt{\\frac{800}{1350}} = 192\\ \\text{km/h}$$

Por encima de unos 190 km/h, el LC26 podría (en teoría) ir pegado al techo de un túnel.

La semana que viene: el **efecto suelo**, de donde sale la mayor parte de la carga de un coche de 2026, los **flaps** y la **eficiencia** del coche entero.
`,
      video: {
        query: "F1 aerodynamics explained downforce basics",
        why: "Busca un resumen general de la aerodinámica de un F1 para repasar.",
        watch: ["De dónde sale la carga en un F1 (alerones y suelo).", "Cuánta carga genera respecto a su peso.", "El compromiso carga-resistencia."],
      },
      practice: {
        kind: "none",
        steps: ["Repite la cuenta del techo a 300 km/h: ¿cuántas veces su peso genera el LC26? (la carga va con v²).", "Haz el **test de la semana**."],
      },
      checks: [
        { q: "Carga del LC26 a 300 km/h si a 250 km/h es 1350 kg:", kind: "number", answer: 1944, tol: 10, unit: "kg", why: "1350 × (300/250)² = 1944 kg: 2,4 veces su peso." },
        { q: "Velocidad a la que la carga iguala 800 kg:", kind: "number", answer: 192, tol: 3, unit: "km/h", why: "250 × √(800/1350) = 192 km/h." },
      ],
      quiz: [
        { q: "Un alerón de coche es...", options: ["Un ala de avión normal", "Un ala de avión dada la vuelta", "Un plano recto", "Un difusor"], answer: 1, why: "Carga hacia el suelo." },
        { q: "Si duplicas la velocidad, la carga se multiplica por...", options: ["2", "4", "8", "1"], answer: 1, why: "v²." },
      ],
      cards: [{ front: "Carga del LC26", back: "~1350 kg a 250 km/h (serie); iguala su peso hacia los 192 km/h." }],
    },
  ],
  test: [
    { q: "Bernoulli: si el aire se acelera, la presión...", options: ["Sube", "Baja", "Igual", "Se anula"], answer: 1, why: "p + ½ρv² constante." },
    { q: "La presión dinámica es...", options: ["ρv", "½ρv²", "ρv³", "p/ρ"], answer: 1, why: "q." },
    { q: "La carga crece con...", options: ["v", "v²", "v³", "√v"], answer: 1, why: "L = qSC_L." },
    { q: "La cara de succión de un alerón de coche mira...", options: ["Al cielo", "Al suelo", "Hacia delante", "Hacia atrás"], answer: 1, why: "Ala invertida." },
    { q: "NACA 4412: el 12 es...", options: ["La curvatura", "El grosor (%)", "El ángulo", "La cuerda"], answer: 1, why: "Grosor máximo." },
    { q: "C_L de un perfil delgado simétrico a 5° (≈0,087 rad):", options: ["0,05", "0,55", "5,5", "55"], answer: 1, why: "2π × 0,087 = 0,55." },
    { q: "La pérdida es...", options: ["Cuando el coche frena", "Cuando la capa límite se despega y la carga cae", "Un fallo del motor", "La resistencia mínima"], answer: 1, why: "Stall." },
    { q: "El ángulo de mejor eficiencia está...", options: ["Después del de carga máxima", "Antes del de carga máxima", "En 0°", "En la pérdida"], answer: 1, why: "Cerca del máximo, la resistencia crece mucho." },
    { q: "Las placas laterales reducen...", options: ["El peso", "La resistencia inducida por los vórtices de punta", "La carga", "El Reynolds"], answer: 1, why: "Endplates." },
    { q: "Nuestro túnel a Re 2400 sirve para...", options: ["Valores exactos", "Ver tendencias", "Nada", "Homologar"], answer: 1, why: "Saber los límites." },
  ],
};

export default content;
