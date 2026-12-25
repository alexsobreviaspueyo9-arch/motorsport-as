import { supabase } from "../supabase";
import { DEMO } from "../lang";

/** Estado SM-2 de una tarjeta */
export interface CardState {
  card_id: string;
  ease: number;
  interval_days: number;
  reps: number;
  due: string; // YYYY-MM-DD
}

export const today = () => new Date().toISOString().slice(0, 10);
const addDays = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};

/** Respuesta: 0 = otra vez, 3 = difícil, 4 = bien, 5 = fácil (SM-2) */
export function review(prev: CardState | undefined, id: string, grade: 0 | 3 | 4 | 5): CardState {
  let ease = prev?.ease ?? 2.5;
  let reps = prev?.reps ?? 0;
  let interval = prev?.interval_days ?? 0;
  if (grade < 3) {
    reps = 0;
    interval = 0; // vuelve hoy mismo, al final del repaso
  } else {
    reps += 1;
    interval = reps === 1 ? 1 : reps === 2 ? 6 : Math.round(interval * ease);
    if (grade === 3) interval = Math.max(1, Math.round(interval * 0.6));
  }
  ease = Math.max(1.3, ease + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02)));
  return { card_id: id, ease, interval_days: interval, reps, due: addDays(interval) };
}

const LOCAL = "course-cards";

/** Lee el estado de las tarjetas: de Supabase si existe la tabla, si no del navegador */
export async function loadCards(): Promise<{ states: Record<string, CardState>; remote: boolean }> {
  if (DEMO) return { states: JSON.parse(localStorage.getItem(LOCAL) ?? "{}"), remote: false };
  const { data, error } = await supabase.from("course_cards").select("card_id, ease, interval_days, reps, due");
  if (!error && data) return { states: Object.fromEntries(data.map((c) => [c.card_id, c as CardState])), remote: true };
  return { states: JSON.parse(localStorage.getItem(LOCAL) ?? "{}"), remote: false };
}

export async function saveCard(state: CardState, all: Record<string, CardState>, remote: boolean) {
  if (remote) await supabase.from("course_cards").upsert({ ...state, updated_at: new Date().toISOString() }, { onConflict: "user_id,card_id" });
  else localStorage.setItem(LOCAL, JSON.stringify({ ...all, [state.card_id]: state }));
}
