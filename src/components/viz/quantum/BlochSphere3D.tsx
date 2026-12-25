import { useCallback, useRef, useState } from "react";
import type { Group } from "three";
import { cn } from "@/lib/utils";
import Scene3DCanvas, { type Scene3DLabel, type Three } from "@/components/viz/Scene3DCanvas";
import VizFrame from "@/components/viz/VizFrame";
import {
  applyGate,
  BLOCH_GATES,
  BLOCH_PRESETS,
  probabilityAlong,
  rotate,
  type BlochVec,
  type GateKey,
} from "./bloch-math";

const ARROW = 0xe11d48;
const FAINT = 0x94a3b8;
const SURFACE = 0x64748b;
const AXIS = 0x2563eb;
const SPIN_SECONDS = 0.8;

interface Move {
  /** 이번 동작 전의 상태 */
  from: BlochVec;
  gate: GateKey | null;
  /** 동작이 끝난 뒤의 상태 */
  to: BlochVec;
  /** 다시 그리기 열쇠 */
  id: number;
}

interface BlochSphere3DProps {
  eyebrow?: string;
  title: string;
  description: string;
  note: string;
  presets: readonly string[];
  gates: readonly GateKey[];
  initial: string;
  ariaLabel: string;
}

const chip = (selected: boolean) =>
  cn(
    "min-h-9 min-w-9 rounded-md border px-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary",
    selected ? "border-primary bg-primary/10 text-primary" : "border-border/70 text-muted-foreground hover:text-foreground",
  );

/** Bloch (x, y, z) → three.js (X=y, Y=z, Z=x). 북극이 위, 앞(+x)이 화면 쪽, 옆(+y)이 오른쪽. */
const toScene = (v: BlochVec): [number, number, number] => [v[1], v[2], v[0]];

function circle(THREE: Three, plane: "equator" | "front" | "side") {
  const points = Array.from({ length: 65 }, (_, index) => {
    const t = (index / 64) * Math.PI * 2;
    const c = Math.cos(t);
    const s = Math.sin(t);
    if (plane === "equator") return new THREE.Vector3(c, 0, s);
    if (plane === "front") return new THREE.Vector3(0, c, s);
    return new THREE.Vector3(c, s, 0);
  });
  return new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), new THREE.LineBasicMaterial({ color: SURFACE, transparent: true, opacity: 0.55 }));
}

function segment(THREE: Three, a: readonly [number, number, number], b: readonly [number, number, number], color: number, opacity = 1) {
  return new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(...a), new THREE.Vector3(...b)]),
    new THREE.LineBasicMaterial({ color, transparent: opacity < 1, opacity }),
  );
}

function buildScene(THREE: Three, root: Group, move: Move, reduceMotion: boolean) {
  root.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(1, 28, 18),
      new THREE.MeshBasicMaterial({ color: SURFACE, transparent: true, opacity: 0.07, depthWrite: false }),
    ),
  );
  (["equator", "front", "side"] as const).forEach((plane) => root.add(circle(THREE, plane)));
  root.add(segment(THREE, [0, -1.28, 0], [0, 1.28, 0], FAINT));
  root.add(segment(THREE, [0, 0, -1.28], [0, 0, 1.28], FAINT));
  root.add(segment(THREE, [-1.28, 0, 0], [1.28, 0, 0], FAINT));

  const gate = move.gate ? BLOCH_GATES[move.gate] : null;
  if (gate) {
    const a = toScene(gate.axis);
    root.add(segment(THREE, [-a[0] * 1.35, -a[1] * 1.35, -a[2] * 1.35], [a[0] * 1.35, a[1] * 1.35, a[2] * 1.35], AXIS));
  }

  const shaft = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 1, 0)]),
    new THREE.LineBasicMaterial({ color: ARROW }),
  );
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.22, 14), new THREE.MeshBasicMaterial({ color: ARROW }));
  const drop = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 1, 0)]),
    new THREE.LineDashedMaterial({ color: ARROW, dashSize: 0.05, gapSize: 0.05, transparent: true, opacity: 0.6 }),
  );
  root.add(shaft, head, drop);

  const place = (v: BlochVec) => {
    const [px, py, pz] = toScene(v);
    const tip = new THREE.Vector3(px, py, pz);
    shaft.geometry.setFromPoints([new THREE.Vector3(), tip]);
    const direction = tip.clone().normalize();
    head.position.copy(tip.clone().multiplyScalar(0.98));
    head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction);
    // 끝점에서 적도면까지 내린 점선: 높이가 북극 쪽 결과의 확률을 정한다.
    drop.geometry.setFromPoints([tip, new THREE.Vector3(px, 0, pz)]);
    drop.computeLineDistances();
  };

  if (!gate || reduceMotion) {
    place(move.to);
    return {};
  }
  place(move.from);
  let startedAt: number | null = null;
  let finished = false;
  return {
    tick: (seconds: number) => {
      if (finished) return;
      if (startedAt === null) startedAt = seconds;
      const progress = Math.min(1, (seconds - startedAt) / SPIN_SECONDS);
      finished = progress >= 1;
      const eased = progress * progress * (3 - 2 * progress);
      place(rotate(move.from, gate.axis, gate.angle * eased));
    },
  };
}

