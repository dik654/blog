import { useMemo, useState } from "react";
import ChoiceButtons from "@/components/viz/ChoiceButtons";
import VizFrame from "@/components/viz/VizFrame";
import { buildChecks, litChecks, type Check, type ErrorMap } from "./lattice";

/**
 * 본문 대응: lattice. 데이터 큐비트(흰 원)와 검사 큐비트(파랑 X형·주황 Z형)의 배치와, 오류 하나가 켜는 검사.
 * 데이터 큐비트를 누르면 선택한 종류의 오류가 토글된다. 켜진 검사는 빨강이다.
 * 숫자는 본문과 같다: d=3은 9+8=17개, d=5는 25+24=49개.
 */
const SIZE = 300;
const MARGIN = 50;
const BLUE = "#2563eb";
const AMBER = "#d97706";
const RED = "#dc2626";

type Kind = "x" | "z";

const DISTANCES = [
  { value: 3, label: "d=3 · 17개" },
  { value: 5, label: "d=5 · 49개" },
] as const;
const KINDS = [
  { value: "x", label: "비트 뒤집힘(X)" },
  { value: "z", label: "위상 뒤집힘(Z)" },
] as const;

function checkCenter(check: Check, s: number): { x: number; y: number } {
  const xs = check.data.map(([, c]) => MARGIN + c * s);
  const ys = check.data.map(([r]) => MARGIN + r * s);
  const x = xs.reduce((a, b) => a + b, 0) / xs.length;
  const y = ys.reduce((a, b) => a + b, 0) / ys.length;
  const push = s * 0.28;
  if (check.edge === "top") return { x, y: y - push };
  if (check.edge === "bottom") return { x, y: y + push };
  if (check.edge === "left") return { x: x - push, y };
  if (check.edge === "right") return { x: x + push, y };
  return { x, y };
}

function checkShape(check: Check, s: number): string {
  const p = (r: number, c: number) => `${MARGIN + c * s} ${MARGIN + r * s}`;
  const h = s / 2;
  if (check.edge === "top") return `M ${p(0, check.c)} A ${h} ${h} 0 0 1 ${p(0, check.c + 1)} Z`;
  if (check.edge === "bottom") return `M ${p(check.r, check.c + 1)} A ${h} ${h} 0 0 1 ${p(check.r, check.c)} Z`;
  if (check.edge === "left") return `M ${p(check.r, 0)} A ${h} ${h} 0 0 0 ${p(check.r + 1, 0)} Z`;
  if (check.edge === "right") return `M ${p(check.r, check.c)} A ${h} ${h} 0 0 1 ${p(check.r + 1, check.c)} Z`;
  return `M ${p(check.r, check.c)} L ${p(check.r, check.c + 1)} L ${p(check.r + 1, check.c + 1)} L ${p(check.r + 1, check.c)} Z`;
}

