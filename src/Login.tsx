import { useState, type FormEvent } from "react";
import { supabase } from "./supabase";
import { DEMO_URL } from "./lang";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent, mode: "in" | "up") {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const { error, data } =
      mode === "in"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin + import.meta.env.BASE_URL } });
    setBusy(false);
    if (error) setMsg(error.message);
    else if (mode === "up" && !data.session) setMsg("Cuenta creada. Confirma el email que te ha llegado y vuelve a entrar.");
  }

  async function forgot() {
    if (!email) return setMsg("Escribe tu email arriba y vuelve a pulsar.");
    setBusy(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + import.meta.env.BASE_URL });
    setBusy(false);
    setMsg(error ? error.message : "Te he enviado un email: abre el enlace y elige una contraseña nueva.");
  }

  return (
    <main className="card">
      <h1>Entrar</h1>
      <form onSubmit={(e) => submit(e, "in")}>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
        <input
          type="password"
          placeholder="Contraseña (mín. 6)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          autoComplete="current-password"
        />
        <button disabled={busy}>Entrar</button>
        <button type="button" className="secondary" disabled={busy} onClick={(e) => submit(e, "up")}>
          Crear cuenta
        </button>
      </form>
      <p>
        <button type="button" className="link" disabled={busy} onClick={forgot}>
          ¿Olvidaste la contraseña?
        </button>
      </p>
      {msg && <p className="msg">{msg}</p>}
      <p className="muted small" lang="en">
        Visiting? <a href={DEMO_URL}>See the demo in English</a>, no account needed.
      </p>
    </main>
  );
}

/** After opening the password-recovery email: the user is signed in and picks a new password */
export function NewPassword({ onDone }: { onDone: () => void }) {
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) setMsg(error.message);
    else onDone();
  }

  return (
    <main className="card">
      <h1>Contraseña nueva</h1>
      <form onSubmit={submit}>
        <input type="password" placeholder="Contraseña nueva (mín. 6)" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} autoComplete="new-password" />
        <button disabled={busy}>Guardar</button>
      </form>
      {msg && <p className="msg">{msg}</p>}
    </main>
  );
}