/** WebGL을 쓸 수 없을 때: 앞(+x)에서 본 평면 그림. 오른쪽이 옆(+y), 위가 북극, 앞쪽 상태는 속이 찬 점입니다. */
function Fallback({ vec }: { vec: BlochVec }) {
  const R = 70;
  const px = vec[1] * R;
  const py = -vec[2] * R;
  return (
    <svg viewBox="-100 -100 200 200" className="mx-auto h-full" role="img" aria-label="블로흐 구를 정면에서 본 그림">
      <circle r={R} fill="none" className="stroke-muted-foreground" strokeWidth={1} />
      <ellipse rx={R} ry={R * 0.3} fill="none" className="stroke-muted-foreground" strokeWidth={1} strokeDasharray="3 3" />
      <line x1={0} y1={-R - 12} x2={0} y2={R + 12} className="stroke-border" strokeWidth={1} />
      <line x1={0} y1={0} x2={px} y2={py} stroke="#e11d48" strokeWidth={1.25} />
      <circle cx={px} cy={py} r={4} fill={vec[0] >= 0 ? "#e11d48" : "none"} stroke="#e11d48" strokeWidth={1.25} />
      <text x={0} y={-R - 16} textAnchor="middle" fontSize={11} className="fill-foreground">북극 0</text>
      <text x={0} y={R + 24} textAnchor="middle" fontSize={11} className="fill-foreground">남극 1</text>
    </svg>
  );
}

const fmt = (value: number) => `${Math.round(value * 100)}%`;

/**
 * 블로흐 구 위의 점을 직접 돌려 보는 3D 그림입니다. 상태를 고르고 게이트를 걸면 구가 그 축 둘레로 도는 모습이 보입니다.
 * 붉은 화살표가 상태, 파란 선이 방금 쓴 게이트의 회전축, 점선이 끝점에서 적도면까지의 높이입니다.
 */
export default function BlochSphere3D({ eyebrow = "3D · 블로흐 구", title, description, note, presets, gates, initial, ariaLabel }: BlochSphere3DProps) {
  const counter = useRef(0);
  const [move, setMove] = useState<Move>(() => ({ from: BLOCH_PRESETS[initial].vec, to: BLOCH_PRESETS[initial].vec, gate: null, id: 0 }));
  const [caption, setCaption] = useState(BLOCH_PRESETS[initial].label);
  const reduceMotion = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;

  const build = useCallback((THREE: Three, root: Group) => buildScene(THREE, root, move, reduceMotion), [move, reduceMotion]);

  const pickPreset = (key: string) => {
    counter.current += 1;
    const vec = BLOCH_PRESETS[key].vec;
    setMove({ from: vec, to: vec, gate: null, id: counter.current });
    setCaption(BLOCH_PRESETS[key].label);
  };
  const applyKey = (key: GateKey) => {
    counter.current += 1;
    setMove((current) => ({ from: current.to, to: applyGate(current.to, BLOCH_GATES[key]), gate: key, id: counter.current }));
    setCaption(BLOCH_GATES[key].note);
  };

  const labels: readonly Scene3DLabel[] = [
    { text: "북극 · 0", at: [0, 1.38, 0] },
    { text: "남극 · 1", at: [0, -1.38, 0] },
    { text: "앞", at: [0, 0, 1.38] },
    { text: "뒤", at: [0, 0, -1.38] },
    { text: "옆", at: [1.4, 0, 0] },
  ];
  const v = move.to;

  return (
    <VizFrame eyebrow={eyebrow} title={title} description={description} note={note}>
      <div role="group" aria-label={ariaLabel} className="min-w-0">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">상태</span>
          {presets.map((key) => (
            <button key={key} type="button" onClick={() => pickPreset(key)} className={chip(false)}>
              {BLOCH_PRESETS[key].label}
            </button>
          ))}
        </div>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">게이트</span>
          {gates.map((key) => (
            <button key={key} type="button" onClick={() => applyKey(key)} className={chip(move.gate === key)} aria-pressed={move.gate === key}>
              {BLOCH_GATES[key].label}
            </button>
          ))}
        </div>
        <Scene3DCanvas
          build={build}
          sceneKey={move.id}
          labels={labels}
          ariaLabel={ariaLabel}
          reducedMotion={reduceMotion}
          fallback={<Fallback vec={v} />}
          distance={5.3}
          className="h-[270px] sm:h-[340px]"
        />
        <div className="mt-3 min-h-[8.5rem] border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground sm:min-h-[6rem]">
          <p>{caption}</p>
          <p className="font-mono">
            북남 축으로 재면 0이 {fmt(probabilityAlong(v, "z"))}, 앞뒤 축으로 재면 앞쪽이 {fmt(probabilityAlong(v, "x"))}, 옆 축으로 재면 오른쪽이 {fmt(probabilityAlong(v, "y"))}.
          </p>
        </div>
      </div>
    </VizFrame>
  );
}
