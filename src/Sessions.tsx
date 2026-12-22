import { useEffect, useState, type FormEvent } from "react";
import { supabase, type Session } from "./supabase";

export default function Sessions({ onOpen }: { onOpen: (s: Session) => void }) {
  const [items, setItems] = useState<Session[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [title, setTitle] = useState("");

  async function load() {
    const { data, error } = await supabase
      .from("sessions")
      .select("id, title, track, car, created_at")
      .order("created_at", { ascending: false });
    if (error) setError(error.message);
    else setItems(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function create(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    const { error } = await supabase.from("sessions").insert({ title: title.trim() });
    if (error) return setError(error.message);
    setTitle("");
    load();
  }

  return (
    <main className="card wide">
      <h1>Sesiones</h1>
      <form className="row" onSubmit={create}>
        <input placeholder="Nueva sesión, p. ej. «Caso 1: frenada»" value={title} onChange={(e) => setTitle(e.target.value)} />
        <button>Crear</button>
      </form>
      {error && <p className="msg error">{error}</p>}
      {items === null && !error && <p>Cargando…</p>}
      {items?.length === 0 && <p className="empty">Aún no hay sesiones.</p>}
      <ul>
        {items?.map((s) => (
          <li key={s.id} className="clickable" onClick={() => onOpen(s)}>
            <span>{s.title}</span>
            <small>{new Date(s.created_at).toLocaleString("es-ES")}</small>
          </li>
        ))}
      </ul>
    </main>
  );
}
