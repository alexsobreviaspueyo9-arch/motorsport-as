import { useEffect, useMemo, useRef, useState } from "react";
import uPlot from "uplot";
import "uplot/dist/uPlot.min.css";
import { align, biggestLosses } from "./analysis";
import { formatLapTime, type LapMessage } from "./lap";

// Paleta validada (skill dataviz, modo oscuro): A = azul, B = naranja; mapa = rampa azul secuencial
const COLOR_A = "#338ced";
const COLOR_B = "#e76624";
const RAMP = ["#0f4a96", "#1757ac", "#1b64be", "#2370cd", "#257de0", "#338ced", "#519ced", "#6aabf1", "#84b9f3", "#9dc8f7", "#b6d5f8", "#cce3fd"];
const AXIS = { stroke: "#9a9ca5", grid: { stroke: "#2a2d35", width: 1 }, ticks: { stroke: "#2a2d35", width: 1 } };
const SYNC = "motorsportas-viewer";

const CHARTS: { key: string; label: string; unit: string; height: number; range?: [number, number]; scale?: number; stepped?: boolean }[] = [
  { key: "speed", label: "Velocidad", unit: "km/h", height: 180 },
  { key: "throttle", label: "Acelerador", unit: "%", height: 110, range: [0, 100], scale: 100 },
  { key: "brake", label: "Freno", unit: "%", height: 110, range: [0, 100], scale: 100 },
  { key: "gear", label: "Marcha", unit: "", height: 100, stepped: true },
  { key: "steer", label: "Volante", unit: "% (+ = derecha)", height: 120, scale: 100 },
  { key: "ax", label: "Aceleración longitudinal", unit: "g (− = frenando)", height: 120 },
  { key: "ay", label: "Aceleración lateral", unit: "g (+ = derecha)", height: 120 },
];

export interface ViewerLap {
  label: string;
  lap: LapMessage;
}

