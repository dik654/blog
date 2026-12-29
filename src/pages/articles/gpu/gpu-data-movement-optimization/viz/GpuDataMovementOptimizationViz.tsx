import { Fragment } from "react";
import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 한 mechanism: global → shared → register 세 층 사이를 tile 이 내려오고 되돌아 올라가며,
 * load·compute·store 가 서로 다른 tile 에 대해 같은 시간에 진행되는 overlap 이 생기는 과정.
 * 각 장면은 한 시점의 세 층 상태이고, 마지막 장면은 합과 max 의 시간 비교다.
 * stage 높이는 고정, control row 는 아래 고정 row.
 */
const SCENES = [
  "타일 0이 오는 동안 계산이 멈춘다",
  "타일 0을 계산하며 타일 1을 읽는다",
  "타일 세 개를 읽고 계산하고 쓴다",
  "타일 100개 · 200 µs → 120.8 µs",
] as const;

const NOTES = [
  "타일 0이 HBM에서 공유 메모리로 오는 1.2µs 동안 레지스터는 비어 있고 텐서 코어는 쉰다. 첫 타일을 기다려야 하는 이 시간이 처음 채우는 시간이다.",
  "타일 0을 레지스터로 읽어 계산하는 0.8µs 동안 다음 칸으로 타일 1을 요청한다. 이동과 계산이 서로 다른 자원을 쓰므로 동시에 진행할 수 있다.",
  "타일 2를 읽으며 타일 1을 계산하고 타일 0의 결과를 레지스터에서 HBM으로 내보낸다. 세 곳이 동시에 일하면 가장 긴 읽기 시간 1.2µs가 처리 간격을 정한다.",
  "차례로 하면 한 타일에 1.2 + 0.8 = 2.0µs가 든다. 겹치면 첫 읽기 1.2µs, 중간 99구간에 99 × 1.2µs, 마지막 계산 0.8µs가 들어 모두 120.8µs다. 시작과 끝에 드는 시간은 그대로 남고 중간에는 읽는 쪽이 더 오래 걸린다.",
] as const;

type Lane = "global" | "shared" | "register";
type Motion = "load" | "compute" | "store" | "idle";

interface TileMark {
  lane: Lane;
  k: number;
  motion: Motion;
}

/** 장면별 세 층의 tile 배치 */
const MARKS: readonly (readonly TileMark[])[] = [
  [{ lane: "global", k: 0, motion: "load" }],
  [
    { lane: "global", k: 1, motion: "load" },
    { lane: "shared", k: 0, motion: "compute" },
    { lane: "register", k: 0, motion: "compute" },
  ],
  [
    { lane: "global", k: 2, motion: "load" },
    { lane: "shared", k: 1, motion: "compute" },
    { lane: "register", k: 1, motion: "compute" },
    { lane: "register", k: 0, motion: "store" },
  ],
  [],
];

const VIEW_W = 520;
const VIEW_H = 250;
const LANE_X = 120;
const LANE_W = VIEW_W - LANE_X - 16;
const LANE_H = 44;
const LANE_Y: Record<Lane, number> = { global: 24, shared: 100, register: 176 };
const LANE_LABEL: Record<Lane, string> = { global: "전역 메모리(HBM)", shared: "공유 메모리", register: "레지스터" };
const LANE_NOTE: Record<Lane, string> = { global: "3.35 TB/s", shared: "128 B/clk/SM", register: "명령마다" };

const MOTION_CLASS: Record<Motion, string> = {
  load: "fill-primary/20 stroke-primary/70",
  compute: "fill-primary/60 stroke-primary",
  store: "fill-muted stroke-foreground/60",
  idle: "fill-muted/40 stroke-border",
};

/** tile 번호에 따라 lane 안의 x 위치를 정한다. k 가 클수록 오른쪽. */
function tileX(k: number) {
  return LANE_X + 16 + k * 120;
}

