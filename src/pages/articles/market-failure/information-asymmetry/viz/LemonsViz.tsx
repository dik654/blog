import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: pooling·unravelling 절 — 구별할 수 없으면 좋은 것부터 빠져나간다 */
const SCENES = [
  "여섯 대가 모두 거래되면",
  "구매자는 차를 구별하지 못한다",
  "가격에 따라 나온 차들의 평균을 구한다",
  "6에 세 대만 거래된다",
] as const;

/** 판 쪽이 그 차를 갖고 있을 때의 값 */
const SELL = [2, 4, 6, 8, 10, 12] as const;
/** 산 쪽은 같은 차를 판 쪽의 몇 배로 치는가 */
const K = 1.5;
const BUY = SELL.map((v) => v * K);

const offered = (p: number) => SELL.filter((v) => v <= p).length;
const avgAt = (p: number) =>
  BUY.slice(0, offered(p)).reduce((a, b) => a + b, 0) / offered(p);
const holds = (p: number) => avgAt(p) >= p;

const P_STAR = SELL.filter(holds).reduce((a, b) => Math.max(a, b), 0);
const Q_TRADED = offered(P_STAR);
const GAIN = SELL.map((v, i) => BUY[i] - v);
const REALIZED = GAIN.slice(0, Q_TRADED).reduce((a, b) => a + b, 0);
const LOST = GAIN.slice(Q_TRADED).reduce((a, b) => a + b, 0);

const OK = "#10b981";
const WARN = "#ef4444";
const ACCENT = "#6366f1";
const MUTED = "#94a3b8";

const COL = 58;
const X0 = 116;

