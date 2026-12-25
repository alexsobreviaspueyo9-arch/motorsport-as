import { useEffect, useRef, useState } from "react";

/**
 * Shown when the local lab (librecorsa-telemetry, npm run as:lab) doesn't answer. "Arrancar laboratorio" opens the
 * motorsportas://lab link, which starts it on this PC once scripts/as/windows/instalar-arranque.ps1 has registered
 * it, then waits for it to answer and calls retry.
 */
export default function LabDown({ url, retry }: { url: string; retry: () => void }) {
  const [waiting, setWaiting] = useState(false);
  const [gaveUp, setGaveUp] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => () => { if (timer.current) window.clearInterval(timer.current); }, []);

  function start() {
    setWaiting(true);
    setGaveUp(false);
    window.location.href = "motorsportas://lab";
    const t0 = Date.now();
    if (timer.current) window.clearInterval(timer.current);
    timer.current = window.setInterval(async () => {
      try {
        const r = await fetch(`${url}/api/health`);
        if (r.ok) {
          window.clearInterval(timer.current!);
          setWaiting(false);
          retry();
          return;
        }
      } catch {
        // still starting
      }
      if (Date.now() - t0 > 90_000) {
        window.clearInterval(timer.current!);
        setWaiting(false);
        setGaveUp(true);
      }
    }, 2000);
  }

  return (
    <div className="msg error">
      <p>El laboratorio de tu PC no está en marcha ({url}).</p>
      <p>
        <button className="slant" onClick={start} disabled={waiting}>
          {waiting ? "Arrancando… (tarda unos segundos)" : "Arrancar laboratorio"}
        </button>{" "}
        <button className="secondary" onClick={retry}>Reintentar</button>
      </p>
      {gaveUp && <p>No ha arrancado. ¿Has registrado el arranque en este PC?</p>}
      <details>
        <summary>Si el botón no hace nada</summary>
        <p>
          Registra el arranque una vez, en PowerShell dentro de <code>librecorsa-telemetry</code>:
        </p>
        <pre>powershell -ExecutionPolicy Bypass -File scripts\as\windows\instalar-arranque.ps1</pre>
        <p>O arráncalo a mano en una terminal, en la misma carpeta:</p>
        <pre>npm run as:lab</pre>
      </details>
    </div>
  );
}
