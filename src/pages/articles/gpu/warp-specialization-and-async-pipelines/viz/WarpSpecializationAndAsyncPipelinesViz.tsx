import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 한 mechanism: stage 4개짜리 shared memory ring 을 producer 가 TMA 로 채우고
 * consumer 가 wgmma 로 비우며, full·empty mbarrier 의 phase 가 한 바퀴마다 뒤집히는 과정.
 * 각 장면은 ring 의 한 시점이다. stage 높이는 고정, control row 는 아래 고정 row.
 */
const SCENES = [
  "생산자가 네 칸에 복사를 요청한다",
  "0번 칸을 다 채우면 소비자가 읽는다",
  "읽기를 마친 0번 칸에 다음 입력을 넣는다",
  "생산자가 최대 세 벌 앞서간다",
] as const;

const NOTES = [
  "처음에는 모든 칸이 비어 있다. 생산자가 k=0부터 k=3까지 연달아 TMA에 요청한다. 소비자는 full[0]에서 0번 차례의 완료를 기다린다.",
  "0번 칸에 32KiB가 다 오면 full[0]에서 0번 차례가 끝난다. 소비자는 wgmma를 실행하고 생산자는 빈 칸이 없어 empty[0]에서 기다린다.",
  "소비자가 0번 칸을 다 읽고 empty[0]에 알리면 생산자가 같은 칸에 k=4를 요청한다. 이번에는 1번 차례다. 소비자는 1번 칸을 읽는다.",
  "이 순간에는 소비자가 k=3을 계산하는 동안 생산자가 k=6을 요청한다. 세 벌을 계산하는 동안 다음 입력이 제때 오면 소비자가 기다리지 않고 계속 일할 수 있다.",
] as const;

type StageState = "empty" | "loading" | "full" | "reading";

interface Stage {
  k: number | null;
  state: StageState;
  phase: 0 | 1;
}

const RING: readonly (readonly Stage[])[] = [
  [
    { k: 0, state: "loading", phase: 0 },
    { k: 1, state: "loading", phase: 0 },
    { k: 2, state: "loading", phase: 0 },
    { k: 3, state: "loading", phase: 0 },
  ],
  [
    { k: 0, state: "reading", phase: 0 },
    { k: 1, state: "full", phase: 0 },
    { k: 2, state: "loading", phase: 0 },
    { k: 3, state: "loading", phase: 0 },
  ],
  [
    { k: 4, state: "loading", phase: 1 },
    { k: 1, state: "reading", phase: 0 },
    { k: 2, state: "full", phase: 0 },
    { k: 3, state: "full", phase: 0 },
  ],
  [
    { k: 4, state: "full", phase: 1 },
    { k: 5, state: "full", phase: 1 },
    { k: 6, state: "loading", phase: 1 },
    { k: 3, state: "reading", phase: 0 },
  ],
];

/** 장면별 producer·consumer 위치와 상태 문구 */
const POINTERS = [
  { producer: 3, consumer: 0, producerNote: "TMA에 k=3 요청", consumerNote: "0번 입력 대기" },
  { producer: 0, consumer: 0, producerNote: "0번 반환 대기", consumerNote: "wgmma k=0" },
  { producer: 0, consumer: 1, producerNote: "TMA에 k=4 요청", consumerNote: "wgmma k=1" },
  { producer: 2, consumer: 3, producerNote: "TMA에 k=6 요청", consumerNote: "wgmma k=3" },
] as const;

const VIEW_W = 520;
const VIEW_H = 284;
const STAGE_W = 96;
const STAGE_H = 64;
const GAP = 24;
const LEFT = (VIEW_W - (4 * STAGE_W + 3 * GAP)) / 2;
const TOP = 92;

const STATE_CLASS: Record<StageState, string> = {
  empty: "fill-muted/40 stroke-border",
  loading: "fill-primary/15 stroke-primary/60",
  full: "fill-primary/45 stroke-primary",
  reading: "fill-primary/75 stroke-primary",
};

const STATE_LABEL: Record<StageState, string> = {
  empty: "빈 칸",
  loading: "복사 중",
  full: "도착",
  reading: "계산 중",
};

