import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: sufficient 절의 ExplainedFormula — 개별 비교의 합이 전체 최적과 같다 */
const SCENES = [
  "재료비가 2씩 올랐다",
  "가격이 8로 오른다",
  "최대 금액이 8 미만인 셋은 사지 않는다",
  "각자의 선택을 더하면",
] as const;

const WTP = [10, 9, 8, 7, 6, 5] as const;
const MC = [4, 5, 6, 7, 8, 9] as const;
const SHOCK = 2;
const P_BEFORE = 7;
const P_AFTER = 8;

const mcAfter = (i: number) => MC[i] + SHOCK;
const gainAfter = (i: number) => WTP[i] - mcAfter(i);
const cumAfter = (n: number) =>
  Array.from({ length: n }, (_, i) => gainAfter(i)).reduce((a, b) => a + b, 0);

const Q_AFTER = WTP.filter((w) => w >= P_AFTER).length;
const BEST_AFTER = Math.max(
  ...Array.from({ length: WTP.length }, (_, i) => cumAfter(i + 1)),
);

const OK = "#10b981";
const WARN = "#ef4444";
const ACCENT = "#6366f1";
const MUTED = "#94a3b8";

const COL = 56;
const X0 = 96;

export default function PriceSignalViz() {
  const scenes = useAnimatedScenes(SCENES.length, 4200);
  const s = scenes.active;
  const price = s === 0 ? P_BEFORE : P_AFTER;

  const NOTES = [
    `판매자 여섯 명의 비용이 모두 ${SHOCK}씩 올랐다. 구매자는 이 사실을 모른다. 재료가 비싸졌는지 다른 곳에서 급히 쓸 일이 생겼는지도 알 수 없다.`,
    `시장에서 가격을 조정한 결과 ${P_BEFORE}에서 ${P_AFTER}로 올랐다. 사는 사람이 새로 알게 된 숫자는 이 가격 하나다.`,
    `${P_AFTER} 이상 낼 사람만 남는다. 최대 금액이 ${WTP[3]}인 한 명이 새로 빠지고 ${WTP[4]}과 ${WTP[5]}인 두 명은 전에도 사지 않았다. 각자 자기 한도를 ${P_AFTER}과 견줬을 뿐 남의 사정은 여전히 모른다.`,
    `처음 네 쌍의 차이는 ${gainAfter(0)}, ${gainAfter(1)}, ${gainAfter(2)}, ${gainAfter(3)}다. 누적 이득은 ${BEST_AFTER}에서 가장 크다. 차이가 0인 거래를 포함하면 ${Q_AFTER}쌍까지 최대를 유지한다. 누구도 미리 전체를 계산하지 않았는데 각자 결정한 수량과 같다.`,
  ] as const;

  return (
    <VizFrame
      eyebrow="값 하나가 전달하는 것"
      title="가격과 자기 숫자만 비교해도 같은 거래량이 나온다"
      description="비용이 올랐다는 소식을 듣지 못한 구매자도 새 가격에 살지 정한다."
      note="모든 판매자의 비용이 똑같이 오른다고 가정했다. 일부의 비용만 오르거나 가격이 정수가 아니면 이렇게 딱 맞아떨어지지 않을 수 있다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="값 변화에 대한 개별 반응과 전체 결과"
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
              <text x={14} y={24} fontSize={8} fontWeight={700} fill={MUTED}>
                드는 값
              </text>
              {MC.map((m, i) => (
                <g key={`m${i}`}>
                  <text x={X0 + i * COL} y={24} fontSize={9} fill={MUTED} textDecoration="line-through">
                    {m}
                  </text>
                  <text x={X0 + i * COL + 16} y={24} fontSize={10} fontWeight={700} fill={WARN}>
                    {mcAfter(i)}
                  </text>
                </g>
              ))}

              <text x={14} y={52} fontSize={8} fontWeight={700} fill={MUTED}>
                낼 수 있는
              </text>
              {WTP.map((w, i) => {
                const stays = s < 2 ? true : w >= price;
                return (
                  <text
                    key={`w${i}`}
                    x={X0 + i * COL}
                    y={52}
                    fontSize={10}
                    fontWeight={700}
                    fill={stays ? ACCENT : MUTED}
                    fillOpacity={stays ? 1 : 0.35}
                  >
                    {w}
                  </text>
                );
              })}
              {s >= 2 &&
                WTP.map((w, i) =>
                  w >= price ? null : (
                    <text key={`x${i}`} x={X0 + i * COL + 18} y={52} fontSize={8} fill={MUTED} fillOpacity={0.6}>
                      구매 안 함
                    </text>
                  ),
                )}

              <line x1={14} y1={64} x2={456} y2={64} stroke={MUTED} strokeWidth={0.75} strokeOpacity={0.4} />

              <text x={14} y={84} fontSize={8.5} fontWeight={700} fill={MUTED}>
                시장 값
              </text>
              <text x={X0} y={84} fontSize={14} fontWeight={700} fill={s === 0 ? MUTED : ACCENT}>
                {price}
              </text>
              {s >= 1 && (
                <text x={X0 + 30} y={84} fontSize={9} fill={MUTED}>
                  {P_BEFORE}에서 올라온 값 · 사는 쪽이 받는 것은 이 숫자 하나뿐
                </text>
              )}

              {s >= 3 && (
                <>
                  <text x={14} y={112} fontSize={8} fontWeight={700} fill={MUTED}>
                    쌍별 차이
                  </text>
                  {WTP.map((_, i) => {
                    const g = gainAfter(i);
                    return (
                      <text
                        key={`g${i}`}
                        x={X0 + i * COL}
                        y={112}
                        fontSize={9.5}
                        fontWeight={700}
                        fill={g > 0 ? OK : g === 0 ? MUTED : WARN}
                      >
                        {g > 0 ? "+" : ""}
                        {g}
                      </text>
                    );
                  })}
                  <text x={14} y={132} fontSize={8} fontWeight={700} fill={MUTED}>
                    누적
                  </text>
                  {WTP.map((_, i) => (
                    <text
                      key={`c${i}`}
                      x={X0 + i * COL}
                      y={132}
                      fontSize={9.5}
                      fontWeight={700}
                      fill={cumAfter(i + 1) === BEST_AFTER ? ACCENT : MUTED}
                    >
                      {cumAfter(i + 1)}
                      {i + 1 === Q_AFTER ? " ←" : ""}
                    </text>
                  ))}
                </>
              )}

              <line x1={14} y1={148} x2={456} y2={148} stroke={MUTED} strokeWidth={0.75} strokeOpacity={0.4} />
              <text x={14} y={168} fontSize={9} fontWeight={700} fill={s >= 2 ? OK : MUTED}>
                {s < 2
                  ? "구매자는 비용 변화를 모른다"
                  : `새 가격에 살 사람은 ${Q_AFTER}명이다`}
              </text>
              <text x={14} y={188} fontSize={9} fontWeight={700} fill={s === 3 ? ACCENT : MUTED}>
                {s === 3
                  ? `${Q_AFTER}쌍까지 누적 최댓값 ${BEST_AFTER}을 유지한다`
                  : "가격이 오른 원인은 알려 주지 않았다"}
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
