import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: why-two 절. 우아한형제들이 공개한 구조(초동 조회는 코드, 가설마다 조사자, 평가자와 검증자,
 * 조사자당 도구 호출 10회 + 채택 가설 20회)를 가설 3개(가정)에 적용한다.
 * 숫자는 본문·계산 장부·연습문제와 같다: 3명 × 10회 = 30회, 채택 1개 +20회 → 최대 50회. 단일 에이전트 비교 6번 중 0번.
 */
type Lane = { name: string; calls: number; state: "idle" | "work" | "adopted" | "dropped" };
type Scene = { label: string; head: string; lanes: readonly Lane[]; total: string; warn: boolean };

const MAX_CALLS = 30;

const SCENES: readonly Scene[] = [
  {
    label: "한 에이전트",
    head: "한 맥락이 도구 결과를 모두 읽고 한 번에 결론",
    lanes: [{ name: "단일 에이전트", calls: 12, state: "work" }],
    total: "비교하라고 적고 6번 돌림 → 실제 비교 0번",
    warn: true,
  },
  {
    label: "초동은 코드",
    head: "정해진 첫 조회와 서비스 지도를 코드가 먼저 붙임",
    lanes: [
      { name: "가설 A", calls: 0, state: "idle" },
      { name: "가설 B", calls: 0, state: "idle" },
      { name: "가설 C", calls: 0, state: "idle" },
    ],
    total: "날짜 계산 같은 결정적 일은 모델에 맡기지 않음",
    warn: false,
  },
  {
    label: "조사자 셋",
    head: "가설마다 맥락이 분리된 조사자, 각자 10회까지",
    lanes: [
      { name: "가설 A", calls: 10, state: "work" },
      { name: "가설 B", calls: 10, state: "work" },
      { name: "가설 C", calls: 10, state: "work" },
    ],
    total: "도구 호출 30회",
    warn: false,
  },
  {
    label: "채택 가설에 더",
    head: "평가자가 고른 가설 하나에만 20회를 더 줌",
    lanes: [
      { name: "가설 A", calls: 10, state: "dropped" },
      { name: "가설 B", calls: 30, state: "adopted" },
      { name: "가설 C", calls: 10, state: "dropped" },
    ],
    total: "도구 호출 최대 50회",
    warn: false,
  },
  {
    label: "검증 뒤 발언",
    head: "검증자가 여섯 관점으로 반박해 보고 남은 것만 말함",
    lanes: [
      { name: "가설 A", calls: 10, state: "dropped" },
      { name: "가설 B", calls: 30, state: "adopted" },
      { name: "가설 C", calls: 10, state: "dropped" },
    ],
    total: "신뢰도가 임계 아래면 말하지 않음",
    warn: false,
  },
];

const NOTES = [
  "도구 결과를 한 맥락에 쌓으면 눈에 띄는 상류 에러 쪽으로 끌려갑니다. 비교하라는 지시는 여섯 번 모두 지켜지지 않았습니다.",
  "'최근 30분' 같은 조회 범위 계산은 코드가 정한 쿼리로 먼저 돌립니다. 사람이 검수한 서비스 지도도 같이 넣습니다.",
  "가설마다 조사자를 따로 두면 서로의 결론에 물들지 않습니다. 조사자 한 명에 10회씩, 세 명이면 30회입니다.",
  "평가자가 가설 B를 고르면 B 조사자만 20회를 더 씁니다. 가설이 셋이면 한 알림이 쓰는 도구 호출은 50회를 넘지 않습니다.",
  "검증자가 B를 여러 관점에서 깨 보려 합니다. 버틴 결론만 신뢰도와 함께 사람에게 갑니다.",
] as const;

function LaneBar({ lane }: { lane: Lane }) {
  const fill =
    lane.state === "adopted"
      ? "bg-primary/80"
      : lane.state === "dropped"
        ? "bg-muted-foreground/30"
        : lane.state === "work"
          ? "bg-primary/50"
          : "bg-transparent";
  const status =
    lane.state === "adopted" ? "채택" : lane.state === "dropped" ? "기각" : lane.state === "work" ? "조사" : "대기";
  return (
    <div className="min-w-0">
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <span className="font-bold text-foreground">{lane.name}</span>
        <span className="tabular-nums text-muted-foreground">
          {lane.calls}회 · {status}
        </span>
      </div>
      <div className="relative mt-1 h-6 border border-border bg-background">
        <div className={`h-full ${fill}`} style={{ width: `${(lane.calls / MAX_CALLS) * 100}%` }} />
        <span
          className="absolute top-0 h-full border-l border-dashed border-foreground/50"
          style={{ left: `${(10 / MAX_CALLS) * 100}%` }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export default function AgentSplitViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="알림 한 건을 조사하는 구조"
      title="비교는 지시가 아니라 구조로 강제합니다"
      description="역할 분리와 10회·20회 예산은 공개 글의 값이고, 가설이 세 개인 것은 계산을 보이려고 정한 값입니다(가정)."
      note="점선은 조사자 한 명의 기본 예산 10회입니다. 막대 끝은 30회입니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="단일 에이전트와 역할을 나눈 분석 구조의 도구 호출 예산 비교"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-1 text-sm font-bold text-foreground">{labels[index]}</p>
              <p className="mb-3 text-xs text-muted-foreground">{s.head}</p>
              <div className="grid gap-3">
                {s.lanes.map((lane) => (
                  <LaneBar key={lane.name} lane={lane} />
                ))}
              </div>
              <p
                className={`mt-4 border-l-2 pl-3 text-sm font-bold ${
                  s.warn ? "border-[#b45309] text-[#b45309]" : "border-primary text-foreground"
                }`}
              >
                {s.total}
              </p>
              <p className="mt-3 border-l border-primary/50 pl-4 text-sm leading-6 text-muted-foreground">{NOTES[index]}</p>
            </div>
          ))}
        />
        <AnimatedSceneControls {...scene} labels={labels} />
        <StaticSceneList labels={labels} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
