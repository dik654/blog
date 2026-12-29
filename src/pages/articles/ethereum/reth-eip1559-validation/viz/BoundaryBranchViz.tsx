import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: #experiment 01·02·05·07 — 경계값 하나가 어느 분기로 들어가는지.
 * 앞 네 장면: parent gas used가 target(T) 아래·같음·위·양 끝일 때 다음 base fee의 분기.
 * 뒤 네 장면: max fee·priority cap과 base fee의 대소가 eligibility·effective tip·정산을 가르는 자리.
 * Fee 숫자(base 10, max 8·10·15, priority 2·7)는 설명용 가정 단위이고, 실제 wei 값은 대상 fixture에서 정합니다.
 */

type AxisScene = {
  kind: "axis";
  label: string;
  summary: string;
  note: string;
  probes: readonly number[];
};
type CapScene = {
  kind: "cap";
  label: string;
  summary: string;
  note: string;
  max: number;
  priority: number;
  settle: boolean;
};

const BASE = 10;
const SCALE = 18;

/** 축 위의 다섯 지점. T 주변은 1 gas 차이라 실제 축척보다 벌려 그립니다. */
const PROBES = [
  { name: "0", pos: 8, branch: "하락", arrow: "↓" },
  { name: "T−1", pos: 34, branch: "감소", arrow: "↘" },
  { name: "T", pos: 50, branch: "유지", arrow: "→" },
  { name: "T+1", pos: 66, branch: "증가", arrow: "↗" },
  { name: "2T", pos: 92, branch: "상승", arrow: "↑" },
] as const;

const SCENES: readonly (AxisScene | CapScene)[] = [
  {
    kind: "axis",
    label: "목표 바로 아래",
    summary: "사용량 T−1 → 감소 규칙",
    note: "T는 부모 블록의 목표 가스 사용량이다. 목표보다 하나만 적게 써도 감소 규칙을 적용한다. 나눗셈 뒤 소수점 아래를 버리므로 실제로 몇 wei 줄었는지 따로 확인한다.",
    probes: [1],
  },
  {
    kind: "axis",
    label: "목표와 같음",
    summary: "사용량 T → 가격 유지",
    note: "정확히 T를 쓰면 다음 기본 수수료는 부모 블록의 값과 같아야 한다. 세 경로 가운데 하나라도 1 wei를 바꾸면 차이를 찾을 수 있다.",
    probes: [2],
  },
  {
    kind: "axis",
    label: "목표 바로 위",
    summary: "사용량 T+1 → 증가 규칙",
    note: "목표보다 가스를 하나만 더 써도 증가 규칙을 적용한다. 정수 나눗셈 결과가 0이면 최소 1 wei를 더한다. 결과가 더 크면 그만큼 올린다.",
    probes: [3],
  },
  {
    kind: "axis",
    label: "변화폭의 양 끝",
    summary: "사용량 0과 2T",
    note: "사용량 0과 최대 사용량 2T를 비교한다. 2T는 메인넷의 탄력 계수 2를 적용한 값이다. 기본 수수료 0·1·2와 중간 곱이 큰 사례에서 정수 버림, 범위 초과와 0 아래로 내려가지 않게 빼는 처리를 살핀다.",
    probes: [0, 4],
  },
  {
    kind: "cap",
    label: "상한이 부족할 때",
    summary: "8 < 10 → 이 블록에 넣을 수 없음",
    note: "가스당 가격 상한이 기본 수수료에 못 미치면 이 거래를 블록에 넣을 수 없다. 세 경로가 같은 판정을 내리는지 확인한다.",
    max: 8,
    priority: 2,
    settle: false,
  },
  {
    kind: "cap",
    label: "상한과 기본료가 같을 때",
    summary: "남은 한도 0 → 팁 0",
    note: "두 값이 같으면 가격 조건을 만족한다. 기본 수수료를 내면 남은 한도가 0이므로 팁 상한이 2여도 실제 팁은 0이다.",
    max: 10,
    priority: 2,
    settle: false,
  },
  {
    kind: "cap",
    label: "팁 상한이 작을 때",
    summary: "min(2, 15−10) = 2",
    note: "가격 상한에서 기본 수수료를 빼면 5가 남는다. 팁 상한 2가 더 작으므로 실제 팁은 2다.",
    max: 15,
    priority: 2,
    settle: false,
  },
  {
    kind: "cap",
    label: "남은 한도가 작을 때",
    summary: "min(7, 15−10) = 5",
    note: "팁 상한을 7로 높여도 남은 한도가 5라서 실제 팁은 5다. 기본 수수료가 달라지면 남은 한도와 팁도 달라질 수 있다. 기본 수수료는 소각하고 팁은 지정한 주소로 보낸다. 보낸 사람의 부담액과 수령액, 소각액을 영수증과 대조한다.",
    max: 15,
    priority: 7,
    settle: true,
  },
];

