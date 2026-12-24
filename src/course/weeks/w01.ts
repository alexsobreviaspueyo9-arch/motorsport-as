import type { Lesson } from "../types";

const lessons: Lesson[] = [
  {
    id: "w01-s1",
    title: "Qué es la telemetría y para qué sirve",
    minutes: 40,
    body: `
Un coche de carreras lleva decenas de sensores que miden lo que pasa muchas veces por segundo: la velocidad, cuánto pisa el piloto el acelerador y el freno, cuánto gira el volante, en qué marcha va, las fuerzas que siente el coche, la temperatura de cada neumático... Todo eso se guarda y se manda al box. **Eso es la telemetría**: el coche contando, con números, lo que ha hecho.

## Por qué importa tanto

El piloto siente el coche, pero no puede recordar con precisión qué hizo en cada una de las 14 curvas de cada vuelta. Además, lo que uno *cree* que ha hecho y lo que ha hecho de verdad no siempre coincide. La telemetría no opina: dice exactamente dónde frenó, a qué velocidad pasó por cada curva y cuándo volvió a acelerar.

El trabajo del **ingeniero de pista** es leer esos datos y convertirlos en dos cosas:

1. **Consejos para el piloto**: "en la curva 3 estás frenando 20 metros antes que en tu mejor vuelta".
2. **Cambios en el coche**: "el coche subvira en las curvas lentas, vamos a ablandar la barra delantera".

En este curso vas a hacer las dos cosas. La primera con el **piloto alumno** (una IA con fallos que tienes que corregir) y la segunda con el **ingeniero aero** (cambiar alerones y alturas del coche).

## Cómo trabaja un ingeniero

El método casi siempre es el mismo:

1. **Comparar**. Una vuelta sola dice poco. Lo útil es ponerla al lado de otra: la mejor vuelta del piloto, la de su compañero o una vuelta de referencia.
2. **Encontrar dónde se pierde tiempo**. No en toda la vuelta: en sitios concretos.
3. **Entender por qué**. ¿Frena antes? ¿Pasa más lento por la curva? ¿Acelera tarde?
4. **Decidir qué hacer**. Una orden clara al piloto o un cambio en el coche.
5. **Comprobar** que el cambio ha funcionado, con otra vuelta.

> Fíjate en que el paso 1 ya es comparar. Durante todo el curso vas a ver dos líneas en cada gráfica: **azul = referencia (A)** y **naranja = la vuelta que estudias (B)**.

## Nuestro laboratorio

Todo lo que hagas aquí es real en el sentido que importa: el coche (el LC26, un monoplaza tipo Fórmula 1 de 2026) se simula con física de verdad, a 500 pasos por segundo, y la telemetría se graba igual que en un coche real, a 50 muestras por segundo. El circuito es **RISE Motordrome**, en su versión corta: 5,3 km y 14 curvas.

Las herramientas que vas a usar:

- **Telemetría**: tus sesiones y vueltas, con el visor para compararlas.
- **Piloto alumno**: los casos para practicar como ingeniero de pista.
- **Túnel de viento**: un túnel 2D para entender cómo funciona un alerón.
- **Ingeniero aero**: cambiar el reglaje aerodinámico del coche y probarlo en pista.

## Qué vas a aprender

En 15 semanas: leer la telemetría (frenada, paso por curva, salida), analizar una vuelta con el delta de tiempo, neumáticos y balance del coche, aerodinámica de verdad (del alerón al coche entero), reglaje y, al final, trabajar como un ingeniero de pista completo.
`,
    practice: {
      kind: "case",
      caseId: "caso-1",
      label: "Piloto alumno",
      steps: [
        "Abre el **Caso 1** y pulsa **Empezar el caso**. Tarda unos 20 segundos.",
        "No le des órdenes todavía. Baja hasta el visor y mira solo la línea **azul**: es la vuelta de referencia.",
        "Pasa el ratón por la gráfica de velocidad y mira cómo se mueve el punto blanco por el mapa. Identifica la recta más larga y la curva más lenta.",
        "Apunta en *Tus apuntes* la velocidad máxima y la mínima que ves.",
      ],
    },
    quiz: [
      {
        q: "¿Qué es lo primero que hace un ingeniero con una vuelta?",
        options: ["Cambiar el reglaje", "Compararla con otra", "Mirar solo el tiempo final", "Preguntar al piloto"],
        answer: 1,
        why: "Una vuelta sola dice poco. Comparada con otra (la mejor, la del compañero o una referencia) muestra dónde y por qué se pierde tiempo.",
      },
      {
        q: "¿Cuántas muestras por segundo graba nuestra telemetría?",
        options: ["1", "10", "50", "1.000"],
        answer: 2,
        why: "50 muestras por segundo (una cada 20 ms). A 300 km/h el coche recorre unos 1,7 m entre muestra y muestra: suficiente para ver frenadas y curvas con detalle.",
      },
      {
        q: "En el visor, ¿qué color es la vuelta de referencia?",
        options: ["Naranja", "Azul", "Blanco", "Verde"],
        answer: 1,
        why: "Azul = A, la referencia. Naranja = B, la vuelta que estudias.",
      },
    ],
  },
  {
    id: "w01-s2",
    title: "Los canales básicos",
    minutes: 45,
    body: `
Cada cosa que mide el coche se llama **canal**. Hay docenas, pero el 90 % del trabajo de un ingeniero de pista se hace con cinco. Son los que ves en el visor.

## 1. Velocidad (km/h)

La gráfica más importante. Sube en las rectas, baja en las frenadas y tiene un **mínimo** en cada curva. Si la miras de lejos, la velocidad *dibuja* el circuito: cada valle es una curva.

En RISE verás picos de unos 314 km/h al final de las rectas y valles de unos 60 km/h en la curva más lenta.

## 2. Acelerador (%)

De 0 % (pie levantado) a 100 % (a fondo). En un coche rápido, el acelerador pasa mucho tiempo a 100 %. Lo interesante son las zonas donde **no** está a fondo: ahí el piloto está frenando, girando o esperando a tener tracción.

## 3. Freno (%)

De 0 % a 100 % de la presión máxima. Un piloto de F1 frena muy fuerte y muy de golpe: la gráfica sube casi en vertical y luego **baja poco a poco** según entra en la curva. Esa bajada gradual tiene nombre (trail braking) y la verás en la semana 2.

> Regla básica: acelerador y freno casi nunca están pisados a la vez. Si ves los dos a la vez, algo raro pasa.

## 4. Marcha

Escalones de 1 a 8. Bajan en las frenadas y suben en las rectas. Sirve para orientarse: una curva de segunda es lenta, una de sexta es rápida.

## 5. Volante (%)

Cuánto gira el volante. **+ = derecha, − = izquierda**. Te dice hacia dónde gira cada curva y si el piloto tiene que corregir: un volante que va y viene en una curva suele ser un coche que se mueve.

## Canales avanzados (para más adelante)

Nuestra telemetría tiene muchos más: aceleraciones (**ax** longitudinal y **ay** lateral, en g), régimen del motor, deriva y deslizamiento de cada neumático, temperaturas, cargas en cada rueda, subviraje y sobreviraje, carga aerodinámica y resistencia. Los irás usando en las semanas de neumáticos, balance y aero.

## Leer canales juntos

Un canal solo cuenta una parte. Juntos cuentan la historia completa de una curva:

| Momento | Velocidad | Freno | Acelerador | Volante |
|---|---|---|---|---|
| Final de recta | máxima | 0 | 100 % | recto |
| Frenada | baja rápido | sube de golpe | 0 | casi recto |
| Entrada | sigue bajando | va soltando | 0 | empieza a girar |
| Vértice | mínima | 0 | empieza a subir | máximo giro |
| Salida | sube | 0 | sube a 100 % | se endereza |

Apréndete esta tabla: es el esqueleto de casi todo lo que vas a analizar.
`,
    practice: {
      kind: "case",
      caseId: "caso-1",
      label: "Piloto alumno",
      steps: [
        "Abre el **Caso 1** (si ya lo empezaste, verás las vueltas guardadas).",
        "En el visor, busca la curva más lenta de la vuelta en la gráfica de velocidad.",
        "Sin mover el ratón de esa zona, mira las otras gráficas: ¿dónde empieza la frenada? ¿Qué marcha lleva en el vértice? ¿Hacia qué lado gira?",
        "Completa la tabla de esta lección para esa curva en *Tus apuntes*.",
      ],
    },
    quiz: [
      {
        q: "En la gráfica de velocidad, ¿qué es cada valle?",
        options: ["Una recta", "Una curva", "Un cambio de marcha", "Un error del piloto"],
        answer: 1,
        why: "El coche frena antes de cada curva y vuelve a acelerar al salir, así que cada curva deja un valle en la velocidad.",
      },
      {
        q: "El volante marca −40 %. ¿Hacia dónde gira la curva?",
        options: ["Derecha", "Izquierda", "No se puede saber", "Va recto"],
        answer: 1,
        why: "En nuestra telemetría + es derecha y − es izquierda.",
      },
      {
        q: "¿En qué momento de la curva la velocidad es mínima?",
        options: ["En la frenada", "En el vértice", "En la salida", "Al final de la recta"],
        answer: 1,
        why: "El vértice es el punto más lento: ahí termina la frenada y empieza la aceleración.",
      },
    ],
  },
  {
    id: "w01-s3",
    title: "Distancia, no tiempo",
    minutes: 40,
    body: `
Hay una decisión que parece un detalle y es fundamental: **en el eje horizontal de las gráficas ponemos la distancia recorrida, no el tiempo**.

## El problema del tiempo

Imagina dos vueltas: una de 1:34.6 y otra de 1:35.1. Si las dibujas contra el tiempo, en el segundo 60 la vuelta rápida ya va más adelantada en el circuito que la lenta. A partir de ahí, comparas el coche A en la curva 9 con el coche B en la curva 8. No tiene sentido.

## La solución: la distancia

Si dibujas contra la distancia (metros desde la línea de meta), el punto **1.300 m** es el mismo sitio del circuito en las dos vueltas. Así comparas siempre lo mismo: la misma curva, la misma frenada.

Por eso el visor tiene metros abajo: 500 m, 1.000 m... hasta los 5.340 m de RISE.

## ¿Y dónde queda el tiempo?

El tiempo no desaparece: se convierte en otra gráfica, el **delta**. En cada metro del circuito, el delta te dice cuánto tiempo lleva perdido (o ganado) una vuelta respecto a la otra. Lo verás a fondo en la semana 5, pero ya puedes leerlo:

- **Delta que sube**: la vuelta B está perdiendo tiempo en esa zona.
- **Delta plano**: las dos van igual de rápido ahí.
- **Delta que baja**: B está ganando.

> El valor del delta al final de la vuelta es la diferencia total. Lo útil es ver **dónde sube**: ahí está el problema.

## Un detalle técnico

La distancia que mide el coche no es perfecta: cada vuelta puede tener un pequeño desfase o ruido. El visor lo arregla llevando las dos vueltas a una rejilla común de 2 m. Por eso a veces verás pequeños saltos en el delta justo al final de la vuelta: no son tiempo real, son el ajuste.

## El mapa

A la derecha del visor está el **mapa** del circuito coloreado por velocidad (oscuro = lento, claro = rápido). Cuando pasas el ratón por cualquier gráfica, un punto blanco te dice en qué sitio del circuito estás. Úsalo siempre: un número sin saber dónde ocurre no sirve de nada.
`,
    practice: {
      kind: "case",
      caseId: "caso-1",
      label: "Piloto alumno",
      steps: [
        "Abre el **Caso 1** y baja al visor. Ahora mira la gráfica de **Delta B − A**.",
        "Busca los dos sitios donde el delta sube de forma clara. Pasa el ratón por ellos y mira en el mapa en qué curvas están.",
        "Compara esos sitios con «Tiempo perdido por curva». ¿Coinciden?",
        "Apunta cuánto tiempo pierde B en total y en qué dos curvas.",
      ],
    },
    quiz: [
      {
        q: "¿Por qué el eje horizontal es la distancia?",
        options: ["Porque es más bonito", "Para comparar el mismo sitio del circuito en las dos vueltas", "Porque el tiempo no se graba", "Para ahorrar datos"],
        answer: 1,
        why: "Con la distancia, el mismo número de metros es el mismo punto del circuito en las dos vueltas.",
      },
      {
        q: "El delta sube de 0,10 s a 0,45 s entre los 1.100 m y los 1.350 m. ¿Qué pasa ahí?",
        options: ["B gana 0,35 s", "B pierde 0,35 s", "Las dos van igual", "B pierde 0,45 s ahí"],
        answer: 1,
        why: "Lo que importa es cuánto sube en esa zona: 0,45 − 0,10 = 0,35 s perdidos entre esos metros.",
      },
      {
        q: "Si el delta está plano en una recta, ¿qué significa?",
        options: ["B pierde mucho", "B gana mucho", "Las dos vueltas van igual de rápido ahí", "No hay datos"],
        answer: 2,
        why: "Plano = no cambia = ninguna de las dos gana ni pierde en esa zona.",
      },
    ],
  },
  {
    id: "w01-s4",
    title: "Leer una vuelta entera",
    minutes: 45,
    body: `
Ya conoces los canales y sabes por qué miramos contra la distancia. Hoy toca leer una vuelta completa de principio a fin, como haría un ingeniero la primera vez que ve un circuito.

## Paso 1: el dibujo de la velocidad

Mira la velocidad de lejos y cuenta los valles. En RISE verás claramente los grandes: las frenadas fuertes después de las rectas largas. Algunas curvas apenas se notan (son rápidas: el coche solo levanta un poco) y otras son un valle profundo (frenada fuerte, curva lenta).

Clasifica las curvas en tres tipos:

- **Lentas** (por debajo de ~120 km/h): frenada fuerte, marchas bajas. Aquí la frenada y la tracción mandan.
- **Medias** (120-200 km/h): el equilibrio entre frenada y paso por curva.
- **Rápidas** (más de ~200 km/h): casi sin freno. Aquí manda la carga aerodinámica.

## Paso 2: las rectas

En las rectas el acelerador va al 100 % y la velocidad sube hasta un máximo. Fíjate en la **forma**: al principio sube rápido y luego cada vez más despacio, porque la resistencia del aire crece con el cuadrado de la velocidad. Lo entenderás bien en las semanas de aero.

## Paso 3: las zonas de frenada

Para cada frenada fuerte, mira tres cosas: **dónde empieza** (metros), **cuánto frena** (pico de presión) y **cuánto dura**. Una frenada desde 300 km/h hasta 80 km/h dura algo más de 100 metros en un F1.

## Paso 4: las salidas

Después de cada vértice, mira cuándo el acelerador vuelve a subir y cuánto tarda en llegar al 100 %. Las curvas que dan a una recta larga son las más importantes: lo que pierdes al salir lo arrastras toda la recta.

## Paso 5: el resumen

Un buen ingeniero termina con un resumen corto del circuito, por ejemplo:

> RISE corto: 5,3 km, 14 curvas. Tres frenadas fuertes (curvas 3, 4 y 14). Zona lenta y revirada entre las curvas 8 y 13. Rectas largas: el circuito premia la velocidad punta y la tracción a la salida de las curvas lentas.

Este resumen te dice dónde buscar primero cuando un piloto pierde tiempo.
`,
    practice: {
      kind: "case",
      caseId: "caso-1",
      label: "Piloto alumno",
      steps: [
        "Abre el **Caso 1** y mira solo la vuelta de referencia (azul).",
        "Clasifica cada curva (de la 1 a la 14) en lenta, media o rápida según su velocidad mínima. Usa el mapa para saber cuál es cuál.",
        "Para las tres frenadas más fuertes, apunta dónde empiezan (metros) y la velocidad antes y después.",
        "Escribe tu propio resumen del circuito en *Tus apuntes*, como el del final de la lección.",
      ],
    },
    quiz: [
      {
        q: "Una curva se pasa a 250 km/h casi sin frenar. ¿Qué la domina?",
        options: ["La frenada", "La tracción", "La carga aerodinámica", "El cambio de marcha"],
        answer: 2,
        why: "En las curvas rápidas el agarre extra que da la carga aerodinámica es lo que permite ir tan rápido.",
      },
      {
        q: "¿Por qué la velocidad sube cada vez más despacio en una recta?",
        options: ["El piloto levanta el pie", "La resistencia del aire crece con el cuadrado de la velocidad", "El motor se calienta", "El circuito sube"],
        answer: 1,
        why: "Al doble de velocidad hay cuatro veces más resistencia, así que cada km/h extra cuesta más.",
      },
      {
        q: "¿Qué salidas de curva son más importantes?",
        options: ["Las que dan a una recta larga", "Las de las curvas rápidas", "Todas igual", "Las de la última curva solo"],
        answer: 0,
        why: "Lo que se pierde al salir se arrastra durante toda la recta siguiente.",
      },
    ],
  },
  {
    id: "w01-s5",
    title: "Repaso: tu primera lectura de datos",
    minutes: 45,
    body: `
Fin de la primera semana. Hoy no hay teoría nueva: vas a hacer tu primer análisis completo de una comparación, con todo lo que has visto.

## Lo que ya sabes

- La telemetría es el coche contando con números lo que ha hecho.
- Un ingeniero **compara**, encuentra **dónde** se pierde, entiende **por qué**, **decide** qué hacer y **comprueba**.
- Los cinco canales básicos: velocidad, acelerador, freno, marcha y volante.
- Las gráficas van contra la **distancia**; el tiempo aparece como **delta**.
- Una curva tiene frenada, entrada, vértice y salida, y cada canal hace algo en cada fase.

## El ejercicio

En el Caso 1 tienes una vuelta de referencia y la vuelta de un piloto que pierde tiempo. Todavía no sabes cómo darle órdenes bien (eso empieza la semana que viene), pero ya sabes **encontrar el problema**. Responde por escrito:

1. ¿Cuánto tiempo pierde el piloto en total?
2. ¿En qué curvas pierde casi todo ese tiempo?
3. En esas curvas, mira velocidad y freno juntos. ¿Ves alguna diferencia entre la línea azul y la naranja? ¿Dónde empieza cada una a frenar?
4. ¿Tienes una hipótesis de qué hace mal?

> No pasa nada si tu hipótesis está mal. La semana 2 es entera sobre la frenada y volverás a este caso.

## Consejo

Acostúmbrate desde ya a escribir tus conclusiones con frases cortas y concretas, con números y sitios: «En la curva 3, B empieza a frenar unos X m antes que A». Así es como hablan los ingenieros, y así es como le darás órdenes al piloto.
`,
    practice: {
      kind: "case",
      caseId: "caso-1",
      label: "Piloto alumno",
      steps: [
        "Abre el **Caso 1**.",
        "Responde a las cuatro preguntas de la lección en *Tus apuntes*.",
        "Usa el zoom mental: primero el delta (dónde), luego velocidad y freno juntos (por qué).",
        "No le des órdenes todavía: guarda tu hipótesis para la semana 2.",
      ],
    },
    quiz: [
      {
        q: "¿Cuál es el orden correcto del método?",
        options: [
          "Decidir, comparar, comprobar",
          "Comparar, encontrar dónde, entender por qué, decidir, comprobar",
          "Cambiar el coche y ver qué pasa",
          "Entender por qué, comparar, decidir",
        ],
        answer: 1,
        why: "Primero comparar y localizar, luego entender, después decidir y siempre comprobar con otra vuelta.",
      },
      {
        q: "¿Qué frase es más útil para un piloto?",
        options: ["Vas lento", "Frena mejor", "En la curva 3 frenas unos 20 m antes que en la referencia", "Tienes que mejorar en el sector 1"],
        answer: 2,
        why: "Una orden útil dice dónde, qué y cuánto.",
      },
    ],
  },
];

export default lessons;