export default function LemonsViz() {
  const scenes = useAnimatedScenes(SCENES.length, 4200);
  const s = scenes.active;

  const NOTES = [
    `중고차 여섯 대를 판매자들은 각각 ${SELL.join(", ")}로 평가한다. 구매자는 같은 차를 ${K}배로 쳐서 ${BUY.join(", ")}로 본다. 어느 차든 구매자가 더 높게 평가하니 여섯 대를 모두 거래하면 총 ${REALIZED + LOST}의 이득이 생긴다.`,
    `구매자는 겉모습만 보고는 차를 구별하지 못한다. 부른 가격 이하로 주인이 평가한 차만 나온다는 사실은 안다. 그래서 나온 차들의 평균 가치를 기준으로 삼는다.`,
    `${SELL[0]}를 부르면 한 대가 나와 평균이 ${avgAt(2)}이고 ${SELL[2]}을 부르면 세 대가 나와 평균이 ${avgAt(6)}이다. ${SELL[3]}을 부르면 네 대가 나오는데 평균이 ${avgAt(8)}라서 가격에 못 미친다. 더 좋은 차가 나와도 먼저 나온 차들이 섞여 평균은 가격보다 천천히 오른다.`,
    `그래서 가격은 ${P_STAR}에서 멈추고 ${Q_TRADED}대만 거래된다. 남은 세 대를 구매자는 ${BUY.slice(Q_TRADED).join(", ")}로, 판매자는 ${SELL.slice(Q_TRADED).join(", ")}로 평가한다. 모두 거래하면 이득인데도 구별할 방법이 없어 ${LOST}를 잃는다.`,
  ] as const;

  return (
    <VizFrame
      eyebrow="한쪽만 알 때"
      title="차를 구별하지 못해 평균을 기준으로 삼으면 좋은 차가 시장에서 빠진다"
      description="구매자는 나온 차들의 평균만큼만 내려 한다. 그 가격에는 좋은 차를 가진 주인이 팔러 나오지 않는다."
      note="중고차 여섯 대로 줄인 예다. 판매자는 자기 차의 상태를 정확히 알고 구매자는 전혀 모른다고 가정했다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="구별할 수 없을 때 값과 거래되는 대수"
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
              <text x={14} y={26} fontSize={8} fontWeight={700} fill={MUTED}>
                {s === 2 ? "부른 값" : "몇째 차"}
              </text>
              {SELL.map((v, i) => (
                <text
                  key={`h${i}`}
                  x={X0 + i * COL}
                  y={26}
                  fontSize={8}
                  fontWeight={700}
                  fill={MUTED}
                >
                  {s === 2 ? v : `${i + 1}대`}
                </text>
              ))}

              {s !== 2 && (
                <>
                  <text x={14} y={50} fontSize={8.5} fontWeight={700} fill={MUTED}>
                    판 쪽에게는
                  </text>
                  {SELL.map((v, i) => (
                    <text
                      key={`s${i}`}
                      x={X0 + i * COL}
                      y={50}
                      fontSize={10}
                      fontWeight={700}
                      fill={s === 3 && i >= Q_TRADED ? WARN : MUTED}
                      fillOpacity={s === 3 && i >= Q_TRADED ? 0.9 : 1}
                    >
                      {v}
                    </text>
                  ))}

                  <text x={14} y={74} fontSize={8.5} fontWeight={700} fill={ACCENT}>
                    산 쪽에게는
                  </text>
                  {BUY.map((v, i) => (
                    <text
                      key={`b${i}`}
                      x={X0 + i * COL}
                      y={74}
                      fontSize={10}
                      fontWeight={700}
                      fill={s === 1 ? MUTED : ACCENT}
                      fillOpacity={s === 1 ? 0.3 : 1}
                    >
                      {s === 1 ? "?" : v}
                    </text>
                  ))}
                </>
              )}

              {s === 2 && (
                <>
                  <text x={14} y={50} fontSize={8.5} fontWeight={700} fill={MUTED}>
                    나오는 차
                  </text>
                  {SELL.map((p, i) => (
                    <text
                      key={`o${i}`}
                      x={X0 + i * COL}
                      y={50}
                      fontSize={10}
                      fontWeight={700}
                      fill={MUTED}
                    >
                      {offered(p)}대
                    </text>
                  ))}

                  <text x={14} y={74} fontSize={8.5} fontWeight={700} fill={ACCENT}>
                    그 차들의 평균
                  </text>
                  {SELL.map((p, i) => (
                    <text
                      key={`a${i}`}
                      x={X0 + i * COL}
                      y={74}
                      fontSize={10}
                      fontWeight={700}
                      fill={holds(p) ? OK : WARN}
                    >
                      {avgAt(p)}
                    </text>
                  ))}
                </>
              )}

              <line
                x1={14}
                y1={86}
                x2={456}
                y2={86}
                stroke={MUTED}
                strokeWidth={0.75}
                strokeOpacity={0.4}
              />

              {s === 0 && (
                <>
                  <text x={14} y={110} fontSize={8.5} fontWeight={700} fill={OK}>
                    거래되면 생기는
                  </text>
                  {GAIN.map((g, i) => (
                    <text
                      key={`g${i}`}
                      x={X0 + i * COL}
                      y={110}
                      fontSize={10.5}
                      fontWeight={700}
                      fill={OK}
                    >
                      +{g}
                    </text>
                  ))}
                  <text x={14} y={134} fontSize={9} fontWeight={700} fill={OK}>
                    구매자가 여섯 대를 모두 더 높게 평가한다
                  </text>
                </>
              )}

              {s === 1 && (
                <>
                  <text x={14} y={110} fontSize={9} fontWeight={700} fill={MUTED}>
                    부른 가격 이하로 주인이 평가한 차만 나온다
                  </text>
                  <text x={14} y={134} fontSize={9} fontWeight={700} fill={WARN}>
                    나온 차들의 평균 가치를 기준으로 삼는다
                  </text>
                </>
              )}

              {s === 2 && (
                <>
                  <text x={14} y={110} fontSize={8.5} fontWeight={700} fill={MUTED}>
                    평균이 값 이상인가
                  </text>
                  {SELL.map((p, i) => (
                    <text
                      key={`j${i}`}
                      x={X0 + i * COL}
                      y={110}
                      fontSize={10}
                      fontWeight={700}
                      fill={holds(p) ? OK : WARN}
                    >
                      {holds(p) ? "낸다" : "안 낸다"}
                    </text>
                  ))}
                  <text x={14} y={134} fontSize={9} fontWeight={700} fill={WARN}>
                    싼 차가 남아 있어 평균이 가격보다 천천히 오른다
                  </text>
                </>
              )}

              {s === 3 && (
                <>
                  <text x={14} y={110} fontSize={8.5} fontWeight={700} fill={MUTED}>
                    어떻게 되나
                  </text>
                  {SELL.map((_, i) => (
                    <text
                      key={`r${i}`}
                      x={X0 + i * COL}
                      y={110}
                      fontSize={9.5}
                      fontWeight={700}
                      fill={i < Q_TRADED ? OK : WARN}
                    >
                      {i < Q_TRADED ? "팔림" : "안 나옴"}
                    </text>
                  ))}
                  <text x={14} y={134} fontSize={9} fontWeight={700} fill={WARN}>
                    {P_STAR}에 {Q_TRADED}대만 거래돼 나머지 세 대에서 {LOST}를 잃는다
                  </text>
                </>
              )}

              <text
                x={14}
                y={162}
                fontSize={9}
                fontWeight={700}
                fill={s >= 2 ? WARN : s === 1 ? MUTED : OK}
              >
                {s === 3
                  ? `살린 이득 ${REALIZED} · 사라진 이득 ${LOST} · 원래 있던 이득 ${REALIZED + LOST}`
                  : s === 2
                    ? `평균이 가격 이상인 마지막 가격은 ${P_STAR}이다`
                    : s === 1
                      ? "판매자만 자기 차의 상태를 안다"
                      : `모두 거래하면 이득이 ${REALIZED + LOST}이다`}
              </text>

              <text x={14} y={186} fontSize={8.5} fill={MUTED}>
                {s === 3
                  ? "시장에 나오지 않은 세 대가 좋은 차다"
                  : "판매자가 높이 평가한 차일수록 구매자에게도 가치가 크다"}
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