const pct = (value: number) => `${(value / SCALE) * 100}%`;

function Axis({ probes }: { probes: readonly number[] }) {
  return (
    <div className="min-w-0">
      <p className="text-xs font-bold">부모 블록의 가스 사용량</p>
      <div className="relative mt-3 h-36">
        <div className="absolute left-[8%] right-[8%] top-12 h-px bg-border" />
        <div className="absolute left-[28%] top-9 h-6 w-[44%] border border-dashed border-border" />
        {PROBES.map((probe, index) => {
          const on = probes.includes(index);
          return (
            <div
              key={probe.name}
              className="absolute top-0 flex w-[16%] -translate-x-1/2 flex-col items-center text-center"
              style={{ left: `${probe.pos}%` }}
            >
              <span className={`font-mono text-[10px] font-bold ${on ? "text-primary" : "text-muted-foreground"}`}>{probe.name}</span>
              <span className={`mt-1 h-4 w-px ${on ? "bg-primary" : "bg-border"}`} />
              <span className={`mt-1 h-3 w-3 rounded-full border ${on ? "border-primary bg-primary" : "border-border bg-background"}`} />
              <span className={`mt-3 text-lg leading-none ${on ? "text-primary" : "text-transparent"}`} aria-hidden>
                {probe.arrow}
              </span>
              <span className={`mt-1 break-keep text-[10px] leading-4 ${on ? "font-bold text-foreground" : "text-transparent"}`}>
                {probe.branch}
              </span>
            </div>
          );
        })}
      </div>
      <p className="mt-2 text-[11px] leading-5 text-muted-foreground">
        점선 안의 세 점은 사용량이 1 gas씩 다르다. 차이를 볼 수 있게 실제 비율보다 벌려 그렸다. 화살표는 다음 기본 수수료가 바뀌는 방향만 가리킨다.
      </p>
    </div>
  );
}

function Row({ label, from, to, value, tone }: { label: string; from: number; to: number; value: string; tone: "plain" | "accent" | "warn" | "muted" }) {
  const color = tone === "accent" ? "bg-primary" : tone === "warn" ? "bg-amber-500" : tone === "muted" ? "bg-muted-foreground/40" : "bg-slate-500";
  return (
    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)_2.75rem] items-center gap-2 text-xs sm:grid-cols-[7rem_minmax(0,1fr)_3rem]">
      <span className="break-keep leading-4 text-muted-foreground">{label}</span>
      <div className="relative h-4 min-w-0 rounded-sm bg-muted/40">
        {to > from ? <div className={`absolute top-0 h-full rounded-sm ${color}`} style={{ left: pct(from), width: pct(to - from) }} /> : null}
      </div>
      <span className="text-right font-mono font-bold">{value}</span>
    </div>
  );
}

