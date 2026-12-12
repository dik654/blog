import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: trace 절. small-case의 공격 알림 1건(가정)이 근거 수집 → 판정 → 반박 → 근거 대조 → 담당자를
 * 지나는 동안 각 단계가 무엇을 남기는지 본다. 로드밸런서 로그 수집이 끊긴 상태는 가정이고,
 * 단계 순서는 발표(V1)의 근거 수집·판정·반박·코드 대조 흐름을 단순화한 것이다.
 */
type Stage = "wait" | "now" | "done" | "flag";
type Scene = { label: string; stages: readonly Stage[]; output: string; flag: boolean };

const STEPS = ["근거 수집", "판정", "반박", "근거 대조", "담당자"] as const;

const SCENES: readonly Scene[] = [
  {
    label: "근거 수집",
    stages: ["now", "wait", "wait", "wait", "wait"],
    output: "서비스 로그 0건 · 수집 끊김 / 평판 기록 없음 · 정상 / 자산 조회 시간 초과",
    flag: false,
  },
  {
    label: "판정",
    stages: ["done", "flag", "wait", "wait", "wait"],
    output: "오탐 의견: 요청이 서비스에 닿지 않음 (근거: 서비스 로그 0건)",
    flag: true,
  },
  {
    label: "반박",
    stages: ["done", "done", "now", "wait", "wait"],
    output: "다른 맥락의 질문: 서비스 로그가 비어 있는 이유를 확인했는가",
    flag: false,
  },
  {
    label: "근거 대조",
    stages: ["done", "done", "done", "now", "wait"],
    output: "인용 근거 서비스 로그 → 수집 끊김 → 근거로 쓸 수 없음 → 보류",
    flag: false,
  },
  {
    label: "담당자",
    stages: ["done", "done", "done", "done", "now"],
    output: "수집 복구 → 같은 질의 다시 조회 → 실제 요청 확인 → 대응과 수집 공백 원인 조사",
    flag: false,
  },
];

const NOTES = [
  "모델에게 묻기 전에 코드가 근거를 모읍니다. 조회마다 결과와 함께 수집 상태와 실패 사유가 붙습니다.",
  "판정 모델은 서비스 로그 0건을 요청이 닿지 않았다는 근거로 읽고 오탐 의견을 냅니다. 두 갈래 체계라면 여기서 닫힙니다.",
  "판정과 떨어진 별도 호출이 판정을 깨 보려 합니다. 같은 맥락의 자기 검토와 달리 판정의 논리를 이어받지 않습니다.",
  "코드가 판정이 인용한 근거를 조회 기록과 맞춰 봅니다. 수집이 끊긴 0건이 근거로 쓰였으므로 결과를 보류로 바꿉니다.",
  "사람은 수집을 되살리고 다시 조회해 공격을 확인합니다. 왜 끊겼는지 고치지 않으면 같은 공백이 내일도 보류를 만듭니다.",
] as const;

function tone(stage: Stage) {
  if (stage === "flag") return "border-[#b45309] bg-[#b45309]/10 text-[#b45309]";
  if (stage === "now") return "border-primary bg-primary/10 text-foreground";
  if (stage === "done") return "border-border bg-background text-foreground";
  return "border-border bg-background text-muted-foreground/60";
}

export default function CloseoutTraceViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="공격 알림 한 건의 길"
      title="보류는 판정 모델이 아니라 조회 기록과 대조 코드가 만듭니다"
      description="알림과 수집 끊김은 가정입니다. 단계는 공개 발표의 흐름을 단순화한 것입니다."
      note="빨간 칸은 근거 없이 닫힐 수 있었던 자리입니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="검색 0건 공격 알림이 근거 수집부터 담당자까지 지나는 단계"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <div className="grid grid-cols-5 gap-1.5">
                {STEPS.map((step, i) => (
                  <span key={step} className={`border px-1 py-2 text-center text-[11px] font-semibold ${tone(s.stages[i])}`}>
                    {step}
                  </span>
                ))}
              </div>
              <p
                className={`mt-4 border-l-2 pl-3 text-sm font-bold ${
                  s.flag ? "border-[#b45309] text-[#b45309]" : "border-primary text-foreground"
                }`}
              >
                {s.output}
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
