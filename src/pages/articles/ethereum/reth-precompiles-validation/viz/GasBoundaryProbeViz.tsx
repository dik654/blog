import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: #experiment 02 · Gas — exact 비용−1, exact cost, exact 비용+1에서 status와 사용 gas를 대조.
 * 예시 vector(가정)는 출발점 글 Gas Gate의 CALL-02: abc 3바이트, ceil(3/32)=1, 60+12×1 = 72 gas.
 * 71 → PrecompileOOG·남은 0·빈 output, 72 → Return·사용 72·남은 0·32바이트, 73 → Return·사용 72·남은 1·32바이트.
 */

const COST = 72;

const PROBES = [
  { limit: 71, tag: "비용−1", status: "Precompile​OOG", used: "71 (전부)", left: "0", output: "빈 값", halt: true },
  { limit: 72, tag: "비용", status: "Return", used: "72", left: "0", output: "32바이트", halt: false },
  { limit: 73, tag: "비용+1", status: "Return", used: "72", left: "1", output: "32바이트", halt: false },
] as const;

const SCENES: readonly { label: string; summary: string; note: string }[] = [
  {
    label: "정확한 비용",
    summary: "ceil(3÷32)=1 → 60+12×1 = 72",
    note: "앞 글의 CALL-02를 예로 든다. abc는 3바이트라 32바이트를 한 단위로 보면 한 단위다. 가스는 60 + 12×1 = 72가 필요하다. 이 비용을 기준으로 1 적게, 정확히, 1 많게 가스를 전달한다.",
  },
  {
    label: "비용−1 = 71",
    summary: "71 < 72 → PrecompileOOG",
    note: "1이 모자라면 라이브러리를 부르기 전에 가스 부족으로 중단한다. 이 상태를 PrecompileOOG로 표시한다. 사용한 가스는 71이고 남은 가스는 0이다. 출력이 비어 있다.",
  },
  {
    label: "비용 = 72",
    summary: "72 ≥ 72 → 정상 반환 · 잔량 0",
    note: "필요한 만큼 주면 실행한다. 72를 모두 쓰므로 71일 때처럼 가스가 0 남는다. 하지만 반환 상태는 Return이고 32바이트가 돌아온다.",
  },
  {
    label: "비용+1 = 73",
    summary: "사용 72 그대로 · 남은 1",
    note: "1을 더 줘도 사용하는 가스는 72다. 남은 가스만 1로 늘어난다. 반환 상태와 출력은 72를 줬을 때와 같다.",
  },
  {
    label: "기준과 대조",
    summary: "세 칸 모두 같아야 통과",
    note: "두 프로그램에 같은 세 한도를 적용한다. 각 칸의 상태와 가스 사용량이 하나라도 다르면 기각한다.",
  },
];

const W = 360;
const H = 156;
const AXIS_FROM = 69;
const AXIS_TO = 74;
const X0 = 40;
const X1 = 330;
const gx = (gas: number) => X0 + ((gas - AXIS_FROM) / (AXIS_TO - AXIS_FROM)) * (X1 - X0);
const ROW_Y: readonly number[] = [34, 66, 98];
const BAR_H = 18;
const TICKS = [69, 70, 71, 72, 73, 74] as const;