function Lanes() {
  return (
    <g>
      {(Object.keys(LANE_Y) as Lane[]).map((lane) => (
        <g key={lane}>
          <rect x={LANE_X} y={LANE_Y[lane]} width={LANE_W} height={LANE_H} className="fill-muted/30 stroke-border" strokeWidth={1} />
          <text x={LANE_X - 8} y={LANE_Y[lane] + 18} textAnchor="end" className="fill-foreground font-mono text-[11px]">
            {LANE_LABEL[lane]}
          </text>
          <text x={LANE_X - 8} y={LANE_Y[lane] + 34} textAnchor="end" className="fill-muted-foreground font-mono text-[10px]">
            {LANE_NOTE[lane]}
          </text>
        </g>
      ))}
    </g>
  );
}

function Tile({ mark }: { mark: TileMark }) {
  const x = tileX(mark.k) + (mark.motion === "store" ? 0 : 0);
  const y = LANE_Y[mark.lane] + 8;
  const label = mark.motion === "load" ? "읽기" : mark.motion === "compute" ? (mark.lane === "register" ? "곱셈" : "읽기") : "쓰기";
  return (
    <g>
      <rect x={x} y={y} width={88} height={LANE_H - 16} className={MOTION_CLASS[mark.motion]} strokeWidth={1} strokeDasharray={mark.motion === "load" ? "4 3" : undefined} />
      <text x={x + 44} y={y + 18} textAnchor="middle" className={mark.motion === "compute" ? "fill-background font-mono text-[11px]" : "fill-foreground font-mono text-[11px]"}>
        {`타일 ${mark.k} · ${label}`}
      </text>
    </g>
  );
}

/** 층 사이의 이동 화살표. down 이면 위 층에서 아래 층으로. */
function Flow({ k, from, to }: { k: number; from: Lane; to: Lane }) {
  const x = tileX(k) + 44;
  const down = LANE_Y[to] > LANE_Y[from];
  const y1 = down ? LANE_Y[from] + LANE_H : LANE_Y[from];
  const y2 = down ? LANE_Y[to] : LANE_Y[to] + LANE_H;
  const tip = down ? y2 - 2 : y2 + 2;
  const base = down ? tip - 8 : tip + 8;
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={base} className="stroke-primary" strokeWidth={1.25} />
      <polygon points={`${x - 5},${base} ${x + 5},${base} ${x},${tip}`} className="fill-primary" />
    </g>
  );
}

/** 마지막 장면: 합과 max 의 시간 막대 */
function TimeBars() {
  const scale = 150; // 1 µs 당 px
  const x0 = LANE_X;
  return (
    <g>
      <text x={x0} y={40} className="fill-foreground font-mono text-[11px]">
        serial · 타일 100개 = 200 µs
      </text>
      <rect x={x0} y={50} width={1.2 * scale} height={22} className="fill-primary/20 stroke-primary/70" strokeWidth={1} />
      <rect x={x0 + 1.2 * scale} y={50} width={0.8 * scale} height={22} className="fill-primary/60 stroke-primary" strokeWidth={1} />
      <text x={x0 + 0.6 * scale} y={65} textAnchor="middle" className="fill-foreground font-mono text-[10px]">
        읽기 1.2
      </text>
      <text x={x0 + 1.6 * scale} y={65} textAnchor="middle" className="fill-background font-mono text-[10px]">
        계산 0.8
      </text>

      <text x={x0} y={120} className="fill-foreground font-mono text-[11px]">
        pipeline · 타일 100개 = 120.8 µs
      </text>
      <rect x={x0} y={130} width={1.2 * scale} height={22} className="fill-primary/20 stroke-primary/70" strokeWidth={1} />
      <rect x={x0} y={156} width={0.8 * scale} height={22} className="fill-primary/60 stroke-primary" strokeWidth={1} />
      <text x={x0 + 0.6 * scale} y={145} textAnchor="middle" className="fill-foreground font-mono text-[10px]">
        읽기 1.2
      </text>
      <text x={x0 + 0.4 * scale} y={171} textAnchor="middle" className="fill-background font-mono text-[10px]">
        계산 0.8
      </text>
      <line x1={x0 + 1.2 * scale} y1={44} x2={x0 + 1.2 * scale} y2={184} className="stroke-border" strokeWidth={1} strokeDasharray="3 3" />
      <text x={x0} y={215} className="fill-muted-foreground font-mono text-[10px]">
        1.2 + 99 × max(1.2, 0.8) + 0.8 = 120.8 µs
      </text>
    </g>
  );
}

