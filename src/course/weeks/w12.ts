import type { Lesson } from "../types";

const lessons: Lesson[] = [
  {
    id: "w12-s1",
    title: "Altura y rake",
    minutes: 45,
    body: `
## La altura

La semana pasada viste que bajar el LC26 8 mm da mucha más carga sin más resistencia. ¿Por qué no bajarlo todo lo posible?

En el LC26, bajando 15 mm la carga a 250 km/h sube hasta unos **1585 kg** (frente a 1525 con −8 mm). Más carga... pero la vuelta **ya no mejora**: 1:34.39 frente a 1:34.38. A partir de cierto punto:

- El coche **toca el suelo** en las frenadas y en los baches, y pierde carga justo donde más falta hace.
- El flujo bajo el coche se acerca a la **pérdida** (semana 10).
- La suspensión tiene que ir más dura para que no toque, y el coche agarra peor mecánicamente.

La altura ideal es **la más baja posible sin que esos problemas aparezcan**.

## El rake

El **rake** es la diferencia de altura entre la cola y el morro. Un coche con la cola más alta que el morro tiene rake **positivo**.

- Con el morro más bajo que la cola, el **balance aero se adelanta** (más carga delante).
- Durante años, algunos equipos de F1 usaron mucho rake para que el fondo funcionara como un difusor más grande. Con los coches de efecto suelo actuales se va más plano.

## La altura cambia en marcha

La altura que pones en el garaje no es la que tiene el coche en pista:

- La **carga aerodinámica** aplasta el coche en las rectas.
- Al **frenar**, el morro baja (y el balance aero se adelanta).
- Al **acelerar**, la cola baja.

Por eso un coche puede tener un balance distinto frenando, en curva y acelerando, aunque no toques nada. Los ingenieros miden las alturas en marcha con sensores láser.

## En nuestro laboratorio

En el Ingeniero aero, la gráfica **Carga a 250 km/h al subir o bajar todo el coche** te enseña cómo cambia la carga con la altura. Mira también el número **Balance (carga delante)** cuando cambias solo la altura de delante o solo la de detrás.
`,
    practice: {
      kind: "aero",
      label: "Ingeniero aero",
      steps: [
        "Abre el **Ingeniero aero**. Mira la gráfica de carga frente a altura: ¿la curva es recta o se aplana al bajar?",
        "Pon **Delante** a −8 mm y **Detrás** a 0. Apunta el balance. Ahora al revés. ¿Qué hace el rake con el balance?",
        "Prueba en pista −15 mm delante y detrás y compárala con −8 mm. ¿Se gana?",
      ],
    },
    quiz: [
      {
        q: "¿Por qué no se baja el coche todo lo posible?",
        options: ["Por estética", "Toca el suelo, el flujo se acerca a la pérdida y hace falta suspensión más dura", "Por el reglamento solo", "Sí se hace"],
        answer: 1,
        why: "A partir de cierto punto los problemas superan a la carga extra.",
      },
      {
        q: "Bajas el morro y subes la cola. ¿Qué pasa con el balance aero?",
        options: ["Se atrasa", "Se adelanta", "No cambia", "Desaparece"],
        answer: 1,
        why: "Más carga delante.",
      },
      {
        q: "Al frenar, el morro baja. ¿Qué pasa con el balance aero?",
        options: ["Se atrasa", "Se adelanta", "No cambia", "Se pierde toda la carga"],
        answer: 1,
        why: "Por eso el balance cambia entre frenada, curva y aceleración.",
      },
    ],
  },
  {
    id: "w12-s2",
    title: "Circuitos rápidos y lentos",
    minutes: 40,
    body: `
## Cómo se clasifica un circuito

Para decidir la carga, el ingeniero mira:

1. **¿Cuánto tiempo pasa el coche a fondo?** Cuanto más, más importa la resistencia.
2. **¿Cuántas curvas rápidas hay?** (más de 200 km/h). Ahí la carga da tiempo.
3. **¿Cuántas curvas lentas?** Ahí la carga apenas ayuda; manda la tracción.
4. **¿Hay rectas largas antes de zonas de adelantamiento?** En carrera, la punta sirve para adelantar y defenderse.

## Ejemplos reales

- **Monza** (Italia): casi todo rectas y frenadas fuertes. Carga **mínima**.
- **Mónaco**: curvas lentas y casi sin rectas. Carga **máxima**: la resistencia casi no importa.
- **Silverstone** o **Suzuka**: muchas curvas rápidas. Carga **alta**, porque en curvas de 250 km/h se gana mucho.
- **Barcelona**: un poco de todo. Carga **media-alta**. Es un circuito clásico de pruebas porque un coche que va bien allí suele ir bien en todas partes.

## RISE

RISE (versión corta, 5,3 km) tiene:

- Rectas largas: el LC26 pasa de **310 km/h** varias veces.
- Muchas curvas **lentas** (T3 y T14 a unos 60-80 km/h).
- Pocas curvas muy rápidas (la T5, a unos 225-250 km/h).

Conclusión: es un circuito de **carga baja**. Por eso gana el paquete de poca carga.

## La sensibilidad

Un dato que usan los equipos: **cuánto tiempo vale un punto de carga** y **cuánto vale un punto de resistencia** en cada circuito. Con eso deciden si una pieza nueva compensa. En RISE, quitar resistencia vale más que añadir carga.
`,
    practice: {
      kind: "aero",
      label: "Ingeniero aero",
      steps: [
        "Abre cualquier prueba del **Ingeniero aero** en el visor (grupo **Pilotaje**).",
        "Mide más o menos qué parte de la vuelta va el coche con el acelerador a fondo.",
        "Cuenta las curvas rápidas (más de 200 km/h) y las lentas (menos de 120). ¿Qué tipo de circuito es RISE?",
      ],
    },
    quiz: [
      {
        q: "Un circuito con rectas larguísimas y frenadas fuertes. ¿Qué carga?",
        options: ["Mínima", "Máxima", "Media", "Da igual"],
        answer: 0,
        why: "Como Monza: la resistencia pesa más que la carga.",
      },
      {
        q: "Un circuito con muchas curvas a 250 km/h. ¿Qué carga?",
        options: ["Mínima", "Alta", "Ninguna", "Da igual"],
        answer: 1,
        why: "En curvas rápidas la carga da mucho agarre.",
      },
    ],
  },
  {
    id: "w12-s3",
    title: "Leer el efecto del reglaje en la vuelta",
    minutes: 45,
    body: `
Has hecho pruebas y tienes tiempos. Pero el tiempo de vuelta solo no te dice **por qué** un reglaje es mejor. Hay que leerlo en la telemetría, igual que con el piloto.

## Qué mirar al comparar dos reglajes

1. **Delta**: ¿dónde gana cada uno? Normalmente verás que el de poca carga gana en las rectas y el de mucha carga en las curvas rápidas.
2. **Velocidad punta** al final de cada recta.
3. **Velocidad mínima** en las curvas rápidas.
4. **Punto de frenada**: con más carga, el coche frena más fuerte (más agarre) y puede frenar más tarde.
5. **Carga y resistencia** (grupo **Balance y aero**): cuánto cambian en cada zona.

## Cómo se ve en el LC26 (poca carga frente a mucha carga)

- En las **rectas**, el de poca carga va más rápido: **319 frente a 308 km/h** de punta. El delta baja en cada recta.
- En la **T5** (rápida), el de mucha carga lleva algo más de velocidad. El delta sube un poco.
- En las **curvas lentas**, casi no hay diferencia.
- Suma: el de poca carga gana unas **dos o tres décimas** por vuelta.

## El informe de reglaje

Un ingeniero escribe al final de cada prueba:

| Cambio | Tiempo | Punta | Curvas rápidas | Curvas lentas | Decisión |
|---|---|---|---|---|---|
| Poca carga | −0,15 s | +6 km/h | un poco peor | igual | Sí |

Esa tabla es la base para decidir el reglaje de la carrera.
`,
    practice: {
      kind: "aero",
      label: "Ingeniero aero",
      steps: [
        "En el **Ingeniero aero**, elige como A la prueba de **Mucha carga** y como B la de **Poca carga** (si no las tienes, pruébalas).",
        "Mira el **delta**: ¿dónde baja y dónde sube?",
        "Rellena en tus apuntes una fila de la tabla del informe para cada prueba que hayas hecho.",
      ],
    },
    quiz: [
      {
        q: "El delta baja en cada recta y sube un poco en la curva rápida. ¿Qué tiene B respecto a A?",
        options: ["Más carga", "Menos carga (y menos resistencia)", "Mejor piloto", "Nada"],
        answer: 1,
        why: "Gana en rectas (menos resistencia) y pierde en curvas rápidas (menos carga).",
      },
      {
        q: "Con más carga, ¿qué pasa en la frenada?",
        options: ["Frena peor", "Frena más fuerte y puede frenar más tarde", "No cambia", "Bloquea siempre"],
        answer: 1,
        why: "Más carga = más agarre para frenar, sobre todo a alta velocidad.",
      },
    ],
  },
  {
    id: "w12-s4",
    title: "Reto aero: la vuelta más rápida",
    minutes: 60,
    body: `
Hoy es tu primer **reto de reglaje**: encuentra el reglaje aerodinámico que da la vuelta más rápida en RISE.

## Las reglas

- Puedes tocar el paquete, los dos alerones y las dos alturas.
- La vuelta tiene que ser **válida**.
- Apunta cada prueba con el informe de la sesión anterior.

## Los objetivos

La referencia es el reglaje base: **1:34.55**.

| Nivel | Tiempo |
|---|---|
| Bronce | por debajo de 1:34.40 |
| Plata | por debajo de 1:34.30 |
| Oro | por debajo de 1:34.25 |

## Cómo atacarlo

No pruebes al azar. Usa lo que sabes:

1. ¿Qué tipo de circuito es RISE? → ¿qué paquete?
2. ¿Qué da carga **sin resistencia**? → ¿qué hago con la altura?
3. ¿Hasta dónde se puede bajar antes de que deje de compensar?
4. Una vez tengas lo grande, afina con los alerones. Pocos clics cada vez.

## Al terminar

Escribe en tus apuntes:

- Tu mejor reglaje y su tiempo.
- Qué cambio dio más tiempo y por qué.
- Un cambio que esperabas que funcionara y no funcionó. ¿Por qué crees que no?
`,
    practice: {
      kind: "aero",
      label: "Ingeniero aero",
      steps: ["Abre el **Ingeniero aero** y empieza por el paquete.", "Haz una prueba por cambio y apunta cada una.", "Intenta llegar al nivel oro."],
    },
    quiz: [
      {
        q: "¿Por dónde empiezas el reto?",
        options: ["Por los clics del alerón", "Por lo grande: el paquete según el tipo de circuito", "Al azar", "Por la altura trasera"],
        answer: 1,
        why: "Primero lo que más tiempo da; después se afina.",
      },
    ],
  },
  {
    id: "w12-s5",
    title: "Repaso",
    minutes: 40,
    body: `
Cierras el bloque de **aerodinámica** (semanas 9-12).

## Resumen del bloque

1. **Bernoulli**: aire rápido, presión baja. Un alerón invertido empuja el coche al suelo.
2. **CL, CD y eficiencia**. Más ángulo = más carga hasta la **pérdida**.
3. **Flaps** para más carga sin pérdida. **Efecto suelo** para carga casi sin resistencia.
4. Todo va con **v²**: la aero manda en curvas rápidas y rectas.
5. **Balance aero**: alerón delantero lo adelanta, trasero lo atrasa.
6. **Altura**: más baja = más carga, hasta que deja de compensar. **Rake** mueve el balance.
7. El reglaje se elige **según el circuito** y se justifica **con la telemetría**.

## Lo que viene

Las tres últimas semanas lo juntan todo: en la semana 13 trabajas como **ingeniero de pista completo** (piloto + coche), en la 14 miras más allá de una vuelta (**ritmo, combustible, neumáticos**) y la 15 es el **examen**.
`,
    practice: { kind: "none", steps: ["Copia el resumen del bloque en tus apuntes.", "Si no llegaste al oro en el reto, inténtalo otra vez con lo que aprendiste."] },
    quiz: [
      {
        q: "¿Qué cambio da carga casi sin resistencia en el LC26?",
        options: ["Más alerón trasero", "Bajar el coche", "Paquete de mucha carga", "Más alerón delantero"],
        answer: 1,
        why: "Es el efecto suelo del fondo.",
      },
    ],
  },
];

export default lessons;
