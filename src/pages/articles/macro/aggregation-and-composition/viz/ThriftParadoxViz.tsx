import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: spending-is-income·thrift 절 — 다 같이 아끼면 아껴지지 않는다 */
const SCENES = [
  "처음 소득에서 소비를 빼 보자",
  "모두 합쳐 10을 덜 쓰기로 한다",
  "그 10은 누군가의 소득이었다",
  "소득은 50 줄고 저축은 그대로다",
] as const;

/** 소득이 1 늘 때 다시 쓰는 몫 */
const C_RATE = 0.8;
/** 소득과 무관하게 쓰는 몫 */
const AUTO_BEFORE = 20;
const AUTO_AFTER = 10;
/** 소득과 무관하게 결정되는 투자 */
const INVEST = 30;

const solve = (auto: number) => {
  const income = (auto + INVEST) / (1 - C_RATE);
  const spend = C_RATE * income + auto;
  return { income, spend, save: income - spend };
};

const BEFORE = solve(AUTO_BEFORE);
const AFTER = solve(AUTO_AFTER);
const CUT = AUTO_BEFORE - AUTO_AFTER;
const ROUNDS = [0, 1, 2, 3, 4].map((i) => CUT * C_RATE ** i);
const CUMS = ROUNDS.map((_, i) =>
  ROUNDS.slice(0, i + 1).reduce((a, b) => a + b, 0),
);
const TOTAL = CUT / (1 - C_RATE);

const n = (v: number) => (Math.round(v * 10) / 10).toString();
const pct = (v: number) => `${Math.round(v * 1000) / 10}%`;

const OK = "#10b981";
const WARN = "#ef4444";
const ACCENT = "#6366f1";
const MUTED = "#94a3b8";

const COL = 68;
const X0 = 150;

