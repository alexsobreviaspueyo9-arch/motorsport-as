import type { Lesson } from "../types";

const lessons: Lesson[] = [
  {
    id: "w11-s1",
    title: "Carga y velocidad al cuadrado",
    minutes: 40,
    body: `
Dejas el túnel y pasas al **coche entero**. La pregunta de esta semana: *¿cómo cambia la aerodinámica el tiempo por vuelta?*

## La regla de v²

Toda la aerodinámica del coche va con la velocidad al cuadrado. En el LC26, con el reglaje base:

| Velocidad | Carga | Resistencia |
|---|---|---|
| 100 km/h | ~215 kg | ~80 kg |
| 150 km/h | ~490 kg | ~180 kg |
| 250 km/h | ~1350 kg | ~500 kg |
| 300 km/h | ~1950 kg | ~720 kg |

De 150 a 300 km/h (el doble), la carga se multiplica por **cuatro**.

## Lo que significa en la pista

- En las **curvas lentas** (60-100 km/h, como la T3 o la T14 de RISE), la aerodinámica aporta poco. El agarre viene sobre todo del peso del coche y de los neumáticos. **Lo mecánico manda.**
- En las **curvas rápidas** (más de 200 km/h, como la T5), la carga aerodinámica es **mayor que el peso del coche**. El agarre se multiplica. **La aerodinámica manda.**
- En las **rectas**, la carga no sirve para nada... pero la **resistencia** sí cuenta: frena el coche y limita la velocidad punta.

## Lo has visto en los datos

En la semana 7 viste que en la T5 los neumáticos trabajaban con solo 1-1,5° de deriva a 250 km/h, y en la T3 con 7,5° a 63 km/h. La diferencia es la carga aerodinámica.

## El compromiso de siempre

**Más carga** = más rápido en curvas rápidas, pero más resistencia = más lento en rectas.
**Menos carga** = más rápido en rectas, más lento en curvas rápidas.

El reglaje aerodinámico consiste en encontrar el punto donde la suma da la vuelta más rápida. Eso depende del **circuito**.
`,
    practice: {
      kind: "aero",
      label: "Ingeniero aero",
      steps: [
        "Abre el **Ingeniero aero**. Mira la gráfica **Carga (kg) según la velocidad**.",
        "Comprueba la regla: ¿la carga a 300 km/h es unas 4 veces la de 150 km/h?",
        "En el visor de cualquier prueba en pista, pulsa **Balance y aero** y mira **Carga aerodinámica** a lo largo de la vuelta. ¿Dónde es máxima y dónde mínima?",
      ],
    },
    quiz: [
      {
        q: "De 150 a 300 km/h, la carga se multiplica por...",
        options: ["2", "3", "4", "8"],
        answer: 2,
        why: "Va con v²: 2² = 4.",
      },
      {
        q: "¿En qué curvas manda la aerodinámica?",
        options: ["Lentas", "Rápidas", "Todas igual", "Ninguna"],
        answer: 1,
        why: "A más de 200 km/h la carga supera el peso del coche.",
      },
      {
        q: "En una recta, ¿qué parte de la aerodinámica cuenta?",
        options: ["La carga", "La resistencia", "Ninguna", "Las dos igual"],
        answer: 1,
        why: "En recta no hace falta agarre lateral; la resistencia frena.",
      },
    ],
  },
  {
    id: "w11-s2",
    title: "Balance aerodinámico",
    minutes: 45,
    body: `
## Qué es

El **balance aerodinámico** dice qué parte de la carga va al **eje delantero**. En el LC26, con el reglaje base, es el **47,3 %**: algo menos de la mitad delante.

## Por qué importa

Lo viste en la semana 8: si las delanteras tienen poco agarre comparado con las traseras, el coche **subvira**. En curvas rápidas, el agarre viene sobre todo de la aerodinámica, así que:

- **Más carga delante** (balance más adelantado) → menos subviraje en curvas rápidas. Pero si te pasas, **sobreviraje**: peligroso a 250 km/h.
- **Más carga detrás** → coche más estable (subvirador) en curvas rápidas.

Los pilotos quieren el coche **estable** en las curvas rápidas: un sobreviraje a 250 km/h da mucho miedo. Por eso el balance se suele dejar algo hacia atrás.

## Cómo se cambia

- **Alerón delantero**: más ángulo → más carga delante → el balance se adelanta.
- **Alerón trasero**: más ángulo → más carga detrás → el balance se atrasa.
- **Alturas**: bajar el morro respecto a la cola también adelanta el balance (semana 12).

En el LC26: +10 clics delante pasan el balance del 47,3 al **47,6 %**; +10 detrás lo bajan al **46,5 %**. Son cambios pequeños, como en un coche real: un ingeniero mueve el balance de medio punto en medio punto.

## El balance cambia con la velocidad

En muchos coches el balance no es igual a 150 que a 300 km/h, y también cambia al frenar (el morro baja) y al acelerar (la cola baja). Por eso un coche puede subvirar en curvas medias y sobrevirar en las muy rápidas. Es uno de los trabajos más finos de un ingeniero.
`,
    practice: {
      kind: "aero",
      label: "Ingeniero aero",
      steps: [
        "Abre el **Ingeniero aero**. Mueve el **Alerón delantero** de −25 a +25 y mira **Balance (carga delante)** y la carga total.",
        "Haz lo mismo con el **Alerón trasero**.",
        "¿Qué alerón cambia más el balance? ¿Cuál cambia más la carga total? ¿Por qué crees que es así?",
      ],
    },
    quiz: [
      {
        q: "El coche subvira en curvas rápidas. ¿Qué haces con el balance aero?",
        options: ["Lo atraso", "Lo adelanto (más carga delante)", "Nada", "Quito los alerones"],
        answer: 1,
        why: "Más carga delante = más agarre delante en curvas rápidas.",
      },
      {
        q: "¿Por qué el balance se suele dejar algo hacia atrás?",
        options: ["Por el motor", "Para que el coche sea estable en curvas rápidas", "Por el reglamento", "No es así"],
        answer: 1,
        why: "Un sobreviraje a alta velocidad es peligroso.",
      },
    ],
  },
  {
    id: "w11-s3",
    title: "Paquetes de carga",
    minutes: 40,
    body: `
## Qué es un paquete

Los equipos llevan a cada circuito un **paquete aerodinámico**: alerones de distinta forma y tamaño según cuánta carga quieren. En la F1 se ven alerones traseros casi planos en Monza y enormes en Mónaco.

El LC26 tiene tres:

| Paquete | Carga a 250 km/h | Resistencia | Eficiencia | Balance |
|---|---|---|---|---|
| Poca carga | ~1280 kg | ~450 kg | 2,84 | 49,3 % |
| Equilibrado | ~1350 kg | ~500 kg | 2,70 | 47,3 % |
| Mucha carga | ~1410 kg | ~530 kg | 2,66 | 46,3 % |

Fíjate:

1. El paquete de **poca carga** es el **más eficiente**: pierde algo de carga pero mucha más resistencia.
2. Cada paquete **cambia también el balance**. Al cambiar de paquete hay que revisar el balance con los clics.

## En pista (RISE)

- Poca carga: **319 km/h** de punta, vuelta de **1:34.40**.
- Equilibrado: unos **313 km/h**, **1:34.55**.
- Mucha carga: **308 km/h**, **1:34.65**.

En RISE gana el de **poca carga**. ¿Por qué? Porque RISE tiene rectas largas y pocas curvas rápidas: se gana más en las rectas de lo que se pierde en las curvas rápidas.

> No hay un paquete "mejor". Hay un paquete mejor **para este circuito**.
`,
    practice: {
      kind: "aero",
      label: "Ingeniero aero",
      steps: [
        "Abre el **Ingeniero aero**. Prueba en pista el paquete **Poca carga** y después el **Mucha carga** (todo lo demás a 0).",
        "En el visor, compara las dos vueltas: ¿dónde gana cada una? Mira la velocidad en las rectas y en la T5 (~2600-2800 m).",
        "Apunta cuánto se gana en las rectas y cuánto en las curvas rápidas.",
      ],
    },
    quiz: [
      {
        q: "¿Qué paquete es el más eficiente en el LC26?",
        options: ["Poca carga", "Equilibrado", "Mucha carga", "Todos igual"],
        answer: 0,
        why: "Eficiencia 2,84 frente a 2,70 y 2,66.",
      },
      {
        q: "¿Por qué gana el paquete de poca carga en RISE?",
        options: ["Porque es más ligero", "Porque RISE tiene rectas largas y pocas curvas rápidas", "Por los neumáticos", "Por suerte"],
        answer: 1,
        why: "Se gana más en recta de lo que se pierde en curvas rápidas.",
      },
    ],
  },
  {
    id: "w11-s4",
    title: "Practica: ingeniero aero",
    minutes: 50,
    body: `
Hoy trabajas como el aerodinamicista de pista de un equipo: pruebas, comparas y decides.

## El método

Es el mismo que con el piloto, aplicado al coche:

1. **Hipótesis**: "creo que bajar el coche dará más carga sin más resistencia y ganará tiempo".
2. **Una prueba con un solo cambio**.
3. **Comparar** con la referencia en el visor: tiempo, punta, velocidad en curvas rápidas.
4. **Decidir**: ¿me lo quedo o vuelvo atrás?

## El plan de hoy

1. Prueba el **reglaje base** (equilibrado, todo a 0). Es tu referencia.
2. Baja el coche **8 mm** delante y detrás. Mira antes de probar cómo cambian la carga, la resistencia y la eficiencia.
3. Prueba en pista y compara.

## Qué deberías ver

Al bajar 8 mm, la carga a 250 km/h pasa de unos 1350 a unos **1525 kg**, con la **misma resistencia**. La eficiencia sube de 2,70 a **3,05**. Es el efecto suelo de la semana 10: carga gratis.

En pista: alrededor de **1:34.38**, casi dos décimas mejor que la base.

## Para tus apuntes

Escribe el resultado como un informe corto: hipótesis, cambio, resultado y decisión.
`,
    practice: {
      kind: "aero",
      label: "Ingeniero aero",
      steps: [
        "Prueba en pista el reglaje base.",
        "Baja la altura **Delante** y **Detrás** a −8 mm. Apunta carga, resistencia y eficiencia antes de probar.",
        "Prueba en pista y compara las dos vueltas en el visor.",
        "Escribe el informe en tus apuntes.",
      ],
    },
    quiz: [
      {
        q: "Bajas el coche 8 mm: la carga sube mucho y la resistencia no cambia. ¿Por qué?",
        options: ["Por los alerones", "Por el efecto suelo", "Por los neumáticos", "Es un error"],
        answer: 1,
        why: "El fondo genera carga con muy poca resistencia.",
      },
      {
        q: "¿Cuál es el método del ingeniero aero?",
        options: ["Cambiar todo a la vez", "Hipótesis, un cambio, comparar, decidir", "Copiar a otro equipo", "Probar al azar"],
        answer: 1,
        why: "Es el método científico, igual que con el piloto.",
      },
    ],
  },
  {
    id: "w11-s5",
    title: "Repaso",
    minutes: 40,
    body: `
## Resumen de la semana

1. Carga y resistencia van con **v²**: la aerodinámica manda en curvas rápidas y rectas, lo mecánico en curvas lentas.
2. El **balance aero** (carga delante) controla el balance del coche en curvas rápidas. Alerón delantero lo adelanta, trasero lo atrasa.
3. Los **paquetes** cambian el nivel de carga. Poca carga = más eficiente y más punta.
4. **No hay un reglaje mejor**: hay uno mejor para cada circuito.
5. Bajar el coche da carga casi gratis... hasta cierto punto (la semana que viene).

## Preguntas que ya sabes responder

- ¿Por qué un F1 lleva alerones más grandes en Mónaco que en Monza?
- ¿Por qué el coche puede subvirar en una curva lenta y sobrevirar en una rápida?
- ¿Por qué el efecto suelo es tan valioso?

Contéstalas en tus apuntes con dos líneas cada una.
`,
    practice: { kind: "none", steps: ["Contesta las tres preguntas en tus apuntes."] },
    quiz: [
      {
        q: "¿Por qué un F1 lleva más carga en Mónaco que en Monza?",
        options: ["Por el público", "Mónaco tiene curvas lentas y casi sin rectas; Monza tiene rectas larguísimas", "Por el clima", "Por el reglamento"],
        answer: 1,
        why: "En Monza la resistencia pesa más; en Mónaco el agarre.",
      },
    ],
  },
];

export default lessons;
