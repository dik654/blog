import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: signaling 절 — 값비싼 표시가 유형을 갈라내지만 그 값은 남지 않는다 */
const SCENES = [
  "구별할 수 없으면 둘 다 평균을 받는다",
  "자격증 취득 비용은 두 유형이 다르다",
  "두 단위를 요구하면 한쪽만 딴다",
  "두 사람에게 남는 몫은 줄었다",
] as const;

/** 일을 실제로 해내는 양 */
const HIGH = 12;
const LOW = 6;
/** 표시 한 단위를 얻는 데 드는 값 */
const COST_HIGH = 1;
const COST_LOW = 4;
/** 요구하는 표시의 단위 수 */
const S = 2;

const POOLED = (HIGH + LOW) / 2;
const NET_HIGH = HIGH - COST_HIGH * S;
const IMITATE_LOW = HIGH - COST_LOW * S;
const PAIR_SEPARATE = NET_HIGH + LOW;
const PAIR_POOLED = 2 * POOLED;
const BURNED = PAIR_POOLED - PAIR_SEPARATE;

const OK = "#10b981";
const WARN = "#ef4444";
const ACCENT = "#6366f1";
const MUTED = "#94a3b8";

const X0 = 150;
const X1 = 290;

export default function SignalCostViz() {
  const scenes = useAnimatedScenes(SCENES.length, 4200);
  const s = scenes.active;

  const NOTES = [
    `한쪽은 ${HIGH}만큼 일하고 다른 쪽은 ${LOW}만큼 일한다. 겉으로 구별할 수 없고 절반씩 섞였다면 둘 다 평균인 ${POOLED}를 받는다. 일을 잘하는 쪽은 ${HIGH - POOLED}만큼 덜 받고 다른 쪽은 ${POOLED - LOW}만큼 더 받는다.`,
    `자격증이나 학위가 능력은 전혀 바꾸지 않고 비용만 든다고 하자. 한 단위에 일을 잘하는 쪽은 ${COST_HIGH}, 다른 쪽은 ${COST_LOW}가 든다는 점이 중요하다.`,
    `자격증 ${S}단위를 갖춘 사람에게만 ${HIGH}를 준다. 잘하는 쪽은 ${HIGH} − ${COST_HIGH * S} = ${NET_HIGH}이라 자격증 없이 ${LOW}을 받는 것보다 낫다. 다른 쪽은 ${HIGH} − ${COST_LOW * S} = ${IMITATE_LOW}라 ${LOW}보다 적어서 따라 하지 않는다.`,
    `둘을 구별하게 됐지만 두 사람 몫을 합치면 ${NET_HIGH} + ${LOW} = ${PAIR_SEPARATE}이다. 섞였을 때는 ${PAIR_POOLED}이었으니 ${BURNED}가 줄었다. 그 ${BURNED}가 자격증을 따는 비용이다. 해내는 일은 늘지 않았다.`,
  ] as const;

  return (
    <VizFrame
      eyebrow="갈라내는 값"
      title="자격증으로 구별한 뒤 취득 비용만큼 합이 줄었다"
      description="자격증을 따는 비용이 달라야 한쪽만 딴다. 능력이 그대로라면 그 비용만큼 전체 몫이 줄어든다."
      note="두 유형이 절반씩 섞였다고 가정했다. 자격증을 따도 일하는 능력은 전혀 바뀌지 않는 예다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="표시 비용과 갈라짐"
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
              <text x={X0} y={26} fontSize={8.5} fontWeight={700} fill={ACCENT}>
                잘하는 쪽
              </text>
              <text x={X1} y={26} fontSize={8.5} fontWeight={700} fill={MUTED}>
                못하는 쪽
              </text>

              <text x={14} y={50} fontSize={8.5} fontWeight={700} fill={MUTED}>
                실제로 해내는 양
              </text>
              <text x={X0} y={50} fontSize={10.5} fontWeight={700} fill={ACCENT}>
                {HIGH}
              </text>
              <text x={X1} y={50} fontSize={10.5} fontWeight={700} fill={MUTED}>
                {LOW}
              </text>

              <g opacity={s === 0 ? 1 : 0.25}>
                <text x={14} y={74} fontSize={8.5} fontWeight={700} fill={MUTED}>
                  섞여 있으면 받는 값
                </text>
                <text x={X0} y={74} fontSize={10.5} fontWeight={700} fill={s === 0 ? WARN : MUTED}>
                  {POOLED}
                </text>
                <text x={X1} y={74} fontSize={10.5} fontWeight={700} fill={s === 0 ? OK : MUTED}>
                  {POOLED}
                </text>
                <text x={X1 + 60} y={74} fontSize={8.5} fill={MUTED}>
                  {s === 0 ? `잘하는 쪽이 ${HIGH - POOLED}만큼 덜 받는다` : ""}
                </text>
              </g>

              <line
                x1={14}
                y1={86}
                x2={456}
                y2={86}
                stroke={MUTED}
                strokeWidth={0.75}
                strokeOpacity={0.4}
              />

              {s >= 1 && (
                <>
                  <text x={14} y={110} fontSize={8.5} fontWeight={700} fill={MUTED}>
                    표시 한 단위에 드는 값
                  </text>
                  <text x={X0} y={110} fontSize={10.5} fontWeight={700} fill={OK}>
                    {COST_HIGH}
                  </text>
                  <text x={X1} y={110} fontSize={10.5} fontWeight={700} fill={WARN}>
                    {COST_LOW}
                  </text>
                </>
              )}

              {s >= 2 && (
                <>
                  <text x={14} y={134} fontSize={8.5} fontWeight={700} fill={MUTED}>
                    {S}단위를 갖추면
                  </text>
                  <text x={X0} y={134} fontSize={10} fontWeight={700} fill={OK}>
                    {HIGH} &minus; {COST_HIGH * S} = {NET_HIGH}
                  </text>
                  <text x={X1} y={134} fontSize={10} fontWeight={700} fill={WARN}>
                    {HIGH} &minus; {COST_LOW * S} = {IMITATE_LOW}
                  </text>

                  <text x={14} y={156} fontSize={8.5} fontWeight={700} fill={MUTED}>
                    안 갖추면
                  </text>
                  <text x={X0} y={156} fontSize={10} fontWeight={700} fill={MUTED}>
                    {LOW}
                  </text>
                  <text x={X1} y={156} fontSize={10} fontWeight={700} fill={OK}>
                    {LOW}
                  </text>

                  <text x={14} y={176} fontSize={9} fontWeight={700} fill={s === 3 ? MUTED : OK}>
                    잘하는 쪽만 자격증을 따 둘을 구별할 수 있다
                  </text>
                </>
              )}

              {s === 3 && (
                <>
                  <text x={14} y={194} fontSize={9} fontWeight={700} fill={WARN}>
                    합은 {PAIR_SEPARATE}으로 섞였을 때의 {PAIR_POOLED}보다 {BURNED}만큼 적다
                  </text>
                  <text x={X1 + 60} y={134} fontSize={8.5} fill={WARN}>
                    따라 하지 않는다
                  </text>
                </>
              )}

              {s === 1 && (
                <text x={14} y={134} fontSize={9} fontWeight={700} fill={ACCENT}>
                  이 비용이 유형마다 달라야 구별할 수 있다
                </text>
              )}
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
