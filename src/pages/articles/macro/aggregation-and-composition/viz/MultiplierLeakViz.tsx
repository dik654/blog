import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: multiplier 절 — 도는 비율이 승수를 정하고 새는 곳이 그것을 깎는다 */
const SCENES = [
  "다시 쓰는 비율에 따라 승수가 달라진다",
  "매번 얼마를 다시 쓸까?",
  "일부를 수입품에 쓰면 국내에서 덜 돈다",
  "처음 더 쓴 돈이 같아도 증가 폭은 절반에 가까워진다",
] as const;

/** 소득이 1 늘 때 다시 쓰는 몫 */
const RATES = [0.5, 0.8, 0.9] as const;
const BASE = 0.8;
/** 다시 쓰는 것 가운데 밖으로 나가는 몫 */
const IMPORT_SHARE = 0.2;
const DOMESTIC = BASE * (1 - IMPORT_SHARE);
/** 처음 주어지는 충격 */
const SHOCK = 10;

const mult = (c: number) => 1 / (1 - c);
const ROUNDS = [0, 1, 2, 3, 4, 5].map((i) => SHOCK * BASE ** i);
const CUMS = ROUNDS.map((_, i) =>
  ROUNDS.slice(0, i + 1).reduce((a, b) => a + b, 0),
);

const n = (v: number) => (Math.round(v * 10) / 10).toString();
const n2 = (v: number) => (Math.round(v * 100) / 100).toString();

const OK = "#10b981";
const WARN = "#ef4444";
const ACCENT = "#6366f1";
const MUTED = "#94a3b8";

const X0 = 130;

