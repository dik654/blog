import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: central-calculation 절 — "모으는 데 걸린 시간만큼 낡은 자료로 계산하게 되고
 * 그 사이에 바뀐 사정은 다음 주기까지 반영되지 않습니다."
 * 시장은 앞 절과 같다: 낼 수 있는 금액 10…5, 드는 값 4…9, 바뀐 뒤 6…11.
 * 수집 직후에 드는 값이 바뀌었다는 시점 배치는 설명용 가정이다.
 * 바뀌기 전: 쌍별 차이 6,4,2,0 → 4쌍 합 12. 바뀐 뒤 4쌍: 4,2,0,−2 → 4. 바뀐 뒤 3쌍: 4,2,0 → 6.
 */
const WTP: readonly number[] = [10, 9, 8, 7, 6, 5];
const MC_OLD: readonly number[] = [4, 5, 6, 7, 8, 9];
const SHOCK = 2;
const MC_NEW: readonly number[] = MC_OLD.map((m) => m + SHOCK);

const STAGES = ["수집", "확인", "계산", "배포"] as const;

interface Scene {
  label: string;
  summary: string;
  note: string;
  /** 실제 드는 값이 바뀌었는가 */
  shocked: boolean;
  /** 중앙이 지금 있는 단계 */
  stage: number;
  /** 중앙의 배분이 실제로 적용되고 있는 쌍 수 (null이면 아직 내려오지 않음) */
  centralPairs: number | null;
  /** 중앙이 쓰는 자료의 시점 */
  centralData: "old" | "new";
  marketPrice: number;
}

const SCENES: readonly Scene[] = [
  {
    label: "숫자가 그대로라면",
    summary: "두 경로 모두 4쌍",
    note: "한 주기 동안 숫자가 그대로면 중앙에서 열두 숫자를 모아 계산해도 4쌍, 시장에서 가격 7로 정해도 4쌍이다. 모두가 사실대로 답했다는 가정이다. 실제로는 당사자가 그렇게 답할 이유가 없을 수 있다.",
    shocked: false,
    stage: 3,
    centralPairs: 4,
    centralData: "old",
    marketPrice: 7,
  },
  {
    label: "자료를 모은 뒤 비용이 오른다",
    summary: "드는 값 모두 +2 (가정)",
    note: "이번에는 자료를 모은 직후 확인과 계산을 하는 사이에 비용이 모두 2씩 올랐다고 하자. 앞 절의 변화가 이때 생긴다는 가정이다. 중앙에서 가진 비용 자료는 여전히 4…9다. 시장에서는 가격이 8로 올라 8 이상을 낼 세 사람이 남고 3쌍이 거래한다.",
    shocked: true,
    stage: 2,
    centralPairs: null,
    centralData: "old",
    marketPrice: 8,
  },
  {
    label: "예전 비용을 쓴 결과가 나온다",
    summary: "중앙 4쌍 · 시장 3쌍",
    note: "중앙에서는 바뀌기 전 자료로 정확히 계산해 4쌍을 골랐다. 지금은 넷째 쌍의 최대 금액이 7인데 비용은 9라 차이가 −2다. 실제 총잉여는 4다. 시장에서 세 쌍이 거래할 때의 6보다 작다.",
    shocked: true,
    stage: 3,
    centralPairs: 4,
    centralData: "old",
    marketPrice: 8,
  },
  {
    label: "다음 주기에 새 비용을 반영한다",
    summary: "중앙도 3쌍 · 총량 6",
    note: "다음 주기에 새 숫자를 모아 계산하면 중앙에서도 3쌍을 골라 총잉여 6을 얻는다. 그사이 사정이 또 바뀌면 다시 한 주기 늦어진다. 어느 쪽이 나은지는 한 주기 동안 자료가 얼마나 변하는지에 달렸다.",
    shocked: true,
    stage: 3,
    centralPairs: 3,
    centralData: "new",
    marketPrice: 8,
  },
];

const LABELS: readonly string[] = SCENES.map((s) => s.label);
const NOTES: readonly string[] = SCENES.map((s) => s.note);

function diffAt(i: number, shocked: boolean) {
  return WTP[i] - (shocked ? MC_NEW[i] : MC_OLD[i]);
}

function totalOf(pairs: number, shocked: boolean) {
  return Array.from({ length: pairs }, (_, i) => diffAt(i, shocked)).reduce<number>((a, b) => a + b, 0);
}

function signed(v: number) {
  return v > 0 ? `+${v}` : v < 0 ? `−${Math.abs(v)}` : "0";
}

