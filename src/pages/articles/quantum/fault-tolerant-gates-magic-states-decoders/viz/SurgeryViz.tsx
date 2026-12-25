import { useState } from "react";
import ChoiceButtons from "@/components/viz/ChoiceButtons";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: surgery(패치를 붙였다 떼면 공동 패리티가 측정됩니다). 거리 3 패치 둘을 도식으로 그린다(실제 거리는 d, 칸 수는 줄임).
 * 따로 → 사이에 데이터 큐비트 띠를 켜고 이음매에 새 검사를 켜서 하나의 큰 패치로 → 띠를 재서 지우고 다시 가름.
 * 새 검사들의 곱이 두 논리 큐비트의 Z 값이 같은지(공동 패리티)다.
 */
const W = 320;
const H = 156;
const BLUE = "#2563eb";
const AMBER = "#d97706";
const SP = 29.6;
const X0 = 26.8;
const Y0 = 44;
const RY = 28;
const colX = (c: number) => X0 + c * SP;
const rowY = (r: number) => Y0 + r * RY;

type Stage = "apart" | "merged" | "split";
const OPTIONS = [
  { value: "apart", label: "따로" },
  { value: "merged", label: "합침" },
  { value: "split", label: "다시 가름" },
] as const;
const CAPTION: Record<Stage, string> = {
  apart: "논리 큐비트 A와 B는 각자의 패치입니다. 서로 다른 패치의 값을 비교할 수단이 아직 없습니다.",
  merged: "사이에 데이터 큐비트 띠를 켜고 이음매에 새 검사(주황)를 겁니다. 두 패치가 하나의 큰 패치가 되고, 새 검사 값들의 곱이 A와 B의 Z 값이 같은지를 알려 줍니다.",
  split: "띠를 측정해 지우면 다시 두 패치입니다. 남은 것은 같음 또는 다름이라는 한 비트이고, 두 논리 큐비트는 그 결과에 맞게 얽혀 있습니다.",
};

export default function SurgeryViz() {
  const [stage, setStage] = useState<Stage>("apart");
  const merged = stage === "merged";
  const dots: { c: number; r: number; side: "A" | "B" | "strip" }[] = [];
  for (let r = 0; r < 3; r += 1) {
    for (let c = 0; c < 10; c += 1) {
      const side = c <= 2 ? "A" : c >= 7 ? "B" : "strip";
      if (side === "strip" && !merged) continue;
      dots.push({ c, r, side });
    }
  }

  return (
    <VizFrame
      eyebrow="격자 수술"
      title="두 패치를 잠시 이어 붙이면 둘의 공동 패리티가 한 번에 읽힙니다"
      description="파랑이 두 논리 큐비트의 데이터 큐비트, 주황이 합칠 때만 켜지는 큐비트와 새 검사입니다. 칸 수는 줄인 도식입니다."
    >
      <div className="space-y-3">
        <ChoiceButtons options={OPTIONS} value={stage} onChange={setStage} ariaLabel="격자 수술의 장면" />
        <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[520px] text-foreground" role="img" aria-label={`격자 수술: ${OPTIONS.find((o) => o.value === stage)?.label}`}>
          <rect x={colX(0) - 16} y={rowY(0) - 18} width={colX(2) - colX(0) + 32} height={rowY(2) - rowY(0) + 36} rx={8} fill={BLUE} fillOpacity={0.07} stroke={BLUE} strokeOpacity={0.6} strokeWidth={1.25} />
          <rect x={colX(7) - 16} y={rowY(0) - 18} width={colX(9) - colX(7) + 32} height={rowY(2) - rowY(0) + 36} rx={8} fill={BLUE} fillOpacity={0.07} stroke={BLUE} strokeOpacity={0.6} strokeWidth={1.25} />
          {merged && <rect x={colX(0) - 22} y={rowY(0) - 24} width={colX(9) - colX(0) + 44} height={rowY(2) - rowY(0) + 48} rx={10} fill="none" stroke={AMBER} strokeWidth={1.25} strokeDasharray="5 4" />}
          <text x={(colX(0) + colX(2)) / 2} y={rowY(0) - 26} textAnchor="middle" fontSize={12} fontWeight={700} fill="currentColor">논리 A</text>
          <text x={(colX(7) + colX(9)) / 2} y={rowY(0) - 26} textAnchor="middle" fontSize={12} fontWeight={700} fill="currentColor">논리 B</text>
          {merged &&
            [2.5, 6.5].flatMap((c) =>
              [0.5, 1.5].map((r) => (
                <rect key={`${c}-${r}`} x={colX(c) - 5} y={rowY(r) - 5} width={10} height={10} fill={AMBER} transform={`rotate(45 ${colX(c)} ${rowY(r)})`} />
              )),
            )}
          {dots.map((d) => (
            <circle key={`${d.c}-${d.r}`} cx={colX(d.c)} cy={rowY(d.r)} r={6.5} className={d.side === "strip" ? undefined : "fill-background"} fill={d.side === "strip" ? AMBER : undefined} fillOpacity={d.side === "strip" ? 0.3 : undefined} stroke={d.side === "strip" ? AMBER : BLUE} strokeWidth={1.25} />
          ))}
          {stage === "split" && (
            <g>
              <rect x={colX(3.2)} y={rowY(1) - 14} width={colX(5.8) - colX(3.2)} height={28} rx={14} fill="none" stroke="currentColor" strokeOpacity={0.5} strokeWidth={1.25} />
              <text x={(colX(3.2) + colX(5.8)) / 2} y={rowY(1) + 4} textAnchor="middle" fontSize={12} fill="currentColor">같음/다름</text>
            </g>
          )}
          {merged && <text x={(colX(3) + colX(6)) / 2} y={rowY(2) + 36} textAnchor="middle" fontSize={11} fill={AMBER}>새 검사의 곱 = 공동 패리티</text>}
        </svg>
        <p className="min-h-[5rem] text-sm leading-6 text-muted-foreground sm:min-h-[4rem]" aria-live="polite">{CAPTION[stage]}</p>
      </div>
    </VizFrame>
  );
}
