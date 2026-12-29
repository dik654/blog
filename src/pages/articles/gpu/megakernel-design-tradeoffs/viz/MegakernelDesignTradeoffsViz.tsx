import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 한 mechanism: 같은 task 열이 kernel 경계를 가질 때와 megakernel 하나 안에서
 * 흐를 때 SM 4개의 시간축이 어떻게 달라지는지. 장면마다 launch·tail → 채움 →
 * 완료 대기(대) → register 상한 → 결과 순서로 원인과 상태 변화를 보여 준다.
 * 시간 축(µs)과 register 수는 본문의 가정값이다.
 */
const SCENES = [
  "커널 두 개로 실행",
  "다음 작업으로 빈자리 채우기",
  "카운터를 확인하며 대기",
  "레지스터 때문에 워프 수가 준다",
  "결과 · 같은 일, 다른 길이",
] as const;

const NOTES = [
  "SM 4개가 A 작업 6개를 두 차례에 나눠 맡는다. 둘째 차례에 SM2와 SM3가 쉰다. 마지막 A가 끝나고 B를 호출하면 43µs에 일이 끝난다.",
  "A와 B를 한 커널로 합친다. B는 같은 번호의 A가 만든 결과만 기다린다. 12µs에 비는 SM에 B를 넣으면 32µs에 끝난다.",
  "20µs에 SM2가 B4를 맡지만 A4는 24µs에 끝난다. 카운터가 1이 될 때까지 4µs 동안 값을 계속 읽느라 명령 발행 기회를 쓴다. 이 대기가 식의 동기화 비용이다.",
  "레지스터는 스레드당 최대 128개로 고정한다. 40개면 충분한 B도 128개를 잡아 SM당 워프 상한이 51개에서 16개로 준다. 대기를 덜 가려 B 하나가 8µs에서 11µs로 늘어난다고 하자.",
  "따로 실행하면 43µs, 바로 이어서 실행하면 32µs다. 카운터를 기다리는 4µs는 다른 계산과 겹칠 수 있다. 레지스터 제약으로 B가 3µs 더 걸려도 35µs에 끝나므로 8µs를 아낀다.",
] as const;

type Kind = "A" | "B" | "idle" | "wait" | "launch";
type Bar = { sm: number; t0: number; t1: number; kind: Kind; label: string };

// 시간 축: 0~48 µs. SM 4개. 모든 장면이 같은 viewBox 를 써서 stage 가 흔들리지 않는다.
const T_MAX = 48;
const X0 = 44;
const X1 = 332;
const ROW_Y = 30;
const ROW_H = 26;
const ROW_GAP = 8;

const x = (t: number) => X0 + ((X1 - X0) * t) / T_MAX;
const y = (sm: number) => ROW_Y + sm * (ROW_H + ROW_GAP);

const A_TASKS: Bar[] = [
  { sm: 0, t0: 0, t1: 12, kind: "A", label: "A0" },
  { sm: 1, t0: 0, t1: 12, kind: "A", label: "A1" },
  { sm: 2, t0: 0, t1: 12, kind: "A", label: "A2" },
  { sm: 3, t0: 0, t1: 12, kind: "A", label: "A3" },
  { sm: 0, t0: 12, t1: 24, kind: "A", label: "A4" },
  { sm: 1, t0: 12, t1: 24, kind: "A", label: "A5" },
];

