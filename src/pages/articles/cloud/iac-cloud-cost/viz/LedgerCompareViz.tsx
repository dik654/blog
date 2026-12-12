import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: why-two 절. 도구는 코드와 장부를 비교해 계획을 세우고, 실제 클라우드는 그 비교에 직접 끼지 않는다.
 * 장부가 맞을 때, 비었을 때, 코드에 없는 객체를 품었을 때, 실제가 손으로 바뀌었을 때의 계획을 장면마다 보인다.
 * 객체 이름(사설망, 운영 DB, 앱 서버, 옛 사이트, 방화벽 규칙)은 설명을 위한 예다(가정).
 */
type Mark = "same" | "missing" | "extra" | "changed";
type Item = { name: string; mark: Mark };
type Scene = {
  label: string;
  code: readonly Item[];
  ledger: readonly Item[];
  real: readonly Item[];
  plan: string;
  danger: boolean;
};

const BASE = ["사설망", "운영 DB", "앱 서버"] as const;
const same = (names: readonly string[]): Item[] => names.map((name) => ({ name, mark: "same" }));

const SCENES: readonly Scene[] = [
  {
    label: "장부가 맞을 때",
    code: same(BASE),
    ledger: same(BASE),
    real: same(BASE),
    plan: "계획: 변경 없음",
    danger: false,
  },
  {
    label: "장부가 비었을 때",
    code: same(BASE),
    ledger: BASE.map((name) => ({ name, mark: "missing" })),
    real: same(BASE),
    plan: "계획: 3개 새로 만들기 (이미 있는 것과 겹침)",
    danger: true,
  },
  {
    label: "장부에만 있는 객체",
    code: same(BASE),
    ledger: [...same(BASE), { name: "옛 사이트", mark: "extra" }],
    real: [...same(BASE), { name: "옛 사이트", mark: "extra" }],
    plan: "계획: 1개 삭제",
    danger: true,
  },
  {
    label: "콘솔에서 손으로 바꿈",
    code: [...same(BASE), { name: "방화벽 규칙 A", mark: "same" }],
    ledger: [...same(BASE), { name: "방화벽 규칙 A", mark: "same" }],
    real: [...same(BASE), { name: "방화벽 규칙 B", mark: "changed" }],
    plan: "계획: 규칙 B를 A로 되돌리기",
    danger: true,
  },
];

const NOTES = [
  "세 칸이 같으면 도구는 할 일이 없습니다. 평소 대부분의 날이 이 장면이라 장부가 있다는 사실을 잊기 쉽습니다.",
  "새 컴퓨터에 장부가 없으면 도구는 아무것도 관리하지 않는다고 믿고 전부 새로 만들자고 합니다. 실제 클라우드는 이 비교에 끼지 않습니다.",
  "장부에는 있는데 코드에서 빠진 객체는 지울 대상이 됩니다. 낡은 장부로 덮어쓰면 이 목록이 실제와 어긋납니다.",
  "장애 중 콘솔에서 고친 규칙을 코드에 옮기지 않으면, 무관한 다음 적용이 그 수정을 조용히 되돌립니다.",
] as const;

const MARK_STYLE: Record<Mark, string> = {
  same: "border-border text-foreground",
  missing: "border-dashed border-muted-foreground/50 text-muted-foreground line-through",
  extra: "border-[#b45309] text-[#b45309]",
  changed: "border-[#b45309] text-[#b45309]",
};

function Column({ title, items }: { title: string; items: readonly Item[] }) {
  return (
    <div className="min-w-0">
      <p className="mb-2 text-xs font-bold text-muted-foreground">{title}</p>
      <ul className="grid gap-1.5">
        {items.map((item) => (
          <li key={item.name} className={`border px-2 py-1 text-xs ${MARK_STYLE[item.mark]}`}>
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function LedgerCompareViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="코드, 장부, 실제 클라우드"
      title="도구는 실제가 아니라 코드와 장부의 차이로 계획을 세웁니다"
      description="객체 이름은 설명을 위한 예입니다(가정). 실제 계획 출력은 8절에서 예시 출력으로 봅니다."
      note="새로 고침(refresh)으로 실제 속성을 읽는 단계는 생략하고, 무엇을 관리 대상으로 삼는지만 단순화했습니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="코드와 장부와 실제가 어긋날 때 도구가 세우는 계획"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <div className="grid grid-cols-3 gap-2 sm:gap-4">
                <Column title="코드" items={s.code} />
                <Column title="장부" items={s.ledger} />
                <Column title="실제 클라우드" items={s.real} />
              </div>
              <p
                className={`mt-4 border-l-2 pl-3 text-sm font-bold ${
                  s.danger ? "border-[#b45309] text-[#b45309]" : "border-primary text-foreground"
                }`}
              >
                {s.plan}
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
