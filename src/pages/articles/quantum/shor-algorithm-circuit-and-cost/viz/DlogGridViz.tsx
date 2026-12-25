import { useState } from "react";
import { cn } from "@/lib/utils";
import VizFrame from "@/components/viz/VizFrame";

const SIZE = 6;
const COLORS = ["#2563eb", "#059669", "#d97706", "#9333ea", "#e11d48", "#0891b2"] as const;
const VALUES = [1, 3, 2, 6, 4, 5] as const;

/** 3^e mod 7 (e = 0~5)가 1, 3, 2, 6, 4, 5로 되풀이한다. 지수 e = (a − 3b) mod 6 이 같으면 값이 같다. */
const exponentOf = (a: number, b: number) => (((a - 3 * b) % SIZE) + SIZE) % SIZE;

/**
 * 본문 대응: dlog(7절). 3^a · 6^(−b) = 3^(a−3b) (mod 7)을 두 지수 평면의 6×6 칸에 쓴 값입니다.
 * 칸을 고르면 같은 값의 칸 여섯이 (3, 1) 방향으로 이어져 있다는 것, 곧 두 지수의 평면에 주기가 있다는 것이 보입니다.
 */
export default function DlogGridViz() {
  const [cell, setCell] = useState({ a: 0, b: 0 });
  const picked = exponentOf(cell.a, cell.b);

  return (
    <VizFrame
      eyebrow="두 지수의 평면"
      title="f(a, b) = 3^a · 6^(−b)는 (3, 1) 방향으로 같은 값이 되풀이합니다"
      description="칸을 고르면 같은 값을 가진 칸들이 색 테두리로 묶입니다. x=3이므로 a를 3 늘리고 b를 1 늘리는 이동이 값을 바꾸지 않습니다."
      note="mod 7, g=3(위수 6), h=6의 작은 예이고 지수는 6으로 나눈 나머지로 읽습니다. 칸 안의 숫자는 f(a, b)를 7로 나눈 나머지입니다."
    >
      <div role="group" aria-label="mod 7의 이산로그 예에서 두 지수 평면의 값" className="min-w-0">
        <div className="mx-auto grid max-w-sm grid-cols-[auto_repeat(6,minmax(0,1fr))] gap-1">
          <span />
          {Array.from({ length: SIZE }, (_, a) => (
            <span key={a} className="text-center text-xs text-muted-foreground">a={a}</span>
          ))}
          {Array.from({ length: SIZE }, (_, b) => (
            <div key={b} className="contents">
              <span className="flex items-center pr-1 text-xs text-muted-foreground">b={b}</span>
              {Array.from({ length: SIZE }, (_, a) => {
                const e = exponentOf(a, b);
                const same = e === picked;
                const selected = a === cell.a && b === cell.b;
                return (
                  <button
                    key={a}
                    type="button"
                    aria-pressed={selected}
                    aria-label={`a=${a}, b=${b}, 값 ${VALUES[e]}`}
                    onClick={() => setCell({ a, b })}
                    className={cn(
                      "min-h-9 rounded border font-mono text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary",
                      same ? "text-foreground" : "border-border/70 text-muted-foreground opacity-50",
                      selected && "ring-1 ring-foreground",
                    )}
                    style={same ? { borderColor: COLORS[e], backgroundColor: `${COLORS[e]}22` } : undefined}
                  >
                    {VALUES[e]}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        <p className="mt-3 min-h-[5.25rem] border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground sm:min-h-[3.5rem]">
          (a, b) = ({cell.a}, {cell.b})의 지수는 a − 3b = {cell.a - 3 * cell.b}이고 6으로 나눈 나머지 {picked}이므로 값은 3^{picked} mod 7 = {VALUES[picked]}입니다.
          같은 값의 칸 여섯은 ({cell.a}, {cell.b})에서 (3, 1)씩 옮겨 가며(6칸을 넘으면 반대편으로) 만나는 칸입니다.
        </p>
      </div>
    </VizFrame>
  );
}
