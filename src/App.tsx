import { useEffect, useState } from "react";
import type { Session as AuthSession } from "@supabase/supabase-js";
import { configError, supabase } from "./supabase";
import Login from "./Login";
import Sessions from "./Sessions";
import SessionView from "./SessionView";
import Tunnel from "./tunnel/Tunnel";
import AeroEngineer from "./aero/AeroEngineer";
import StudentDriver from "./student/StudentDriver";
import type { Session } from "./supabase";

export default function App() {
  const [auth, setAuth] = useState<AuthSession | null>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState<Session | null>(null);
  const [tab, setTab] = useState<"telemetry" | "student" | "tunnel" | "aero">("telemetry");

  useEffect(() => {
    if (configError) return;
    supabase.auth.getSession().then(({ data }) => {
      setAuth(data.session);
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setAuth(s));
    return () => data.subscription.unsubscribe();
  }, []);

  if (configError) return <main className="card error">{configError}</main>;
  if (!ready) return <main className="card">Cargando…</main>;

  return (
    <>
      <header>
        <nav>
          <strong>Motorsport AS</strong>
          {auth && (
            <>
              <button className={`tab ${tab === "telemetry" ? "on" : ""}`} onClick={() => setTab("telemetry")}>Telemetría</button>
              <button className={`tab ${tab === "student" ? "on" : ""}`} onClick={() => setTab("student")}>Piloto alumno</button>
              <button className={`tab ${tab === "tunnel" ? "on" : ""}`} onClick={() => setTab("tunnel")}>Túnel de viento</button>
              <button className={`tab ${tab === "aero" ? "on" : ""}`} onClick={() => setTab("aero")}>Ingeniero aero</button>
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
      {!auth ? <Login /> : tab === "tunnel" ? <Tunnel /> : tab === "aero" ? <AeroEngineer /> : tab === "student" ? <StudentDriver /> : open ? <SessionView session={open} onBack={() => setOpen(null)} /> : <Sessions onOpen={setOpen} />}
    </>
  );
}