function BarChart({ active }: { active: number }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
      <line x1={gx(COST)} x2={gx(COST)} y1={22} y2={124} stroke="#2563eb" strokeWidth={1} strokeDasharray="4 3" />
      <text x={gx(COST)} y={15} fontSize={10.5} fontWeight={700} textAnchor="middle" fill="#2563eb">비용 72</text>
      {PROBES.map((probe, index) => {
        const reached = active >= index + 1;
        const current = active === index + 1 || active === 4;
        const y = ROW_Y[index];
        const end = gx(probe.limit);
        const usedEnd = probe.halt ? end : gx(COST);
        return (
          <g key={probe.limit} opacity={reached ? (current ? 1 : 0.6) : 1}>
            <text x={X0 - 6} y={y + 13} fontSize={10.5} fontWeight={700} textAnchor="end" fill={reached ? "#2563eb" : "#94a3b8"}>{probe.limit}</text>
            <rect x={X0} y={y} width={end - X0} height={BAR_H} rx={3} fill="none" stroke="#94a3b8" strokeWidth={1} strokeDasharray={reached ? undefined : "3 3"} />
            {reached && <rect x={X0} y={y} width={usedEnd - X0} height={BAR_H} rx={3} fill={probe.halt ? "#dc2626" : "#2563eb"} opacity={0.75} />}
            {reached && (
              <text x={end + 6} y={y + 13} fontSize={10} fontWeight={700} fill={probe.halt ? "#dc2626" : "#16a34a"}>
                {probe.halt ? "halt" : probe.left === "0" ? "Return" : "반환 · 잔량 1"}
              </text>
            )}
          </g>
        );
      })}
      <line x1={X0} x2={X1} y1={128} y2={128} stroke="#94a3b8" strokeWidth={1} />
      {TICKS.map((tick) => (
        <g key={tick}>
          <line x1={gx(tick)} x2={gx(tick)} y1={128} y2={132} stroke="#94a3b8" strokeWidth={1} />
          <text x={gx(tick)} y={145} fontSize={9.5} textAnchor="middle" fill="#64748b">{tick}</text>
        </g>
      ))}
    </svg>
  );
}

function Receipts({ active }: { active: number }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {PROBES.map((probe, index) => {
        const reached = active >= index + 1;
        const rows = [
          ["상태", probe.status],
          ["사용한 가스", probe.used],
          ["남은 가스", probe.left],
          ["출력", probe.output],
        ] as const;
        return (
          <div key={probe.limit} className={`min-w-0 rounded-lg border p-2 text-[10px] leading-4 sm:p-3 sm:text-xs sm:leading-5 ${active === index + 1 ? "border-primary" : "border-border"}`}>
            <strong className="block font-mono">limit {probe.limit}</strong>
            <span className="block text-muted-foreground">{probe.tag}</span>
            <dl className="mt-2 space-y-1">
              {rows.map(([name, value]) => (
                <div key={name} className="min-w-0">
                  <dt className="text-muted-foreground">{name}</dt>
                  <dd className={`break-words font-mono font-bold ${reached ? (probe.halt && name === "상태" ? "text-red-600 dark:text-red-400" : "") : "text-muted-foreground/50"}`}>{reached ? value : "—"}</dd>
                </div>
              ))}
              <div className="min-w-0 border-t border-border pt-1">
                <dt className="text-muted-foreground">기준과 일치</dt>
                <dd className={`font-bold ${active === 4 ? "text-primary" : "text-muted-foreground/50"}`}>{active === 4 ? "같아야 통과" : "—"}</dd>
              </div>
            </dl>
          </div>
        );
      })}
    </div>
  );
}

export default function GasBoundaryProbeViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6000, { loop: false });
  const labels = SCENES.map((scene) => scene.label);
  const notes = SCENES.map((scene) => scene.note);
  return (
    <VizFrame
      documentFlow
      className="!h-auto !max-h-none"
      eyebrow="실험 02 · 가스 한도"
      title="가스 71이면 멈추고 72부터 계산한다"
      description="막대의 오른쪽 끝은 전달한 한도다. 색을 채운 끝은 쓴 양이다. 가로축은 69부터 74까지만 확대했다."
      note="CALL-02를 예로 든 그림이다. 함수와 입력에 따라 필요한 가스는 달라진다."
    >
      <div
        id={scenes.playbackId}
        tabIndex={0}
        role="group"
        aria-label="필요한 가스 72를 기준으로 한도 71, 72, 73에서 반환 상태와 가스 사용량을 비교한다."
        onKeyDown={scenes.onKeyDown}
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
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
        <div className="mt-4 min-w-0">
          <BarChart active={scenes.active} />
        </div>
        <div className="mt-3 min-w-0">
          <Receipts active={scenes.active} />
        </div>
        <StableSceneStack
          active={scenes.active}
          className="mt-4"
          scenes={SCENES.map((scene) => (
            <p key={scene.label} className="border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">{scene.note}</p>
          ))}
        />
        <AnimatedSceneControls {...scenes} labels={labels} playLabel="경계 실험 재생" />
      </div>
      <StaticSceneList labels={labels} notes={notes} />
    </VizFrame>
  );
}
