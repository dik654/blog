import { useState } from "react";
import { cn } from "@/lib/utils";
import VizFrame from "@/components/viz/VizFrame";
import { formatAmplitude } from "@/components/viz/quantum/amplitude-step";
import { qftColumn, turnsText } from "./qft-math";

const HAND_COLORS = ["#2563eb", "#059669", "#d97706", "#9333ea"] as const;
const SCALE = 150;
const ORIGIN = { x: 150, y: 100 };

const chip = (selected: boolean) =>
  cn(
    "min-h-9 min-w-9 rounded-md border px-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary",
    selected ? "border-primary bg-primary/10 text-primary" : "border-border/70 text-muted-foreground hover:text-foreground",
  );

function arrowHead(x1: number, y1: number, x2: number, y2: number) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const size = 6;
  const left = [x2 - size * Math.cos(angle - 0.45), y2 - size * Math.sin(angle - 0.45)];
  const right = [x2 - size * Math.cos(angle + 0.45), y2 - size * Math.sin(angle + 0.45)];
  return `${x2},${y2} ${left[0]},${left[1]} ${right[0]},${right[1]}`;
}

/**
 * 본문 대응: eight-cells(2절)와 offset(3절). 출력 칸 y를 고르면 입력 칸마다의 바늘 넷이
 * 꼬리에서 머리로 이어 붙는 모습, 이어 붙인 합, 여덟 출력 칸의 확률 막대를 함께 보입니다.
 */
