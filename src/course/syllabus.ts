import type { Lesson, QuizQuestion, WeekContent, WeekOutline } from "./types";
import { LANG } from "../lang";

/** Primer día del curso (lunes). Cada semana: 5 sesiones, de lunes a viernes */
export const COURSE_START = "2027-01-18";

export const SYLLABUS: WeekOutline[] = [
  { n: 1, title: "Fundamentos de la telemetría", goal: "Saber qué mide un coche, cómo se graba y cómo se lee una vuelta.",
    sessions: ["Qué es la telemetría y cómo trabaja un ingeniero", "Canales, unidades y los ejes del coche", "Frecuencia de muestreo y Nyquist", "Distancia frente a tiempo", "Tu primera lectura de una vuelta"] },
  { n: 2, title: "Leer las trazas", goal: "Leer velocidad, acelerador, freno, marcha y rpm, y la anatomía de una curva.",
    sessions: ["Velocidad y aceleración", "Acelerador y freno progresivo", "Marchas y rpm", "Anatomía de una curva", "El delta de tiempo"] },
  { n: 3, title: "La física del agarre", goal: "Entender el rozamiento, el círculo de fricción y calcular velocidades y frenadas.",
    sessions: ["Rozamiento y coeficiente de agarre", "El círculo de fricción", "El diagrama g-g", "Velocidad máxima en curva", "Distancia de frenada"] },
  { n: 4, title: "La frenada", goal: "Encontrar y corregir los errores de frenada entrenando al piloto alumno.",
    sessions: ["Punto de frenada y pico de presión", "Trail braking: soltar el freno girando", "Diagnosticar una frenada", "Práctica: Caso 1", "Test de la frenada"] },
  { n: 5, title: "El paso por curva", goal: "Leer la velocidad mínima y la aceleración lateral, y corregir a un piloto lento en curva.",
    sessions: ["Vértice y velocidad mínima", "Aceleración lateral y agarre usado", "La línea ideal", "Práctica: Caso 8", "Test del paso por curva"] },
  { n: 6, title: "Tracción y salida", goal: "Ver cuándo vuelve al gas el piloto y por qué una mala salida cuesta toda la recta.",
    sessions: ["Volver al acelerador", "El límite de tracción", "La salida se paga en la recta", "Práctica: Caso 5", "Test de la salida"] },
  { n: 7, title: "Analizar una vuelta", goal: "Usar delta, minisectores y la vuelta teórica para decidir qué arreglar primero.",
    sessions: ["Minisectores", "La vuelta teórica óptima", "Priorizar y dar órdenes claras", "Práctica: Caso 2", "Práctica: Caso 7"] },
  { n: 8, title: "Errores combinados y vueltas válidas", goal: "Distinguir errores que se tapan entre sí y entender por qué una vuelta rápida puede no valer.",
    sessions: ["Límites de pista y vueltas válidas", "Entrar pasado", "Dos errores en la misma curva", "Práctica: Caso 4", "Práctica: Caso 9"] },
  { n: 9, title: "Neumáticos I: cómo agarran", goal: "Entender deriva, slip ratio, la curva del neumático, la carga y la temperatura.",
    sessions: ["La huella de contacto", "Ángulo de deriva", "Slip ratio", "La curva del neumático (Pacejka)", "Carga y transferencia de pesos"] },
  { n: 10, title: "Neumáticos II: temperatura, desgaste y compuestos", goal: "Leer la temperatura y el desgaste en tandas largas y comparar compuestos.",
    sessions: ["La ventana de temperatura", "Desgaste y degradación", "Compuestos: blando, medio y duro", "Práctica: tandas largas", "Test de neumáticos"] },
  { n: 11, title: "El balance del coche", goal: "Reconocer subviraje y sobreviraje en los datos, por fases de curva.",
    sessions: ["Subviraje y sobreviraje", "Volante, guiñada y aceleración lateral", "Balance por fases", "¿Piloto o coche?", "Test del balance"] },
  { n: 12, title: "Mecánica: el reglaje del coche", goal: "Entender barras, muelles, frenos y diferencial, y cambiarlos con datos.",
    sessions: ["Suspensión: muelles y barras", "Reparto de frenada", "El diferencial", "Práctica: ingeniero de mecánica", "Reto de mecánica"] },
  { n: 13, title: "Motor, marchas y energía", goal: "Leer el motor y las marchas, y entender la energía híbrida de un coche de 2026.",
    sessions: ["Par, potencia y curva del motor", "Relaciones de cambio", "Potencia y resistencia: la velocidad punta", "Energía híbrida: cargar y desplegar", "Test de motor y energía"] },
  { n: 14, title: "Aerodinámica I: el alerón", goal: "Entender presión, sustentación y entrada en pérdida en el túnel de viento.",
    sessions: ["Presión y velocidad: Bernoulli", "Cómo genera carga un alerón", "Ángulo de ataque y pérdida", "Práctica: barrido en el túnel", "Test de aerodinámica básica"] },
  { n: 15, title: "Aerodinámica II: suelo, flaps y eficiencia", goal: "Entender el efecto suelo, los flaps y el compromiso entre carga y resistencia.",
    sessions: ["El efecto suelo", "Flaps", "Resistencia y eficiencia", "Práctica: tres configuraciones", "Test"] },
  { n: 16, title: "Aerodinámica III: el coche en pista", goal: "Relacionar carga, resistencia y balance aero con el tiempo por vuelta y elegir reglaje.",
    sessions: ["Carga y v²", "Balance aerodinámico", "Altura y rake", "Práctica: ingeniero aero", "Reto aero: la vuelta más rápida"] },
  { n: 17, title: "Estrategia de carrera", goal: "Ritmo, combustible, degradación y paradas: decidir una carrera con datos.",
    sessions: ["Ritmo de carrera y consistencia", "Combustible y peso", "Cuándo parar", "Undercut y overcut", "Práctica: simulador de estrategia"] },
  { n: 18, title: "Un equipo por dentro", goal: "Ver cómo se organiza un equipo y dónde encajan el ingeniero de telemetría, el de aerodinámica y el project manager.",
    sessions: ["Organigrama de un equipo de carreras", "El ingeniero de telemetría y el de rendimiento", "El aerodinamicista: del CFD a la pista", "El project manager: plazos, piezas y presupuesto", "Un fin de semana de carreras, hora a hora"] },
  { n: 19, title: "Ingeniero de pista y examen final", goal: "Juntarlo todo: diagnosticar, priorizar, comunicar y decidir.",
    sessions: ["Método de trabajo y comunicación", "Práctica: Caso 3", "Repaso general", "Examen: Caso 10", "Examen: reglaje y estrategia"] },
];