function CapView({ scene }: { scene: CapScene }) {
  const eligible = scene.max >= BASE;
  const remaining = Math.max(0, scene.max - BASE);
  const tip = eligible ? Math.min(scene.priority, remaining) : 0;
  const tipSide = scene.priority < remaining ? "팁 상한" : "남은 한도";
  return (
    <div className="min-w-0">
      <p className="text-xs font-bold">가스당 금액(가정값)</p>
      <div className="relative mt-3 space-y-2.5">
        <Row label="가격 상한" from={0} to={scene.max} value={String(scene.max)} tone={eligible ? "plain" : "warn"} />
        <Row label="기본 수수료" from={0} to={BASE} value={String(BASE)} tone="muted" />
        <Row label="남은 한도" from={BASE} to={eligible ? scene.max : BASE} value={eligible ? String(remaining) : "−"} tone="plain" />
        <Row label="팁 상한" from={BASE} to={BASE + scene.priority} value={String(scene.priority)} tone="plain" />
        <Row label="실제 팁" from={BASE} to={BASE + tip} value={eligible ? String(tip) : "−"} tone="accent" />
      </div>
      <p className="mt-3 text-[10px] leading-4 text-muted-foreground">
        팁 상한은 가스당 팁으로 줄 수 있는 최댓값이다. 남은 한도는 가격 상한에서 기본 수수료를 뺀 값이다. 둘 중 작은 금액이 실제 팁이다.
      </p>
      <div className="mt-2 min-h-[3.5rem] border-t border-border pt-2 text-[11px] leading-5">
        {!eligible ? (
          <p className="font-bold text-amber-700 dark:text-amber-400">가격 상한 8이 기본 수수료 10에 못 미쳐 가격 조건을 충족하지 못한다.</p>
        ) : scene.settle ? (
          <p>
            <span className="font-bold">가스당 정산</span> 부담액 {BASE + tip} = 소각액 {BASE} + 수령액 {tip}. 각 값에 실제 사용량을 곱하면 거래 전체의 금액이 나온다.
          </p>
        ) : (
          <p>
            <span className="font-bold">팁을 정한 기준</span> {remaining === 0 ? "남은 한도가 0" : tipSide}
          </p>
        )}
      </div>
    </div>
  );
}

export default function BoundaryBranchViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5200);
  const labels = SCENES.map((scene) => scene.label);
  return (
    <VizFrame
      eyebrow="경계값 · 분기"
      title="사용량과 가격 상한에 따라 적용할 규칙이 바뀐다"
      description="앞 네 장면에서는 부모 블록의 가스 사용량과 목표 T를 비교한다. 뒤 네 장면에서는 거래의 가격 상한과 팁 상한을 기본 수수료와 함께 살핀다."
      note="기본 수수료 10, 가격 상한 8·10·15와 팁 상한 2·7은 계산을 설명하기 위한 가정값이다. 실제 wei 단위로 측정한 값과는 다르다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="가스 사용량이 목표를 지날 때와 거래 상한이 기본 수수료를 지날 때의 계산 규칙"
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-full min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scenes.active}
          scenes={SCENES.map((scene) => (
            <div key={scene.label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h4 className="text-base font-bold">{scene.label}</h4>
              <span className="font-mono text-sm font-bold text-primary">{scene.summary}</span>
            </div>
          ))}
        />
        <StableSceneStack
          active={scenes.active}
          className="mt-4"
          scenes={SCENES.map((scene) =>
            scene.kind === "axis" ? <Axis key={scene.label} probes={scene.probes} /> : <CapView key={scene.label} scene={scene} />,
          )}
        />
        <StableSceneStack
          active={scenes.active}
          className="mt-4"
          scenes={SCENES.map((scene) => (
            <p key={scene.label} className="border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
              {scene.note}
            </p>
          ))}
        />
        <AnimatedSceneControls {...scenes} labels={labels} playLabel="경계 분기 재생" />
        <StaticSceneList labels={labels} notes={SCENES.map((scene) => scene.note)} />
      </div>
    </VizFrame>
  );
}