const MOBILE_LANE_NOTE: Record<Lane, string> = {
  global: "HBM · 읽기와 쓰기",
  shared: "임시 보관과 읽기",
  register: "곱셈과 누산",
};

function MobileTimeBars() {
  return (
    <div className="space-y-4 md:hidden" aria-label="타일 100개를 차례로 처리할 때와 겹칠 때의 시간 비교">
      <div className="rounded-xl border border-border bg-background/70 p-3">
        <p className="text-xs font-bold">차례로 · 타일 100개 = 200µs</p>
        <div className="mt-3 flex h-8 overflow-hidden rounded-md border border-border text-[11px] font-semibold">
          <div className="flex w-3/5 items-center justify-center bg-primary/15">읽기 1.2</div>
          <div className="flex w-2/5 items-center justify-center bg-primary text-primary-foreground">계산 0.8</div>
        </div>
      </div>
      <div className="rounded-xl border border-primary/40 bg-primary/5 p-3">
        <p className="text-xs font-bold">파이프라인 · 타일 100개 = 120.8 µs</p>
        <div className="mt-3 h-8 rounded-md border border-primary/40 bg-primary/15 px-3 text-[11px] font-semibold leading-8">
          반복 구간 읽기 1.2
        </div>
        <div className="mt-1 h-7 w-2/3 rounded-md bg-primary px-3 text-[11px] font-semibold leading-7 text-primary-foreground">
          계산 0.8
        </div>
      </div>
      <p className="rounded-lg bg-muted/40 px-3 py-2 font-mono text-[11px] leading-5 text-muted-foreground">
        1.2 + 99 × max(1.2, 0.8) + 0.8 = 120.8 µs
      </p>
    </div>
  );
}

