import SceneShell, { type ShellScene } from "./SceneShell";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const accent = "var(--primary)";
const border = "var(--border)";
const muted = "var(--muted-foreground)";

function LessonScene({
  id,
  title,
  description,
  labels,
  notes,
  children,
}: {
  id: string;
  title: string;
  description: string;
  labels: readonly string[];
  notes: readonly string[];
  children: (active: number) => ReactNode;
}) {
  const controls = useAnimatedScenes(labels.length, 3000, { playbackId: id });
  return (
    <VizFrame title={title} description={description} className="my-8">
      <div
        id={id}
        data-viz
        tabIndex={0}
        onKeyDown={controls.onKeyDown}
        className="min-w-0 overflow-hidden border-y border-border/70 bg-background px-4 py-6 outline-none focus-visible:ring-2 focus-visible:ring-primary sm:px-6"
      >
        <p className="text-[11px] font-black uppercase tracking-[.16em] text-primary">
          Animated lesson · {String(controls.active + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-2 min-h-[7.25rem] text-lg font-bold leading-7 sm:min-h-[2.5rem]">
          {labels[controls.active]}
        </h3>
        <div data-viz-canvas className="mt-5 min-w-0 overflow-hidden">
          {children(controls.active)}
        </div>
        <p className="mt-4 min-h-[8.75rem] border-l border-primary/50 pl-4 text-sm leading-6 text-muted-foreground sm:min-h-[3.5rem]">
          {notes[controls.active]}
        </p>
        <AnimatedSceneControls labels={labels} {...controls} />
      </div>
    </VizFrame>
  );
}

function Node({
  x,
  y,
  width,
  label,
  detail,
  active,
}: {
  x: number;
  y: number;
  width: number;
  label: string;
  detail: string;
  active: boolean;
}) {
  return (
    <motion.g initial={false} animate={{ opacity: active ? 1 : 0.16 }}>
      <rect
        x={x}
        y={y}
        width={width}
        height="54"
        rx="8"
        fill={
          active
            ? "color-mix(in srgb, var(--primary) 9%, transparent)"
            : "var(--background)"
        }
        stroke={active ? accent : border}
        strokeWidth="1.25"
      />
      <text
        x={x + width / 2}
        y={y + 22}
        textAnchor="middle"
        className="fill-foreground text-[11px] font-bold"
      >
        {label}
      </text>
      <text
        x={x + width / 2}
        y={y + 39}
        textAnchor="middle"
        className="fill-muted-foreground text-[9px]"
      >
        {detail}
      </text>
    </motion.g>
  );
}

function Arrow({
  x1,
  y1,
  x2,
  y2,
  active,
  marker,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  active: boolean;
  marker: string;
}) {
  return (
    <g>
      <defs>
        <marker
          id={marker}
          markerWidth="7"
          markerHeight="7"
          refX="6"
          refY="3.5"
          orient="auto"
        >
          <path d="M0 0L7 3.5L0 7Z" fill={active ? accent : muted} />
        </marker>
      </defs>
      <motion.line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={active ? accent : muted}
        strokeWidth="1.25"
        markerEnd={`url(#${marker})`}
        initial={false}
        animate={{ opacity: active ? 1 : 0.15 }}
      />
    </g>
  );
}

const SGD_STEPS: readonly ShellScene[] = [
  {
    label: "먼저 2개", summary: "θ = 3 · 기울기 합 4",
    note: "오차가 커지는 방향과 가파른 정도를 나타내는 수가 기울기다. 첫 두 자료에서 구한 기울기를 더하면 4다.",
  },
  {
    label: "나머지 6개", summary: "4 + 28 = 32",
    note: "θ를 아직 바꾸지 않는다. 같은 지점에서 나머지 여섯 자료의 기울기를 구해 합한 28을 앞의 4에 더한다.",
  },
  {
    label: "8개 평균", summary: "32 ÷ 8 = 4",
    note: "역전파로 구한 기울기를 옵티마이저에 넘기기 전에 두 묶음의 합을 자료 수로 나눈다. 처음 두 자료의 합도 4였지만 이번 4는 여덟 자료의 평균이다.",
  },
  {
    label: "갱신 1회", summary: "η=.1 · 3 − 0.1 × 4 = 2.6",
    note: "기본 SGD는 모든 매개변수에 같은 학습률을 쓴다. 기울기의 반대 방향으로 0.4만큼 이동한 뒤 갱신 번호와 자료 수 8개, 학습률 0.1을 함께 기록한다.",
  },
];

export function SgdUpdateViz() {
  return (
    <SceneShell
      playbackId="sgd-update-viz"
      eyebrow="여덟 자료로 한 번 갱신하기"
      title="여덟 자료의 기울기를 다 모을 때까지 θ는 3이다"
      description="칸 하나가 자료 하나다. 첫 묶음은 2개, 둘째 묶음은 6개다. 두 묶음에서 기울기를 더한 값은 각각 4와 28이다 (가정)."
      ariaLabel="기울기를 두 번 구하고 3에서 2.6으로 한 번 갱신하는 과정"
      scenes={SGD_STEPS}
      render={(active) => (
        <div className="space-y-4 text-sm">
          <div className="grid grid-cols-8 gap-1">
            {Array.from({ length: 8 }, (_, i) => (
              <span
                key={i}
                className={`h-8 rounded-sm border ${i < 2 ? "border-amber-600 bg-amber-500/80" : active === 0 ? "border-dashed border-border" : "border-blue-600 bg-blue-500/80"}`}
              />
            ))}
            <span className="col-span-2 text-center">합 4</span>
            <span className="col-span-6 text-center">{active === 0 ? "아직 읽지 않은 6개" : "합 28"}</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-y py-3">
            <span>{active < 2 ? "기울기 합" : active === 2 ? "평균 기울기" : "이동량"}</span>
            <strong className="tabular-nums">{["4", "4 + 28 = 32", "32 ÷ 8 = 4", "−0.1 × 4 = −0.4"][active]}</strong>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="size-3 rounded-full border border-pink-500" />
              매개변수 θ
            </span>
            <strong className="tabular-nums">{active === 3 ? "3 → 2.6" : "3 그대로"}</strong>
          </div>
        </div>
      )}
    />
  );
}

export function MomentumMemoryViz() {
  const labels = [
    "갱신할 때마다 흔들리는 기울기",
    "오래된 방향일수록 작게 반영",
    "같은 방향이 이어지는 축",
    "곡선이 휘는 곳에서 최저점을 지나칠 때",
  ] as const;
  const notes = [
    "현재 기울기만 따라가면 좁은 골짜기 안에서 움직일 때마다 왼쪽과 오른쪽을 오갈 수 있다.",
    "지수 이동 평균(EMA)은 기울기를 모두 저장하지 않는다. 오래된 기울기일수록 β의 거듭제곱을 곱해 비중을 줄인다.",
    "기울기의 부호가 계속 같은 축에서는 속도가 커지고, 부호가 번갈아 나오는 축에서는 서로 상쇄된다.",
    "β와 학습률이 너무 크면 누적한 방향이 늦게 바뀌어 최저점을 지나칠 수 있다. 실제로 어떤 경로를 그리는지 측정해야 한다.",
  ] as const;
  const bars = Array.from({ length: 5 }, (_, age) => 0.9 ** age);
  return (
    <LessonScene
      id="momentum-memory-viz"
      title="β=.9인 과거 기여의 상대 크기 (가정)"
      description="막대는 지금부터 네 번 전까지의 상대 가중치 .9^j를 나타낸다. 곡선과 화살표는 방향이 바뀌는 모습을 설명하려고 그렸다."
      labels={labels}
      notes={notes}
    >
      {(active) => (
        <svg
          viewBox="0 0 400 240"
          role="img"
          aria-label={labels[active]}
          className="block h-auto w-full"
        >
          <path
            d="M26 72C78 28 118 112 166 62S258 92 300 50S352 80 378 40"
            fill="none"
            stroke={border}
            strokeWidth="1.25"
          />
          {[0, 1, 2, 3, 4].map((index) => (
            <motion.g
              key={index}
              initial={false}
              animate={{ opacity: active === 0 ? 1 : 0.2 }}
            >
              <circle
                cx={42 + index * 72}
                cy={index % 2 ? 88 : 48}
                r="8"
                fill={index === 4 ? accent : "var(--muted)"}
              />
              <line
                x1={42 + index * 72}
                y1={88}
                x2={42 + index * 72}
                y2={index % 2 ? 110 : 68}
                stroke={muted}
                strokeWidth="1.25"
              />
            </motion.g>
          ))}
          {bars.map((value, index) => (
            <motion.g
              key={index}
              initial={false}
              animate={{ opacity: active >= 1 ? 1 : 0.12 }}
            >
              <rect
                x={32 + index * 50}
                y={196 - value * 58}
                width="30"
                height={value * 58}
                rx="4"
                fill={index === 0 ? accent : "var(--muted)"}
              />
              <text
                x={47 + index * 50}
                y="214"
                textAnchor="middle"
                className="fill-muted-foreground text-[9px]"
              >
                β^{index}
              </text>
            </motion.g>
          ))}
          <motion.path
            d="M44 150C105 130 145 142 202 116S300 102 356 82"
            fill="none"
            stroke={accent}
            strokeWidth="1.25"
            initial={false}
            animate={{
              pathLength: active >= 2 ? 1 : 0.08,
              opacity: active >= 2 ? 1 : 0.12,
            }}
          />
          <motion.g
            initial={false}
            animate={{ opacity: active === 3 ? 1 : 0.1 }}
          >
            <circle
              cx="354"
              cy="82"
              r="18"
              fill="none"
              stroke={accent}
              strokeWidth="1.25"
            />
            <path
              d="M342 75L364 89M364 75L342 89"
              stroke={accent}
              strokeWidth="1.25"
            />
            <text
              x="354"
              y="124"
              textAnchor="middle"
              className="fill-foreground text-[10px] font-bold"
            >
              최저점 통과
            </text>
          </motion.g>
        </svg>
      )}
    </LessonScene>
  );
}

export function AdamStateViz() {
  const labels = [
    "부호가 있는 기울기와 제곱한 값",
    "두 이동 평균의 초기 편향 보정",
    "좌표마다 다른 수로 나누기",
    "갱신 기록과 저장 정밀도 대조",
  ] as const;
  const notes = [
    "Adam은 기울기의 방향을 m에, 기울기를 제곱한 값을 v에 반영한다. 두 기록에 서로 다른 감쇠율을 쓴다.",
    "0에서 시작한 지수 이동 평균(EMA)은 초기에 작게 나온다. m은 1−β₁ᵗ로, v는 1−β₂ᵗ로 나눠 보정한다.",
    "m̂가 같을 때 v̂가 클수록 분모가 커져 이동량이 작아진다. m̂도 함께 달라지면 따로 계산해야 한다.",
    "학습을 재개해 기준 실행과 대조하려면 모멘트를 저장하는 자료형과 갱신 번호를 맞춰야 한다. ε을 더하는 위치와 갱신을 건너뛴 기록도 같아야 한다.",
  ] as const;
  return (
    <LessonScene
      id="adam-state-viz"
      title="Adam이 두 기록으로 좌표마다 이동량을 정하는 과정"
      description="두 기록을 처음에 어떻게 보정하는지 따라가 보자. 아래 세 막대는 m̂를 고정한 채 분모를 바꾼 예다. 실제로 측정한 값을 그리지는 않았다."
      labels={labels}
      notes={notes}
    >
      {(active) => (
        <svg
          viewBox="0 0 400 240"
          role="img"
          aria-label={labels[active]}
          className="block h-auto w-full"
        >
          <Node
            x={18}
            y={22}
            width={70}
            label="gₜ"
            detail="signed"
            active={active === 0}
          />
          <Arrow
            x1={90}
            y1={49}
            x2={122}
            y2={49}
            active={active >= 0}
            marker="adam-a"
          />
          <Node
            x={126}
            y={14}
            width={88}
            label="mₜ"
            detail="first EMA"
            active={active <= 1}
          />
          <Node
            x={126}
            y={78}
            width={88}
            label="vₜ"
            detail="square EMA"
            active={active <= 1}
          />
          <path
            d="M88 50L122 104"
            fill="none"
            stroke={active === 0 ? accent : muted}
            strokeWidth="1.25"
            opacity={active === 0 ? 1 : 0.15}
          />
          <Arrow
            x1={216}
            y1={41}
            x2={252}
            y2={41}
            active={active >= 1}
            marker="adam-b"
          />
          <Arrow
            x1={216}
            y1={105}
            x2={252}
            y2={105}
            active={active >= 1}
            marker="adam-c"
          />
          <Node
            x={256}
            y={14}
            width={88}
            label="m̂ₜ"
            detail="÷(1−β₁ᵗ)"
            active={active === 1}
          />
          <Node
            x={256}
            y={78}
            width={88}
            label="v̂ₜ"
            detail="÷(1−β₂ᵗ)"
            active={active === 1}
          />
          <motion.g
            initial={false}
            animate={{ opacity: active >= 2 ? 1 : 0.12 }}
          >
            <line
              x1="48"
              y1="180"
              x2="352"
              y2="180"
              stroke={border}
              strokeWidth="1.25"
            />
            <rect
              x="74"
              y="153"
              width="34"
              height="54"
              rx="5"
              fill="var(--muted)"
              stroke={border}
              strokeWidth="1.25"
            />
            <rect
              x="182"
              y="166"
              width="34"
              height="41"
              rx="5"
              fill="color-mix(in srgb, var(--primary) 18%, transparent)"
              stroke={accent}
              strokeWidth="1.25"
            />
            <rect
              x="290"
              y="174"
              width="34"
              height="33"
              rx="5"
              fill="var(--muted)"
              stroke={border}
              strokeWidth="1.25"
            />
            <text
              x="91"
              y="224"
              textAnchor="middle"
              className="fill-muted-foreground text-[9px]"
            >
              small v̂
            </text>
            <text
              x="199"
              y="224"
              textAnchor="middle"
              className="fill-muted-foreground text-[9px]"
            >
              medium
            </text>
            <text
              x="307"
              y="224"
              textAnchor="middle"
              className="fill-muted-foreground text-[9px]"
            >
              large v̂
            </text>
          </motion.g>
          <motion.g
            initial={false}
            animate={{ opacity: active === 3 ? 1 : 0.1 }}
          >
            <rect
              x="112"
              y="142"
              width="176"
              height="64"
              rx="8"
              fill="var(--background)"
              stroke={accent}
              strokeWidth="1.25"
            />
            <text
              x="200"
              y="166"
              textAnchor="middle"
              className="fill-foreground text-[10px] font-bold"
            >
              Adam 갱신 기록
            </text>
            <text
              x="200"
              y="184"
              textAnchor="middle"
              className="fill-muted-foreground text-[9px]"
            >
              step · m/v dtype · ε · skipped-step
            </text>
          </motion.g>
        </svg>
      )}
    </LessonScene>
  );
}