export default function Viewer({ a, b }: { a: ViewerLap; b: ViewerLap | null }) {
  // Solo los canales que traen todas las vueltas (las antiguas pueden no tener alguno)
  const charts = useMemo(() => CHARTS.filter((c) => [a, b].every((l) => !l || Array.isArray(l.lap.channels[c.key]))), [a, b]);
  const data = useMemo(() => align(b ? [a.lap, b.lap] : [a.lap], charts.map((c) => c.key)), [a, b, charts]);
  // Series memoizadas: si se recrean en cada render, las gráficas se reconstruyen al mover el ratón
  const chartSeries = useMemo(
    () =>
      charts.map((c) =>
        data.laps.map((l, k) => ({
          values: c.scale ? l[c.key].map((v) => v * c.scale!) : l[c.key],
          color: k === 0 ? COLOR_A : COLOR_B,
          label: k === 0 ? "A" : "B",
        }))
      ),
    [data, charts]
  );
  const deltaSeries = useMemo(() => (data.delta ? [{ values: data.delta, color: COLOR_B, label: "Delta" }] : null), [data]);
  const losses = useMemo(() => (data.delta ? biggestLosses(data.dist, data.delta) : []), [data]);
  const [cursorIdx, setCursorIdx] = useState<number | null>(null);
  const [highlight, setHighlight] = useState<[number, number] | null>(null);

  const final = data.delta ? data.delta[data.delta.length - 1] : null;

  return (
    <section className="viewer">
      <div className="legend">
        <span>
          <i style={{ background: COLOR_A }} /> A · {a.label} · {formatLapTime(a.lap.meta.lapTimeMs)}
        </span>
        {b && (
          <span>
            <i style={{ background: COLOR_B }} /> B · {b.label} · {formatLapTime(b.lap.meta.lapTimeMs)}
          </span>
        )}
      </div>

      {data.delta && final !== null && (
        <div className="summary">
          <p>
            B {final >= 0 ? "pierde" : "gana"} <strong>{Math.abs(final).toFixed(3)} s</strong> frente a A en la vuelta.
          </p>
          {losses.length > 0 && (
            <>
              <p className="muted">Donde B pierde más tiempo (tramos de 200 m). Pasa el ratón para verlo en el mapa:</p>
              <ol>
                {losses.map((l) => (
                  <li key={l.fromM} onMouseEnter={() => setHighlight([l.fromM, l.toM])} onMouseLeave={() => setHighlight(null)}>
                    {Math.round(l.fromM)}–{Math.round(l.toM)} m: <strong>+{l.seconds.toFixed(3)} s</strong>
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      )}

      <div className="viewer-grid">
        <div className="charts">
          {data.delta && (
            <Chart
              title="Delta B − A"
              unit="s (+ = B pierde)"
              dist={data.dist}
              series={deltaSeries!}
              height={140}
              zeroLine
              onCursor={setCursorIdx}
            />
          )}
          {charts.map((c, ci) => (
            <Chart
              key={c.key}
              title={c.label}
              unit={c.unit}
              dist={data.dist}
              height={c.height}
              range={c.range}
              stepped={c.stepped}
              series={chartSeries[ci]}
              onCursor={setCursorIdx}
            />
          ))}
        </div>
        <TrackMap x={data.laps[0].x} z={data.laps[0].z} speed={data.laps[0].speed} dist={data.dist} cursorIdx={cursorIdx} highlight={highlight} />
      </div>
    </section>
  );
}

function Chart(props: {
  title: string;
  unit: string;
  dist: number[];
  series: { values: number[]; color: string; label: string }[];
  height: number;
  range?: [number, number];
  stepped?: boolean;
  zeroLine?: boolean;
  onCursor: (idx: number | null) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { title, unit, dist, series, height, range, stepped, zeroLine, onCursor } = props;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const opts: uPlot.Options = {
      width: el.clientWidth,
      height,
      cursor: { sync: { key: SYNC, setSeries: false }, drag: { x: true, y: false } },
      legend: { show: true, live: true },
      scales: { x: { time: false }, y: range ? { range } : {} },
      axes: [
        { ...AXIS, values: (_u, vals) => vals.map((v) => `${Math.round(v)} m`), size: 28 },
        { ...AXIS, size: 52 },
      ],
      series: [
        { label: "Distancia", value: (_u, v) => (v == null ? "—" : `${Math.round(v)} m`) },
        ...series.map((s) => ({
          label: s.label,
          stroke: s.color,
          width: 2,
          paths: stepped ? uPlot.paths.stepped!({ align: 1 }) : undefined,
          value: (_u: uPlot, v: number | null) => (v == null ? "—" : v.toFixed(zeroLine ? 3 : 1)),
        })),
      ],
      hooks: {
        setCursor: [(u) => onCursor(u.cursor.idx ?? null)],
        ...(zeroLine
          ? {
              draw: [
                (u: uPlot) => {
                  const y = u.valToPos(0, "y", true);
                  const ctx = u.ctx;
                  ctx.save();
                  ctx.strokeStyle = "#6b6e78";
                  ctx.lineWidth = 1;
                  ctx.beginPath();
                  ctx.moveTo(u.bbox.left, y);
                  ctx.lineTo(u.bbox.left + u.bbox.width, y);
                  ctx.stroke();
                  ctx.restore();
                },
              ],
            }
          : {}),
      },
    };
    const plot = new uPlot(opts, [dist, ...series.map((s) => s.values)], el);
    const ro = new ResizeObserver(() => plot.setSize({ width: el.clientWidth, height }));
    ro.observe(el);
    return () => {
      ro.disconnect();
      plot.destroy();
    };
  }, [dist, series]);

  return (
    <div className="chart">
      <div className="chart-title">
        {title} <span className="muted">{unit}</span>
      </div>
      <div ref={ref} />
    </div>
  );
}

function TrackMap({
  x,
  z,
  speed,
  dist,
  cursorIdx,
  highlight,
}: {
  x: number[];
  z: number[];
  speed: number[];
  dist: number[];
  cursorIdx: number | null;
  highlight: [number, number] | null;
}) {
  const geo = useMemo(() => {
    const minX = Math.min(...x), maxX = Math.max(...x), minZ = Math.min(...z), maxZ = Math.max(...z);
    const size = 300, pad = 10;
    const k = (size - 2 * pad) / Math.max(maxX - minX, maxZ - minZ);
    const w = (maxX - minX) * k + 2 * pad, h = (maxZ - minZ) * k + 2 * pad;
    const px = (i: number) => (x[i] - minX) * k + pad;
    const pz = (i: number) => (z[i] - minZ) * k + pad;
    const vMin = Math.min(...speed), vMax = Math.max(...speed);
    // Tramos de ~10 puntos, cada uno con el color de su velocidad media
    const segs: { d: string; color: string }[] = [];
    const n = 10;
    for (let i = 0; i < x.length - 1; i += n) {
      const j = Math.min(i + n, x.length - 1);
      let d = `M${px(i).toFixed(1)},${pz(i).toFixed(1)}`;
      let sum = 0;
      for (let q = i + 1; q <= j; q++) {
        d += `L${px(q).toFixed(1)},${pz(q).toFixed(1)}`;
        sum += speed[q];
      }
      const t = (sum / (j - i) - vMin) / (vMax - vMin || 1);
      segs.push({ d, color: RAMP[Math.min(RAMP.length - 1, Math.floor(t * RAMP.length))] });
    }
    return { w, h, px, pz, segs, vMin, vMax };
  }, [x, z, speed]);

  const hl = useMemo(() => {
    if (!highlight) return null;
    let d = "";
    dist.forEach((m, i) => {
      if (m >= highlight[0] && m <= highlight[1]) d += `${d ? "L" : "M"}${geo.px(i).toFixed(1)},${geo.pz(i).toFixed(1)}`;
    });
    return d;
  }, [highlight, dist, geo]);

  return (
    <div className="map">
      <div className="chart-title">
        Mapa de A <span className="muted">color = velocidad</span>
      </div>
      <svg viewBox={`0 0 ${geo.w} ${geo.h}`} role="img" aria-label="Mapa del circuito coloreado por velocidad">
        {geo.segs.map((s, i) => (
          <path key={i} d={s.d} stroke={s.color} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        ))}
        {hl && <path d={hl} stroke={COLOR_B} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.85} />}
        {cursorIdx != null && cursorIdx < x.length && (
          <circle cx={geo.px(cursorIdx)} cy={geo.pz(cursorIdx)} r={6} fill="#fff" stroke="#1a1d24" strokeWidth={2} />
        )}
        <circle cx={geo.px(0)} cy={geo.pz(0)} r={4} fill="#e8e8ea" />
      </svg>
      <div className="ramp">
        <span>{Math.round(geo.vMin)} km/h</span>
        <div style={{ background: `linear-gradient(to right, ${RAMP.join(",")})` }} />
        <span>{Math.round(geo.vMax)} km/h</span>
      </div>
      <p className="muted small">El punto blanco sigue al ratón en las gráficas; el pequeño marca la línea de meta.</p>
    </div>
  );
}
