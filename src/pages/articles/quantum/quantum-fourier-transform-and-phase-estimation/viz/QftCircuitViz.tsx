import { useState } from "react";
import { cn } from "@/lib/utils";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { inputBits, QFT_GATES, wireAngle } from "./qft-circuit";

const LINE_Y = [38, 88, 138] as const;
const COLUMN_X = [66, 100, 134, 168, 202, 236] as const;
const DIAL = { x: 284, r: 17 } as const;
const PLACED = "#2563eb";

const chip = (selected: boolean) =>
  cn(
    "min-h-9 min-w-9 rounded-md border px-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary",
    selected ? "border-primary bg-primary/10 text-primary" : "border-border/70 text-muted-foreground hover:text-foreground",
  );

/**
 * 본문 대응: circuit(4절). 입력 x를 고르고 게이트를 하나씩 적용하면 줄마다 바늘이
 * x÷2, x÷4, x÷8바퀴(소수부)에 놓이는 과정이 보입니다. 위 표의 x=5 행이 기본값입니다.
 */
export default function QftCircuitViz() {
  const [x, setX] = useState(5);
  const [step, setStep] = useState(0);
  const bits = inputBits(x);

  const notes = [
    `입력 x=${x}의 비트는 ${bits.join("")}입니다. 줄마다 아직 바늘이 없습니다.`,
    ...QFT_GATES.map((gate) => gate.note),
  ];

  return (
    <VizFrame
      eyebrow="회로 흐름"
      title="H와 점점 작아지는 조건부 회전이 줄마다 바늘을 어디에 놓나"
      description="입력 x를 고르고 게이트를 한 칸씩 진행해 보세요. 오른쪽의 시계는 그 줄의 큐비트 바늘이 가리키는 각도입니다."
      note="3큐비트 회로이며 각도는 도 단위, 한 바퀴가 360도입니다. 줄 1이 입력의 높은 자리(값 4)이고 마지막 SWAP은 그리지 않았습니다."
    >
      <div role="group" aria-label="3큐비트 QFT 회로의 단계별 바늘 각도" className="min-w-0">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">입력 x</span>
          {Array.from({ length: 8 }, (_, value) => (
            <button key={value} type="button" aria-pressed={value === x} onClick={() => setX(value)} className={chip(value === x)}>
              {value}
            </button>
          ))}
        </div>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">진행</span>
          <button type="button" aria-pressed={step === 0} onClick={() => setStep(0)} className={chip(step === 0)}>
            시작
          </button>
          {QFT_GATES.map((gate, index) => (
            <button key={index} type="button" aria-pressed={step === index + 1} onClick={() => setStep(index + 1)} className={chip(step === index + 1)}>
              {index + 1}. {gate.label}
            </button>
          ))}
        </div>
        <svg viewBox="0 0 320 180" className="mx-auto block w-full max-w-xl" role="img" aria-label={`입력 ${x}에 게이트 ${step}개를 적용한 3큐비트 QFT 회로`}>
          {LINE_Y.map((y, line) => {
            const angle = wireAngle(x, line, step);
            const radians = angle === null ? 0 : (angle * Math.PI) / 180;
            return (
              <g key={line}>
                <text x={6} y={y + 4} fontSize={11} className="fill-foreground font-mono">
                  {bits[line]}
                </text>
                <text x={20} y={y + 4} fontSize={11} className="fill-muted-foreground">
                  줄{line + 1}
                </text>
                <line x1={44} x2={DIAL.x - DIAL.r - 6} y1={y} y2={y} className="stroke-muted-foreground" strokeWidth={1} />
                <circle cx={DIAL.x} cy={y} r={DIAL.r} fill="none" className="stroke-border" strokeWidth={1} />
                {angle !== null && (
                  <>
                    <line
                      x1={DIAL.x}
                      y1={y}
                      x2={DIAL.x + (DIAL.r - 2) * Math.cos(radians)}
                      y2={y - (DIAL.r - 2) * Math.sin(radians)}
                      stroke="#e11d48"
                      strokeWidth={1.25}
                    />
                    <text x={DIAL.x} y={y + DIAL.r + 12} textAnchor="middle" fontSize={11} className="fill-foreground font-mono">
                      {angle % 360}°
                    </text>
                  </>
                )}
                <text x={DIAL.x} y={y - DIAL.r - 4} textAnchor="middle" fontSize={11} className="fill-muted-foreground">
                  k={3 - line}
                </text>
              </g>
            );
          })}
          {QFT_GATES.map((gate, index) => {
            const placed = index < step;
            const cx = COLUMN_X[gate.column];
            const ty = LINE_Y[gate.target];
            return (
              <g key={index} opacity={placed ? 1 : 0.4}>
                {gate.control !== undefined && (
                  <>
                    <line x1={cx} x2={cx} y1={LINE_Y[gate.control]} y2={ty} className="stroke-foreground" strokeWidth={1} />
                    <circle cx={cx} cy={LINE_Y[gate.control]} r={3.5} className="fill-foreground" />
                  </>
                )}
                <rect
                  x={cx - 15}
                  y={ty - 12}
                  width={30}
                  height={24}
                  rx={3}
                  fill={placed ? PLACED : "none"}
                  fillOpacity={placed ? 0.85 : 0}
                  className={placed ? "stroke-transparent" : "stroke-muted-foreground"}
                  strokeWidth={1}
                />
                <text x={cx} y={ty + 4} textAnchor="middle" fontSize={11} fill={placed ? "#ffffff" : "currentColor"} className="font-semibold">
                  {gate.text}
                </text>
              </g>
            );
          })}
        </svg>
        <StableSceneStack
          active={step}
          className="mt-3"
          scenes={notes.map((text, index) => (
            <p key={index} className="border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
              {text}
            </p>
          ))}
        />
      </div>
    </VizFrame>
  );
}