export default function ThriftParadoxViz() {
  const scenes = useAnimatedScenes(SCENES.length, 4200);
  const s = scenes.active;

  const NOTES = [
    `한 해 소득은 ${n(BEFORE.income)}이다. 그중 ${n(BEFORE.spend)}을 소비하고 ${n(BEFORE.save)}을 남긴다. 정부와 나라 밖 거래를 뺀 이 예에서 저축 ${n(BEFORE.save)}은 투자 ${INVEST}과 같다. 소비하지 않은 생산물은 투자로 잡힌다.`,
    `앞날이 걱정돼 모두 합쳐 ${CUT}을 덜 쓰기로 한다. 각자 소득이 그대로라면 덜 쓴 만큼 더 남는다. 그런데 내가 쓰지 않은 ${CUT}은 누군가가 받지 못한 ${CUT}이다.`,
    `처음 ${n(ROUNDS[0])}이 빠진다. 그만큼 덜 번 사람들이 다음에 ${n(ROUNDS[1])}을 덜 쓴다. 이어서 ${n(ROUNDS[2])}와 ${n(ROUNDS[3])}가 줄어든다. 전부 더하면 소득이 ${n(TOTAL)} 줄어든다.`,
    `소득은 ${n(BEFORE.income)}에서 ${n(AFTER.income)}으로 줄었다. 남은 돈은 처음 ${n(BEFORE.save)}에서 나중에도 ${n(AFTER.save)}으로 변함없다. 저축률은 ${pct(BEFORE.save / BEFORE.income)}에서 ${pct(AFTER.save / AFTER.income)}로 올랐는데 금액은 그대로다.`,
  ] as const;

  return (
    <VizFrame
      eyebrow="전부 합치면"
      title="다 같이 아끼면 소득이 줄어 저축액이 그대로일 수 있다"
      description="내가 쓰지 않은 돈을 다른 사람은 받지 못한다. 투자가 고정된 이 예에서 모두가 아끼면 소득이 줄고 저축액은 늘지 않는다."
      note="소득이 1 늘면 0.8을 더 쓰고 투자는 소득과 무관하다고 가정했다. 가격과 이자율도 고정했다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="다 같이 아낄 때의 소득과 저축"
        onKeyDown={scenes.onKeyDown}
        className="flex h-[min(30rem,calc(100svh-15rem))] min-h-[23rem] min-w-0 flex-col overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">
            Scene · {String(s + 1).padStart(2, "0")}
          </p>
          <h4 className="mt-2 text-base font-bold">{SCENES[s]}</h4>

          <div className="mt-4 w-full min-w-0 overflow-x-auto">
            <svg
              viewBox="0 0 480 200"
              role="img"
              aria-label={SCENES[s]}
              className="h-auto w-full min-w-[30rem] max-w-2xl"
            >
              {s !== 2 && (
                <>
                  <text x={X0} y={26} fontSize={8.5} fontWeight={700} fill={MUTED}>
                    아끼기 전
                  </text>
                  <text
                    x={X0 + COL * 1.6}
                    y={26}
                    fontSize={8.5}
                    fontWeight={700}
                    fill={s === 3 ? WARN : MUTED}
                    fillOpacity={s === 3 ? 1 : 0.3}
                  >
                    아낀 뒤
                  </text>

                  {[
                    ["한 해 도는 소득", BEFORE.income, AFTER.income],
                    ["그중 다시 쓰이는", BEFORE.spend, AFTER.spend],
                    ["남는 것", BEFORE.save, AFTER.save],
                    ["투자로 쓰이는", INVEST, INVEST],
                  ].map(([label, a, b], r) => (
                    <g key={r as number}>
                      <text
                        x={14}
                        y={52 + r * 24}
                        fontSize={8.5}
                        fontWeight={700}
                        fill={MUTED}
                      >
                        {label as string}
                      </text>
                      <text
                        x={X0}
                        y={52 + r * 24}
                        fontSize={10.5}
                        fontWeight={700}
                        fill={ACCENT}
                      >
                        {n(a as number)}
                      </text>
                      <text
                        x={X0 + COL * 1.6}
                        y={52 + r * 24}
                        fontSize={10.5}
                        fontWeight={700}
                        fill={s === 3 ? (r === 2 ? OK : WARN) : MUTED}
                        fillOpacity={s === 3 ? 1 : 0.2}
                      >
                        {n(b as number)}
                      </text>
                    </g>
                  ))}
                </>
              )}

              {s === 2 && (
                <>
                  <text x={14} y={26} fontSize={8} fontWeight={700} fill={MUTED}>
                    몇째 바퀴
                  </text>
                  {ROUNDS.map((_, i) => (
                    <text
                      key={`h${i}`}
                      x={110 + i * 66}
                      y={26}
                      fontSize={8}
                      fontWeight={700}
                      fill={MUTED}
                    >
                      {i + 1}째
                    </text>
                  ))}

                  <text x={14} y={56} fontSize={8.5} fontWeight={700} fill={WARN}>
                    덜 쓰이는 금액
                  </text>
                  {ROUNDS.map((v, i) => (
                    <text
                      key={`r${i}`}
                      x={110 + i * 66}
                      y={56}
                      fontSize={10.5}
                      fontWeight={700}
                      fill={WARN}
                    >
                      {n(v)}
                    </text>
                  ))}

                  <text x={14} y={86} fontSize={8.5} fontWeight={700} fill={MUTED}>
                    거기까지 합
                  </text>
                  {CUMS.map((v, i) => (
                    <text
                      key={`c${i}`}
                      x={110 + i * 66}
                      y={86}
                      fontSize={10}
                      fontWeight={700}
                      fill={MUTED}
                    >
                      {n(v)}
                    </text>
                  ))}

                  <line
                    x1={14}
                    y1={102}
                    x2={456}
                    y2={102}
                    stroke={MUTED}
                    strokeWidth={0.75}
                    strokeOpacity={0.4}
                  />

                  <text x={14} y={126} fontSize={9} fontWeight={700} fill={WARN}>
                    소득은 모두 {n(TOTAL)} 줄었다. 처음 줄인 지출은 {CUT}이었다
                  </text>
                  <text x={14} y={150} fontSize={8.5} fill={MUTED}>
                    매번 {C_RATE}배가 되므로 합은 {CUT}을 {n(1 - C_RATE)}로 나눈 값이다
                  </text>
                </>
              )}

              <text
                x={14}
                y={176}
                fontSize={9}
                fontWeight={700}
                fill={s === 3 ? WARN : s === 2 ? MUTED : OK}
              >
                {s === 3
                  ? `소득은 ${n(TOTAL)} 줄었지만 저축은 ${n(BEFORE.save)} 그대로다`
                  : s === 2
                    ? "내가 쓰지 않은 만큼 남이 덜 번다"
                    : s === 1
                      ? `혼자 덜 쓰면 소득이 그대로라 더 남는다`
                      : `저축 ${n(BEFORE.save)}은 투자 ${INVEST}과 같다`}
              </text>

              <text x={14} y={194} fontSize={8.5} fill={MUTED}>
                {s === 3
                  ? `저축률은 ${pct(BEFORE.save / BEFORE.income)}에서 ${pct(AFTER.save / AFTER.income)}로 올랐다`
                  : "소비하지 않은 생산물은 투자로 잡힌다"}
              </text>
            </svg>
          </div>

          <p className="mt-5 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
            {NOTES[s]}
          </p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
