import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: small-case 절. 2025년 국정자원 배터리 이설 작업을 확인 칸으로 나눈 그림.
 * 숫자는 본문·계산 장부·연습문제와 같다: 랙 8개, 확인 칸 18개(선행 조건 1 + 차단 9 + 절연 8, 칸 나누기는 이 글의 해석),
 * 실제로 채워진 칸 2개(배터리 장치 본체, 1번 랙 제어함), 충전량 약 80%(지침 30% 이하), 5번 랙 작업 중 발화.
 */
type Cell = { id: string; group: "pre" | "cut" | "iso" };
type Mark = "empty" | "done" | "fail" | "stop" | "two";

const CELLS: readonly Cell[] = [
  { id: "충전량 30% 이하", group: "pre" },
  { id: "본체 차단", group: "cut" },
  ...Array.from({ length: 8 }, (_, i) => ({ id: `${i + 1}번 제어함 차단`, group: "cut" as const })),
  ...Array.from({ length: 8 }, (_, i) => ({ id: `${i + 1}번 절연`, group: "iso" as const })),
];

type Scene = { label: string; marks: (index: number) => Mark; verdict: string; danger?: boolean };

const SCENES: readonly Scene[] = [
  {
    label: "절차서의 18칸",
    marks: () => "empty",
    verdict: "옮기기 전에 18칸이 모두 채워져야 합니다",
  },
  {
    label: "그날 채워진 칸",
    marks: (i) => (i === 1 || i === 2 ? "done" : i === 0 ? "fail" : "empty"),
    verdict: "18칸 중 2칸 · 2~8번 랙 제어함은 살아 있음",
    danger: true,
  },
  {
    label: "확인 칸이 멈추는 자리",
    marks: (i) => (i === 0 || i === 3 ? "stop" : i === 1 || i === 2 ? "done" : "empty"),
    verdict: "첫 칸(충전량 80%)과 넷째 칸(2번 제어함)에서 작업이 멈춥니다",
  },
  {
    label: "두 사람이 서명하면",
    marks: () => "two",
    verdict: "18칸마다 작업자와 확인자 두 서명 · 모두 36개",
  },
];

const NOTES = [
  "배터리 묶음을 옮기기 전에 충전량을 낮추고, 배터리 장치 본체와 랙 8개의 제어함 전원을 끊고, 랙마다 전선을 떼어 절연합니다. 한 칸에 한 동작씩 18칸입니다.",
  "경찰 발표에 따르면 실제로는 본체와 1번 랙만 끊었고 절연은 하지 않았습니다. 충전량도 지침의 30% 이하가 아니라 약 80%였습니다. 5번 랙을 만지던 중 불이 났습니다.",
  "칸마다 다음으로 넘어가기 전에 멈춰 확인하는 자리가 있었다면, 충전량 칸에서 이미 시작하지 못하고 2번 제어함 칸에서 다시 걸립니다.",
  "확인 서명을 작업자와 다른 사람이 하면, 칸을 건너뛰려면 두 사람이 함께 틀려야 합니다. 서명 수는 두 배가 되지만 누락 한 번에 불이 나는 작업에서는 싼 값입니다.",
] as const;

function markClass(mark: Mark) {
  if (mark === "done") return "border-primary bg-primary/20 text-foreground";
  if (mark === "fail") return "border-[#b45309] bg-[#b45309]/10 text-[#b45309]";
  if (mark === "stop") return "border-[#b45309] border-2 text-[#b45309] font-bold";
  if (mark === "two") return "border-primary bg-primary/10 text-foreground";
  return "border-border text-muted-foreground";
}

function markText(mark: Mark) {
  if (mark === "done") return "완료";
  if (mark === "fail") return "80%";
  if (mark === "stop") return "멈춤";
  if (mark === "two") return "서명 2";
  return "빈칸";
}

const GROUPS = [
  { key: "pre", title: "시작 전 조건" },
  { key: "cut", title: "전원 끊기" },
  { key: "iso", title: "전선 떼고 절연" },
] as const;

export default function MopChecklistViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="배터리 묶음을 옮기는 작업 한 건"
      title="끊었다고 적힌 칸의 수가 실제로 끊긴 범위입니다"
      description="작업 순서와 실제 누락은 2025년 11월 경찰 발표 보도를 따릅니다. 이를 한 동작 한 칸으로 나눈 18칸과 서명 수는 이 글의 해석입니다."
      note="실제 작업에 확인 칸이 몇 개 있었는지는 공개되지 않았습니다. 그림은 누락이 어느 칸에서 잡히는지만 보여 줍니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="배터리 이설 작업의 확인 칸 18개가 어떻게 채워졌는지 보기"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <div className="grid gap-3">
                {GROUPS.map((group) => (
                  <div key={group.key}>
                    <p className="mb-1 text-xs font-bold text-muted-foreground">{group.title}</p>
                    <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-5">
                      {CELLS.map((cell, i) =>
                        cell.group === group.key ? (
                          <span key={cell.id} className={`border px-1.5 py-1 text-[11px] leading-4 ${markClass(s.marks(i))}`}>
                            <span className="block">{cell.id}</span>
                            <span className="block tabular-nums">{markText(s.marks(i))}</span>
                          </span>
                        ) : null,
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <p
                className={`mt-4 border-l-2 pl-3 text-sm font-bold ${
                  s.danger ? "border-[#b45309] text-[#b45309]" : "border-primary text-foreground"
                }`}
              >
                {s.verdict}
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
