import { useState } from "react";
import { cn } from "@/lib/utils";
import VizFrame from "@/components/viz/VizFrame";

const PRESETS = [0, 60, 90, 120, 180] as const;
const ORIGIN = { x: 36, y: 104 };
const SCALE = 170;
const HALF = 0.5;
const BAR_X = 262;
const BAR_BASE = 170;

const chip = (selected: boolean) =>
  cn(
    "min-h-9 min-w-9 rounded-md border px-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary",
    selected ? "border-primary bg-primary/10 text-primary" : "border-border/70 text-muted-foreground hover:text-foreground",
  );

function head(x1: number, y1: number, x2: number, y2: number) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const size = 6;
  return `${x2},${y2} ${x2 - size * Math.cos(angle - 0.45)},${y2 - size * Math.sin(angle - 0.45)} ${x2 - size * Math.cos(angle + 0.45)},${y2 - size * Math.sin(angle + 0.45)}`;
}

/**
 * 본문 대응: phase(4절). H 뒤 0 쪽 진폭 = ½(1 + e^(iφ))를, 길이 ½인 화살표 둘을 꼬리에서 머리로 이어 붙인 합으로 보입니다.
 * 합의 길이 cos(φ÷2)를 제곱한 것이 0이 나올 확률(표의 100%, 75%, 50%, 25%, 0%).
 */
export default function PhaseArrowsViz() {
  const [phi, setPhi] = useState(60);
  const radians = (phi * Math.PI) / 180;

  const tip1 = { x: ORIGIN.x + HALF * SCALE, y: ORIGIN.y };
  const tip2 = { x: tip1.x + HALF * SCALE * Math.cos(radians), y: tip1.y - HALF * SCALE * Math.sin(radians) };
  const length = Math.cos(radians / 2);
  const probability = length * length;
  // 두 화살표가 같은 선에 겹치는 0도와 180도에서는 초록 화살표를 조금 위로 띄워 그린다.
  const lift = Math.abs(Math.sin(radians)) < 0.05 ? 6 : 0;
  const arcEnd = { x: tip1.x + 24 * Math.cos(radians), y: tip1.y - 24 * Math.sin(radians) };

  return (
    <VizFrame
      eyebrow="화살표 더하기"
      title="각도가 벌어질수록 두 화살표의 합이 짧아집니다"
      description="H 뒤에 0이 나올 진폭은 길이 ½인 화살표 둘을 이어 붙인 합입니다. 둘째 화살표를 φ만큼 돌려 보세요."
      note="둘째 진폭의 각도 φ만 바꾼 (1÷√2, e^(iφ)÷√2)의 계산입니다. 합의 길이를 제곱하면 0이 나올 확률이고, 1이 나올 확률은 나머지입니다."
    >
      <div role="group" aria-label="둘째 진폭의 각도에 따른 H 뒤의 확률" className="min-w-0">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {PRESETS.map((value) => (
            <button key={value} type="button" aria-pressed={phi === value} onClick={() => setPhi(value)} className={chip(phi === value)}>
              {value}도
            </button>
          ))}
        </div>
        <label className="mb-3 flex items-center gap-3 text-sm text-muted-foreground">
          <span className="w-16 shrink-0">φ = {phi}도</span>
          <input
            type="range"
            min={0}
            max={180}
            step={5}
            value={phi}
            onChange={(event) => setPhi(Number(event.target.value))}
            aria-label="둘째 진폭의 각도 φ(도)"
            className="min-w-0 flex-1 accent-primary"
          />
        </label>
        <svg viewBox="0 0 320 200" className="mx-auto block w-full max-w-xl" role="img" aria-label={`φ=${phi}도일 때 화살표 둘의 합의 길이 ${length.toFixed(2)}`}>
          <line x1={10} x2={230} y1={ORIGIN.y} y2={ORIGIN.y} className="stroke-border" strokeWidth={1} />
          <line x1={ORIGIN.x} x2={tip1.x} y1={ORIGIN.y} y2={tip1.y} stroke="#2563eb" strokeWidth={1.25} />
          <polygon points={head(ORIGIN.x, ORIGIN.y, tip1.x, tip1.y)} fill="#2563eb" />
          {phi > 0 && (
            <path d={`M${tip1.x + 24} ${tip1.y} A24 24 0 0 0 ${arcEnd.x} ${arcEnd.y}`} fill="none" className="stroke-muted-foreground" strokeWidth={1} />
          )}
          {phi > 0 && phi < 180 && (
            <text x={tip1.x + 30} y={tip1.y - 6} fontSize={11} className="fill-muted-foreground">φ</text>
          )}
          <line x1={tip1.x} y1={tip1.y - lift} x2={tip2.x} y2={tip2.y - lift} stroke="#059669" strokeWidth={1.25} />
          <polygon points={head(tip1.x, tip1.y - lift, tip2.x, tip2.y - lift)} fill="#059669" />
          <line x1={ORIGIN.x} y1={ORIGIN.y} x2={tip2.x} y2={tip2.y} stroke="#e11d48" strokeWidth={1.25} strokeDasharray="4 3" />
          <text x={10} y={14} fontSize={12} className="fill-foreground font-semibold">파랑 ½ + 초록 ½ = 빨강 합</text>
          <text x={10} y={196} fontSize={11} className="fill-foreground font-mono">합의 길이 cos(φ÷2) = {length.toFixed(2)}</text>
          <line x1={BAR_X - 20} x2={BAR_X + 40} y1={BAR_BASE} y2={BAR_BASE} className="stroke-border" strokeWidth={1} />
          <rect x={BAR_X - 10} y={BAR_BASE - probability * 120} width={40} height={probability * 120} fill="#e11d48" fillOpacity={0.8} />
          <text x={BAR_X + 10} y={BAR_BASE - probability * 120 - 5} textAnchor="middle" fontSize={11} className="fill-foreground font-mono">
            {Math.round(probability * 100)}%
          </text>
          <text x={BAR_X + 10} y={BAR_BASE + 14} textAnchor="middle" fontSize={11} className="fill-muted-foreground">0일 확률</text>
        </svg>
      </div>
    </VizFrame>
  );
}
