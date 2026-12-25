import { useState, type FormEvent } from "react";
import { supabase } from "./supabase";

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
      {msg && <p className="msg">{msg}</p>}
    </main>
  );
}
