import { VIDEOS } from "./videos";
import carImg from "./lotus.png";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { supabase } from "../supabase";
import { LESSONS, SYLLABUS, WEEK_TESTS, sessionDate, sessionId } from "./syllabus";
import { renderMd } from "./render";
import { loadCards, review, saveCard, today, type CardState } from "./cards";
import type { Card, Check, Lesson, Practice, QuizQuestion } from "./types";

export type Tab = "student" | "aero" | "tunnel" | "telemetry" | "mech" | "strategy";
export type GoTo = (tab: Tab, caseId?: string) => void;

interface Progress {
  session_id: string;
  done_at: string | null;
  quiz_score: number | null;
  quiz_total: number | null;
  checks_score?: number | null;
  checks_total?: number | null;
  minutes?: number | null;
  notes: string | null;
}

const fmtDate = (d: Date) => d.toLocaleDateString("es-ES", { weekday: "short", day: "numeric", month: "short" });
const testId = (week: number) => `w${String(week).padStart(2, "0")}-test`;

/** Las partes de una sesión y sus minutos orientativos */
const PARTS = [
  { id: "concepto", label: "Concepto", min: 15 },
  { id: "video", label: "Vídeo", min: 10 },
  { id: "practica", label: "Práctica", min: 25 },
  { id: "test", label: "Mini test", min: 5 },
  { id: "repaso", label: "Repaso", min: 5 },
];

type View = { kind: "session"; id: string } | { kind: "test"; week: number } | { kind: "review" } | null;

