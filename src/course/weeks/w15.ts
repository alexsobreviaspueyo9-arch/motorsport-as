import type { Lesson } from "../types";

const lessons: Lesson[] = [
  {
    id: "w15-s1",
    title: "Repaso general I: pilotaje y coche",
    minutes: 45,
    body: `
Última semana. Dos sesiones de repaso, dos de examen y una de cierre. Hoy repasas las semanas 1-8.

## Fundamentos (semana 1)

- Telemetría = el coche contando con números lo que ha hecho, 50 veces por segundo.
- Siempre se **compara**: azul = referencia (A), naranja = la vuelta que estudias (B).
- Método: comparar, encontrar dónde, entender por qué, decidir, comprobar.

## Las tres fases de una curva (semanas 2-4)

| Fase | Qué se mira | Error típico | Orden |
|---|---|---|---|
| Frenada | Punto y fuerza del freno, ax | Frena antes | Frena más tarde |
| Vértice | Velocidad mínima, ay | Lento en curva | Lleva más velocidad en la curva |
| Salida | Momento del gas, meseta de velocidad | Acelera tarde | Acelera antes |

- **Círculo de fricción**: el neumático reparte su agarre entre frenar, girar y acelerar.
- v² = agarre × radio: un 10 % más de velocidad pide un 21 % más de agarre.

## Analizar una vuelta (semanas 5-6)

- **Delta**: lo que importa es la **pendiente**. Formas: escalón (frenada), sube en la curva (vértice), sube en la recta (salida).
- **Priorizar**: tiempo, seguridad, facilidad, riesgo.
- **Orden**: dónde, qué, cuánto.
- **Entra pasado**: mínima más alta, vuelta inválida. **Dos errores**: método por fases.

## El coche (semanas 7-8)

- Neumáticos: **deriva** (girar), **slip ratio** (frenar −, traccionar +), **carga** (aero + transferencia), **temperatura** (ventana).
- **Endurecer un eje le quita agarre** (sensibilidad a la carga).
- **Subviraje**: delante al límite. **Sobreviraje**: detrás. Cambia por fases: entrada, vértice, salida.
- Curvas lentas: manda lo mecánico. Rápidas: la aerodinámica.
`,
    practice: {
      kind: "none",
      steps: ["Repasa tus apuntes de las semanas 1-8.", "Si algún caso de esas semanas te costó, vuelve a hacerlo con el botón **Reiniciar el caso** del caso."],
    },
    quiz: [
      {
        q: "El delta tiene un escalón en una frenada y luego queda plano. ¿Orden?",
        options: ["Acelera antes", "Frena más tarde", "Lleva más velocidad en la curva", "Entra más despacio"],
        answer: 1,
        why: "Es la forma del delta de frenar antes.",
      },
      {
        q: "Deriva delantera mucho mayor que la trasera. ¿Balance?",
        options: ["Sobreviraje", "Subviraje", "Neutro", "No se sabe"],
        answer: 1,
        why: "Las delanteras están más cerca de su límite.",
      },
      {
        q: "Un 10 % más de velocidad en una curva pide cuánto más agarre?",
        options: ["10 %", "21 %", "50 %", "100 %"],
        answer: 1,
        why: "1,1² = 1,21.",
      },
    ],
  },
  {
    id: "w15-s2",
    title: "Repaso general II: aero e ingeniería de pista",
    minutes: 45,
    body: `
Hoy repasas las semanas 9-14.

## Aerodinámica (semanas 9-12)

- **Bernoulli**: aire rápido, presión baja. Alerón invertido = carga.
- **CL, CD, eficiencia**. Más ángulo = más carga hasta la **pérdida**.
- **Flaps**: más carga sin pérdida. **Efecto suelo**: carga casi sin resistencia.
- Todo va con **v²**. La potencia para vencer la resistencia, con **v³**.
- **Balance aero**: delantero lo adelanta, trasero lo atrasa.
- **Altura**: más baja = más carga hasta que deja de compensar. **Rake** mueve el balance.
- En el LC26 en RISE: poca carga y coche bajo (−8 mm) es lo más rápido. Circuito de rectas y curvas lentas.

## El ingeniero de pista (semana 13)

La lista del análisis:

1. Tiempo total y validez.
2. Delta: dónde.
3. Por fases: frenada, vértice, salida.
4. ¿Piloto o coche?
5. Prioriza.
6. Decide (dónde, qué, cuánto).
7. Comprueba.

Comunicación: radio corta y concreta; debrief que escucha primero.

## Más allá de una vuelta (semana 14)

- Ritmo, consistencia, corrección por combustible, degradación.
- Estrategia: tiempo de parada frente a tiempo perdido por degradación.

## Para el examen

Tendrás **un caso con cuatro curvas con errores distintos** y **un reto de reglaje**. Puedes usar tus apuntes. No hay límite de tiempo, pero apunta cuánto tardas.
`,
    practice: { kind: "none", steps: ["Repasa tus apuntes de las semanas 9-14.", "Ten a mano la lista del análisis y la tabla de diagnóstico para el examen."] },
    quiz: [
      {
        q: "¿Qué cambio da carga casi sin resistencia?",
        options: ["Más alerón trasero", "Bajar el coche (efecto suelo)", "Paquete de mucha carga", "Más flap"],
        answer: 1,
        why: "El fondo es muy eficiente.",
      },
      {
        q: "¿Cuál es el paso 4 de la lista del análisis?",
        options: ["Delta", "¿Piloto o coche?", "Comprobar", "Validez"],
        answer: 1,
        why: "Antes de priorizar, hay que saber a quién va la solución.",
      },
    ],
  },
  {
    id: "w15-s3",
    title: "Examen: Caso 10",
    minutes: 60,
    body: `
## El examen

El **Caso 10** tiene **cuatro curvas con problemas**, y en ellas aparecen los cuatro tipos de error que has estudiado. Es el caso más difícil del curso.

## Reglas

- Puedes usar tus apuntes.
- Cronométrate desde que pulsas **Empezar el caso**.
- Apunta cada ronda: qué órdenes diste y por qué.

## Cómo se puntúa (tú mismo)

| Resultado | Nota |
|---|---|
| Resuelto en 3 rondas o menos | Sobresaliente |
| Resuelto en 4-5 rondas | Notable |
| Resuelto en más de 5 rondas | Aprobado |
| No resuelto | Repasa la tabla de diagnóstico y vuelve a intentarlo otro día |

## Consejo final

No corras. Aplica la lista del análisis entera antes de dar la primera orden. Diagnosticar bien las cuatro curvas al principio ahorra muchas rondas.

## Después

Escribe el **informe de sesión** (semana 13) de este caso: resumen, pilotaje, coche y próximos pasos.
`,
    practice: {
      kind: "case",
      caseId: "caso-10",
      label: "Piloto alumno",
      steps: ["Abre el **Caso 10** y cronométrate.", "Aplica la lista del análisis completa antes de la primera orden.", "Escribe el informe de sesión al terminar."],
    },
    quiz: [
      {
        q: "Antes de dar la primera orden en el examen, ¿qué haces?",
        options: ["Dar órdenes en todas las curvas al azar", "Aplicar la lista del análisis entera y diagnosticar las cuatro curvas", "Mirar solo el tiempo", "Cambiar el reglaje"],
        answer: 1,
        why: "Un buen diagnóstico al principio ahorra rondas.",
      },
    ],
  },
  {
    id: "w15-s4",
    title: "Examen: reto aero",
    minutes: 60,
    body: `
## El reto

Segunda parte del examen. Esta vez, además de encontrar un reglaje rápido, tienes que **justificarlo con datos**.

## Lo que tienes que entregar (en tus apuntes)

1. **Tu reglaje final** y su tiempo. Objetivo: por debajo de **1:34.25**.
2. **Una tabla** con todas las pruebas que hiciste (informe de reglaje de la semana 12).
3. **Tres frases** que expliquen, con números de la telemetría, por qué tu reglaje es más rápido que el base:
   - Qué pasa en las rectas (velocidad punta).
   - Qué pasa en las curvas rápidas.
   - Qué pasa con la carga, la resistencia y la eficiencia.
4. **Una frase** sobre qué cambiarías si el circuito tuviera muchas más curvas rápidas.

## Cómo se puntúa (tú mismo)

| Resultado | Nota |
|---|---|
| Por debajo de 1:34.25 y bien justificado | Sobresaliente |
| Por debajo de 1:34.30 y justificado | Notable |
| Mejor que el base y justificado | Aprobado |

> La justificación vale tanto como el tiempo. Un ingeniero que encuentra un reglaje rápido pero no sabe explicar por qué no sabe qué hacer en el siguiente circuito.
`,
    practice: {
      kind: "aero",
      label: "Ingeniero aero",
      steps: ["Abre el **Ingeniero aero**.", "Busca tu mejor reglaje con el método de la semana 12.", "Escribe la entrega en tus apuntes."],
    },
    quiz: [
      {
        q: "¿Por qué la justificación vale tanto como el tiempo?",
        options: [
          "Porque lo dice el curso",
          "Porque sin entender por qué funciona, no sabrás adaptarlo al siguiente circuito",
          "Porque el tiempo no importa",
          "No vale tanto",
        ],
        answer: 1,
        why: "El conocimiento es lo que se lleva al siguiente circuito.",
      },
    ],
  },
  {
    id: "w15-s5",
    title: "Cierre y lo que sigue",
    minutes: 30,
    body: `
## Lo que has aprendido

En 15 semanas has pasado de no saber leer una gráfica de velocidad a trabajar como un ingeniero de pista:

- **Leer la telemetría**: frenada, curva, salida, delta.
- **Entrenar a un piloto**: diagnosticar, priorizar, dar órdenes claras y comprobar.
- **Entender el coche**: neumáticos, transferencia de pesos, balance, reglaje.
- **Aerodinámica**: del perfil en el túnel al coche entero en pista.
- **Pensar en carrera**: ritmo, combustible, degradación, estrategia.

## Cómo seguir

Algunas ideas para seguir aprendiendo:

1. **Repite los casos** sin mirar tus apuntes, buscando resolverlos en el mínimo de rondas.
2. **Conduce tú** en el simulador (con \`?telemetry=1\`) y analiza tus propias vueltas frente a las de la IA. Es la mejor forma de entender lo que siente un piloto.
3. **Mira carreras de F1** con otros ojos: escucha la radio de los equipos, fíjate en las estrategias y en por qué un coche es rápido en un circuito y lento en otro.
4. **Lee**: *Race Car Vehicle Dynamics* (Milliken) es la biblia de la dinámica; *Competition Car Aerodynamics* (McBeath) es un buen libro de aerodinámica.
5. **Formula Student**: si tu universidad tiene equipo, es la forma de hacer todo esto con un coche de verdad.

## Una última reflexión

Lo más importante del curso no es ninguna fórmula: es el **método**. Comparar, encontrar dónde, entender por qué, decidir, comprobar. Sirve para un coche de carreras... y para casi cualquier problema.

¡Enhorabuena por terminar el curso!
`,
    practice: { kind: "none", steps: ["Escribe en tus apuntes las tres cosas más importantes que has aprendido.", "Elige una de las ideas de «Cómo seguir» y ponle fecha."] },
    quiz: [
      {
        q: "¿Qué es lo más importante del curso?",
        options: ["Las fórmulas", "El método: comparar, dónde, por qué, decidir, comprobar", "Los tiempos", "El simulador"],
        answer: 1,
        why: "Es lo que sirve en cualquier problema.",
      },
    ],
  },
];

export default lessons;