export default function MultiplierLeakViz() {
  const scenes = useAnimatedScenes(SCENES.length, 4200);
  const s = scenes.active;

  const NOTES = [
    `소득이 1 늘 때 절반을 다시 쓰면 소득은 처음 지출의 ${n(mult(0.5))}배만큼 늘어난다. ${BASE}을 다시 쓰면 ${n(mult(BASE))}배, ${RATES[2]}를 쓰면 ${n(mult(RATES[2]))}배다. 다시 쓰는 비율이 1에 가까워질수록 승수는 가파르게 커진다.`,
    `다시 쓰는 비율이 ${BASE}이라고 하자. 처음 ${SHOCK}을 더 쓰면 다음에는 ${n(ROUNDS[1])}, 그다음에는 ${n(ROUNDS[2])}, ${n(ROUNDS[3])}가 이어진다. 여섯 번까지 더하면 ${n(CUMS[5])}이고, 끝까지 더하면 ${n(SHOCK * mult(BASE))}이다.`,
    `다시 쓰는 돈이 전부 국내에서 돌지는 않는다. 소비의 ${Math.round(IMPORT_SHARE * 100)}퍼센트가 수입품이면 국내에서 도는 몫은 ${BASE}에 ${1 - IMPORT_SHARE}을 곱한 ${n2(DOMESTIC)}다. 세금과 저축도 국내에서 바로 다시 쓰는 돈에서 빠진다.`,
    `승수는 ${n(mult(BASE))}배에서 약 ${n(mult(DOMESTIC))}배로 내려간다. 같은 ${SHOCK}을 더 써도 소득이 ${n(SHOCK * mult(BASE))} 늘던 데서 약 ${n(SHOCK * mult(DOMESTIC))} 늘어나는 데 그친다. 국내 소비에서 어디로 얼마나 빠지는지 모르면 승수를 구할 수 없다.`,
  ] as const;

  return (
    <VizFrame
      eyebrow="한 번이 몇 번이 되는가"
      title="처음 쓴 돈이 만든 소득은 국내에서 다시 쓴 몫에 달렸다"
      description="다시 쓰는 비율이 높으면 소득이 더 늘고 그중 일부가 나라 밖으로 나가면 증가 폭이 줄어든다."
      note="가격과 이자율은 고정하고 다시 쓰는 비율도 소득 구간마다 같다고 두었다. 실제로는 가격과 이자율이 모두 움직인다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="도는 비율과 새는 곳이 정하는 크기"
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
              {s === 0 && (
                <>
                  <text x={14} y={30} fontSize={8.5} fontWeight={700} fill={MUTED}>
                    다시 쓰는 몫
                  </text>
                  {RATES.map((c, i) => (
                    <text
                      key={`c${i}`}
                      x={X0 + i * 96}
                      y={30}
                      fontSize={10.5}
                      fontWeight={700}
                      fill={c === BASE ? ACCENT : MUTED}
                    >
                      {c}
                    </text>
                  ))}

                  <text x={14} y={64} fontSize={8.5} fontWeight={700} fill={MUTED}>
                    안 도는 몫
                  </text>
                  {RATES.map((c, i) => (
                    <text
                      key={`l${i}`}
                      x={X0 + i * 96}
                      y={64}
                      fontSize={10}
                      fontWeight={700}
                      fill={MUTED}
                    >
                      {n(1 - c)}
                    </text>
                  ))}

                  <line
                    x1={14}
                    y1={80}
                    x2={456}
                    y2={80}
                    stroke={MUTED}
                    strokeWidth={0.75}
                    strokeOpacity={0.4}
                  />

                  <text x={14} y={108} fontSize={8.5} fontWeight={700} fill={OK}>
                    불어나는 크기
                  </text>
                  {RATES.map((c, i) => (
                    <text
                      key={`m${i}`}
                      x={X0 + i * 96}
                      y={108}
                      fontSize={12}
                      fontWeight={700}
                      fill={c === BASE ? OK : MUTED}
                    >
                      {n(mult(c))}배
                    </text>
                  ))}

                  <text x={14} y={140} fontSize={9} fontWeight={700} fill={OK}>
                    다시 쓰지 않는 몫의 역수다. 그 몫이 줄면 승수는 빠르게 커진다
                  </text>
                </>
              )}

              {s >= 1 && s <= 1 && (
                <>
                  <text x={14} y={30} fontSize={8} fontWeight={700} fill={MUTED}>
                    몇째 바퀴
                  </text>
                  {ROUNDS.map((_, i) => (
                    <text
                      key={`h${i}`}
                      x={110 + i * 58}
                      y={30}
                      fontSize={8}
                      fontWeight={700}
                      fill={MUTED}
                    >
                      {i + 1}째
                    </text>
                  ))}

                  <text x={14} y={60} fontSize={8.5} fontWeight={700} fill={ACCENT}>
                    그 바퀴의 금액
                  </text>
                  {ROUNDS.map((v, i) => (
                    <text
                      key={`r${i}`}
                      x={110 + i * 58}
                      y={60}
                      fontSize={10.5}
                      fontWeight={700}
                      fill={ACCENT}
                    >
                      {n(v)}
                    </text>
                  ))}

                  <text x={14} y={90} fontSize={8.5} fontWeight={700} fill={OK}>
                    거기까지 합
                  </text>
                  {CUMS.map((v, i) => (
                    <text
                      key={`u${i}`}
                      x={110 + i * 58}
                      y={90}
                      fontSize={10}
                      fontWeight={700}
                      fill={OK}
                    >
                      {n(v)}
                    </text>
                  ))}

                  <line
                    x1={14}
                    y1={106}
                    x2={456}
                    y2={106}
                    stroke={MUTED}
                    strokeWidth={0.75}
                    strokeOpacity={0.4}
                  />

                  <text x={14} y={134} fontSize={9} fontWeight={700} fill={OK}>
                    총 {n(SHOCK * mult(BASE))} 중 여섯 번까지 더한 값이 {n(CUMS[5])}다
                  </text>
                </>
              )}

              {s >= 2 && (
                <>
                  <text x={14} y={30} fontSize={8.5} fontWeight={700} fill={MUTED}>
                    다시 쓰는 몫
                  </text>
                  <text x={X0} y={30} fontSize={10.5} fontWeight={700} fill={ACCENT}>
                    {BASE}
                  </text>

                  <text x={14} y={58} fontSize={8.5} fontWeight={700} fill={WARN}>
                    그중 밖으로 나가는
                  </text>
                  <text x={X0} y={58} fontSize={10.5} fontWeight={700} fill={WARN}>
                    {IMPORT_SHARE}
                  </text>
                  <text x={X0 + 66} y={58} fontSize={8.5} fill={MUTED}>
                    수입품을 사는 몫이다
                  </text>

                  <text x={14} y={86} fontSize={8.5} fontWeight={700} fill={MUTED}>
                    안에서 도는 몫
                  </text>
                  <text x={X0} y={86} fontSize={10.5} fontWeight={700} fill={OK}>
                    {BASE} &times; {1 - IMPORT_SHARE} = {n2(DOMESTIC)}
                  </text>

                  <line
                    x1={14}
                    y1={102}
                    x2={456}
                    y2={102}
                    stroke={MUTED}
                    strokeWidth={0.75}
                    strokeOpacity={0.4}
                  />

                  <text x={14} y={130} fontSize={8.5} fontWeight={700} fill={MUTED}>
                    불어나는 크기
                  </text>
                  <text x={X0} y={130} fontSize={11} fontWeight={700} fill={MUTED}>
                    {n(mult(BASE))}배
                  </text>
                  <text x={X0 + 56} y={130} fontSize={11} fontWeight={700} fill={MUTED}>
                    &rarr;
                  </text>
                  <text x={X0 + 88} y={130} fontSize={11} fontWeight={700} fill={WARN}>
                    {n(mult(DOMESTIC))}배
                  </text>

                  {s === 3 && (
                    <>
                      <text x={14} y={158} fontSize={8.5} fontWeight={700} fill={MUTED}>
                        같은 {SHOCK}이 낳는 것
                      </text>
                      <text x={X0} y={158} fontSize={11} fontWeight={700} fill={MUTED}>
                        {n(SHOCK * mult(BASE))}
                      </text>
                      <text x={X0 + 56} y={158} fontSize={11} fontWeight={700} fill={MUTED}>
                        &rarr;
                      </text>
                      <text x={X0 + 88} y={158} fontSize={11} fontWeight={700} fill={WARN}>
                        {n(SHOCK * mult(DOMESTIC))}
                      </text>
                    </>
                  )}
                </>
              )}

              <text
                x={14}
                y={182}
                fontSize={9}
                fontWeight={700}
                fill={s >= 2 ? WARN : OK}
              >
                {s === 3
                  ? "어디로 얼마나 빠지는지 알아야 승수를 구할 수 있다"
                  : s === 2
                    ? "세금과 저축도 바로 쓰는 돈에서 빠진다"
                    : s === 1
                      ? "매번 같은 비율로 작아지므로 합은 유한하다"
                      : "승수는 소득이 얼마나 늘어날지 나타낸다. 속도는 알 수 없다"}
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
