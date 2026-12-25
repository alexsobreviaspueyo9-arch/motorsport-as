import { useEffect, useState } from "react";
import type { Session as AuthSession } from "@supabase/supabase-js";
import { configError, supabase } from "./supabase";
import Login, { NewPassword } from "./Login";
import Sessions from "./Sessions";
import SessionView from "./SessionView";
import Tunnel from "./tunnel/Tunnel";
import AeroEngineer from "./aero/AeroEngineer";
import MechEngineer from "./mech/MechEngineer";
import Strategy from "./strategy/Strategy";
import StudentDriver from "./student/StudentDriver";
import Course, { type Tab } from "./course/Course";
import type { Session } from "./supabase";
import { DEMO } from "./lang";

export default function App() {
  const [auth, setAuth] = useState<AuthSession | null>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState<Session | null>(null);
  const [tab, setTab] = useState<"course" | Tab>("course");
  const [caseId, setCaseId] = useState<string | undefined>(undefined);
  const [recovery, setRecovery] = useState(false);

  useEffect(() => {
    if (configError || DEMO) return;
    supabase.auth.getSession().then(({ data }) => {
      setAuth(data.session);
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((e, s) => {
      setAuth(s);
      // The "¿Olvidaste la contraseña?" email lands here signed in: ask for the new password first
      if (e === "PASSWORD_RECOVERY") setRecovery(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  if (DEMO) return <Demo />;
  if (configError) return <main className="card error">{configError}</main>;
  if (!ready) return <main className="card">Cargando…</main>;

  return (
    <>
      <header>
        <nav>
          <strong className="brand">MOTORSPORT<span>/</span>AS</strong>
          {auth && (
            <>
              <button className={`tab ${tab === "course" ? "on" : ""}`} onClick={() => setTab("course")}>Curso</button>
              <button className={`tab ${tab === "telemetry" ? "on" : ""}`} onClick={() => setTab("telemetry")}>Telemetría</button>
              <button className={`tab ${tab === "student" ? "on" : ""}`} onClick={() => { setCaseId(undefined); setTab("student"); }}>Piloto alumno</button>
              <button className={`tab ${tab === "tunnel" ? "on" : ""}`} onClick={() => setTab("tunnel")}>Túnel de viento</button>
              <button className={`tab ${tab === "aero" ? "on" : ""}`} onClick={() => setTab("aero")}>Ingeniero aero</button>
              <button className={`tab ${tab === "mech" ? "on" : ""}`} onClick={() => setTab("mech")}>Mecánica</button>
              <button className={`tab ${tab === "strategy" ? "on" : ""}`} onClick={() => setTab("strategy")}>Estrategia</button>
            </>
          )}
        </nav>
        {auth && (
          <span>
            {auth.user.email}
            <button className="link" onClick={() => supabase.auth.signOut()}>
              Salir
            </button>
          </span>
        )}
      </header>
      {auth && recovery ? <NewPassword onDone={() => setRecovery(false)} /> : !auth ? <Login /> : tab === "mech" ? <MechEngineer /> : tab === "strategy" ? <Strategy /> : tab === "tunnel" ? <Tunnel /> : tab === "aero" ? <AeroEngineer /> : tab === "student" ? <StudentDriver key={caseId ?? "list"} initialCaseId={caseId} /> : tab === "course" ? <Course onGo={(t, c) => { setCaseId(c); setOpen(null); setTab(t); }} /> : open ? <SessionView session={open} onBack={() => setOpen(null)} /> : <Sessions onOpen={setOpen} />}
    </>
  );
}

/** Public demo: the course in English and the wind tunnel, no login; progress stays in this browser */
function Demo() {
  const [tab, setTab] = useState<"course" | "tunnel">("course");
  return (
    <>
      <header>
        <nav>
          <strong className="brand">MOTORSPORT<span>/</span>AS</strong>
          <button className={`tab ${tab === "course" ? "on" : ""}`} onClick={() => setTab("course")}>Course</button>
          <button className={`tab ${tab === "tunnel" ? "on" : ""}`} onClick={() => setTab("tunnel")}>Wind tunnel</button>
        </nav>
        <span>
          <span className="demo-badge">Demo</span>
          <a className="link" href="https://github.com/alexsobreviaspueyo9-arch/motorsport-as" target="_blank" rel="noreferrer">GitHub</a>
        </span>
      </header>
      {tab === "course" && (
        <p className="demo-note">
          A self-built telemetry engineering course: 19 weeks of one-hour lessons with formulas, real data from a driving simulator,
          quizzes and spaced review. In the full version every practice runs on a local lab that drives the car headless (student
          driver, aero, mechanics and strategy). This public demo has the whole course and the in-browser wind tunnel; your progress is
          saved only in this browser.
        </p>
      )}
      {tab === "course" ? <Course onGo={(t) => t === "tunnel" && setTab("tunnel")} /> : <Tunnel />}
    </>
  );
}
