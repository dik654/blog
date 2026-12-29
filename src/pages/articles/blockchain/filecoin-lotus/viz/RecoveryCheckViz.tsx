import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: #artifact-handoff — node 27이 TreeR 계산 직후 종료된 뒤,
 * scheduler는 DB 행만 믿지 않고 artifact digest → message CID → Lotus receipt를 차례로 대조해
 * 누락된 첫 단계부터 다시 시작한다. #release-gate의 "이미 chain에 포함된 메시지는 다시 제출하지 않는다"와 이어진다.
 * 어떤 증거가 빠졌는지는 장면마다 다른 가정이다.
 */

type Evidence = "있음" | "없음" | "보지 않음";

const CHECKS = [
  { key: "digest", name: "저장 경로", evidence: "산출물 요약값", step: "계산" },
  { key: "cid", name: "제출 기록", evidence: "메시지 CID", step: "제출" },
  { key: "receipt", name: "Lotus", evidence: "체인 영수증", step: "체인 영수증" },
] as const;

const SCENES: readonly {
  label: string;
  summary: string;
  marks: readonly [Evidence, Evidence, Evidence];
  restart: number | null;
  verdict: string;
  note: string;
}[] = [
  {
    label: "DB 행만 보기",
    summary: "판단 보류",
    marks: ["보지 않음", "보지 않음", "보지 않음"],
    restart: null,
    verdict: "DB 행만으로는 증명을 만들고 메시지까지 제출했는지 알 수 없다.",
    note: "노드 27이 TreeR 계산을 마친 직후 꺼졌다. 작업 배정 프로그램을 다시 시작해 HarmonyDB 행을 읽어도 저장 경로와 체인에서 어디까지 처리했는지 알 수 없다. 세 기록을 번호순으로 대조한다.",
  },
  {
    label: "요약값 없음",
    summary: "계산부터 재개",
    marks: ["없음", "보지 않음", "보지 않음"],
    restart: 0,
    verdict: "첫 번째 기록이 빠졌으므로 계산 단계부터 다시 시작한다.",
    note: "저장 경로에 산출물 요약값이 없다고 가정한다. 처음으로 기록이 빠진 곳은 계산 단계다. 이때는 뒤의 메시지 CID와 영수증을 보기 전에도 어디부터 재개할지 알 수 있다.",
  },
  {
    label: "CID 없음",
    summary: "제출부터 재개",
    marks: ["있음", "없음", "보지 않음"],
    restart: 1,
    verdict: "계산은 끝났고 제출 기록이 없으므로 제출 단계부터 이어 간다.",
    note: "요약값은 확인했지만 제출한 메시지 CID는 없다고 가정한다. 이미 확인한 계산은 되풀이하지 않는다. 처음으로 기록이 빠진 제출 단계부터 재개한다.",
  },
  {
    label: "영수증 없음",
    summary: "영수증 확인부터",
    marks: ["있음", "있음", "없음"],
    restart: 2,
    verdict: "제출 기록이 있으므로 체인 영수증을 찾는 일부터 이어 간다.",
    note: "요약값과 메시지 CID는 있지만 같은 CID의 Lotus 영수증은 아직 찾지 못했다고 가정한다. 제출 응답만으로는 체인 반영을 확인할 수 없다. 처음으로 빠진 기록은 체인 영수증이다.",
  },
  {
    label: "셋 다 있음",
    summary: "재제출 없음",
    marks: ["있음", "있음", "있음"],
    restart: null,
    verdict: "이미 체인에 포함된 메시지는 다시 제출하지 않는다.",
    note: "세 기록이 모두 같은 섹터 42와 메시지를 가리킨다고 가정한다. 메시지는 이미 체인에 포함됐다. 다시 제출하면 같은 변경이 두 번 일어날 수 있다. 남은 일이 있다면 영수증을 보고 아직 확인하지 못한 로컬 단계만 재개한다.",
  },
];

function markClass(mark: Evidence, isRestart: boolean) {
  if (isRestart) return "border-red-600 bg-red-600/10";
  if (mark === "있음") return "border-primary bg-primary/10";
  if (mark === "없음") return "border-red-600/60 bg-background";
  return "border-dashed border-border bg-background";
}

export default function RecoveryCheckViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6200, { loop: false });
  const labels = SCENES.map((scene) => scene.label);

  return (
    <VizFrame
      eyebrow="노드 27 종료 뒤 재개 · 섹터 42"
      title="세 기록 중 처음으로 빠진 단계부터 다시 시작한다"
      description="번호순으로 한 칸씩 확인한다. 빨간 칸은 재개할 단계다. 그 뒤의 기록은 아직 보지 않는다."
      note="어떤 기록이 빠졌는지는 장면별로 가정했다. 대조 순서와 재제출 금지 조건은 본문 02절과 04절에서 설명한다."
      documentFlow
    >
      <div
        id={scenes.playbackId}
        tabIndex={0}
        role="group"
        aria-label="종료된 작업을 재개할 때 세 증거를 대조하는 분기"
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
        <StableSceneStack
          active={scenes.active}
          className="mt-4"
          scenes={SCENES.map((scene) => (
            <div key={scene.label} className="space-y-3">
              <div className="grid grid-cols-1 items-stretch gap-1.5 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-3">
                {CHECKS.map((check, index) => {
                  const mark = scene.marks[index];
                  const isRestart = scene.restart === index;
                  return [
                    <div key={check.key} className={`min-w-0 rounded-lg border p-2 sm:p-3 ${markClass(mark, isRestart)}`}>
                      <p className="text-xs text-muted-foreground">{index + 1}. {check.name}</p>
                      <strong className="mt-1 block break-keep text-xs leading-5 sm:text-sm">{check.evidence}</strong>
                      <p className={`mt-1 text-xs font-bold ${mark === "있음" ? "text-primary" : mark === "없음" ? "text-red-700 dark:text-red-400" : "text-muted-foreground"}`}>{mark}</p>
                      <p className="mt-1 break-keep text-xs leading-5 text-muted-foreground">{isRestart ? `여기서 재개 · ${check.step}` : `${check.step} 단계`}</p>
                    </div>,
                    index < CHECKS.length - 1 ? <span key={`${check.key}-arrow`} aria-hidden="true" className="place-self-center rotate-90 text-sm text-muted-foreground sm:rotate-0">→</span> : null,
                  ];
                })}
              </div>
              <p className={`rounded-lg border px-3 py-2 text-sm font-semibold leading-6 ${scene.restart === null ? "border-border" : "border-red-600/60"}`}>{scene.verdict}</p>
            </div>
          ))}
        />
        <StableSceneStack
          active={scenes.active}
          className="mt-4"
          scenes={SCENES.map((scene) => (
            <p key={scene.label} className="border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">{scene.note}</p>
          ))}
        />
        <AnimatedSceneControls {...scenes} labels={labels} />
        <StaticSceneList labels={labels} notes={SCENES.map((scene) => scene.note)} />
      </div>
    </VizFrame>
  );
}