function PairRow({ pairs, shocked }: { pairs: number | null; shocked: boolean }) {
  return (
    <div className="grid grid-cols-6 gap-1 sm:gap-1.5">
      {WTP.map((w, i) => {
        const traded = pairs !== null && i < pairs;
        const d = diffAt(i, shocked);
        const tone = !traded
          ? "border-dashed border-border text-muted-foreground/60"
          : d > 0
            ? "border-emerald-600 bg-emerald-600/10 text-emerald-700 dark:text-emerald-400"
            : d < 0
              ? "border-red-600 bg-red-600/10 text-red-700 dark:text-red-400"
              : "border-slate-400 bg-slate-400/10 text-foreground";
        return (
          <div key={i} className={`min-w-0 rounded-md border px-0.5 py-1 text-center ${tone}`}>
            <span className="block font-mono text-[10px] leading-4 sm:text-xs">
              {w}−{shocked ? MC_NEW[i] : MC_OLD[i]}
            </span>
            <span className="block font-mono text-xs font-bold leading-4 sm:text-sm">
              {traded ? signed(d) : pairs === null ? "?" : "안 함"}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function Figure({ scene }: { scene: Scene }) {
  const centralTotal = scene.centralPairs === null ? null : totalOf(scene.centralPairs, scene.shocked);
  const marketPairs = WTP.filter((w, i) => w >= scene.marketPrice && (scene.shocked ? MC_NEW[i] : MC_OLD[i]) <= scene.marketPrice).length;
  const marketTotal = totalOf(marketPairs, scene.shocked);
  const centralMc = scene.centralData === "old" ? MC_OLD : MC_NEW;

  return (
    <div className="min-w-0 space-y-3">
      <div className="space-y-2">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <p className="text-sm font-bold">중앙 계산</p>
          <p className="font-mono text-xs text-muted-foreground">
            가진 자료의 드는 값 {centralMc.join(" ")}
            {scene.centralData === "old" && scene.shocked ? " (낡음)" : ""}
          </p>
        </div>
        <div className="grid grid-cols-4 gap-1 text-center text-[11px] sm:text-xs">
          {STAGES.map((st, i) => (
            <span
              key={st}
              className={`rounded-md border py-1 ${
                i === scene.stage
                  ? "border-primary bg-primary/10 font-bold text-primary"
                  : i < scene.stage
                    ? "border-border text-foreground"
                    : "border-dashed border-border text-muted-foreground/60"
              }`}
            >
              {i + 1}. {st}
            </span>
          ))}
        </div>
        <PairRow pairs={scene.centralPairs} shocked={scene.shocked} />
        <p className="text-xs leading-5 sm:text-sm">
          실제 총량{" "}
          <span className="font-mono font-bold">{centralTotal === null ? "아직 없음 (배분 전)" : centralTotal}</span>
        </p>
      </div>

      <div className="space-y-2 border-t border-border pt-3">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <p className="text-sm font-bold">시장</p>
          <p className="font-mono text-xs text-muted-foreground">공개된 값 {scene.marketPrice} · 각자 자기 숫자와 견줌</p>
        </div>
        <PairRow pairs={marketPairs} shocked={scene.shocked} />
        <p className="text-xs leading-5 sm:text-sm">
          실제 총량 <span className="font-mono font-bold">{marketTotal}</span>
        </p>
      </div>
    </div>
  );
}

export default function StaleDataViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5200);

  return (
    <VizFrame
      eyebrow="모으는 동안 바뀌는 자료"
      title="낡은 자료로 정확히 푼 답과 최신 값에 반응한 답"
      description="한 칸이 한 쌍이다. 위는 최대 금액에서 지금 드는 비용을 빼는 식이고 아래는 그 차이다. 거래한 쌍의 차이를 더한 값이 실제 총잉여다. 앞 절의 시장과 숫자가 같다."
      note="비용이 자료 수집 직후 바뀌고 시장 가격이 한 번에 8로 오른다고 가정했다. 본문처럼 실제 시장은 대략 반응할 수 있다. 어느 쪽이 나은지는 자료가 바뀌는 속도에 달렸다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="중앙 계산과 시장이 자료 변화에 반응하는 시점 비교"
        onKeyDown={scenes.onKeyDown}
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scenes.active}
          scenes={SCENES.map((scene, i) => (
            <div key={scene.label} className="min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <h4 className="text-base font-bold">
                  {i + 1}. {scene.label}
                </h4>
                <span className="font-mono text-sm font-bold text-primary">{scene.summary}</span>
              </div>
              <div className="mt-3">
                <Figure scene={scene} />
              </div>
              <p className="mt-3 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">{scene.note}</p>
            </div>
          ))}
        />
        <AnimatedSceneControls {...scenes} labels={LABELS} />
        <StaticSceneList labels={LABELS} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