/** Lecciones escritas, por semana (las que faltan salen como «por escribir»). Se cargan con loadCourse() antes de pintar
 * la web: en español, o en inglés en la demo pública. */
const ES = import.meta.glob<{ default: WeekContent }>("./weeks/w*.ts");
const EN = import.meta.glob<{ default: WeekContent }>("./en/weeks/w*.ts");
export const LESSONS: Record<string, Lesson> = {};
/** Test de cada semana, por número de semana */
export const WEEK_TESTS: Record<number, QuizQuestion[]> = {};

export async function loadCourse() {
  const mods = LANG === "en" ? EN : ES;
  await Promise.all(
    Object.entries(mods).map(async ([path, load]) => {
      const m = await load();
      for (const l of m.default.lessons) LESSONS[l.id] = l;
      WEEK_TESTS[Number(path.match(/w(\d+)\.ts$/)![1])] = m.default.test;
    })
  );
  if (LANG === "en") {
    const { WEEKS_EN } = await import("./en/outline");
    for (const w of SYLLABUS) {
      Object.assign(w, WEEKS_EN[w.n - 1]);
      w.sessions = w.sessions.map((t, i) => LESSONS[sessionId(w.n, i + 1)]?.title ?? t);
    }
  }
}

export const sessionId = (week: number, s: number) => `w${String(week).padStart(2, "0")}-s${s}`;

/** Fecha prevista de una sesión (lunes a viernes) */
export function sessionDate(week: number, s: number): Date {
  const d = new Date(`${COURSE_START}T12:00:00`);
  d.setDate(d.getDate() + (week - 1) * 7 + (s - 1));
  return d;
}
