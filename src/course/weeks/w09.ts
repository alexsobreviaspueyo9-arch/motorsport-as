import type { Lesson } from "../types";

const lessons: Lesson[] = [
  {
    id: "w09-s1",
    title: "Presión y velocidad: Bernoulli",
    minutes: 40,
    body: `
Empieza el bloque de **aerodinámica**. En un F1 moderno, a 250 km/h, el aire empuja el coche contra el suelo con más fuerza que su propio peso. Esta semana entiendes de dónde sale esa fuerza.

## El aire es un fluido

El aire tiene masa (un metro cúbico pesa más de un kilo) y **presión**: las moléculas chocan contra todo lo que tocan. Al nivel del mar, la presión del aire empuja con unos 10 toneladas por metro cuadrado... desde todos los lados a la vez, así que no lo notamos.

La fuerza aerodinámica aparece cuando la presión es **distinta a un lado y al otro** de una superficie.

## La idea de Bernoulli

Daniel Bernoulli descubrió en el siglo XVIII una regla muy simple para un fluido que se mueve:

> **Donde el aire va más rápido, la presión es más baja. Donde va más lento, la presión es más alta.**

Se escribe así: *presión + ½ · densidad · velocidad² = constante* a lo largo de una línea de corriente. Si la velocidad sube, la presión tiene que bajar para que la suma no cambie.

Ejemplos de la vida diaria:

- Soplas entre dos hojas de papel colgadas y **se juntan** (no se separan): el aire rápido entre ellas tiene menos presión.
- Un camión te adelanta en la autopista y notas que **te "chupa"** hacia él.

## Por qué es la base de todo

Un alerón, el fondo de un coche y un difusor hacen lo mismo: **obligan al aire a ir más rápido por un lado** que por el otro. Lado rápido = baja presión. La diferencia de presión empuja el coche hacia el lado de baja presión.

En un avión, la baja presión está **arriba** del ala: sustentación, el avión sube. En un coche de carreras, el ala va **al revés**: la baja presión está **abajo** y empuja el coche contra el suelo. Eso es la **carga aerodinámica** (*downforce*).

## El precio: la resistencia

Mover el aire cuesta energía. Toda superficie que genera carga también genera **resistencia** (*drag*), que frena el coche en las rectas. Todo el diseño aerodinámico es un compromiso entre las dos.
`,
    practice: {
      kind: "tunnel",
      label: "Túnel de viento",
      steps: [
        "Abre el **Túnel de viento** con el alerón por defecto.",
        "Elige la vista **Velocidad** y después **Presión**. Espera a que el estado diga **Estable**.",
        "Comprueba Bernoulli: donde el aire va más rápido (colores claros en Velocidad), ¿la presión es más baja (succión)?",
        "Apunta en qué cara del alerón está la succión.",
      ],
    },
    quiz: [
      {
        q: "Según Bernoulli, donde el aire va más rápido...",
        options: ["La presión es más alta", "La presión es más baja", "No cambia", "Hace más calor"],
        answer: 1,
        why: "Presión + ½ρv² se mantiene: si la velocidad sube, la presión baja.",
      },
      {
        q: "¿Dónde está la baja presión en el alerón de un coche de carreras?",
        options: ["Arriba", "Abajo", "Delante", "En ningún sitio"],
        answer: 1,
        why: "El ala va al revés que la de un avión: empuja el coche hacia el suelo.",
      },
      {
        q: "¿Qué precio se paga por la carga aerodinámica?",
        options: ["Más peso", "Resistencia al avance", "Menos potencia", "Ninguno"],
        answer: 1,
        why: "Generar carga cuesta energía: aparece la resistencia.",
      },
    ],
  },
  {
    id: "w09-s2",
    title: "Cómo genera carga un alerón",
    minutes: 45,
    body: `
## El perfil

Si cortas un alerón como si fuera una barra de pan, la forma de la rebanada es el **perfil**. Tiene:

- **Borde de ataque**: la parte redondeada de delante.
- **Borde de salida**: la punta fina de detrás.
- **Cuerda**: la línea recta del borde de ataque al de salida.
- **Curvatura**: cuánto se "dobla" el perfil. Un perfil simétrico no tiene curvatura.
- **Grosor**.

Nuestro túnel usa perfiles **NACA de 4 cifras**, una familia clásica: por ejemplo NACA 4412 = 4 % de curvatura, máximo de curvatura al 40 % de la cuerda, 12 % de grosor.

## Por qué el aire va más rápido por un lado

Dos efectos a la vez:

1. **La curvatura y el ángulo** desvían el aire. El perfil empuja el aire hacia un lado (hacia arriba, en un alerón invertido) y, por acción y reacción, el aire empuja el alerón hacia el otro (hacia abajo).
2. **La cara de succión**: el aire tiene que rodear el perfil por la cara curva, se acelera y la presión cae.

Las dos explicaciones (desviar aire y Bernoulli) son **la misma física vista de dos formas**. Un alerón genera carga porque desvía aire, y la distribución de presiones es cómo se transmite esa fuerza al alerón.

## Los coeficientes

Para comparar alerones de distinto tamaño y a distinta velocidad, se usan números sin unidades:

- **CL** (coeficiente de sustentación; en un coche, de carga).
- **CD** (coeficiente de resistencia).

La fuerza real es: *Fuerza = ½ · densidad · velocidad² · superficie · coeficiente*. Fíjate en el **velocidad²**: lo verás muchas veces.

- **Eficiencia = CL / CD**: cuánta carga obtienes por cada unidad de resistencia. Cuanto más alta, mejor.

En el túnel lees los tres abajo: **Carga CL**, **Resistencia CD** y **Eficiencia CL/CD**.
`,
    practice: {
      kind: "tunnel",
      label: "Túnel de viento",
      steps: [
        "Abre el **Túnel de viento**. Con el alerón por defecto, apunta CL, CD y la eficiencia cuando esté **Estable**.",
        "Pon la **Curvatura** a 0 % (perfil simétrico) y vuelve a apuntar. Después ponla al 8 %.",
        "¿Cómo cambia la carga con la curvatura? ¿Y la resistencia?",
      ],
    },
    quiz: [
      {
        q: "NACA 4412: ¿qué significa el 12?",
        options: ["12° de ángulo", "12 % de grosor", "12 % de curvatura", "12 cm de cuerda"],
        answer: 1,
        why: "Las dos últimas cifras son el grosor en % de la cuerda.",
      },
      {
        q: "Si doblas la velocidad, la carga se multiplica por...",
        options: ["2", "4", "8", "No cambia"],
        answer: 1,
        why: "La fuerza va con la velocidad al cuadrado.",
      },
      {
        q: "¿Qué es la eficiencia de un alerón?",
        options: ["CL × CD", "CL / CD", "CD / CL", "Su peso"],
        answer: 1,
        why: "Carga por unidad de resistencia.",
      },
    ],
  },
  {
    id: "w09-s3",
    title: "Ángulo de ataque y entrada en pérdida",
    minutes: 45,
    body: `
## El ángulo de ataque

Es el ángulo entre la cuerda del perfil y la dirección del aire. Es la herramienta más directa para cambiar la carga: es lo que mueven los **clics del alerón** en un coche de verdad.

- Más ángulo → el perfil desvía más aire → **más carga**.
- Pero también **más resistencia**.

## La entrada en pérdida

Esto no sigue para siempre. A partir de cierto ángulo, el aire **no puede seguir pegado** a la cara de succión: se despega, forma remolinos y la carga **cae de golpe**. Es la **entrada en pérdida** (*stall*).

¿Por qué se despega? En la cara de succión, la presión es muy baja cerca del borde de ataque y tiene que volver a subir hasta el borde de salida. El aire que va pegado a la superficie (la **capa límite**) va lento y no tiene energía para "subir esa cuesta" de presión. Si la cuesta es demasiado empinada (mucho ángulo), se para y se despega.

En la pérdida:

- La carga cae (o deja de subir).
- La resistencia **sube mucho**: los remolinos frenan.
- El flujo se vuelve **inestable**: los números oscilan.

## En un coche

Un alerón en pérdida es un desastre: el coche pierde carga (y agarre) de repente. Por eso los alerones trabajan **por debajo** del ángulo de pérdida, con margen. Y por eso se usan **flaps** (la semana que viene): permiten más carga sin entrar en pérdida.

## En nuestro túnel

Nuestro túnel simula a un número de Reynolds bajo (unos 2400; un alerón real va por un millón). Las **tendencias** son reales, pero los valores exactos y el ángulo de pérdida no coinciden con un alerón de verdad. Úsalo para entender, no para diseñar.
`,
    practice: {
      kind: "tunnel",
      label: "Túnel de viento",
      steps: [
        "Abre el **Túnel de viento**. Pon el **Ángulo de ataque** a 4°, 10°, 16° y 22°. Espera a **Estable** (o a que oscile) en cada uno.",
        "Apunta CL y CD de cada ángulo. Mira la vista **Líneas de corriente**: ¿a qué ángulo empiezan los remolinos detrás del alerón?",
        "¿Dónde crees que entra en pérdida?",
      ],
    },
    quiz: [
      {
        q: "¿Qué pasa al entrar en pérdida?",
        options: ["La carga sube mucho", "El aire se despega, la carga cae y la resistencia sube", "Nada", "El alerón se rompe"],
        answer: 1,
        why: "La capa límite no aguanta la subida de presión y se despega.",
      },
      {
        q: "¿Por qué los alerones trabajan por debajo del ángulo de pérdida?",
        options: ["Por estética", "Para no perder carga de golpe", "Para ir más lento", "Por el reglamento"],
        answer: 1,
        why: "Perder carga de repente es perder agarre en plena curva.",
      },
      {
        q: "¿Para qué sirve nuestro túnel?",
        options: ["Para diseñar un alerón real", "Para entender las tendencias", "Para nada", "Para medir el coche"],
        answer: 1,
        why: "Por el Reynolds bajo, las tendencias son reales pero los valores exactos no.",
      },
    ],
  },
  {
    id: "w09-s4",
    title: "Practica: túnel de viento",
    minutes: 50,
    body: `
Hoy haces tu primera prueba de túnel como un aerodinamicista: un **barrido de ángulos**.

## Qué es un barrido

Medir el alerón a muchos ángulos seguidos y dibujar dos curvas: **CL frente a ángulo** y **CD frente a ángulo**. Es la "ficha técnica" de un perfil.

## Qué buscar en la curva de CL

1. **Zona lineal**: la carga sube en línea recta con el ángulo.
2. **Máximo** (CL máx): el punto más alto.
3. **Pérdida**: después del máximo, la curva se aplana o cae.

## Qué buscar en la curva de CD

- Sube suave al principio y **se dispara** en la pérdida.

## El ángulo de mejor eficiencia

Divide CL entre CD en cada punto. El ángulo donde ese número es máximo es el **ángulo de mejor eficiencia**. Casi nunca coincide con el de máxima carga: está antes.

> En un coche: en circuitos rápidos se busca eficiencia; en lentos, carga máxima (con margen hasta la pérdida). Lo verás en la semana 12.

## Comparar perfiles

El túnel guarda las tres últimas pruebas en la gráfica. Haz un barrido con el perfil por defecto y otro cambiando **una sola cosa** (por ejemplo, la curvatura) para compararlos.
`,
    practice: {
      kind: "tunnel",
      label: "Túnel de viento",
      steps: [
        "Abre el **Túnel de viento** con el alerón por defecto y pulsa **Barrido de ángulos**. Tarda 1-3 minutos.",
        "En la gráfica de carga, apunta el ángulo de carga máxima.",
        "Calcula (aproximado) la eficiencia en 3 o 4 ángulos y apunta el de mejor eficiencia.",
        "Cambia la **Curvatura** y haz otro barrido. Compara las curvas.",
      ],
    },
    quiz: [
      {
        q: "¿Qué es un barrido de ángulos?",
        options: ["Limpiar el túnel", "Medir CL y CD a muchos ángulos seguidos", "Cambiar de perfil", "Probar en pista"],
        answer: 1,
        why: "Da la ficha técnica del perfil.",
      },
      {
        q: "El ángulo de mejor eficiencia suele estar...",
        options: ["Después del de carga máxima", "Antes del de carga máxima", "En 0°", "En la pérdida"],
        answer: 1,
        why: "Cerca de la pérdida la resistencia se dispara y la eficiencia cae.",
      },
    ],
  },
  {
    id: "w09-s5",
    title: "Repaso de aerodinámica básica",
    minutes: 40,
    body: `
## Resumen

1. **Bernoulli**: aire rápido = presión baja.
2. Un alerón invertido acelera el aire por **debajo**: succión abajo, **carga** hacia el suelo.
3. La carga y la resistencia van con **velocidad²**.
4. **CL**, **CD** y la **eficiencia CL/CD** permiten comparar alerones.
5. Más **ángulo** = más carga y más resistencia... hasta la **entrada en pérdida**, donde el aire se despega.
6. El ángulo de **mejor eficiencia** está antes del de **carga máxima**.

## Una cuenta para ver la escala

El LC26 con el reglaje base genera unos **1350 kg de carga a 250 km/h**. Un F1 de 2026 pesa unos 770 kg con piloto. A partir de unos **190 km/h** la carga ya es mayor que el peso: en teoría, podría ir por el techo de un túnel.

Compruébalo: la carga va con v². ¿A qué velocidad la carga sería igual a 770 kg? 250 × √(770/1350) ≈ 189 km/h.

## Lo que viene

La semana que viene: el **efecto suelo** (de donde sale la mayor parte de la carga de un F1 moderno), los **flaps** y la **eficiencia**.
`,
    practice: { kind: "none", steps: ["Repite la cuenta del techo con 300 km/h: ¿cuántas veces su peso genera el LC26?", "Escribe el resumen con tus palabras en tus apuntes."] },
    quiz: [
      {
        q: "A partir de unos 190 km/h el LC26 genera más carga que su peso. ¿Qué significa?",
        options: ["Que vuela", "Que en teoría podría ir boca abajo por un techo", "Que se rompe", "Nada"],
        answer: 1,
        why: "La fuerza hacia la superficie supera al peso.",
      },
      {
        q: "¿Qué pasa en la entrada en pérdida?",
        options: ["Más carga", "El aire se despega y la carga cae", "Menos resistencia", "Nada"],
        answer: 1,
        why: "La capa límite se despega.",
      },
    ],
  },
];

export default lessons;
