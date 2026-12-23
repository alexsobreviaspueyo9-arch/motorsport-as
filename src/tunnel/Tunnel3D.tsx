import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GRID } from "./config";
import { makeSeeds, traceStreamlines, turbo, type Field } from "./streamlines";

export interface Scene3DInput {
  field: () => Field | null;
  shapes: () => { shapes: [number, number][][]; x0: number; y0: number; ground: boolean } | null;
  /** Escala de color: velocidad máxima de la leyenda (en unidades de malla) */
  vmax: number;
}

const SPAN = 2.4; // envergadura en cuerdas
const STATIONS = 7; // planos de líneas de corriente a lo largo de la envergadura

export default function Tunnel3D({ input }: { input: Scene3DInput }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const ch = GRID.chord;
    const W = GRID.nx / ch, H = GRID.ny / ch;
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
    renderer.setSize(el.clientWidth, el.clientWidth / 2);
    renderer.setClearColor(0xf6f7f9);
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 2, 0.1, 100);
    const controls = new OrbitControls(camera, renderer.domElement);
    // Vista inicial: tres cuartos desde delante, centrada en el alerón
    const wx = (GRID.nx * 0.22) / ch - W / 2 + 0.6;
    controls.target.set(wx + 0.8, 0, 0);
    camera.position.set(wx - 1.6, 1.3, 3.4);
    controls.enableDamping = true;
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8f99, 1.6));
    const sun = new THREE.DirectionalLight(0xffffff, 1.6);
    sun.position.set(3, 5, 4);
    scene.add(sun);

    // Caja del túnel (como el volumen transparente de un programa de CFD)
    const box = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(W, H, SPAN + 0.4)),
      new THREE.LineBasicMaterial({ color: 0xb8bcc4 })
    );
    scene.add(box);

    let wing: THREE.Group | null = null;
    let lines: THREE.LineSegments | null = null;
    let lastKey = "";
    const toWorld = (gx: number, gy: number) => [gx / ch - W / 2, H / 2 - gy / ch] as const;

    function buildWing() {
      const s = input.shapes();
      if (!s) return;
      const key = JSON.stringify([s.shapes.map((p) => p.length + p[0][0] + p[0][1]), s.x0, s.y0, s.ground]);
      if (key === lastKey) return;
      lastKey = key;
      const yMid = H / 2 - (s.y0 - ((Math.max(...s.shapes.flat().map((p) => p[1])) + Math.min(...s.shapes.flat().map((p) => p[1]))) / 2) * ch) / ch;
      controls.target.y = yMid;
      if (wing) scene.remove(wing);
      wing = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({ color: 0xc9ccd2, metalness: 0.35, roughness: 0.35 });
      const edge = new THREE.LineBasicMaterial({ color: 0x2b2f36 });
      for (const poly of s.shapes) {
        const shape = new THREE.Shape(poly.map(([x, y]) => new THREE.Vector2(...toWorld(s.x0 + x * ch, s.y0 - y * ch))));
        const geo = new THREE.ExtrudeGeometry(shape, { depth: SPAN, bevelEnabled: false });
        geo.translate(0, 0, -SPAN / 2);
        wing.add(new THREE.Mesh(geo, mat));
        wing.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), edge));
      }
      // Suelo móvil
      if (s.ground) {
        const g = new THREE.Mesh(new THREE.PlaneGeometry(W, SPAN + 0.4), new THREE.MeshStandardMaterial({ color: 0x9aa0aa, roughness: 0.9 }));
        g.rotation.x = -Math.PI / 2;
        g.position.y = -H / 2 + 0.002;
        wing.add(g);
      }
      scene.add(wing);
    }

    function buildLines() {
      const f = input.field();
      const s = input.shapes();
      if (!f || !s) return;
      const all = s.shapes.flat();
      const yc = s.y0 - ((Math.max(...all.map((p) => p[1])) + Math.min(...all.map((p) => p[1]))) / 2) * ch;
      const sl = traceStreamlines(f, makeSeeds(f.ny, yc, ch * 0.9, 26, 6), 1.2, 900);
      const pos: number[] = [], col: number[] = [];
      for (let st = 0; st < STATIONS; st++) {
        const z = -SPAN / 2 + 0.1 + ((SPAN - 0.2) * st) / (STATIONS - 1);
        for (const l of sl) {
          for (let i = 0; i + 2 < l.n; i += 2) {
            const [ax, ay] = toWorld(l.x[i], l.y[i]);
            const [bx, by] = toWorld(l.x[i + 2], l.y[i + 2]);
            pos.push(ax, ay, z, bx, by, z);
            const c = turbo(l.v[i] / input.vmax);
            col.push(c[0] / 255, c[1] / 255, c[2] / 255, c[0] / 255, c[1] / 255, c[2] / 255);
          }
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
      if (lines) {
        lines.geometry.dispose();
        lines.geometry = geo;
      } else {
        lines = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ vertexColors: true }));
        scene.add(lines);
      }
    }

    let frame = 0, raf = 0;
    const loop = () => {
      if (frame % 10 === 0) {
        buildWing();
        buildLines();
      }
      frame++;
      controls.update();
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };
    loop();
    const ro = new ResizeObserver(() => {
      renderer.setSize(el.clientWidth, el.clientWidth / 2);
      camera.aspect = 2;
      camera.updateProjectionMatrix();
    });
    ro.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, [input]);

  return <div ref={ref} className="tunnel3d" />;
}
