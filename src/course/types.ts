/** Dónde se practica lo de la sesión */
export type PracticeKind = "case" | "aero" | "tunnel" | "telemetry" | "mech" | "strategy" | "none";

export interface Practice {
  kind: PracticeKind;
  /** Para kind "case": el caso del piloto alumno */
  caseId?: string;
  /** Pasos de la práctica (Markdown en línea) */
  steps: string[];
}

/** Pregunta que se contesta mirando las gráficas de la práctica: se corrige sola */
export type Check =
  | { q: string; kind: "number"; answer: number; tol: number; unit: string; hint?: string; why: string }
  | { q: string; kind: "choice"; options: string[]; answer: number; hint?: string; why: string };

export interface QuizQuestion {
  q: string;
  options: string[];
  /** Índice de la respuesta correcta */
  answer: number;
  /** Por qué es la correcta (se enseña al responder) */
  why: string;
}

/** Tarjeta de repaso espaciado (SM-2) */
export interface Card {
  front: string;
  back: string;
}

export interface Video {
  /** Búsqueda de YouTube (se abre en una pestaña nueva) */
  query: string;
  /** Por qué verlo */
  why: string;
  /** En qué fijarse */
  watch: string[];
}

export interface Lesson {
  /** "w01-s1" */
  id: string;
  title: string;
  /** Concepto: Markdown con fórmulas ($…$ y $$…$$) y figuras SVG en línea */
  concept: string;
  video: Video;
  practice: Practice;
  checks: Check[];
  quiz: QuizQuestion[];
  cards: Card[];
}

export interface WeekContent {
  lessons: Lesson[];
  /** Test de la semana: 10 preguntas, se aprueba con 7 */
  test: QuizQuestion[];
}

export interface WeekOutline {
  n: number;
  title: string;
  goal: string;
  sessions: string[];
}
