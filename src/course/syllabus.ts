import type { Lesson, WeekOutline } from "./types";

/** Primer día del curso (lunes). Cada semana: 5 sesiones, de lunes a viernes */
export const COURSE_START = "2027-01-18";

export const SYLLABUS: WeekOutline[] = [
  {
    n: 1,
    title: "Fundamentos de la telemetría",
    goal: "Saber qué mide un coche, cómo se lee una gráfica de telemetría y por qué se mira contra la distancia.",
    sessions: ["Qué es la telemetría y para qué sirve", "Los canales básicos", "Distancia, no tiempo", "Leer una vuelta entera", "Repaso: tu primera lectura de datos"],
  },
  {
    n: 2,
    title: "La frenada",
    goal: "Entender dónde, cuánto y cómo frena un piloto rápido, y verlo en los datos.",
    sessions: ["Por qué la frenada es donde más se gana", "Punto de frenada y presión máxima", "Soltar el freno: el trail braking", "Practica: Caso 1", "Repaso de la frenada"],
  },
  {
    n: 3,
    title: "El paso por curva",
    goal: "Leer la velocidad mínima, el vértice y la aceleración lateral, y saber cuándo un piloto va lento en curva.",
    sessions: ["El vértice y la velocidad mínima", "La aceleración lateral (g)", "La línea: entrada, vértice, salida", "Practica: Caso 8", "Repaso del paso por curva"],
  },
  {
    n: 4,
    title: "Tracción y salida de curva",
    goal: "Ver cuándo y cómo acelera el piloto, y por qué una mala salida cuesta toda la recta.",
    sessions: ["Volver al acelerador", "Tracción: lo que el neumático puede dar", "Una salida mala se paga en la recta", "Practica: Caso 5", "Repaso de la salida"],
  },
  {
    n: 5,
    title: "Analizar una vuelta: el delta",
    goal: "Usar el delta de tiempo para encontrar dónde se pierde y decidir qué arreglar primero.",
    sessions: ["El delta de tiempo", "Minisectores y prioridades", "De los datos a una orden clara", "Practica: Caso 2", "Practica: Caso 6"],
  },
  {
    n: 6,
    title: "Errores combinados y vueltas válidas",
    goal: "Distinguir errores que se tapan entre sí y entender por qué una vuelta rápida puede no valer.",
    sessions: ["Límites de pista y vueltas válidas", "Entrar pasado: rápido no siempre es mejor", "Dos errores en la misma curva", "Practica: Caso 4", "Practica: Caso 9"],
  },
  {
    n: 7,
    title: "Neumáticos",
    goal: "Entender la deriva, el deslizamiento, la carga y la temperatura de los neumáticos en los datos.",
    sessions: ["Cómo agarra un neumático", "Ángulo de deriva", "Slip ratio: frenar y traccionar", "Carga vertical y transferencia de pesos", "Temperatura y ventana de trabajo"],
  },
  {
    n: 8,
    title: "El balance del coche",
    goal: "Reconocer subviraje y sobreviraje en la telemetría y relacionarlos con el reglaje.",
    sessions: ["Subviraje y sobreviraje", "Verlos en los datos", "Balance en entrada, vértice y salida", "Lo que el reglaje mecánico cambia", "Repaso del balance"],
  },
  {
    n: 9,
    title: "Aerodinámica I: el aire y el alerón",
    goal: "Entender presión, velocidad y sustentación, y ver cómo trabaja un alerón en el túnel de viento.",
    sessions: ["Presión y velocidad: Bernoulli", "Cómo genera carga un alerón", "Ángulo de ataque y entrada en pérdida", "Practica: túnel de viento", "Repaso de aerodinámica básica"],
  },
  {
    n: 10,
    title: "Aerodinámica II: suelo, flaps y eficiencia",
    goal: "Entender el efecto suelo, los flaps y el compromiso entre carga y resistencia.",
    sessions: ["El efecto suelo", "Flaps y alerones de varios elementos", "Resistencia y eficiencia", "Practica: barrido de ángulos", "Repaso"],
  },
  {
    n: 11,
    title: "Aerodinámica III: el coche entero",
    goal: "Relacionar la carga, la resistencia y el balance aerodinámico con el tiempo por vuelta.",
    sessions: ["Carga y velocidad al cuadrado", "Balance aerodinámico", "Paquetes de carga", "Practica: ingeniero aero", "Repaso"],
  },
  {
    n: 12,
    title: "El reglaje según el circuito",
    goal: "Elegir un reglaje aerodinámico con datos y justificarlo.",
    sessions: ["Altura y rake", "Circuitos rápidos y lentos", "Leer el efecto del reglaje en la vuelta", "Reto aero: la vuelta más rápida", "Repaso"],
  },
  {
    n: 13,
    title: "El ingeniero de pista",
    goal: "Juntar todo: diagnosticar, priorizar y comunicar como un ingeniero.",
    sessions: ["Un método de trabajo", "Comunicación con el piloto", "Practica: Caso 7", "Practica: Caso 3", "Debrief de una sesión"],
  },
  {
    n: 14,
    title: "Consistencia y estrategia",
    goal: "Mirar más allá de una vuelta: ritmo, consistencia, combustible y decisiones de carrera.",
    sessions: ["Vuelta rápida y ritmo", "Consistencia entre vueltas", "Combustible y peso", "Degradación de neumáticos", "Decidir con datos"],
  },
  {
    n: 15,
    title: "Examen final",
    goal: "Demostrar lo aprendido en un caso completo y un reto aero.",
    sessions: ["Repaso general I", "Repaso general II", "Examen: Caso 10", "Examen: reto aero", "Cierre y lo que sigue"],
  },
];

/** Lecciones escritas, por semana (las que faltan salen como «por escribir») */
const modules = import.meta.glob<{ default: Lesson[] }>("./weeks/w*.ts", { eager: true });
export const LESSONS: Record<string, Lesson> = {};
for (const m of Object.values(modules)) for (const l of m.default) LESSONS[l.id] = l;

export const sessionId = (week: number, s: number) => `w${String(week).padStart(2, "0")}-s${s}`;

/** Fecha prevista de una sesión (lunes a viernes) */
export function sessionDate(week: number, s: number): Date {
  const d = new Date(`${COURSE_START}T12:00:00`);
  d.setDate(d.getDate() + (week - 1) * 7 + (s - 1));
  return d;
}