const SCENE_BARS: readonly (readonly Bar[])[] = [
  [
    ...A_TASKS,
    { sm: 2, t0: 12, t1: 24, kind: "idle", label: "쉼" },
    { sm: 3, t0: 12, t1: 24, kind: "idle", label: "쉼" },
    { sm: 0, t0: 24, t1: 27, kind: "launch", label: "" },
    { sm: 1, t0: 24, t1: 27, kind: "launch", label: "" },
    { sm: 2, t0: 24, t1: 27, kind: "launch", label: "호" },
    { sm: 3, t0: 24, t1: 27, kind: "launch", label: "" },
    { sm: 0, t0: 27, t1: 35, kind: "B", label: "B0" },
    { sm: 1, t0: 27, t1: 35, kind: "B", label: "B1" },
    { sm: 2, t0: 27, t1: 35, kind: "B", label: "B2" },
    { sm: 3, t0: 27, t1: 35, kind: "B", label: "B3" },
    { sm: 0, t0: 35, t1: 43, kind: "B", label: "B4" },
    { sm: 1, t0: 35, t1: 43, kind: "B", label: "B5" },
    { sm: 2, t0: 35, t1: 43, kind: "idle", label: "쉼" },
    { sm: 3, t0: 35, t1: 43, kind: "idle", label: "쉼" },
  ],
  [
    ...A_TASKS,
    { sm: 2, t0: 12, t1: 20, kind: "B", label: "B0" },
    { sm: 3, t0: 12, t1: 20, kind: "B", label: "B1" },
    { sm: 2, t0: 20, t1: 28, kind: "B", label: "B2" },
    { sm: 3, t0: 20, t1: 28, kind: "B", label: "B3" },
    { sm: 0, t0: 24, t1: 32, kind: "B", label: "B4" },
    { sm: 1, t0: 24, t1: 32, kind: "B", label: "B5" },
  ],
  [
    ...A_TASKS,
    { sm: 2, t0: 12, t1: 20, kind: "B", label: "B0" },
    { sm: 3, t0: 12, t1: 20, kind: "B", label: "B1" },
    { sm: 2, t0: 20, t1: 24, kind: "wait", label: "대" },
    { sm: 2, t0: 24, t1: 32, kind: "B", label: "B4" },
    { sm: 3, t0: 20, t1: 28, kind: "B", label: "B3" },
    { sm: 0, t0: 24, t1: 32, kind: "B", label: "B2" },
    { sm: 1, t0: 24, t1: 32, kind: "B", label: "B5" },
  ],
  [
    ...A_TASKS,
    { sm: 2, t0: 12, t1: 23, kind: "B", label: "B0" },
    { sm: 3, t0: 12, t1: 23, kind: "B", label: "B1" },
    { sm: 2, t0: 23, t1: 34, kind: "B", label: "B2" },
    { sm: 3, t0: 23, t1: 34, kind: "B", label: "B3" },
    { sm: 0, t0: 24, t1: 35, kind: "B", label: "B4" },
    { sm: 1, t0: 24, t1: 35, kind: "B", label: "B5" },
  ],
  [],
];

const END_TIME = [43, 32, 32, 35, 0] as const;

const RESULT_BARS = [
  { label: "따로 실행", t: 43 },
  { label: "이상적인 배정", t: 32 },
  { label: "레지스터 제약 반영", t: 35 },
] as const;

function barClass(kind: Kind) {
  if (kind === "A") return "fill-primary/25 stroke-primary";
  if (kind === "B") return "fill-emerald-500/20 stroke-emerald-600";
  if (kind === "wait") return "fill-amber-500/15 stroke-amber-600";
  if (kind === "launch") return "fill-muted/60 stroke-border";
  return "fill-transparent stroke-border";
}