function MobileFlowScene({ active, marks }: { active: number; marks: readonly TileMark[] }) {
  if (active === 3) return <MobileTimeBars />;

  const motionLabel = (mark: TileMark) =>
    mark.motion === "load"
      ? `타일 ${mark.k} · 읽기`
      : mark.motion === "store"
        ? `타일 ${mark.k} · 쓰기`
        : mark.lane === "register"
          ? `타일 ${mark.k} · mma`
          : `타일 ${mark.k} · 읽기`;

  return (
    <div className="space-y-2 md:hidden" aria-label={`장면 ${active + 1}에서 각 메모리가 하는 일`}>
      {(Object.keys(LANE_Y) as Lane[]).map((lane, index) => {
        const laneMarks = marks.filter((mark) => mark.lane === lane);
        const flowActive =
          index === 0
            ? marks.some((mark) => mark.motion === "load")
            : marks.some(
                (mark) => mark.lane === "shared" && mark.motion === "compute",
              );
        return (
          <Fragment key={lane}>
            <div className="rounded-xl border border-border bg-background/70 p-3">
              <div className="flex items-center justify-between gap-3">
                <strong className="text-xs">{LANE_LABEL[lane]}</strong>
                <span className="text-[11px] text-muted-foreground">{MOBILE_LANE_NOTE[lane]}</span>
              </div>
              <div className="mt-3 flex min-h-8 flex-wrap gap-2">
                {laneMarks.length ? (
                  laneMarks.map((mark) => (
                    <span
                      key={`${lane}-${mark.k}-${mark.motion}`}
                      className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold ${
                        mark.motion === "compute"
                          ? "border-primary bg-primary text-primary-foreground"
                          : mark.motion === "load"
                            ? "border-primary/60 bg-primary/10"
                            : "border-border bg-muted"
                      }`}
                    >
                      {motionLabel(mark)}
                    </span>
                  ))
                ) : (
                  <span className="text-xs leading-8 text-muted-foreground">아직 맡은 타일 없음</span>
                )}
              </div>
            </div>
            {index < 2 ? (
              <div
                className={`flex h-8 items-center justify-center gap-2 text-xs font-semibold ${flowActive ? "text-primary" : "text-muted-foreground/50"}`}
                aria-hidden="true"
              >
                <span className="text-base leading-none">↓</span>
                <span>
                  {flowActive
                    ? index === 0
                      ? "읽기"
                      : "조각 읽기"
                    : "아직 이동 없음"}
                </span>
              </div>
            ) : null}
          </Fragment>
        );
      })}
      {marks.some((mark) => mark.motion === "store") ? (
        <div className="flex items-center justify-center gap-2 rounded-lg border border-dashed border-border px-3 py-2 text-xs font-semibold text-muted-foreground">
          <span className="text-base leading-none">↑</span>
          <span>타일 0의 결과를 HBM에 쓴다</span>
        </div>
      ) : null}
      <p className="font-mono text-[11px] text-muted-foreground">
        {[
          "t = 0 ~ 1.2 µs",
          "t = 1.2 ~ 2.4 µs",
          "t = 2.4 ~ 3.6 µs",
        ][active]}
      </p>
    </div>
  );
}

export default function GpuDataMovementOptimizationViz() {
  const scenes = useAnimatedScenes(SCENES.length, 3000);
  const active = scenes.active;
  const marks = MARKS[active];

  return (
    <VizFrame
      eyebrow="타일 세 장의 이동"
      title="세 곳에서 서로 다른 타일을 처리하면 얼마나 빨라질까"
      description="세 줄은 전역 메모리, 공유 메모리, 레지스터다. 점선 상자는 읽는 타일, 진한 상자는 계산 중인 타일, 회색 상자는 결과를 쓰는 타일이다. 화살표가 이동 방향이다."
      note="타일당 읽기 1.2µs, 계산 0.8µs를 가정한 예다. 공유 메모리에서 돌려 쓰는 칸과 동기화 지점, 레지스터 속 조각의 배치는 생략했다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="전역 메모리와 공유 메모리, 레지스터에서 타일 읽기와 계산, 쓰기가 겹치는 과정"
        onKeyDown={scenes.onKeyDown}
        className="flex min-w-0 scroll-mt-24 flex-col overflow-visible outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary md:h-[min(34rem,calc(100svh-12rem))] md:min-h-[28rem] md:overflow-y-auto"
      >
        <div className="flex min-h-0 flex-1 flex-col">
          <p className="text-[11px] font-black text-primary">
            Scene · {String(active + 1).padStart(2, "0")}
          </p>
          <h4 className="mt-2 min-h-6 text-base font-bold">{SCENES[active]}</h4>

          <div className="mt-4 w-full min-w-0 md:hidden">
            <MobileFlowScene active={active} marks={marks} />
          </div>

          <div className="mt-4 hidden w-full min-w-0 md:block">
            <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="h-auto w-full max-w-full" role="img" aria-label={SCENES[active]}>
              {active === 3 ? (
                <TimeBars />
              ) : (
                <g>
                  <Lanes />
                  {marks.map((mark) => (
                    <Tile key={`${mark.lane}-${mark.k}-${mark.motion}`} mark={mark} />
                  ))}
                  {marks
                    .filter((mark) => mark.motion === "load")
                    .map((mark) => (
                      <Flow key={`down-${mark.k}`} k={mark.k} from="global" to="shared" />
                    ))}
                  {marks
                    .filter((mark) => mark.motion === "compute" && mark.lane === "shared")
                    .map((mark) => (
                      <Flow key={`read-${mark.k}`} k={mark.k} from="shared" to="register" />
                    ))}
                  {marks
                    .filter((mark) => mark.motion === "store")
                    .map((mark) => (
                      <Flow key={`up-${mark.k}`} k={mark.k} from="register" to="global" />
                    ))}
                  <text x={LANE_X} y={VIEW_H - 8} className="fill-muted-foreground font-mono text-[10px]">
                    {["t = 0 ~ 1.2 µs", "t = 1.2 ~ 2.4 µs", "t = 2.4 ~ 3.6 µs"][active]}
                  </text>
                </g>
              )}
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
