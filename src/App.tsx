import { useEffect, useState } from "react";
import type { Session as AuthSession } from "@supabase/supabase-js";
import { configError, supabase } from "./supabase";
import Login from "./Login";
import Sessions from "./Sessions";
import SessionView from "./SessionView";
import type { Session } from "./supabase";

export default function App() {
  const [auth, setAuth] = useState<AuthSession | null>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState<Session | null>(null);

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
        <strong>Motorsport AS</strong>
        {auth && (
          <span>
            {auth.user.email}
            <button className="link" onClick={() => supabase.auth.signOut()}>
              Salir
            </button>
          </span>
        )}
      </header>
      {!auth ? <Login /> : open ? <SessionView session={open} onBack={() => setOpen(null)} /> : <Sessions onOpen={setOpen} />}
    </>
  );
}
