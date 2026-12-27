import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: which-promises — 어떤 약속이 법의 힘을 얻는가 */
const SCENES = [
  "약속은 많고 대부분은 그냥 약속이다",
  "먼저 서로 같은 것을 말했는지 본다",
  "다음은 진지하게 묶일 뜻이 있었는지다",
  "마지막으로 내용이 정해지고 허용되는지 본다",
] as const;

const NOTES = [
  "사람들은 하루에도 여러 번 약속하지만, 어겼다고 법원에 갈 수 있는 것은 아주 일부다. 걸러 내는 체가 몇 개 있기 때문이다.",
  "첫째 체는 합의다. 한쪽이 판 것과 다른 쪽이 산 것이 다르면 애초에 같은 약속이 아니어서, 서로 다른 물건을 떠올렸다면 여기서 걸린다.",
  "둘째 체는 묶일 뜻이다. 저녁을 사겠다는 말과 물건을 대겠다는 계약은 말의 형태가 같아도 법에 기대겠다는 뜻이 다르다. 대가가 오갔는지와 형식을 갖췄는지가 그 뜻을 보여 주는 표지로 쓰인다.",
  "셋째와 넷째 체는 내용을 본다. 무엇을 언제 얼마에 할지가 정해져야 어겼는지 판정할 수 있으며, 금지된 것을 하기로 한 약속은 지켜 줄 수 없다.",
] as const;

const OK = "#10b981";
const WARN = "#ef4444";
const MUTED = "#94a3b8";

const FILTERS = [
  { label: "합의", detail: "서로 같은 것을 말했는가" },
  { label: "묶일 뜻", detail: "법에 기대겠다는 뜻이 있었는가" },
  { label: "확정성", detail: "무엇을 언제 얼마에 하는가" },
  { label: "적법성", detail: "금지된 것을 하기로 하지 않았는가" },
] as const;

/** 각 약속이 통과하는 체의 수. 4면 전부 통과 */
const PROMISES = [
  { label: "물건을 대기로 함", passes: 4 },
  { label: "값을 안 정하고 사기로 함", passes: 2 },
  { label: "저녁을 사겠다는 말", passes: 1 },
  { label: "서로 다른 물건을 떠올림", passes: 0 },
  { label: "금지된 것을 하기로 함", passes: 3 },
] as const;

/** 장면 번호 → 지금까지 적용한 체의 수 */
const APPLIED = [0, 1, 2, 4] as const;

function Figure({ applied }: { applied: number }) {
  return (
    <div className="min-w-0">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {FILTERS.map((f, i) => (
          <div
            key={f.label}
            className="rounded-lg border px-2 py-2"
            style={{ borderColor: i < applied ? "#6366f1" : MUTED, borderStyle: i < applied ? "solid" : "dashed" }}
          >
            <p className="text-sm font-bold">{f.label}</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">{f.detail}</p>
          </div>
        ))}
      </div>
      <ul className="mt-4 space-y-1.5">
        {PROMISES.map((p) => {
          const blocked = p.passes < applied;
          const color = applied === 0 ? MUTED : blocked ? WARN : OK;
          const status = applied === 0 ? "거르기 전" : blocked ? `${FILTERS.find((_, i) => i === p.passes)?.label}에서 걸림` : applied === 4 ? "통과" : "아직 남음";
          return (
            <li key={p.label} className="flex flex-wrap items-center justify-between gap-x-3 rounded-md border px-3 py-1.5 text-sm" style={{ borderColor: color }}>
              <span className="min-w-0">{p.label}</span>
              <span className="font-bold" style={{ color }}>{status}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function PromiseFilterViz() {
  const scenes = useAnimatedScenes(SCENES.length, 3800);

  return (
    <VizFrame
      documentFlow
      eyebrow="걸러지는 약속"
      title="법이 지켜 주는 약속은 전체 가운데 일부다"
      description="체를 몇 개 두고, 모두 통과한 약속만 어겼을 때 물릴 수 있게 한다."
      note="체를 넷으로 줄인 그림이고 순서도 설명하려고 정한 것이다. 실제로 어느 요건이 먼저 다투어지는지는 사건마다 다르다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="약속이 법의 힘을 얻기까지 거치는 체"
        onKeyDown={scenes.onKeyDown}
        className="min-w-0 outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scenes.active}
          scenes={SCENES.map((title) => (
            <h4 key={title} className="text-base font-bold">{title}</h4>
          ))}
        />
        <div className="mt-4 min-w-0">
          <Figure applied={APPLIED[scenes.active]} />
        </div>
        <StableSceneStack
          active={scenes.active}
          className="mt-4"
          scenes={NOTES.map((note) => (
            <p key={note} className="border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">{note}</p>
          ))}
        />
        <AnimatedSceneControls {...scenes} labels={SCENES} />
        <StaticSceneList labels={SCENES} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
