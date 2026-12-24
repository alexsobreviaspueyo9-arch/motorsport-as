import { useCallback, useEffect, useMemo, useState } from "react";
import { marked } from "marked";
import { supabase } from "../supabase";
import { LESSONS, SYLLABUS, sessionDate, sessionId } from "./syllabus";
import type { Lesson, Practice } from "./types";

export type GoTo = (tab: "student" | "aero" | "tunnel" | "telemetry", caseId?: string) => void;

interface Progress {
  session_id: string;
  done_at: string | null;
  quiz_score: number | null;
  quiz_total: number | null;
  notes: string | null;
}

const fmtDate = (d: Date) => d.toLocaleDateString("es-ES", { weekday: "short", day: "numeric", month: "short" });

export default function Course({ onGo }: { onGo: GoTo }) {
  const [progress, setProgress] = useState<Record<string, Progress>>({});
  const [tableMissing, setTableMissing] = useState(false);
  // La sesión abierta sobrevive a ir a la práctica y volver
  const [open, setOpenState] = useState<string | null>(() => sessionStorage.getItem("course-open"));
  const setOpen = (id: string | null) => {
    if (id) sessionStorage.setItem("course-open", id);
    else sessionStorage.removeItem("course-open");
    setOpenState(id);
    window.scrollTo(0, 0);
  };

  const load = useCallback(async () => {
    const { data, error } = await supabase.from("course_progress").select("session_id, done_at, quiz_score, quiz_total, notes");
    if (error) {
      setTableMissing(true);
      return;
    }
    setTableMissing(false);
    setProgress(Object.fromEntries((data ?? []).map((p) => [p.session_id, p as Progress])));
  }, []);
  useEffect(() => {
    load();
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

  const all = useMemo(() => SYLLABUS.flatMap((w) => w.sessions.map((_, i) => sessionId(w.n, i + 1))), []);
  const doneCount = all.filter((id) => progress[id]?.done_at).length;
  const next = all.find((id) => !progress[id]?.done_at) ?? null;

  if (open) {
    const [w, s] = open.replace("w", "").split("-s").map(Number);
    const week = SYLLABUS.find((x) => x.n === w)!;
    const idx = all.indexOf(open);
    return (
      <SessionPage
        key={open}
        id={open}
        week={week.n}
        weekTitle={week.title}
        index={s}
        title={week.sessions[s - 1]}
        lesson={LESSONS[open]}
        progress={progress[open]}
        onSave={(patch) => save(open, patch)}
        onBack={() => setOpen(null)}
        onNext={idx + 1 < all.length ? () => setOpen(all[idx + 1]) : null}
        onGo={onGo}
      />
    );
  }

  return (
    <main className="card wide course">
      <h1>Curso de ingeniería de pista</h1>
      <p className="muted">
        15 semanas, 5 sesiones por semana (de lunes a viernes, unos 45 minutos cada una). Cada sesión tiene una explicación, una práctica en el
        laboratorio y un mini test. Las fechas son orientativas: ve a tu ritmo.
      </p>
      {tableMissing && (
        <p className="msg error">
          Falta la tabla del progreso en Supabase. Pega el archivo <code>supabase/003_course_progress.sql</code> en Supabase → SQL Editor → Run.
          Mientras tanto puedes leer las lecciones, pero no se guardará lo que hagas.
        </p>
      )}
      <div className="course-progress">
        <div className="bar"><div style={{ width: `${(doneCount / all.length) * 100}%` }} /></div>
        <span>{doneCount} de {all.length} sesiones hechas</span>
        {next && <button onClick={() => setOpen(next)}>{doneCount ? "Seguir" : "Empezar"}: {labelOf(next)}</button>}
      </div>

      {SYLLABUS.map((w) => {
        const ids = w.sessions.map((_, i) => sessionId(w.n, i + 1));
        const done = ids.filter((id) => progress[id]?.done_at).length;
        return (
          <section key={w.n} className="week">
            <h2>
              Semana {w.n} · {w.title} <small className="muted">{done}/5</small>
            </h2>
            <p className="muted small">{w.goal}</p>
            <ol className="sessions">
              {w.sessions.map((title, i) => {
                const id = ids[i];
                const p = progress[id];
                const written = !!LESSONS[id];
                return (
                  <li key={id} className={`clickable ${p?.done_at ? "done" : ""}`} onClick={() => setOpen(id)}>
                    <span className="tick">{p?.done_at ? "✓" : i + 1}</span>
                    <span className="t">{title}{!written && <small className="muted"> · por escribir</small>}</span>
                    <small className="muted">{fmtDate(sessionDate(w.n, i + 1))}</small>
                    {p?.quiz_total ? <small className="muted">test {p.quiz_score}/{p.quiz_total}</small> : <small />}
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </main>
  );
}

function labelOf(id: string) {
  const [w, s] = id.replace("w", "").split("-s").map(Number);
  return `semana ${w}, sesión ${s}`;
}

function SessionPage(props: {
  id: string;
  week: number;
  weekTitle: string;
  index: number;
  title: string;
  lesson: Lesson | undefined;
  progress: Progress | undefined;
  onSave: (patch: Partial<Progress>) => void;
  onBack: () => void;
  onNext: (() => void) | null;
  onGo: GoTo;
}) {
  const { lesson, progress } = props;
  const html = useMemo(() => (lesson ? (marked.parse(lesson.body, { async: false }) as string) : ""), [lesson]);
  const [answers, setAnswers] = useState<(number | null)[]>(() => lesson?.quiz.map(() => null) ?? []);
  const [notes, setNotes] = useState(progress?.notes ?? "");
  const answered = answers.filter((a) => a !== null).length;
  const score = lesson ? answers.filter((a, i) => a === lesson.quiz[i].answer).length : 0;

  useEffect(() => {
    if (lesson && answered === lesson.quiz.length && lesson.quiz.length > 0) props.onSave({ quiz_score: score, quiz_total: lesson.quiz.length });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answered]);

  return (
    <main className="card wide course lesson">
      <button className="link" onClick={props.onBack}>← Curso</button>
      <p className="muted small">Semana {props.week} · {props.weekTitle} · Sesión {props.index} · {fmtDate(sessionDate(props.week, props.index))}</p>
      <h1>{props.title}</h1>
      {!lesson ? (
        <p className="empty">Esta lección aún no está escrita.</p>
      ) : (
        <>
          <p className="muted small">Unos {lesson.minutes} minutos.</p>
          <article className="prose" dangerouslySetInnerHTML={{ __html: html }} />
          <PracticeBox practice={lesson.practice} onGo={props.onGo} />
          {lesson.quiz.length > 0 && (
            <section className="quiz">
              <h2>Mini test</h2>
              {lesson.quiz.map((q, i) => (
                <div key={i} className="q">
                  <p><strong>{i + 1}.</strong> {q.q}</p>
                  {q.options.map((o, k) => {
                    const chosen = answers[i] === k;
                    const show = answers[i] !== null;
                    const cls = show ? (k === q.answer ? "right" : chosen ? "wrong" : "") : "";
                    return (
                      <button key={k} className={`opt ${cls}`} disabled={show} onClick={() => setAnswers((a) => a.map((x, j) => (j === i ? k : x)))}>
                        {o}
                      </button>
                    );
                  })}
                  {answers[i] !== null && <p className="why">{answers[i] === q.answer ? "Correcto. " : "No. "}{q.why}</p>}
                </div>
              ))}
              {answered === lesson.quiz.length && <p><strong>{score} de {lesson.quiz.length}</strong> correctas.</p>}
            </section>
          )}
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
          <button onClick={() => props.onSave({ done_at: new Date().toISOString(), notes })}>Marcar como hecha</button>
        )}
        {props.onNext && <button className="secondary" onClick={props.onNext}>Siguiente sesión →</button>}
      </div>
    </main>
  );
}

const PRACTICE_TAB: Record<Exclude<Practice["kind"], "none">, string> = {
  case: "Piloto alumno",
  aero: "Ingeniero aero",
  tunnel: "Túnel de viento",
  telemetry: "Telemetría",
};

function PracticeBox({ practice, onGo }: { practice: Practice; onGo: GoTo }) {
  if (!practice.steps.length) return null;
  return (
    <section className="practice">
      <h2>Práctica{practice.kind !== "none" ? ` · ${practice.label}` : ""}</h2>
      <ol>
        {practice.steps.map((s, i) => <li key={i} dangerouslySetInnerHTML={{ __html: marked.parseInline(s, { async: false }) as string }} />)}
      </ol>
      {practice.kind !== "none" && (
        <button onClick={() => (practice.kind === "case" ? onGo("student", practice.caseId) : onGo(practice.kind))}>
          Abrir {PRACTICE_TAB[practice.kind]}
        </button>
      )}
      {practice.kind !== "none" && <p className="muted small">Necesita el laboratorio abierto (<code>npm run as:lab</code> en librecorsa-telemetry), salvo el túnel de viento.</p>}
    </section>
  );
}
