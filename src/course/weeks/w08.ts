import type { Lesson } from "../types";

const VISOR = "En el visor, pulsa el botón **Balance y aero**.";

const lessons: Lesson[] = [
  {
    id: "w08-s1",
    title: "Subviraje y sobreviraje",
    minutes: 40,
    body: `
El **balance** es la palabra que más vas a oír a un piloto y a un ingeniero. Dice qué eje del coche llega antes a su límite de agarre en una curva.

## Subviraje

Las **ruedas delanteras** llegan antes al límite. El piloto gira el volante, pero el coche gira **menos** de lo que debería y se va hacia fuera de la curva, "de morro".

- Lo que dice el piloto: *"el coche no gira"*, *"empuja de delante"*.
- Es más seguro (el coche no hace trompos), pero lento: no se puede llevar velocidad.

## Sobreviraje

Las **ruedas traseras** llegan antes al límite. La parte de atrás se va hacia fuera y el coche gira **más** de lo que quiere el piloto. Si no se corrige con contravolante, trompo.

- Lo que dice el piloto: *"se me va la parte de atrás"*, *"está nervioso"*.
- Es rápido si es poco y controlado; peligroso si es mucho.

## Neutro

Los dos ejes llegan a la vez al límite. Es lo ideal en teoría, pero en la práctica los pilotos prefieren un coche **ligeramente subvirador** en curvas rápidas (por seguridad) y que **gire bien** en las lentas.

## Cómo se relaciona con los neumáticos

Lo has visto en la semana 7: si las delanteras **derivan más** que las traseras, están más cerca de su límite: subviraje. Si las traseras derivan más: sobreviraje.

> Recuerda también la semana 6: un piloto que **entra pasado** en una curva provoca subviraje aunque el coche esté bien. Antes de tocar el reglaje, mira si es el piloto.
`,
    practice: {
      kind: "case",
      caseId: "caso-1",
      label: "Piloto alumno",
      steps: [
        "Abre el **Caso 1**. " + VISOR,
        "Mira **Subviraje** y **Sobreviraje** de la vuelta de referencia (azul). ¿En qué curvas aparecen? (Pasa el ratón y mira el mapa.)",
        "Apunta: ¿qué curvas tienen subviraje y cuáles sobreviraje?",
      ],
    },
    quiz: [
      {
        q: "«El coche no gira, se me va de morro». ¿Qué tiene?",
        options: ["Sobreviraje", "Subviraje", "Nada", "Patinazo"],
        answer: 1,
        why: "Las delanteras llegan antes al límite.",
      },
      {
        q: "«Se me va la parte de atrás». ¿Qué tiene?",
        options: ["Sobreviraje", "Subviraje", "Bloqueo", "Nada"],
        answer: 0,
        why: "Las traseras llegan antes al límite.",
      },
      {
        q: "Antes de tocar el reglaje por subviraje, ¿qué compruebas?",
        options: ["Que el piloto no entre pasado", "La gasolina", "El color del coche", "Nada"],
        answer: 0,
        why: "Entrar demasiado rápido provoca subviraje aunque el coche esté bien.",
      },
    ],
  },
  {
    id: "w08-s2",
    title: "Verlos en los datos",
    minutes: 45,
    body: `
## Los canales de balance

En el visor, el grupo **Balance y aero** tiene:

- **Subviraje** y **Sobreviraje** (0-100): el simulador los calcula comparando el agarre que usan las delanteras y las traseras. 0 = nada; 100 = un eje totalmente pasado de su límite mientras el otro aguanta.
- **Deriva delante − detrás**: la diferencia entre la deriva media de las delanteras y de las traseras. **Positiva = subvira**, negativa = sobrevira.
- **Velocidad de giro (guiñada)**: cuánto está girando el coche, en grados por segundo.
- **Volante**.

## El truco del volante y la guiñada

Con el mismo radio de curva y la misma velocidad, un coche necesita siempre el mismo giro. Por eso:

- **Mucho volante y poca guiñada**: el piloto gira pero el coche no responde. **Subviraje**.
- **Poco volante (o volante al revés) y mucha guiñada**: el coche gira solo. **Sobreviraje**. El volante al revés es el **contravolante**.

## En el LC26 (vuelta de referencia en RISE)

- **T3** (la horquilla de ~63 km/h, ~1310 m): subviraje fuerte en el vértice, **más de 90**. La deriva delantera llega a unos 7,5°, la trasera a unos 5°.
- **T4** (~2380-2420 m): subviraje en el vértice y, justo después, **sobreviraje** (~28) al acelerar.
- **T14** (la última, ~4990 m): sobreviraje a la salida (~35), justo cuando la trasera izquierda patina.
- **Curvas rápidas** (T5): ni subviraje ni sobreviraje. La carga aerodinámica sobra.

Fíjate en el patrón: **subviraje en el vértice de las curvas lentas** y **sobreviraje al acelerar a la salida**. Es el patrón más típico de un coche de carreras. La semana que viene verás por qué.
`,
    practice: {
      kind: "case",
      caseId: "caso-4",
      label: "Piloto alumno",
      steps: [
        "Abre el **Caso 4** (el piloto que entra pasado). " + VISOR,
        "Compara **Subviraje** de A y B en las curvas donde B va más rápido que A. ¿Quién subvira más?",
        "Mira **Deriva delante − detrás** en esas curvas. ¿Cuadra?",
        "Conclusión para tus apuntes: ¿el subviraje del piloto B es culpa del coche o del piloto?",
      ],
    },
    quiz: [
      {
        q: "Mucho volante y poca guiñada. ¿Qué pasa?",
        options: ["Sobreviraje", "Subviraje", "Neutro", "Patinazo"],
        answer: 1,
        why: "El piloto gira pero el coche no responde: el morro no agarra.",
      },
      {
        q: "«Deriva delante − detrás» es positiva. ¿Qué significa?",
        options: ["Sobreviraje", "Subviraje", "Frenada", "Nada"],
        answer: 1,
        why: "Delante deriva más: las delanteras están más cerca del límite.",
      },
      {
        q: "¿Cuál es el patrón típico de un coche de carreras?",
        options: [
          "Sobreviraje en el vértice, subviraje a la salida",
          "Subviraje en el vértice de las curvas lentas, sobreviraje al acelerar",
          "Siempre neutro",
          "Siempre sobreviraje",
        ],
        answer: 1,
        why: "Es lo que se ve en la T3, la T4 y la T14 del LC26.",
      },
    ],
  },
  {
    id: "w08-s3",
    title: "Balance en entrada, vértice y salida",
    minutes: 45,
    body: `
Un coche no tiene un solo balance: **cambia a lo largo de la curva**. Los ingenieros lo separan en tres fases, igual que tú separas el pilotaje.

## Entrada (frenando y empezando a girar)

La carga va **hacia delante** (semana 7). Las delanteras tienen mucha carga y las traseras poca: el coche tiende a **sobrevirar** en la entrada. Si el piloto frena muy tarde y gira a la vez, la parte trasera puede irse.

## Vértice (sin frenar ni acelerar)

La carga se reparte, la velocidad es la mínima y la aerodinámica aporta poco en curvas lentas. Aquí manda el **balance mecánico**. Muchos coches **subviran** en el vértice de las curvas lentas, como el LC26 en la T3.

## Salida (acelerando)

La carga va **hacia atrás**, pero las traseras tienen que transmitir la potencia. Si el piloto pisa demasiado, las traseras se pasan: **sobreviraje de potencia**. Es lo que ves en la T4 y la T14.

## Por qué importa separarlas

Porque **cada fase se arregla con cosas distintas**:

| Fase | Problema típico | Qué se toca (en general) |
|---|---|---|
| Entrada | Sobreviraje al frenar | Reparto de frenada más adelante, freno motor |
| Vértice | Subviraje | Barra delantera más blanda, más ala delantera |
| Salida | Sobreviraje de potencia | Barra trasera más blanda, diferencial, mapa de motor |

Y porque un cambio que arregla una fase puede **estropear otra**. Por ejemplo, dar mucho más agarre delante quita el subviraje del vértice... pero puede crear sobreviraje en la entrada.

> Un ingeniero nunca pregunta solo *"¿subvira?"*. Pregunta: *"¿dónde? ¿entrando, en el vértice o saliendo? ¿en curvas lentas o rápidas?"*
`,
    practice: {
      kind: "case",
      caseId: "caso-1",
      label: "Piloto alumno",
      steps: [
        "Abre el **Caso 1**. " + VISOR,
        "En la **T4** (~2200-2420 m), mira a la vez Freno, Subviraje y Sobreviraje (vuelve a **Pilotaje** para ver el freno y el gas).",
        "Escribe para cada fase (entrada, vértice, salida) qué balance tiene el coche.",
      ],
    },
    quiz: [
      {
        q: "¿En qué fase aparece el sobreviraje de potencia?",
        options: ["Entrada", "Vértice", "Salida", "Recta"],
        answer: 2,
        why: "Al acelerar, las traseras tienen que transmitir la potencia y pueden pasarse.",
      },
      {
        q: "¿Por qué el coche tiende a sobrevirar en la entrada?",
        options: ["Porque la carga va hacia delante y las traseras quedan con poca", "Por la aerodinámica", "Por el motor", "No tiende"],
        answer: 0,
        why: "Con poca carga, las traseras tienen menos agarre.",
      },
      {
        q: "¿Qué pregunta hace un buen ingeniero ante un subviraje?",
        options: ["¿Subvira?", "¿Dónde: entrando, en el vértice o saliendo? ¿Lentas o rápidas?", "¿Qué neumáticos?", "¿Quién conduce?"],
        answer: 1,
        why: "Cada fase y tipo de curva se arregla de forma distinta.",
      },
    ],
  },
  {
    id: "w08-s4",
    title: "Lo que el reglaje mecánico cambia",
    minutes: 45,
    body: `
El **reglaje** son todos los ajustes del coche. Se divide en dos: **mecánico** (suspensión, barras, frenos, diferencial) y **aerodinámico** (alerones, alturas). Esta sesión es el mecánico; el aerodinámico tiene tres semanas propias.

## Las herramientas principales

**Barras estabilizadoras.** Unen las ruedas de un mismo eje y controlan cuánto se inclina el coche en curva. Una barra **más dura** en un eje hace que ese eje se lleve **más transferencia de carga lateral**, y por la sensibilidad a la carga (semana 7), **pierde agarre**.

- Barra delantera más dura → menos agarre delante → **más subviraje**.
- Barra trasera más dura → menos agarre detrás → **más sobreviraje**.

Es contraintuitivo: *endurecer un eje le quita agarre*. Grábatelo.

**Muelles.** Funcionan parecido a las barras en curva, y además controlan la altura y cómo se mueve el coche al frenar y acelerar (importante para la aerodinámica).

**Reparto de frenada.** Qué porcentaje de la frenada hacen las delanteras. Más adelante = más estable en la entrada pero riesgo de bloquear delante.

**Diferencial.** Controla cómo se reparte la potencia entre las dos ruedas traseras. Más bloqueado = más tracción en recta, pero el coche gira peor y puede sobrevirar al acelerar.

## Un aviso honesto sobre nuestro laboratorio

En nuestro laboratorio solo se puede cambiar el **reglaje aerodinámico** (alerones y alturas). El mecánico lo aprendes aquí en teoría. Pero la aerodinámica también cambia el balance: el **balance aerodinámico** (qué parte de la carga va delante) es la herramienta para las **curvas rápidas**, igual que las barras lo son para las lentas.

En el LC26, con el reglaje base, el **47,3 %** de la carga aerodinámica va delante. Más ala delantera lo sube; más ala trasera lo baja.
`,
    practice: {
      kind: "aero",
      label: "Ingeniero aero",
      steps: [
        "Abre el **Ingeniero aero** (no hace falta probar en pista).",
        "Mueve el **Alerón delantero** a +10 y mira el número **Balance (carga delante)**. Vuelve a 0 y prueba el **Alerón trasero** a +10.",
        "Apunta cuánto cambia el balance con cada uno. ¿Cuál usarías si el coche subvira en curvas rápidas?",
      ],
    },
    quiz: [
      {
        q: "Endureces la barra delantera. ¿Qué pasa con el balance?",
        options: ["Más sobreviraje", "Más subviraje", "Nada", "Más velocidad punta"],
        answer: 1,
        why: "El eje delantero se lleva más transferencia y pierde agarre.",
      },
      {
        q: "El coche subvira en curvas rápidas. ¿Qué herramienta es más directa?",
        options: ["Barra trasera", "Balance aerodinámico: más carga delante", "Reparto de frenada", "Diferencial"],
        answer: 1,
        why: "En curvas rápidas manda la aerodinámica.",
      },
      {
        q: "Diferencial más bloqueado. ¿Qué riesgo tiene?",
        options: ["Menos tracción", "El coche gira peor y puede sobrevirar al acelerar", "Más bloqueos de freno", "Ninguno"],
        answer: 1,
        why: "Las dos traseras empujan igual y el coche se resiste a girar.",
      },
    ],
  },
  {
    id: "w08-s5",
    title: "Repaso del balance",
    minutes: 40,
    body: `
Cierras el bloque del **coche** (semanas 7 y 8). Ahora puedes explicar no solo qué hace el piloto, sino **por qué el coche se comporta así**.

## Resumen

1. **Subviraje**: delante llega antes al límite. **Sobreviraje**: detrás.
2. En los datos: canales de subviraje y sobreviraje, deriva delante − detrás, volante frente a guiñada.
3. El balance **cambia por fases**: entrada (tiende a sobrevirar), vértice (tiende a subvirar en curvas lentas), salida (sobreviraje de potencia).
4. **Endurecer un eje le quita agarre** (transferencia + sensibilidad a la carga).
5. **Curvas lentas**: manda el reglaje mecánico. **Curvas rápidas**: manda la aerodinámica.

## El árbol de decisión del ingeniero

1. ¿Es el piloto? (¿entra pasado?, ¿acelera demasiado pronto?) → orden al piloto.
2. ¿Es el coche? → ¿en qué fase? ¿lentas o rápidas?
3. Elige **una** herramienta, haz un cambio **pequeño** y comprueba.

## Lo que viene

Tres semanas de **aerodinámica**: cómo genera carga un alerón (túnel de viento), el efecto suelo, y cómo la carga y la resistencia cambian el tiempo por vuelta (ingeniero aero).
`,
    practice: {
      kind: "none",
      steps: ["Copia el árbol de decisión en tus apuntes.", "Escribe con tus palabras por qué endurecer un eje le quita agarre."],
    },
    quiz: [
      {
        q: "En curvas lentas, ¿qué reglaje manda en el balance?",
        options: ["Aerodinámico", "Mecánico", "Ninguno", "El motor"],
        answer: 1,
        why: "A poca velocidad la aerodinámica aporta poca carga.",
      },
      {
        q: "¿Cuál es el primer paso del árbol de decisión?",
        options: ["Cambiar las barras", "Comprobar si es el piloto", "Cambiar los alerones", "Cambiar neumáticos"],
        answer: 1,
        why: "Muchos problemas de balance los provoca el pilotaje.",
      },
    ],
  },
];

export default lessons;