export default function LatticeViz() {
  const [d, setD] = useState<number>(3);
  const [kind, setKind] = useState<Kind>("x");
  const [errors, setErrors] = useState<ErrorMap>({ "1,1": { x: true, z: false } });

  const checks = useMemo(() => buildChecks(d), [d]);
  const lit = useMemo(() => litChecks(checks, errors), [checks, errors]);
  const litKeys = new Set(lit.map((c) => `${c.r},${c.c}`));
  const s = (SIZE - 2 * MARGIN) / (d - 1);
  const dataR = d === 3 ? 12 : 9;
  const errorCount = Object.values(errors).reduce((n, e) => n + (e.x ? 1 : 0) + (e.z ? 1 : 0), 0);

  const changeDistance = (next: number) => {
    setD(next);
    const mid = Math.floor(next / 2);
    setErrors({ [`${mid},${mid}`]: { x: true, z: false } });
  };
  const toggle = (r: number, c: number) => {
    const key = `${r},${c}`;
    setErrors((prev) => {
      const cur = prev[key] ?? { x: false, z: false };
      const nextCur = { ...cur, [kind]: !cur[kind] };
      const next = { ...prev };
      if (!nextCur.x && !nextCur.z) delete next[key];
      else next[key] = nextCur;
      return next;
    });
  };

  const status =
    errorCount === 0
      ? "오류가 없으면 켜진 검사도 없습니다. 데이터 큐비트를 눌러 오류를 넣어 보세요."
      : `오류 ${errorCount}개가 검사 ${lit.length}개를 켰습니다. 켜진 검사의 위치만 디코더에 전해집니다.`;

  return (
    <VizFrame
      eyebrow="표면 부호의 배치"
      title="오류가 난 큐비트 옆의 검사만 켜집니다"
      description="흰 원이 데이터 큐비트, 파랑·주황 칸이 두 종류의 검사 큐비트입니다. 데이터 큐비트를 누르면 오류가 들어가고 이웃 검사가 빨갛게 켜집니다."
    >
      <div className="space-y-3">
        <ChoiceButtons options={DISTANCES} value={d} onChange={changeDistance} ariaLabel="격자 크기" />
        <ChoiceButtons options={KINDS} value={kind} onChange={setKind} ariaLabel="넣을 오류 종류" />
        <svg
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="mx-auto h-auto w-full max-w-[360px] text-foreground"
          role="img"
          aria-label={`거리 ${d} 표면 부호 격자: 데이터 큐비트 ${d * d}개, 검사 큐비트 ${d * d - 1}개, 켜진 검사 ${lit.length}개`}
        >
          {checks.map((check) => {
            const color = check.kind === "X" ? BLUE : AMBER;
            const on = litKeys.has(`${check.r},${check.c}`);
            const center = checkCenter(check, s);
            return (
              <g key={`${check.r},${check.c}`}>
                <path d={checkShape(check, s)} fill={on ? RED : color} fillOpacity={on ? 0.28 : 0.14} stroke={on ? RED : color} strokeWidth={1} strokeOpacity={0.7} />
                <circle cx={center.x} cy={center.y} r={dataR - 1} fill={on ? RED : "none"} stroke={on ? RED : color} strokeWidth={1.25} />
                <text x={center.x} y={center.y + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={on ? "#ffffff" : color}>
                  {check.kind}
                </text>
              </g>
            );
          })}
          {Array.from({ length: d }, (_, r) =>
            Array.from({ length: d }, (_, c) => {
              const e = errors[`${r},${c}`];
              const cx = MARGIN + c * s;
              const cy = MARGIN + r * s;
              const label = e ? (e.x && e.z ? "Y" : e.x ? "X" : "Z") : "";
              return (
                <g key={`${r},${c}`} onClick={() => toggle(r, c)} className="cursor-pointer">
                  <circle cx={cx} cy={cy} r={dataR + 6} fill="transparent" />
                  <circle cx={cx} cy={cy} r={dataR} className={e ? undefined : "fill-background"} fill={e ? RED : undefined} stroke={e ? RED : "currentColor"} strokeWidth={1.25} />
                  {label && (
                    <text x={cx} y={cy + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill="#ffffff" pointerEvents="none">
                      {label}
                    </text>
                  )}
                </g>
              );
            }),
          )}
        </svg>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="min-h-[3rem] max-w-prose flex-1 text-sm leading-6 text-muted-foreground" aria-live="polite">
            {status}
          </p>
          <button
            type="button"
            onClick={() => setErrors({})}
            className="min-h-9 rounded-md border border-border/70 px-3 text-sm font-medium text-muted-foreground hover:bg-muted/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            오류 지우기
          </button>
        </div>
        <p className="text-xs leading-5 text-muted-foreground">
          파랑 X는 위상 뒤집힘을, 주황 Z는 비트 뒤집힘을 감지합니다. 이웃한 두 데이터에 같은 오류를 넣으면 둘 사이의 검사는 꺼지고 양 끝의 검사만 켜집니다.
        </p>
      </div>
    </VizFrame>
  );
}
