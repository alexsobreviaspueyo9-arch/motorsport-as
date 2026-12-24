/** Dónde se practica lo de la sesión */
export type Practice =
  | { kind: "case"; caseId: string; label: string; steps: string[] }
  | { kind: "aero" | "tunnel" | "telemetry"; label: string; steps: string[] }
  | { kind: "none"; steps: string[] };

export interface QuizQuestion {
  q: string;
  options: string[];
  /** Índice de la respuesta correcta */
  answer: number;
  /** Por qué es la correcta (se enseña al responder) */
  why: string;
}

export interface Lesson {
  /** "w01-s1" */
  id: string;
  title: string;
  minutes: number;
  /** Explicación en Markdown */
  body: string;
  practice: Practice;
  quiz: QuizQuestion[];
}

export interface WeekOutline {
  n: number;
  title: string;
  goal: string;
  sessions: string[];
}
