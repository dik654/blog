import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: why-two 절의 샤딩. 테스트 파일 6개 8·3·3·2·2·2분(가정), 샤드 두 개.
 * 숫자는 본문·계산 장부·연습문제와 같다: 개수 14분, 정렬 뒤 번갈아 13분, 긴 것부터 덜 찬 샤드에 10분(하한 10분).
 * 마지막 장면은 Pinterest 원문의 같은 시점 비교(가장 느린 샤드 863초 → 392초).
 */
type Block = { name: string; minutes: number };
type Scene = { label: string; unit: string; scale: number; a: Block[]; b: Block[]; result: string; good: boolean };

const MINUTE_SCALE = 16;

const SCENES: readonly Scene[] = [
  {
    label: "개수로 3개씩",
    unit: "분",
    scale: MINUTE_SCALE,
    a: [{ name: "a", minutes: 8 }, { name: "b", minutes: 3 }, { name: "c", minutes: 3 }],
    b: [{ name: "d", minutes: 2 }, { name: "e", minutes: 2 }, { name: "f", minutes: 2 }],
    result: "완료 14분 · 한쪽은 6분 만에 놂",
    good: false,
  },
  {
    label: "정렬 뒤 번갈아",
    unit: "분",
    scale: MINUTE_SCALE,
    a: [{ name: "a", minutes: 8 }, { name: "c", minutes: 3 }, { name: "e", minutes: 2 }],
    b: [{ name: "b", minutes: 3 }, { name: "d", minutes: 2 }, { name: "f", minutes: 2 }],
    result: "완료 13분 · 여전히 6분 차이",
    good: false,
  },
  {
    label: "긴 것부터 덜 찬 쪽에",
    unit: "분",
    scale: MINUTE_SCALE,
    a: [{ name: "a", minutes: 8 }, { name: "e", minutes: 2 }],
    b: [{ name: "b", minutes: 3 }, { name: "c", minutes: 3 }, { name: "d", minutes: 2 }, { name: "f", minutes: 2 }],
    result: "완료 10분 · 하한과 같음",
    good: true,
  },
  {
    label: "Pinterest 실측",
    unit: "초",
    scale: 1000,
    a: [{ name: "개수 기준", minutes: 863 }],
    b: [{ name: "시간 기반", minutes: 392 }],
    result: "가장 느린 샤드 863초 → 392초 · 빌드 약 36% 단축",
    good: true,
  },
];

const NOTES = [
  "목록 순서대로 세 개씩 나누면 8분짜리가 든 샤드가 14분을 붙잡습니다. 개수는 같아도 시간은 두 배가 넘게 차이 납니다.",
  "긴 순서로 정렬한 뒤 번갈아 나눠도 8분을 받은 샤드가 다음 몫까지 받아 13분입니다. Pinterest가 처음 쓰던 방식이 이것입니다.",
  "긴 것부터, 지금 가장 덜 찬 샤드에 넣습니다. 8분 옆에는 2분 하나만, 나머지 넷은 다른 샤드로 가서 둘 다 10분에 끝납니다.",
  "Pinterest는 정렬한 개수 기준 분할과 실행 시간 기반 분할을 같은 시점에 나란히 돌렸습니다. 아래 막대는 각 방식의 가장 느린 샤드입니다.",
] as const;

function Lane({ title, blocks, unit, scale }: { title: string; blocks: Block[]; unit: string; scale: number }) {
  const total = blocks.reduce((sum, block) => sum + block.minutes, 0);
  return (
    <div className="min-w-0">
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <span className="font-bold text-foreground">{title}</span>
        <span className="tabular-nums text-muted-foreground">
          {total}
          {unit}
        </span>
      </div>
      <div className="relative mt-2 flex h-8 border border-border bg-background">
        {blocks.map((block, index) => (
          <div
            key={`${block.name}-${index}`}
            className="flex h-full items-center justify-center border-r border-background bg-primary/70 text-[11px] font-bold text-primary-foreground"
            style={{ width: `${(block.minutes / scale) * 100}%` }}
          >
            {unit === "분" ? `${block.name} ${block.minutes}` : ""}
          </div>
        ))}
        {unit === "분" ? (
          <span
            className="absolute top-0 h-full border-l border-dashed border-foreground/60"
            style={{ left: `${(10 / scale) * 100}%` }}
            aria-hidden="true"
          />
        ) : null}
      </div>
      {unit === "초" ? (
        <p className="mt-1 text-[11px] text-muted-foreground">{blocks[0]?.name}</p>
      ) : null}
    </div>
  );
}

export default function ShardBalanceViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="테스트 파일 6개, 샤드 두 개"
      title="완료 시간은 개수가 아니라 가장 늦게 끝나는 샤드의 시간 합이 정합니다"
      description="파일 시간 8·3·3·2·2·2분은 계산을 보이려고 정한 값입니다(가정). 점선은 하한 10분입니다."
      note="마지막 장면만 Pinterest 원문의 실측이며, 막대 길이는 1,000초를 끝으로 둔 단순화입니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="테스트 파일을 샤드 두 개에 나누는 방식에 따라 완료 시간이 어떻게 달라지는지"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <div className="grid gap-4">
                <Lane title={s.unit === "초" ? "이전 방식" : "샤드 1"} blocks={s.a} unit={s.unit} scale={s.scale} />
                <Lane title={s.unit === "초" ? "바꾼 방식" : "샤드 2"} blocks={s.b} unit={s.unit} scale={s.scale} />
              </div>
              <p
                className={`mt-4 border-l-2 pl-3 text-sm font-bold ${
                  s.good ? "border-primary text-foreground" : "border-[#b45309] text-[#b45309]"
                }`}
              >
                {s.result}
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
