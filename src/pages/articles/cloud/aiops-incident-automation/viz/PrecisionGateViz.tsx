import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: small-case 절. 하루 에러 알림 20건(우아한형제들 공개 평균)에 AI 원인 요약을 붙인다.
 * 숫자는 본문·계산 장부·연습문제와 같다: 모두 말하면 16건 맞고 4건 틀림(80%, 가정),
 * 신뢰도 임계를 걸면 12건만 말하고 그중 11건 맞음(약 92%, 가정), 말하지 않은 8건은 사람이 처음부터 본다.
 */
type Cell = "right" | "wrong" | "silent";
type Scene = { label: string; cells: readonly Cell[]; summary: string; warn: boolean; humanFocus: boolean };

const ALL: Cell[] = Array.from({ length: 20 }, (_, i) => ([3, 8, 13, 17].includes(i) ? "wrong" : "right"));
const GATED: Cell[] = ALL.map((cell, i) => ([1, 3, 6, 8, 10, 13, 15, 19].includes(i) ? "silent" : cell));

const SCENES: readonly Scene[] = [
  { label: "모두 말함", cells: ALL, summary: "20건 말함 · 16건 맞음 · 4건 틀림", warn: true, humanFocus: false },
  { label: "임계를 건 뒤", cells: GATED, summary: "12건 말함 · 11건 맞음 · 1건 틀림", warn: false, humanFocus: false },
  { label: "사람 몫", cells: GATED, summary: "말하지 않은 8건은 담당자가 처음부터 봅니다", warn: false, humanFocus: true },
];

const NOTES = [
  "AI가 알림마다 원인을 말합니다. 열에 여덟이 맞아도 하루 네 번은 담당자를 엉뚱한 곳으로 보냅니다.",
  "신뢰도가 낮은 8건에는 말하지 않습니다. 틀린 요약은 4건에서 1건으로 줄고, 말한 것의 적중률은 약 92%가 됩니다.",
  "대가는 침묵한 8건입니다. 그중 맞혔을 5건의 도움도 함께 버렸고, 그 알림은 사람이 요약 없이 처음부터 봅니다.",
] as const;

function CellBox({ cell, humanFocus }: { cell: Cell; humanFocus: boolean }) {
  const style =
    cell === "right"
      ? "border-primary bg-primary/60 text-background"
      : cell === "wrong"
        ? "border-[#b45309] bg-[#b45309] text-background"
        : humanFocus
          ? "border-2 border-dashed border-foreground bg-background text-foreground"
          : "border-dashed border-border bg-background text-muted-foreground";
  const mark = cell === "right" ? "맞음" : cell === "wrong" ? "틀림" : "침묵";
  return (
    <div className={`flex h-9 items-center justify-center border text-[11px] font-bold ${style}`}>{mark}</div>
  );
}

export default function PrecisionGateViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="하루 알림 20건과 AI 요약"
      title="덜 말할수록 말한 것을 믿게 됩니다"
      description="하루 20건은 공개된 평균이고, 80% 적중과 임계 뒤 12건 발언은 계산을 보이려고 정한 값입니다(가정)."
      note="칸 하나가 알림 한 건입니다. 어느 칸이 틀리는지는 단순화를 위해 고정해 두었습니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="알림 20건에 AI 요약을 모두 붙일 때와 신뢰도 임계를 걸 때의 차이"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-10">
                {s.cells.map((cell, i) => (
                  <CellBox key={i} cell={cell} humanFocus={s.humanFocus} />
                ))}
              </div>
              <p
                className={`mt-4 border-l-2 pl-3 text-sm font-bold ${
                  s.warn ? "border-[#b45309] text-[#b45309]" : "border-primary text-foreground"
                }`}
              >
                {s.summary}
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