export default function WarpSpecializationAndAsyncPipelinesViz() {
  const scenes = useAnimatedScenes(SCENES.length, 3000);
  const active = scenes.active;
  const ring = RING[active];
  const pointer = POINTERS[active];
  const readX = LEFT + pointer.consumer * (STAGE_W + GAP) + STAGE_W / 2;

  return (
    <VizFrame
      eyebrow="공유 메모리의 원형 버퍼"
      title="앞에서 네 칸을 채우면 뒤따라 읽고 비운다"
      description="공유 메모리 네 칸에서 위 화살표는 생산자가 복사를 요청하거나 기다리는 칸을 가리킨다. 아래 화살표는 소비자가 읽거나 기다리는 칸이다. 칸 밑의 숫자는 칸 번호와 이번 입력을 읽기 위해 확인할 차례다."
      note="한 칸에 32KiB씩 담는다. k는 K 방향의 입력 번호다. 두 소비자 그룹을 하나로 그렸고 empty의 차례와 wgmma 명령을 묶고 기다리는 과정은 생략했다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="공유 메모리의 네 칸을 생산자가 채우고 소비자가 읽는 과정"
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-0 min-w-0 flex-col overflow-visible outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary md:h-[min(32rem,calc(100svh-15rem))] md:min-h-[26rem] md:overflow-y-auto"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-xs font-black text-primary">
            장면 · {String(active + 1).padStart(2, "0")}
          </p>
          <h4 className="mt-2 text-base font-bold">{SCENES[active]}</h4>

          <div className="mt-4 w-full min-w-0 overflow-x-auto">
            <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="h-auto w-full max-w-full" role="img" aria-label={SCENES[active]}>
              {/* producer 행 */}
              <text x={LEFT} y={22} className="fill-foreground font-mono text-[17px]">
                생산자 · 0번 그룹
              </text>
              <text x={LEFT + 4 * STAGE_W + 3 * GAP} y={22} textAnchor="end" className="fill-muted-foreground font-mono text-[16px]">
                {pointer.producerNote}
              </text>
              {(() => {
                const cx = LEFT + pointer.producer * (STAGE_W + GAP) + STAGE_W / 2;
                return (
                  <g>
                    <line x1={cx} y1={34} x2={cx} y2={TOP - 12} className="stroke-primary" strokeWidth={1.25} />
                    <polygon points={`${cx - 5},${TOP - 14} ${cx + 5},${TOP - 14} ${cx},${TOP - 5}`} className="fill-primary" />
                  </g>
                );
              })()}

              {/* stage ring */}
              {ring.map((stage, index) => {
                const x = LEFT + index * (STAGE_W + GAP);
                return (
                  <g key={index}>
                    <rect x={x} y={TOP} width={STAGE_W} height={STAGE_H} className={STATE_CLASS[stage.state]} strokeWidth={1} strokeDasharray={stage.state === "loading" ? "4 3" : undefined} />
                    <text x={x + STAGE_W / 2} y={TOP + 26} textAnchor="middle" className={stage.state === "reading" ? "fill-background font-mono text-[18px]" : "fill-foreground font-mono text-[19px]"}>
                      {stage.k === null ? "—" : `k=${stage.k}`}
                    </text>
                    <text x={x + STAGE_W / 2} y={TOP + 46} textAnchor="middle" className={stage.state === "reading" ? "fill-background font-mono text-[16px]" : "fill-muted-foreground font-mono text-[16px]"}>
                      {STATE_LABEL[stage.state]}
                    </text>
                    <text x={x + STAGE_W / 2} y={TOP + STAGE_H + 20} textAnchor="middle" className="fill-muted-foreground font-mono text-[16px]">
                      {`${index}번·차례${stage.phase}`}
                    </text>
                    {index < 3 ? (
                      <line x1={x + STAGE_W + 4} y1={TOP + STAGE_H / 2} x2={x + STAGE_W + GAP - 4} y2={TOP + STAGE_H / 2} className="stroke-border" strokeWidth={1} />
                    ) : null}
                  </g>
                );
              })}
              {/* ring 이 닫히는 되돌림 선 */}
              <path
                d={`M 488 124 H 506 V 204 H ${readX + 9} M ${readX - 9} 204 H 14 V 124 H 29`}
                className="fill-none stroke-muted-foreground"
                strokeWidth={1}
              />

              <polygon points="23,120 31,124 23,128" className="fill-muted-foreground" />
              {/* consumer 행 */}
              {(() => {
                const cx = readX;
                const base = TOP + STAGE_H + 24;
                return (
                  <g>
                    <polygon points={`${cx - 5},${base + 9} ${cx + 5},${base + 9} ${cx},${base}`} className="fill-primary" />
                    <line x1={cx} y1={base + 9} x2={cx} y2={base + 66} className="stroke-primary" strokeWidth={1.25} />
                  </g>
                );
              })()}
              <text x={LEFT} y={VIEW_H - 10} className="fill-foreground font-mono text-[17px]">
                소비자 · 1·2번 그룹
              </text>
              <text x={LEFT + 4 * STAGE_W + 3 * GAP} y={VIEW_H - 10} textAnchor="end" className="fill-muted-foreground font-mono text-[16px]">
                {pointer.consumerNote}
              </text>
            </svg>
          </div>

          <p className="mt-4 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
            {NOTES[active]}
          </p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
