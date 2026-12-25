import { useState } from "react";
import { cn } from "@/lib/utils";
import VizFrame from "@/components/viz/VizFrame";
import { phaseReadoutProbability } from "./qft-math";

const PRESETS = [
  { label: "φ = 1/8 (눈금 위)", value: 1 / 8 },
  { label: "φ = 1/16 (눈금 사이)", value: 1 / 16 },
  { label: "φ = 0.3", value: 0.3 },
] as const;

const chip = (selected: boolean) =>
  cn(
    "min-h-9 rounded-md border px-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary",
    selected ? "border-primary bg-primary/10 text-primary" : "border-border/70 text-muted-foreground hover:text-foreground",
  );

function format(value: number) {
  return value < 0.005 ? "0" : value.toFixed(2);
}

/**
 * 본문 대응: precision(6절). 돌린 각도 φ와 세는 큐비트 수에 따라 측정값 확률이 어떻게 눈금에 퍼지는지.
 * φ=1/16, 3비트이면 000과 001이 0.411씩(본문 표). 확률식은 ./qft-math.ts의 phaseReadoutProbability.
 */
export default function PhaseReadoutSpreadViz() {
  const [phi, setPhi] = useState(1 / 16);
  const [bits, setBits] = useState(3);

  const cells = 2 ** bits;
  const probabilities = Array.from({ length: cells }, (_, y) => phaseReadoutProbability(phi, bits, y));
  const ranked = probabilities.map((value, y) => ({ value, y })).sort((a, b) => b.value - a.value);
  const topTwo = ranked[0].value + ranked[1].value;
  const slot = 300 / cells;
  const nearestIndex = Math.round(phi * cells) % cells;

  return (
    <VizFrame
      eyebrow="정밀도"
      title="각도가 눈금 사이에 있으면 확률이 이웃 눈금으로 번집니다"
      description="φ를 끌어 보세요. 눈금(세는 큐비트가 읽는 비트열) 위에 있으면 한 칸에 확률이 모이고, 사이에 있으면 가까운 둘로 갈립니다. 세는 큐비트를 늘리면 눈금이 촘촘해집니다."
      note="이상적인 무잡음 회로의 확률입니다. φ는 한 바퀴를 1로 본 분수입니다."
    >
      <div role="group" aria-label="돌린 각도와 세는 큐비트 수에 따른 측정 확률" className="min-w-0">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">세는 큐비트</span>
          {[3, 4].map((value) => (
            <button key={value} type="button" aria-pressed={bits === value} onClick={() => setBits(value)} className={chip(bits === value)}>
              {value}개
            </button>
          ))}
        </div>
        <div className="mb-3 flex flex-wrap gap-2">
          {PRESETS.map((preset) => (
            <button key={preset.label} type="button" aria-pressed={Math.abs(phi - preset.value) < 1e-9} onClick={() => setPhi(preset.value)} className={chip(Math.abs(phi - preset.value) < 1e-9)}>
              {preset.label}
            </button>
          ))}
        </div>
        <label className="mb-3 flex items-center gap-3 text-sm text-muted-foreground">
          <span className="shrink-0">φ = {phi.toFixed(3)}</span>
          <input
            type="range"
            min={0}
            max={0.99}
            step={0.005}
            value={phi}
            onChange={(event) => setPhi(Number(event.target.value))}
            aria-label="돌린 각도 φ(바퀴 수)"
            className="min-w-0 flex-1 accent-primary"
          />
        </label>
        <svg viewBox="0 0 320 190" className="mx-auto block w-full max-w-xl" role="img" aria-label={`세는 큐비트 ${bits}개, φ=${phi.toFixed(3)}일 때 측정값별 확률`}>
          <line x1={10} x2={310} y1={150} y2={150} className="stroke-border" strokeWidth={1} />
          {probabilities.map((value, y) => {
            const cx = 10 + slot * y + slot / 2;
            const height = value * 120;
            const barWidth = Math.min(26, slot * 0.7);
            const label = bits === 3 ? y.toString(2).padStart(3, "0") : String(y);
            return (
              <g key={y}>
                {height > 0.5 && (
                  <rect x={cx - barWidth / 2} y={150 - height} width={barWidth} height={height} fill={y === nearestIndex ? "#e11d48" : "#2563eb"} fillOpacity={0.8} />
                )}
                {(bits === 3 || value >= 0.05) && (
                  <text x={cx} y={150 - height - 5} textAnchor="middle" fontSize={10} className="fill-foreground font-mono">
                    {format(value)}
                  </text>
                )}
                <text x={cx} y={166} textAnchor="middle" fontSize={bits === 3 ? 11 : 10} className="fill-muted-foreground font-mono">
                  {label}
                </text>
              </g>
            );
          })}
          <text x={10} y={14} fontSize={12} className="fill-foreground font-semibold">측정값별 확률(붉은 막대는 가장 가까운 눈금)</text>
          <text x={160} y={184} textAnchor="middle" fontSize={11} className="fill-muted-foreground">
            가까운 두 눈금의 합 {topTwo.toFixed(2)}
          </text>
        </svg>
      </div>
    </VizFrame>
  );
}
