import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: three-conditions 절 — 세 조건을 차례로 거는 그림. 기준은 19차 ICLS 47항 */
const SCENES = [
  "일할 나이의 사람 100명에서 시작한다",
  "그 주에 한 시간도 일하지 않았을까?",
  "최근 넉 주에 구직 활동을 했을까?",
  "지금 일을 시작할 수 있을까?",
] as const;

/** 설명을 위해 만든 100명짜리 보기입니다. 실제 자료가 아닙니다. */
const TOTAL = 100;
const WORKED = 60;
const NOT_WORKED = TOTAL - WORKED;
const SOUGHT = 12;
const NOT_SOUGHT = NOT_WORKED - SOUGHT;
const AVAILABLE = 9;
const NOT_AVAILABLE = SOUGHT - AVAILABLE;

const WORK = "#94a3b8";
const PASS = "#6366f1";
const OUT = "#ef4444";
const FINAL = "#0ea5e9";
const MUTED = "#94a3b8";
const INK = "#334155";

const COLS = 20;
const CELL = 12;
const X0 = 24;
const Y0 = 44;

export default function ThreeGatesViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5200);
  const s = scenes.active;

  /** 각 사람이 어느 단계에서 걸러지는지 */
  const colorOf = (i: number) => {
    if (i < WORKED) return s >= 1 ? WORK : PASS;
    if (i < WORKED + NOT_SOUGHT) return s >= 2 ? OUT : PASS;
    if (i < WORKED + NOT_SOUGHT + NOT_AVAILABLE) return s >= 3 ? OUT : PASS;
    return s >= 3 ? FINAL : PASS;
  };

  const NOTES = [
    `일할 나이에 있는 사람 ${TOTAL}명 가운데 몇 명이 실업자일까? 조사 결과에 어떤 기준을 적용하는지에 따라 달라진다. 국제 기준은 세 조건을 둔다.`,
    `이 예에서는 그 주에 한 시간 이상 일한 ${WORKED}명을 취업자로 먼저 센다. 주말에 몇 시간만 일해도 한 시간 기준을 채우므로 실업자에서 빠진다.`,
    `최근 넉 주 안에 실제로 구직 활동을 했는지 본다. 남은 ${NOT_WORKED}명 가운데 ${NOT_SOUGHT}명이 일을 찾지 않아 빠진다. 이들 중에는 구직을 그만둔 사람도 있다.`,
    `자리가 생기면 지금 일을 시작할 수 있는지 묻는다. ${SOUGHT}명 중 ${NOT_AVAILABLE}명이 당장은 어려워서 빠진다. 남은 ${AVAILABLE}명이 실업자다. 이 ${AVAILABLE}명을 취업자 ${WORKED}명과 합한 수로 나누니 실업률은 ${((AVAILABLE / (WORKED + AVAILABLE)) * 100).toFixed(1)}%다.`,
  ] as const;

  return (
    <VizFrame
      eyebrow="세 개의 문"
      title="세 조건을 모두 충족하면 실업자로 센다"
      description="조사한 응답이 같아도 어떤 조건을 적용하느냐에 따라 실업자 수가 달라질 수 있다."
      note="100명은 설명을 위해 가정한 예다. 실제 자료가 아니다. 세 조건은 19차 ICLS 결의 47항에 있다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="세 조건을 차례로 걸러 실업자를 가려내는 과정"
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
              <text x={X0} y={34} fontSize={8} fontWeight={700} fill={MUTED}>
                일할 나이의 사람 {TOTAL}명
              </text>
              {Array.from({ length: TOTAL }, (_, i) => (
                <rect
                  key={i}
                  x={X0 + (i % COLS) * CELL}
                  y={Y0 + Math.floor(i / COLS) * CELL}
                  width={CELL - 3}
                  height={CELL - 3}
                  rx={1.5}
                  fill={colorOf(i)}
                  opacity={colorOf(i) === WORK || colorOf(i) === OUT ? 0.35 : 0.85}
                />
              ))}

              {/* 단계별 셈 */}
              <g>
                {[
                  { on: s >= 1, color: WORK, n: WORKED, label: "한 시간 이상 일함" },
                  { on: s >= 2, color: OUT, n: NOT_SOUGHT, label: "찾지 않음" },
                  { on: s >= 3, color: OUT, n: NOT_AVAILABLE, label: "지금은 못 함" },
                ].map((row, i) =>
                  row.on ? (
                    <g key={row.label}>
                      <rect x={288} y={44 + i * 22} width={10} height={10} rx={2} fill={row.color} opacity={0.4} />
                      <text x={304} y={53 + i * 22} fontSize={8} fill={MUTED}>
                        −{row.n} {row.label}
                      </text>
                    </g>
                  ) : null,
                )}
              </g>

              {s >= 3 && (
                <g>
                  <rect x={288} y={116} width={10} height={10} rx={2} fill={FINAL} opacity={0.85} />
                  <text x={304} y={125} fontSize={8.5} fontWeight={700} fill={FINAL}>
                    실업자 {AVAILABLE}명
                  </text>
                  <text x={288} y={146} fontSize={8} fill={MUTED}>
                    실업률 = {AVAILABLE} ÷ ({WORKED} + {AVAILABLE})
                  </text>
                  <text x={288} y={166} fontSize={15} fontWeight={700} fill={FINAL}>
                    {((AVAILABLE / (WORKED + AVAILABLE)) * 100).toFixed(1)}%
                  </text>
                </g>
              )}

              <text x={X0} y={186} fontSize={8.5} fontWeight={700} fill={INK}>
                {s === 0
                  ? "기준을 정해야 몇 명을 실업자로 셀지 알 수 있다"
                  : s === 1
                    ? `한 시간 이상 일한 ${WORKED}명은 취업자다`
                    : s === 2
                      ? `최근에 구직 활동을 하지 않은 ${NOT_SOUGHT}명이 빠진다`
                      : `세 조건을 모두 충족한 ${AVAILABLE}명이 실업자다`}
              </text>
              <text x={X0} y={196} fontSize={7.5} fill={MUTED}>
                분모는 취업자와 실업자를 더한 수다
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
