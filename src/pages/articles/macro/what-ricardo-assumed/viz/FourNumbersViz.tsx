import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: overview·both-better·inside-vs-outside 절. 네 숫자는 Ricardo(1817) 초판 6장(3판 기준 7장) */
const SCENES = [
  "두 나라에서 각각 몇 명이 필요할까?",
  "포르투갈은 두 물건 모두 사람이 덜 든다",
  "그래도 두 나라는 교역한다",
  "국내에서는 같은 비율이 이어지지 않는다",
] as const;

/** 한 해 동안 그 물건을 만드는 데 드는 사람 수 */
const COST = {
  england: { cloth: 100, wine: 120 },
  portugal: { cloth: 90, wine: 80 },
} as const;

const ENG = "#6366f1";
const POR = "#0ea5e9";
const MARK = "#ef4444";
const MUTED = "#94a3b8";
const INK = "#334155";

export default function FourNumbersViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5200);
  const s = scenes.active;

  const NOTES = [
    `한 해 일해서 각 물건 한 몫을 만드는 데 필요한 인원이다. 영국은 옷감 ${COST.england.cloth}명과 포도주 ${COST.england.wine}명이다. 포르투갈은 옷감 ${COST.portugal.cloth}명과 포도주 ${COST.portugal.wine}명이다.`,
    `포르투갈과 영국을 견주면 옷감은 ${COST.portugal.cloth} 대 ${COST.england.cloth}, 포도주는 ${COST.portugal.wine} 대 ${COST.england.wine}이다. 두 물건 모두 포르투갈에서 사람이 덜 든다.`,
    `포르투갈은 그래도 포도주를 보내고 영국에서 옷감을 받아 온다. 영국은 ${COST.england.cloth}명이 한 해 일한 몫을 주고 포르투갈의 ${COST.portugal.wine}명이 한 해 일한 몫을 받는다. 왜 이 거래로 이득을 보는지는 1장에서 봤다.`,
    `리카도(Ricardo)는 바로 다음 문장에서 같은 나라 안에서는 ${COST.england.cloth}명분을 ${COST.portugal.wine}명분과 바꾸는 비율이 이어지지 않는다고 했다. 이 예에서 나라 사이에만 가능한 이유는 무엇일까?`,
  ] as const;

  const rows = [
    { key: "cloth", label: "옷감" },
    { key: "wine", label: "포도주" },
  ] as const;

  return (
    <VizFrame
      eyebrow="네 숫자"
      title="나라 사이에서 가능한 이 교환이 국내에서는 이어지지 않는다"
      description="한 나라가 두 물건을 모두 적은 노동으로 만들어도 교역이 일어난다. 리카도는 국내에서는 같은 비율의 교환이 이어지지 않는다고 봤다."
      note="네 수는 Ricardo 『On the Principles of Political Economy, and Taxation』(1817) 초판 6장(3판 기준 7장) 「On Foreign Trade」의 예시에서 그대로 가져왔다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="두 나라의 생산에 드는 사람 수와 교환의 비율"
        onKeyDown={scenes.onKeyDown}
        className="flex h-[min(30rem,calc(100svh-15rem))] min-h-[23rem] min-w-0 flex-col max-[389px]:[&_[data-viz-mobile-controls]>p]:min-h-[3rem] overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">
            Scene · {String(s + 1).padStart(2, "0")}
          </p>
          <h4 className="mt-2 text-base font-bold min-h-[3rem] min-[390px]:min-h-0">{SCENES[s]}</h4>

          <div className="mt-4 w-full min-w-0 overflow-x-auto">
            <svg
              viewBox="0 0 480 200"
              role="img"
              aria-label={SCENES[s]}
              className="h-auto w-full min-w-[30rem] max-w-2xl"
            >
              <text x={118} y={38} fontSize={8.5} fontWeight={700} fill={ENG} textAnchor="middle">
                영국
              </text>
              <text x={232} y={38} fontSize={8.5} fontWeight={700} fill={POR} textAnchor="middle">
                포르투갈
              </text>
              <text x={20} y={38} fontSize={8} fontWeight={700} fill={MUTED}>
                드는 사람 수
              </text>

              {rows.map((r, i) => {
                const e = COST.england[r.key];
                const p = COST.portugal[r.key];
                const y = 62 + i * 46;
                return (
                  <g key={r.key}>
                    <text x={20} y={y + 16} fontSize={8.5} fontWeight={700} fill={INK}>
                      {r.label}
                    </text>
                    <rect x={72} y={y} width={e * 0.62} height={22} rx={2} fill={ENG} opacity={0.75} />
                    <text x={76 + e * 0.62} y={y + 15} fontSize={9} fontWeight={700} fill={ENG}>
                      {e}
                    </text>
                    <rect x={72} y={y + 24} width={p * 0.62} height={22} rx={2} fill={POR} opacity={0.75} />
                    <text x={76 + p * 0.62} y={y + 39} fontSize={9} fontWeight={700} fill={POR}>
                      {p}
                    </text>
                    {s === 1 && (
                      <text x={196} y={y + 39} fontSize={8} fontWeight={700} fill={MARK}>
                        포르투갈이 {e - p}명 적음
                      </text>
                    )}
                  </g>
                );
              })}

              {s >= 2 && (
                <g>
                  <line x1={296} y1={70} x2={360} y2={70} stroke={ENG} strokeWidth={1.25} />
                  <text x={328} y={64} fontSize={8} fontWeight={700} fill={ENG} textAnchor="middle">
                    옷감 {COST.england.cloth}명분 →
                  </text>
                  <line x1={296} y1={96} x2={360} y2={96} stroke={POR} strokeWidth={1.25} />
                  <text x={328} y={110} fontSize={8} fontWeight={700} fill={POR} textAnchor="middle">
                    ← 포도주 {COST.portugal.wine}명분
                  </text>
                  <text x={386} y={84} fontSize={14} fontWeight={700} fill={MARK}>
                    {COST.england.cloth} ↔ {COST.portugal.wine}
                  </text>
                </g>
              )}

              {s === 3 && (
                <g>
                  <rect x={290} y={122} width={176} height={42} rx={4} fill={MARK} opacity={0.1} stroke={MARK} strokeWidth={1.25} strokeDasharray="4 3" />
                  <text x={378} y={140} fontSize={8} fontWeight={700} fill={MARK} textAnchor="middle">
                    같은 나라 안의 두 사람 사이
                  </text>
                  <text x={378} y={155} fontSize={8} fontWeight={700} fill={MARK} textAnchor="middle">
                    이 비율은 이어지지 않는다
                  </text>
                </g>
              )}

              <text x={20} y={186} fontSize={8.5} fontWeight={700} fill={INK}>
                {s === 0
                  ? "필요한 인원을 네 수로 적는다"
                  : s === 1
                    ? "옷감과 포도주 모두 포르투갈에서 사람이 덜 든다"
                    : s === 2
                      ? `영국은 ${COST.england.cloth}명분을 주고 ${COST.portugal.wine}명분을 받는다`
                      : "국내에서는 같은 비율이 이어지지 않는다"}
              </text>
              <text x={20} y={196} fontSize={7.5} fill={MUTED}>
                숫자는 한 해 일해서 한 몫을 만드는 데 필요한 인원이다
              </text>
            </svg>
          </div>

          <p className="mt-5 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground min-h-[12.25rem] min-[390px]:min-h-[8.75rem] sm:min-h-0">
            {NOTES[s]}
          </p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