export default function QftPhasorViz() {
  const [y, setY] = useState(4);
  const [shift, setShift] = useState<0 | 1>(0);
  const [count, setCount] = useState(4);

  const column = qftColumn(y, shift);
  const probabilities = Array.from({ length: 8 }, (_, index) => qftColumn(index, shift));

  // 바늘을 앞에서 count개까지 이어 붙인 꼭짓점들(화면 좌표, 위쪽이 +허수)
  const points = [{ x: ORIGIN.x, y: ORIGIN.y }];
  column.hands.slice(0, count).forEach((hand) => {
    const last = points[points.length - 1];
    points.push({ x: last.x + hand.re * SCALE, y: last.y - hand.im * SCALE });
  });
  const partial = count > 0 ? column.partial[count - 1] : { re: 0, im: 0 };

  return (
    <VizFrame
      eyebrow="손계산의 중간 값"
      title="출력 칸마다 바늘 넷을 이어 붙이면 어디서 겹치고 어디서 지워지나"
      description="출력 칸 y를 고르고 바늘을 하나씩 더해 보세요. 바늘 하나의 길이는 같고, x번 입력 칸의 바늘은 x·y÷8바퀴 돌아 있습니다."
      note="설명용 이상적 입력(진폭 ½ 네 칸)의 계산입니다. 같은 선에 겹쳐 그려진 바늘은 꼭짓점의 번호로 구별합니다."
    >
      <div role="group" aria-label="8칸 QFT의 출력 칸별 바늘 합" className="min-w-0">
        <div className="mb-3 flex flex-wrap gap-2">
          <button type="button" aria-pressed={shift === 0} onClick={() => setShift(0)} className={chip(shift === 0)}>
            입력 0·2·4·6번
          </button>
          <button type="button" aria-pressed={shift === 1} onClick={() => setShift(1)} className={chip(shift === 1)}>
            한 칸 밀어 1·3·5·7번
          </button>
        </div>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">출력 칸 y</span>
          {Array.from({ length: 8 }, (_, index) => (
            <button key={index} type="button" aria-pressed={index === y} onClick={() => setY(index)} className={chip(index === y)}>
              {index}
            </button>
          ))}
        </div>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">더한 바늘</span>
          {[1, 2, 3, 4].map((value) => (
            <button key={value} type="button" aria-pressed={value === count} onClick={() => setCount(value)} className={chip(value === count)}>
              {value}개
            </button>
          ))}
        </div>
        <div className="grid min-w-0 gap-4 sm:grid-cols-2">
          <svg viewBox="0 0 300 200" className="block w-full" role="img" aria-label={`출력 ${y}번 칸에서 바늘을 ${count}개 이은 모습`}>
            <line x1={10} x2={290} y1={ORIGIN.y} y2={ORIGIN.y} className="stroke-border" strokeWidth={1} />
            <line x1={ORIGIN.x} x2={ORIGIN.x} y1={10} y2={190} className="stroke-border" strokeWidth={1} />
            <text x={292} y={ORIGIN.y - 5} textAnchor="end" fontSize={11} className="fill-muted-foreground">실수</text>
            <text x={ORIGIN.x + 5} y={16} fontSize={11} className="fill-muted-foreground">허수</text>
            {column.hands.slice(0, count).map((hand, index) => {
              const from = points[index];
              const to = points[index + 1];
              const color = HAND_COLORS[index];
              return (
                <g key={hand.x}>
                  <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={color} strokeWidth={1.25} />
                  <polygon points={arrowHead(from.x, from.y, to.x, to.y)} fill={color} />
                  <circle cx={to.x} cy={to.y} r={3} fill={color} />
                  <text
                    x={to.x + (index % 2 === 0 ? 7 : -7)}
                    y={to.y + (index < 2 ? -7 : 14)}
                    textAnchor={index % 2 === 0 ? "start" : "end"}
                    fontSize={11}
                    fill={color}
                    className="font-semibold"
                  >
                    {index + 1}
                  </text>
                </g>
              );
            })}
            {count === 4 && (
              <>
                <line x1={ORIGIN.x} y1={ORIGIN.y} x2={points[4].x} y2={points[4].y} stroke="#e11d48" strokeWidth={1.25} strokeDasharray="4 3" />
                <text x={ORIGIN.x - 6} y={ORIGIN.y + 15} textAnchor="end" fontSize={11} fill="#e11d48" className="font-semibold">
                  합 {formatAmplitude(column.re)}
                </text>
              </>
            )}
          </svg>
          <svg viewBox="0 0 300 200" className="block w-full" role="img" aria-label="출력 여덟 칸의 확률">
            <line x1={10} x2={290} y1={160} y2={160} className="stroke-border" strokeWidth={1} />
            {probabilities.map((item, index) => {
              const cx = 10 + 35 * index + 17.5;
              const height = item.probability * 240;
              return (
                <g key={index}>
                  {height > 0.5 && (
                    <rect x={cx - 11} y={160 - height} width={22} height={height} fill={index === y ? "#e11d48" : "#2563eb"} fillOpacity={0.8} />
                  )}
                  <text x={cx} y={160 - height - 5} textAnchor="middle" fontSize={11} className="fill-foreground font-mono">
                    {item.probability < 0.005 ? "0" : item.probability.toFixed(2)}
                  </text>
                  <text x={cx} y={178} textAnchor="middle" fontSize={11} className={index === y ? "fill-foreground font-semibold" : "fill-muted-foreground"}>
                    {index}
                  </text>
                </g>
              );
            })}
            <text x={8} y={14} fontSize={12} className="fill-foreground font-semibold">출력 칸별 확률</text>
            <text x={150} y={196} textAnchor="middle" fontSize={11} className="fill-muted-foreground">출력 칸 y</text>
          </svg>
        </div>
        <div className="mt-3 min-h-[5.5rem] border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
          <p>
            y={y}번 칸의 바늘은 {column.hands.map((hand) => `${turnsText(hand.turns)}`).join(", ")}바퀴(입력 {column.hands.map((hand) => hand.x).join("·")}번).
          </p>
          <p>
            {count}개까지 더한 값은 실수 {formatAmplitude(partial.re)}, 허수 {formatAmplitude(partial.im)}이고
            {count === 4
              ? ` 확률은 ${column.probability < 0.005 ? "0" : column.probability.toFixed(2)}입니다.`
              : " 바늘을 모두 더하면 확률이 정해집니다."}
          </p>
        </div>
      </div>
    </VizFrame>
  );
}