export default function MegakernelDesignTradeoffsViz() {
  const scenes = useAnimatedScenes(SCENES.length, 3000);
  const bars = SCENE_BARS[scenes.active];
  const endTime = END_TIME[scenes.active];
  const isResult = scenes.active === 4;
  const showCounter = scenes.active === 2;
  const showRegister = scenes.active === 3;

  return (
    <VizFrame
      eyebrow="메가커널과 전역 스케줄링"
      title="빈자리에 다음 연산을 넣으면 얼마나 빨라질까"
      description="SM 4개로 A 작업 6개와 결과를 이어받는 B 작업 6개를 처리한다. A는 한 개에 12µs, B는 8µs 걸린다. 두 커널로 실행할 때와 하나로 합쳤을 때를 비교한다."
      note="그림은 첫 작업이 시작한 때부터 시간을 잰다. 중간 호출 3µs, 스레드당 레지스터 128개와 40개, 워프 51개와 16개는 예시다. 스케줄러용 SM과 공유 메모리 페이지는 생략했다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="두 커널을 따로 실행할 때와 하나로 합칠 때 SM 네 개가 각 작업을 맡는 시간 비교"
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-full min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex min-h-0 flex-1 flex-col">
          <p className="text-[11px] font-black text-primary">
            장면 · {String(scenes.active + 1).padStart(2, "0")}
          </p>
          <h4 className="mt-2 text-base font-bold">{SCENES[scenes.active]}</h4>

          <div className="mt-4 min-w-0 overflow-x-auto">
            <svg
              viewBox="0 0 360 251"
              className="mx-auto h-auto w-full max-w-[26rem]"
              role="img"
              aria-label={SCENES[scenes.active]}
            >
              {/* 시간 축 */}
              <line x1={X0} y1={18} x2={X1} y2={18} className="stroke-border" strokeWidth={1} />
              {[0, 12, 24, 36, 48].map((t) => (
                <g key={t}>
                  <line x1={x(t)} y1={15} x2={x(t)} y2={22} className="stroke-border" strokeWidth={1} />
                  <text x={x(t)} y={12} textAnchor="middle" className="fill-muted-foreground font-mono text-[14px]">
                    {t} µs
                  </text>
                </g>
              ))}

              {isResult ? (
                RESULT_BARS.map((row, index) => (
                  <g key={row.label}>
                    <text x={X0 - 4} y={y(index) + 17} textAnchor="end" className="fill-foreground font-mono text-[14px]">
                      {index + 1}
                    </text>
                    <rect
                      x={X0}
                      y={y(index)}
                      width={x(row.t) - X0}
                      height={ROW_H}
                      className={index === 0 ? "fill-muted/60 stroke-border" : "fill-emerald-500/20 stroke-emerald-600"}
                      strokeWidth={1}
                    />
                    <text x={X0 + 6} y={y(index) + 17} className="fill-foreground font-mono text-[14px]">
                      {row.label}
                    </text>
                    <text x={x(row.t) + 5} y={y(index) + 17} className="fill-foreground font-mono text-[14px] font-bold">
                      {row.t} µs
                    </text>
                  </g>
                ))
              ) : (
                <>
                  {[0, 1, 2, 3].map((sm) => (
                    <g key={sm}>
                      <text x={X0 - 4} y={y(sm) + 17} textAnchor="end" className="fill-muted-foreground font-mono text-[14px]">
                        SM{sm}
                      </text>
                      <rect x={X0} y={y(sm)} width={X1 - X0} height={ROW_H} className="fill-transparent stroke-border/60" strokeWidth={1} strokeDasharray="2 3" />
                    </g>
                  ))}
                  {bars.map((bar, index) => (
                    <g key={`${scenes.active}-${index}`}>
                      <rect
                        x={x(bar.t0)}
                        y={y(bar.sm) + 2}
                        width={x(bar.t1) - x(bar.t0)}
                        height={ROW_H - 4}
                        className={barClass(bar.kind)}
                        strokeWidth={1}
                        strokeDasharray={bar.kind === "idle" || bar.kind === "wait" ? "3 2" : undefined}
                      />
                      {bar.label && (
                        <text
                          x={(x(bar.t0) + x(bar.t1)) / 2}
                          y={y(bar.sm) + 17}
                          textAnchor="middle"
                          className={`font-mono text-[14px] ${bar.kind === "idle" || bar.kind === "launch" ? "fill-muted-foreground" : "fill-foreground"}`}
                        >
                          {bar.label}
                        </text>
                      )}
                    </g>
                  ))}
                  {endTime > 0 && (
                    <g>
                      <line x1={x(endTime)} y1={ROW_Y - 4} x2={x(endTime)} y2={y(3) + ROW_H + 4} className="stroke-foreground" strokeWidth={1} strokeDasharray="4 2" />
                      <text x={x(endTime) - 52} y={y(3) + ROW_H + 11} className="fill-foreground font-mono text-[14px] font-bold">
                        끝 {endTime} µs
                      </text>
                    </g>
                  )}
                </>
              )}

              {/* 아래 패널: 장면별 상태 */}
              <g>
                <rect x={X0} y={175} width={X1 - X0} height={72} className="fill-transparent stroke-border" strokeWidth={1} />
                {showCounter && (
                  <>
                    <text x={X0 + 10} y={190} className="fill-foreground font-mono text-[14px] font-bold">
                      A4
                    </text>
                    <rect x={X0 + 66} y={180} width={60} height={14} className="fill-amber-500/15 stroke-amber-600" strokeWidth={1} />
                    <text x={X0 + 96} y={191} textAnchor="middle" className="fill-foreground font-mono text-[14px]">
                      0 / 1
                    </text>
                    <text x={X0 + 136} y={190} className="fill-muted-foreground font-mono text-[14px]">
                      20~24µs 대기
                    </text>
                    <rect x={X0 + 66} y={204} width={60} height={14} className="fill-emerald-500/20 stroke-emerald-600" strokeWidth={1} />
                    <text x={X0 + 96} y={215} textAnchor="middle" className="fill-foreground font-mono text-[14px]">
                      1 / 1
                    </text>
                    <text x={X0 + 136} y={214} className="fill-muted-foreground font-mono text-[14px]">
                      24µs B4 시작
                    </text>
                  </>
                )}
                {showRegister && (
                  <>
                    <text x={X0 + 10} y={190} className="fill-foreground font-mono text-[14px] font-bold">
                      배정량
                    </text>
                    <rect x={X0 + 66} y={180} width={96} height={12} className="fill-primary/25 stroke-primary" strokeWidth={1} />
                    <text x={X0 + 166} y={190} className="fill-foreground font-mono text-[14px]">
                      A 128 → 16워프
                    </text>
                    <rect x={X0 + 66} y={200} width={30} height={12} className="fill-emerald-500/20 stroke-emerald-600" strokeWidth={1} />
                    <rect x={X0 + 96} y={200} width={66} height={12} className="fill-transparent stroke-emerald-600" strokeWidth={1} strokeDasharray="3 2" />
                    <text x={X0 + 166} y={210} className="fill-foreground font-mono text-[14px]">
                      B 40 → 128개
                    </text>
                    <text x={X0 + 66} y={236} className="fill-muted-foreground font-mono text-[14px]">
                      최댓값 128개로 고정
                    </text>
                  </>
                )}
                {!showCounter && !showRegister && !isResult && (
                  <>
                    <text x={X0 + 10} y={190} className="fill-foreground font-mono text-[14px] font-bold">
                      {scenes.active === 0 ? "두 커널" : "메가커널"}
                    </text>
                    <text x={X0 + 10} y={208} className="fill-muted-foreground font-mono text-[14px]">
                      {scenes.active === 0
                        ? "두 번 호출하고 A 전체를 기다린다."
                        : "한 번 호출하고 각 A에 B를 잇는다."}
                    </text>
                    <text x={X0 + 10} y={234} className="fill-muted-foreground font-mono text-[14px]">
                      {scenes.active === 0 ? "4×43 = 172µs 중 120µs 계산" : "4×32 = 128µs 중 120µs 계산"}
                    </text>
                  </>
                )}
                {isResult && (
                  <>
                    <text x={X0 + 10} y={190} className="fill-foreground font-mono text-[14px] font-bold">
                      절약한 시간 = 줄인 대기 − 새로 든 시간
                    </text>
                    <text x={X0 + 10} y={208} className="fill-muted-foreground font-mono text-[14px]">
                      이상적인 경우 43 − 32 = 11µs 절약
                    </text>
                    <text x={X0 + 10} y={234} className="fill-muted-foreground font-mono text-[14px]">
                      제약을 반영하면 43 − 35 = 8µs 절약
                    </text>
                  </>
                )}
              </g>
            </svg>
          </div>

          <div className="mt-2 flex flex-wrap gap-4 font-mono text-[14px] text-muted-foreground">
            <span className="flex items-center gap-1">
              <span className="inline-block h-2 w-2 border border-primary bg-primary/25" /> 작업 A
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block h-2 w-2 border border-emerald-600 bg-emerald-500/20" /> 작업 B
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block h-2 w-2 border border-dashed border-amber-600" /> 완료 대기(대)
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block h-2 w-2 border border-dashed border-border" /> 쉼 또는 호출(호)
            </span>
          </div>

          <StableSceneStack
            active={scenes.active}
            scenes={NOTES.map((note) => (
              <p key={note} className="mt-4 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
                {note}
              </p>
            ))}
          />
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
        <StaticSceneList labels={SCENES} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
