import { useState } from "react";
import { cn } from "@/lib/utils";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { formatAmplitude, type AmplitudeVariant } from "./amplitude-step";

const POSITIVE = "#2563eb";
const NEGATIVE = "#e11d48";
const WIDTH = 320;
const HEIGHT = 176;
const ZERO_Y = 92;
const SCALE = 58;

interface AmplitudeStepVizProps {
  eyebrow?: string;
  title: string;
  description: string;
  note?: string;
  /** 칸 이름(00, 01, ... 또는 0, 1) */
  cells: readonly string[];
  variants: readonly AmplitudeVariant[];
  ariaLabel: string;
}

const chip = (selected: boolean) =>
  cn(
    "min-h-9 rounded-md border px-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary",
    selected
      ? "border-primary bg-primary/10 text-primary"
      : "border-border/70 text-muted-foreground hover:text-foreground",
  );

/**
 * 진폭 표가 게이트 하나씩 지날 때마다 칸마다 어떻게 바뀌는지 막대로 보입니다.
 * 위로 선 파란 막대는 +, 아래로 처진 붉은 막대는 −이고, 점선 틀은 바로 앞 단계의 같은 칸입니다.
 * 변형(탭)마다 단계 수가 달라도 설명 영역은 가장 긴 설명에 맞춰 고정됩니다.
 */
export default function AmplitudeStepViz({
  eyebrow = "진폭 표",
  title,
  description,
  note,
  cells,
  variants,
  ariaLabel,
}: AmplitudeStepVizProps) {
  const [variantIndex, setVariantIndex] = useState(0);
  const [stageIndex, setStageIndex] = useState(0);
  const variant = variants[variantIndex];
  const stage = variant.stages[stageIndex];
  const previous = stageIndex > 0 ? variant.stages[stageIndex - 1] : null;

  const slot = (WIDTH - 16) / cells.length;
  const barWidth = Math.min(34, slot * 0.56);
  const maxStages = Math.max(...variants.map((item) => item.stages.length));

  const notes = variants.flatMap((item) => item.stages.map((entry) => entry.note));
  const flatIndex =
    variants.slice(0, variantIndex).reduce((sum, item) => sum + item.stages.length, 0) + stageIndex;

  const pickVariant = (index: number) => {
    setVariantIndex(index);
    setStageIndex(0);
  };

  return (
    <VizFrame eyebrow={eyebrow} title={title} description={description} note={note}>
      <div role="group" aria-label={ariaLabel} className="min-w-0">
        {variants.length > 1 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {variants.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={index === variantIndex}
                onClick={() => pickVariant(index)}
                className={chip(index === variantIndex)}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
        <div className="mb-3 flex flex-wrap gap-2">
          {Array.from({ length: maxStages }, (_, index) => {
            const entry = variant.stages[index];
            return (
              <button
                key={index}
                type="button"
                disabled={!entry}
                aria-pressed={index === stageIndex}
                onClick={() => setStageIndex(index)}
                className={cn(chip(index === stageIndex), !entry && "invisible")}
              >
                {index + 1}. {entry?.label ?? "-"}
              </button>
            );
          })}
        </div>
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="mx-auto block w-full max-w-xl" role="img" aria-label={`${variant.label}: ${stage.op}`}>
          <text x={8} y={14} fontSize={12} className="fill-foreground font-semibold">
            {stage.op}
          </text>
          <line x1={8} x2={WIDTH - 8} y1={ZERO_Y} y2={ZERO_Y} className="stroke-border" strokeWidth={1} />
          {stage.values.map((value, index) => {
            const cx = 8 + slot * index + slot / 2;
            const height = Math.abs(value) * SCALE;
            const y = value >= 0 ? ZERO_Y - height : ZERO_Y;
            const before = previous?.values[index];
            const beforeHeight = before === undefined ? 0 : Math.abs(before) * SCALE;
            const beforeY = before === undefined ? ZERO_Y : before >= 0 ? ZERO_Y - beforeHeight : ZERO_Y;
            return (
              <g key={cells[index]}>
                {before !== undefined && beforeHeight > 0.5 && (
                  <rect
                    x={cx - barWidth / 2}
                    y={beforeY}
                    width={barWidth}
                    height={beforeHeight}
                    fill="none"
                    className="stroke-muted-foreground"
                    strokeWidth={1}
                    strokeDasharray="3 3"
                  />
                )}
                {height > 0.5 && (
                  <rect
                    x={cx - barWidth / 2}
                    y={y}
                    width={barWidth}
                    height={height}
                    fill={value >= 0 ? POSITIVE : NEGATIVE}
                    fillOpacity={0.8}
                  />
                )}
                <text
                  x={cx}
                  y={value >= 0 ? ZERO_Y - height - 5 : ZERO_Y + height + 13}
                  textAnchor="middle"
                  fontSize={11}
                  className="fill-foreground font-mono"
                >
                  {formatAmplitude(value)}
                </text>
                <text x={cx} y={HEIGHT - 5} textAnchor="middle" fontSize={11} className="fill-muted-foreground font-mono">
                  {cells[index]}
                </text>
              </g>
            );
          })}
        </svg>
        <StableSceneStack
          active={flatIndex}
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
