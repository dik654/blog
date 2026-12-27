import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: the-check·what-broke 절 — 되먹임 고리와 실제로 일어난 일 */
const SCENES = [
  "식량이 모자라면 한 사람 몫이 줄어든다",
  "몫이 줄면 인구가 덜 늘어난다",
  "한 사람 몫은 제자리로 돌아온다",
  "실제로는 두 가정이 맞지 않았다",
] as const;

const NODES = [
  { id: 0, label: "사람이 는다", x: 90, y: 54 },
  { id: 1, label: "한 사람 몫이 준다", x: 236, y: 54 },
  { id: 2, label: "먹고살기 어려워진다", x: 236, y: 132 },
  { id: 3, label: "사람 수가 눌린다", x: 90, y: 132 },
] as const;

const LOOP = "#6366f1";
const BREAK = "#ef4444";
const FLAT = "#94a3b8";
const MUTED = "#94a3b8";
const INK = "#334155";

export default function CheckLoopViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5000);
  const s = scenes.active;

  const shown = s === 0 ? 2 : s === 1 ? 4 : 4;

  const NOTES = [
    `식량이 인구를 따라가지 못하면 한 사람 몫이 줄어든다. 앞 그림에서 1이던 몫이 약 0.31이 된 경우다.`,
    `맬서스(Malthus)는 먹고살기 어려워지면 태어나는 사람이 줄거나 살아남지 못해 인구 증가가 억제된다고 봤다. 인구가 늘어난 결과가 다시 인구의 증가를 막는다.`,
    `이런 관계가 계속 작동하면 줄어든 몫이 다시 커진다. 수확량은 계속 늘어도 장기적으로 한 사람 몫은 제자리 근처에 머문다. 이 모형의 결론이다.`,
    `지난 두 세기에는 인구와 한 사람 몫이 모두 커졌다. 모형의 두 가정이 맞지 않았다. 식량은 일정한 양씩만 늘지 않았고 한 사람 몫이 늘어도 인구가 그만큼 늘지 않았다.`,
  ] as const;

  return (
    <VizFrame
      eyebrow="되먹임 고리"
      title="인구가 늘어난 결과가 다시 인구 증가를 막으면 한 사람 몫이 제자리에 머문다"
      description="이 관계가 계속 작동하면 수확량이 늘어도 한 사람 몫은 장기적으로 오르지 않는다. 실제로 올랐다면 어느 가정이 맞지 않았는지 살펴야 한다."
      note="인구가 늘고 줄어드는 관계는 Malthus(1798)의 설명이다. 마지막 장면에서는 이 글이 이후 두 세기의 결과를 그 설명과 견줬다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="인구와 한 사람 몫 사이의 되먹임 고리와 그 가정이 깨지는 자리"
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
              <defs>
                <marker id="chk-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L6,3 L0,6 z" fill={LOOP} />
                </marker>
              </defs>

              {/* 고리의 화살표 */}
              {[
                [0, 1],
                [1, 2],
                [2, 3],
                [3, 0],
              ].map(([a, b], i) =>
                i < shown ? (
                  <line
                    key={i}
                    x1={NODES[a].x + (NODES[a].y === NODES[b].y ? 56 : 0)}
                    y1={NODES[a].y + (NODES[a].y === NODES[b].y ? 0 : 14)}
                    x2={NODES[b].x - (NODES[a].y === NODES[b].y ? 56 : 0)}
                    y2={NODES[b].y - (NODES[a].y === NODES[b].y ? 0 : 14)}
                    stroke={s === 3 && i === 3 ? BREAK : LOOP}
                    strokeWidth={1.25}
                    strokeDasharray={s === 3 && i === 3 ? "4 3" : undefined}
                    markerEnd="url(#chk-arrow)"
                  />
                ) : null,
              )}

              {NODES.map((n, i) => (
                <g key={n.id} opacity={i < (s === 0 ? 2 : 4) ? 1 : 0.25}>
                  <rect x={n.x - 54} y={n.y - 13} width={108} height={26} rx={4} fill={LOOP} opacity={0.1} stroke={LOOP} strokeWidth={1.25} />
                  <text x={n.x} y={n.y + 3} fontSize={8} fontWeight={700} fill={INK} textAnchor="middle">
                    {n.label}
                  </text>
                </g>
              ))}

              {s === 3 && (
                <g>
                  <text x={163} y={168} fontSize={8} fontWeight={700} fill={BREAK} textAnchor="middle">
                    이 영향이 약해졌다
                  </text>
                </g>
              )}

              {/* 오른쪽: 한 사람 몫의 시간 경로 */}
              <g>
                <text x={318} y={38} fontSize={8} fontWeight={700} fill={MUTED}>
                  한 사람 몫
                </text>
                <line x1={318} y1={132} x2={458} y2={132} stroke={MUTED} strokeWidth={0.75} />
                <line x1={318} y1={132} x2={318} y2={46} stroke={MUTED} strokeWidth={0.75} />
                {s >= 2 && (
                  <polyline
                    points="318,92 340,110 362,96 384,112 406,94 428,108 450,92"
                    fill="none"
                    stroke={FLAT}
                    strokeWidth={1.25}
                  />
                )}
                {s === 3 && (
                  <polyline
                    points="318,92 345,86 372,76 399,66 426,58 450,52"
                    fill="none"
                    stroke={BREAK}
                    strokeWidth={1.25}
                  />
                )}
                {s >= 2 && (
                  <text x={322} y={146} fontSize={7.5} fill={s === 3 ? MUTED : INK}>
                    {s === 3 ? "회색이 이 셈의 예측" : "오르내려도 제자리"}
                  </text>
                )}
                {s === 3 && (
                  <text x={322} y={158} fontSize={7.5} fontWeight={700} fill={BREAK}>
                    빨강이 실제로 일어난 일
                  </text>
                )}
              </g>

              <text x={14} y={186} fontSize={8.5} fontWeight={700} fill={INK}>
                {s === 0
                  ? "식량이 부족하면 한 사람 몫이 줄어든다"
                  : s === 1
                    ? "줄어든 몫이 인구 증가를 억제한다"
                    : s === 2
                      ? "이 관계가 이어지면 한 사람 몫은 제자리에 머문다"
                      : "모형에 쓴 가정 두 가지가 맞지 않았다"}
              </text>
              <text x={14} y={196} fontSize={7.5} fill={MUTED}>
                인구가 덜 반응하거나 식량이 배수로 늘면 결과가 달라진다
              </text>
            </svg>
          </div>

          <p className="mt-5 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground min-h-[14rem] min-[390px]:min-h-[10.5rem] sm:min-h-0">
            {NOTES[s]}
          </p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