export default function Course({ onGo }: { onGo: GoTo }) {
  const [progress, setProgress] = useState<Record<string, Progress>>({});
  const [tableMissing, setTableMissing] = useState(false);
  const [cards, setCards] = useState<{ states: Record<string, CardState>; remote: boolean }>({ states: {}, remote: false });
  // Lo abierto sobrevive a ir a la práctica y volver
  const [view, setViewState] = useState<View>(() => JSON.parse(sessionStorage.getItem("course-view") ?? "null"));
  const setView = (v: View) => {
    sessionStorage.setItem("course-view", JSON.stringify(v));
    setViewState(v);
    window.scrollTo(0, 0);
  };

  const load = useCallback(async () => {
    const { data, error } = await supabase.from("course_progress").select("*");
    if (error) {
      setTableMissing(true);
      return;
    }
    setTableMissing(false);
    setProgress(Object.fromEntries((data ?? []).map((p) => [p.session_id, p as Progress])));
  }, []);
  useEffect(() => {
    load();
    loadCards().then(setCards);
  }, [load]);

  const save = useCallback(
    async (id: string, patch: Partial<Progress>) => {
      const row = { ...progress[id], ...patch, session_id: id, updated_at: new Date().toISOString() };
      setProgress((p) => ({ ...p, [id]: { ...(p[id] ?? { session_id: id, done_at: null, quiz_score: null, quiz_total: null, notes: null }), ...patch } }));
      const { error } = await supabase.from("course_progress").upsert(row, { onConflict: "user_id,session_id" });
      if (error) setTableMissing(true);
    },
    [progress]
  );

  const rate = useCallback((id: string, grade: 0 | 3 | 4 | 5) => {
    setCards((c) => {
      const s = review(c.states[id], id, grade);
      saveCard(s, c.states, c.remote);
      return { ...c, states: { ...c.states, [id]: s } };
    });
  }, []);

  const all = useMemo(() => SYLLABUS.flatMap((w) => w.sessions.map((_, i) => sessionId(w.n, i + 1))), []);
  const doneCount = all.filter((id) => progress[id]?.done_at).length;
  const next = all.find((id) => !progress[id]?.done_at) ?? null;
  const due = useMemo(() => dueCards(cards.states), [cards.states]);

  if (view?.kind === "session") {
    const id = view.id;
    const [w, s] = id.replace("w", "").split("-s").map(Number);
    const week = SYLLABUS.find((x) => x.n === w)!;
    const idx = all.indexOf(id);
    const isLast = s === week.sessions.length;
    return (
      <SessionPage
        key={id}
        week={week.n}
        weekTitle={week.title}
        index={s}
        title={week.sessions[s - 1]}
        lesson={LESSONS[id]}
        progress={progress[id]}
        cardStates={cards.states}
        onRate={rate}
        onSave={(patch) => save(id, patch)}
        onBack={() => setView(null)}
        onNext={
          isLast && WEEK_TESTS[w]?.length
            ? { label: "Test de la semana →", go: () => setView({ kind: "test", week: w }) }
            : idx + 1 < all.length
              ? { label: "Siguiente sesión →", go: () => setView({ kind: "session", id: all[idx + 1] }) }
              : null
        }
        onGo={onGo}
      />
    );
  }
  if (view?.kind === "test") {
    const w = view.week;
    const week = SYLLABUS.find((x) => x.n === w)!;
    return (
      <WeekTest
        key={w}
        week={w}
        title={week.title}
        questions={WEEK_TESTS[w] ?? []}
        progress={progress[testId(w)]}
        onSave={(patch) => save(testId(w), patch)}
        onBack={() => setView(null)}
        onNext={w < SYLLABUS.length ? () => setView({ kind: "session", id: sessionId(w + 1, 1) }) : null}
      />
    );
  }
  if (view?.kind === "review") return <ReviewPage due={due} onRate={rate} onBack={() => setView(null)} />;

  const quizzes = Object.values(progress).filter((p) => p.quiz_total);
  const avg = quizzes.length ? quizzes.reduce((a, p) => a + (10 * (p.quiz_score ?? 0)) / (p.quiz_total || 1), 0) / quizzes.length : null;
  const nextWeek = next ? Number(next.replace("w", "").split("-s")[0]) : null;

  return (
    <main className="course-home">
      <section className="course-hero">
        <img className="f1car" src={carImg} alt="Lotus de John Player Special, de perfil" />
        <h1>Ingeniero de telemetría</h1>
        <p className="lead">
          {SYLLABUS.length} semanas de lunes a viernes. Cada sesión es una hora: concepto, vídeo, práctica con el piloto alumno o el
          laboratorio, mini test y repaso. Cada semana acaba con un test de 10 preguntas (se aprueba con 7).
        </p>
        <div className="hero-actions">
          {next && (
            <button className="slant" onClick={() => setView({ kind: "session", id: next })}>
              <span>{doneCount ? "Seguir" : "Empezar"}: {titleOf(next)}</span>
            </button>
          )}
          {due.length > 0 && (
            <button className="slant secondary" onClick={() => setView({ kind: "review" })}>
              <span>Repaso de hoy ({due.length})</span>
            </button>
          )}
        </div>
        <div className="stats">
          <span><b>{doneCount} de {all.length}</b> sesiones hechas</span>
          {avg !== null && <span>Media de los tests: <b>{avg.toFixed(1).replace(".", ",")}</b></span>}
          {nextWeek && <span>Semana <b>{nextWeek}</b> de {SYLLABUS.length}</span>}
        </div>
        <div className="course-progress" aria-label={`${doneCount} de ${all.length} sesiones hechas`}>
          {SYLLABUS.map((w) => (
            <i key={w.n} className={w.sessions.every((_, i) => progress[sessionId(w.n, i + 1)]?.done_at) ? "d" : ""} />
          ))}
        </div>
      </section>
      {tableMissing && (
        <p className="msg error course-note">
          Falta la tabla del progreso en Supabase. Pega <code>supabase/003_course_progress.sql</code> y después <code>004_course_v2.sql</code>{" "}
          en Supabase → SQL Editor → Run. Mientras tanto puedes leer las lecciones, pero no se guardará lo que hagas.
        </p>
      )}
      <p className="muted small course-note">Las fechas son orientativas: ve a tu ritmo.</p>

      <div className="weeks">
        {SYLLABUS.map((w) => {
          const ids = w.sessions.map((_, i) => sessionId(w.n, i + 1));
          const done = ids.filter((id) => progress[id]?.done_at).length;
          const t = progress[testId(w.n)];
          return (
            <section key={w.n} className={`week ${w.n === nextWeek ? "now" : ""}`}>
              <h2>
                <span className="n">{String(w.n).padStart(2, "0")}</span>
                {w.title}
                <small>{done} de 5</small>
              </h2>
              <p className="goal">{w.goal}</p>
              <ol className="sessions">
                {w.sessions.map((title, i) => {
                  const id = ids[i];
                  const p = progress[id];
                  const written = !!LESSONS[id];
                  return (
                    <li key={id} className={`clickable ${p?.done_at ? "done" : ""} ${id === next ? "next" : ""}`} onClick={() => setView({ kind: "session", id })}>
                      <span className="tick">{p?.done_at ? "✓" : i + 1}</span>
                      <span className="t">{title}{!written && <small className="muted"> (por escribir)</small>}</span>
                      <small className="muted">{fmtDate(sessionDate(w.n, i + 1))}</small>
                      {p?.quiz_total ? <small className="muted">{p.quiz_score}/{p.quiz_total}</small> : <small />}
                    </li>
                  );
                })}
                {WEEK_TESTS[w.n]?.length ? (
                  <li className={`clickable ${t?.done_at ? "done" : ""}`} onClick={() => setView({ kind: "test", week: w.n })}>
                    <span className="tick">{t?.done_at ? "✓" : "T"}</span>
                    <span className="t">Test de la semana</span>
                    <small className="muted">10 preguntas</small>
                    {t?.quiz_total ? <small className="muted">{t.quiz_score}/{t.quiz_total}</small> : <small />}
                  </li>
                ) : null}
              </ol>
              <div className="meter">
                {ids.map((id) => <i key={id} className={progress[id]?.done_at ? "d" : id === next ? "n" : ""} />)}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}

function titleOf(id: string) {
  const [w, s] = id.replace("w", "").split("-s").map(Number);
  return SYLLABUS.find((x) => x.n === w)?.sessions[s - 1] ?? labelOf(id);
}

function labelOf(id: string) {
  const [w, s] = id.replace("w", "").split("-s").map(Number);
  return `semana ${w}, sesión ${s}`;
}

const cardId = (lessonId: string, i: number) => `${lessonId}-c${i}`;

/** Todas las tarjetas escritas, por id */
const ALL_CARDS: Record<string, Card> = Object.fromEntries(
  Object.values(LESSONS).flatMap((l) => l.cards.map((c, i) => [cardId(l.id, i), c] as const))
);

function dueCards(states: Record<string, CardState>): { id: string; card: Card }[] {
  const t = today();
  return Object.values(states)
    .filter((s) => s.due <= t && ALL_CARDS[s.card_id])
    .sort((a, b) => a.due.localeCompare(b.due))
    .slice(0, 20)
    .map((s) => ({ id: s.card_id, card: ALL_CARDS[s.card_id] }));
}

// ---------------------------------------------------------------------------------------------------------------

function useTimer(initialMin: number) {
  const [running, setRunning] = useState(false);
  const [secs, setSecs] = useState(initialMin * 60);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [running]);
  return { running, secs, toggle: () => setRunning((r) => !r) };
}
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

function SessionPage(props: {
  week: number;
  weekTitle: string;
  index: number;
  title: string;
  lesson: Lesson | undefined;
  progress: Progress | undefined;
  cardStates: Record<string, CardState>;
  onRate: (id: string, grade: 0 | 3 | 4 | 5) => void;
  onSave: (patch: Partial<Progress>) => void;
  onBack: () => void;
  onNext: { label: string; go: () => void } | null;
  onGo: GoTo;
}) {
  const { lesson, progress } = props;
  const html = useMemo(() => (lesson ? renderMd(lesson.concept) : ""), [lesson]);
  const timer = useTimer(progress?.minutes ?? 0);
  const [notes, setNotes] = useState(progress?.notes ?? "");
  const refs = useRef<Record<string, HTMLElement | null>>({});
  // Parte en la que va, según los minutos (orientativo)
  let acc = 0;
  const partNow = PARTS.findIndex((p) => (acc += p.min) * 60 > timer.secs);

  const finish = () => props.onSave({ done_at: new Date().toISOString(), notes, minutes: Math.round(timer.secs / 60) });

  return (
    <main className="card wide course lesson">
      <div className="lesson-bar">
        <button className="link" onClick={props.onBack}>← Curso</button>
        <nav>
          {PARTS.map((p, i) => (
            <button key={p.id} className={`link ${i === partNow && timer.secs > 0 ? "now" : ""}`} onClick={() => refs.current[p.id]?.scrollIntoView({ behavior: "smooth" })}>
              {p.label} <small>{p.min}′</small>
            </button>
          ))}
        </nav>
        <button className={`timer ${timer.running ? "on" : ""}`} onClick={timer.toggle} title="Empezar o parar el reloj de la sesión">
          {timer.running ? "⏸" : "▶"} {mmss(timer.secs)} / 60:00
        </button>
      </div>
      <p className="kicker">Semana {props.week}, {props.weekTitle}. Sesión {props.index}, {fmtDate(sessionDate(props.week, props.index))}</p>
      <h1>{props.title}</h1>
      {!lesson ? (
        <p className="empty">Esta lección aún no está escrita.</p>
      ) : (
        <>
          <section ref={(e) => { refs.current.concepto = e; }}>
            <h2 className="part">1 · Concepto <small>15 min</small></h2>
            <article className="prose" dangerouslySetInnerHTML={{ __html: html }} />
          </section>
          <section ref={(e) => { refs.current.video = e; }} className="video">
            <h2 className="part">2 · Vídeo <small>10 min</small></h2>
            {VIDEOS[lesson.id] ? (
              <>
                <p>{VIDEOS[lesson.id].why}</p>
                {VIDEOS[lesson.id].embed === false ? (
                  <a className="yt yt-link" href={`https://www.youtube.com/watch?v=${VIDEOS[lesson.id].id}`} target="_blank" rel="noreferrer">
                    <img src={`https://i.ytimg.com/vi/${VIDEOS[lesson.id].id}/hqdefault.jpg`} alt="" loading="lazy" />
                    <span>▶ Ver en YouTube (la F1 no deja verlo aquí dentro)</span>
                  </a>
                ) : (
                  <div className="yt">
                    <iframe
                      src={`https://www.youtube.com/embed/${VIDEOS[lesson.id].id}?rel=0`}
                      title={VIDEOS[lesson.id].title}
                      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                )}
                <p className="muted small">
                  «{VIDEOS[lesson.id].title}» · {VIDEOS[lesson.id].channel} · {VIDEOS[lesson.id].length} ·{" "}
                  <a href={`https://www.youtube.com/watch?v=${VIDEOS[lesson.id].id}`} target="_blank" rel="noreferrer">abrir en YouTube</a>
                </p>
              </>
            ) : null}
            <p className="muted small">Mientras lo ves, fíjate en:</p>
            <ul>{lesson.video.watch.map((w, i) => <li key={i} dangerouslySetInnerHTML={{ __html: renderMd(w, true) }} />)}</ul>
          </section>
          <section ref={(e) => { refs.current.practica = e; }}>
            <h2 className="part">3 · Práctica <small>25 min</small></h2>
            <PracticeBox practice={lesson.practice} onGo={props.onGo} />
            <Checks checks={lesson.checks} onDone={(score) => props.onSave({ checks_score: score, checks_total: lesson.checks.length })} />
          </section>
          <section ref={(e) => { refs.current.test = e; }}>
            <h2 className="part">4 · Mini test <small>5 min</small></h2>
            <Quiz questions={lesson.quiz} onDone={(score) => props.onSave({ quiz_score: score, quiz_total: lesson.quiz.length })} />
          </section>
          <section ref={(e) => { refs.current.repaso = e; }}>
            <h2 className="part">5 · Repaso <small>5 min</small></h2>
            <p className="muted small">
              Piensa la respuesta, dale la vuelta y di qué tal te ha ido: cada tarjeta vuelve dentro de unos días, antes si te costó. El botón
              «Repaso de hoy» del curso te enseña las que tocan cada día.
            </p>
            <CardDeck items={lesson.cards.map((c, i) => ({ id: cardId(lesson.id, i), card: c }))} states={props.cardStates} onRate={props.onRate} />
          </section>
        </>
      )}
      <section className="notes">
        <h2>Tus apuntes</h2>
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} onBlur={() => props.onSave({ notes })} rows={4} placeholder="Lo que quieras recordar de esta sesión" />
      </section>
      <div className="row" style={{ marginTop: 16 }}>
        {progress?.done_at ? (
          <button className="secondary" onClick={() => props.onSave({ done_at: null })}>Marcar como no hecha</button>
        ) : (
          <button onClick={finish}>Marcar como hecha</button>
        )}
        {props.onNext && <button className="secondary" onClick={props.onNext.go}>{props.onNext.label}</button>}
      </div>
    </main>
  );
}

const PRACTICE_TAB: Record<Exclude<Practice["kind"], "none">, string> = {
  case: "Piloto alumno",
  aero: "Ingeniero aero",
  tunnel: "Túnel de viento",
  telemetry: "Telemetría",
  mech: "Ingeniero de mecánica",
  strategy: "Estrategia",
};

function PracticeBox({ practice, onGo }: { practice: Practice; onGo: GoTo }) {
  return (
    <div className="practice">
      <ol>
        {practice.steps.map((s, i) => <li key={i} dangerouslySetInnerHTML={{ __html: renderMd(s, true) }} />)}
      </ol>
      {practice.kind !== "none" && (
        <>
          <button onClick={() => (practice.kind === "case" ? onGo("student", practice.caseId) : onGo(practice.kind as Tab))}>
            Abrir {PRACTICE_TAB[practice.kind]}{practice.kind === "case" && practice.caseId ? ` · ${practice.caseId.replace("caso-", "Caso ")}` : ""}
          </button>
          {practice.kind !== "tunnel" && <p className="muted small">Necesita el laboratorio abierto (<code>npm run as:lab</code> en librecorsa-telemetry).</p>}
        </>
      )}
    </div>
  );
}

/** Preguntas sobre las gráficas de la práctica: número (con margen) u opción */
function Checks({ checks, onDone }: { checks: Check[]; onDone: (score: number) => void }) {
  const [state, setState] = useState<{ value: string; result: boolean | null; hint: boolean }[]>(() => checks.map(() => ({ value: "", result: null, hint: false })));
  const answered = state.filter((s) => s.result !== null).length;
  const score = state.filter((s) => s.result).length;
  useEffect(() => {
    if (checks.length && answered === checks.length) onDone(score);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answered]);
  if (!checks.length) return null;
  const set = (i: number, patch: Partial<(typeof state)[number]>) => setState((s) => s.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  return (
    <div className="checks">
      <h3>Preguntas sobre los datos</h3>
      <p className="muted small">Se contestan mirando las gráficas de la práctica. Los números valen con un margen.</p>
      {checks.map((c, i) => {
        const st = state[i];
        const check = () => c.kind === "number" && st.value !== "" && set(i, { result: Math.abs(Number(st.value.replace(",", ".")) - c.answer) <= c.tol });
        return (
          <div key={i} className="q">
            <p><strong>{i + 1}.</strong> <span dangerouslySetInnerHTML={{ __html: renderMd(c.q, true) }} /></p>
            {c.kind === "number" ? (
              <div className="row">
                <input
                  inputMode="decimal"
                  value={st.value}
                  disabled={st.result !== null}
                  onChange={(e) => set(i, { value: e.target.value })}
                  onKeyDown={(e) => e.key === "Enter" && check()}
                />
                <span className="muted">{c.unit}</span>
                <button disabled={st.value === "" || st.result !== null} onClick={check}>Comprobar</button>
                {c.hint && st.result === null && !st.hint && <button className="link" onClick={() => set(i, { hint: true })}>Pista</button>}
              </div>
            ) : (
              <>
                {c.options.map((o, k) => {
                  const show = st.result !== null;
                  const cls = show ? (k === c.answer ? "right" : Number(st.value) === k ? "wrong" : "") : "";
                  return (
                    <button key={k} className={`opt ${cls}`} disabled={show} onClick={() => set(i, { value: String(k), result: k === c.answer })}>
                      {o}
                    </button>
                  );
                })}
                {c.hint && st.result === null && !st.hint && <button className="link" onClick={() => set(i, { hint: true })}>Pista</button>}
              </>
            )}
            {st.hint && st.result === null && c.hint && <p className="muted small" dangerouslySetInnerHTML={{ __html: renderMd(c.hint, true) }} />}
            {st.result !== null && (
              <p className="why">
                {st.result ? "Correcto. " : c.kind === "number" ? `No: es ${String(c.answer).replace(".", ",")} ${c.unit} (vale ±${String(c.tol).replace(".", ",")}). ` : "No. "}
                <span dangerouslySetInnerHTML={{ __html: renderMd(c.why, true) }} />
              </p>
            )}
          </div>
        );
      })}
      {answered === checks.length && <p><strong>{score} de {checks.length}</strong> correctas.</p>}
    </div>
  );
}

function Quiz({ questions, onDone, passMark }: { questions: QuizQuestion[]; onDone: (score: number) => void; passMark?: number }) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const answered = answers.filter((a) => a !== null).length;
  const score = answers.filter((a, i) => a === questions[i].answer).length;
  useEffect(() => {
    if (questions.length && answered === questions.length) onDone(score);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answered]);
  return (
    <div className="quiz">
      {questions.map((q, i) => (
        <div key={i} className="q">
          <p><strong>{i + 1}.</strong> <span dangerouslySetInnerHTML={{ __html: renderMd(q.q, true) }} /></p>
          {q.options.map((o, k) => {
            const chosen = answers[i] === k;
            const show = answers[i] !== null;
            const cls = show ? (k === q.answer ? "right" : chosen ? "wrong" : "") : "";
            return (
              <button key={k} className={`opt ${cls}`} disabled={show} onClick={() => setAnswers((a) => a.map((x, j) => (j === i ? k : x)))}>
                <span dangerouslySetInnerHTML={{ __html: renderMd(o, true) }} />
              </button>
            );
          })}
          {answers[i] !== null && <p className="why">{answers[i] === q.answer ? "Correcto. " : "No. "}<span dangerouslySetInnerHTML={{ __html: renderMd(q.why, true) }} /></p>}
        </div>
      ))}
      {answered === questions.length && (
        <p>
          <strong>{score} de {questions.length}</strong> correctas.
          {passMark !== undefined && (score >= passMark ? " Aprobado." : ` Hacen falta ${passMark} para aprobar: repasa la semana y vuelve a intentarlo.`)}
        </p>
      )}
    </div>
  );
}

function CardDeck({ items, states, onRate }: { items: { id: string; card: Card }[]; states: Record<string, CardState>; onRate: (id: string, g: 0 | 3 | 4 | 5) => void }) {
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  if (!items.length) return <p className="muted">No hay tarjetas pendientes.</p>;
  if (i >= items.length) return <p className="msg solved">Repaso hecho. Volverán cuando toque.</p>;
  const { id, card } = items[i];
  const st = states[id];
  const rate = (g: 0 | 3 | 4 | 5) => {
    onRate(id, g);
    setFlipped(false);
    setI((x) => x + 1);
  };
  return (
    <div className="deck">
      <div className={`flashcard ${flipped ? "back" : ""}`} onClick={() => setFlipped(true)}>
        <small className="muted">{i + 1} / {items.length}{st ? ` · repasada ${st.reps} ${st.reps === 1 ? "vez" : "veces"}` : ""}</small>
        <div className="face" dangerouslySetInnerHTML={{ __html: renderMd(flipped ? card.back : card.front, true) }} />
        {!flipped && <small className="muted">Haz clic para ver la respuesta</small>}
      </div>
      {flipped && (
        <div className="row grades">
          <button className="secondary" onClick={() => rate(0)}>Otra vez</button>
          <button className="secondary" onClick={() => rate(3)}>Difícil</button>
          <button onClick={() => rate(4)}>Bien</button>
          <button className="secondary" onClick={() => rate(5)}>Fácil</button>
        </div>
      )}
    </div>
  );
}

function ReviewPage({ due, onRate, onBack }: { due: { id: string; card: Card }[]; onRate: (id: string, g: 0 | 3 | 4 | 5) => void; onBack: () => void }) {
  // La lista se congela al abrir: valorar una tarjeta no la quita de debajo
  const [items] = useState(due);
  return (
    <main className="card wide course lesson">
      <button className="link" onClick={onBack}>← Curso</button>
      <h1>Repaso de hoy</h1>
      <p className="muted">Las tarjetas que tocan hoy, de todas las sesiones que ya has hecho.</p>
      <CardDeck items={items} states={{}} onRate={onRate} />
    </main>
  );
}

function WeekTest(props: {
  week: number;
  title: string;
  questions: QuizQuestion[];
  progress: Progress | undefined;
  onSave: (patch: Partial<Progress>) => void;
  onBack: () => void;
  onNext: (() => void) | null;
}) {
  const [attempt, setAttempt] = useState(0);
  const pass = Math.ceil(props.questions.length * 0.7);
  return (
    <main className="card wide course lesson">
      <button className="link" onClick={props.onBack}>← Curso</button>
      <p className="muted small">Semana {props.week} · {props.title}</p>
      <h1>Test de la semana</h1>
      <p className="muted">
        {props.questions.length} preguntas de toda la semana. Se aprueba con {pass}. Sin apuntes: es para ver qué se te ha quedado.
        {props.progress?.quiz_total ? ` Tu último intento: ${props.progress.quiz_score}/${props.progress.quiz_total}.` : ""}
      </p>
      <Quiz
        key={attempt}
        questions={props.questions}
        passMark={pass}
        onDone={(score) => props.onSave({ quiz_score: score, quiz_total: props.questions.length, ...(score >= pass ? { done_at: new Date().toISOString() } : {}) })}
      />
      <div className="row" style={{ marginTop: 16 }}>
        <button className="secondary" onClick={() => setAttempt((a) => a + 1)}>Repetir el test</button>
        {props.onNext && <button onClick={props.onNext}>Empezar la semana siguiente →</button>}
      </div>
    </main>
  );
}
