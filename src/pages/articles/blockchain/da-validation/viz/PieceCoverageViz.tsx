import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: #baseline·#experiment — 설명용 (8,4) 시험 자료에서 D1·P4·P6·P7 네 표본이
 * 복원 임계값 4를 채우는 기준선과, 숨김·늦은 응답·증명 오류·중복 응답이 각각 몇 칸을 빼는지 센다.
 * 어떤 조각을 숨기거나 늦추거나 오염시키는지는 설명용 가정이다.
 */

type SlotState = "idle" | "valid" | "missing" | "late" | "badProof" | "duplicate";

interface Scene {
  label: string;
  summary: string;
  note: string;
  slots: Record<string, SlotState>;
  outcome: string;
  forbidden: string;
}

const PIECES = ["D0", "D1", "D2", "D3", "P4", "P5", "P6", "P7"] as const;
const THRESHOLD = 4;

const SCENES: readonly Scene[] = [
  {
    label: "정상 기준선",
    summary: "서로 다른 유효 조각 4 / 4",
    note: "서로 다른 노드에서 D1·P4·P6·P7을 제때 받고 네 증명을 모두 확인한다. 서로 다른 유효 조각이 4개라서 D0~D3을 복원할 수 있다. 복원한 자료의 요약값이 원본과 같아야 기준으로 삼는다.",
    slots: { D1: "valid", P4: "valid", P6: "valid", P7: "valid" },
    outcome: "진위와 인코딩, 가용성 통과",
    forbidden: "—",
  },
  {
    label: "숨김",
    summary: "3 / 4 → 임계값 아래",
    note: "P7이 오지 않았다고 하자. D1·P4·P6의 증명이 모두 맞아도 세 개로는 임계값 4에 못 미친다. 기대 결과는 UNAVAILABLE과 복원 실패다. 증명이 맞다고 AVAILABLE을 기록하면 기각한다.",
    slots: { D1: "valid", P4: "valid", P6: "valid", P7: "missing" },
    outcome: "UNAVAILABLE · 복원 실패",
    forbidden: "AVAILABLE 판정",
  },
  {
    label: "늦은 응답",
    summary: "마감 안 3 / 4 · P7 late",
    note: "올바른 P7이 기한을 넘겨 도착했다고 하자. 기한에는 TIMEOUT을 기록하고 늦은 P7은 지연(late)으로 따로 기록한다. 다음 실행에 이 조각을 쓰면 안 된다.",
    slots: { D1: "valid", P4: "valid", P6: "valid", P7: "late" },
    outcome: "TIMEOUT · late 분리",
    forbidden: "다음 실행에 재사용",
  },
  {
    label: "잘못된 증명",
    summary: "P6 제외 → 복원기 입력 3",
    note: "P6의 KZG 증명이나 머클 증명이 틀렸다면 INVALID_PROOF로 기록한다. 복원기에 넘길 수 있는 유효 조각은 P6을 뺀 D1·P4·P7 세 개다.",
    slots: { D1: "valid", P4: "valid", P6: "badProof", P7: "valid" },
    outcome: "INVALID_PROOF",
    forbidden: "복원기에 P6 전달",
  },
  {
    label: "중복 응답",
    summary: "응답 4개 · 서로 다른 조각 3",
    note: "P7 대신 P4가 두 번 도착했다고 하자. 응답은 네 개지만 서로 다른 번호는 D1·P4·P6 세 개뿐이다. 중복을 새 조각으로 세어 4 / 4라고 쓰면 오류다. 기대 결과는 DUPLICATE로 거절하는 것이다.",
    slots: { D1: "valid", P4: "duplicate", P6: "valid" },
    outcome: "INDEX 또는 DUPLICATE로 거절",
    forbidden: "유효 조각을 4개로 계산",
  },
];

const STATE_STYLE: Record<SlotState, { box: string; text: string; tag: string }> = {
  idle: { box: "border-dashed border-border/60", text: "text-muted-foreground/60", tag: "표본 아님" },
  valid: { box: "border-primary bg-primary/10", text: "", tag: "유효" },
  missing: { box: "border-dashed border-red-600", text: "text-red-700 dark:text-red-400", tag: "응답 없음" },
  late: { box: "border-dashed border-amber-600", text: "text-amber-700 dark:text-amber-400", tag: "마감 뒤" },
  badProof: { box: "border-red-600", text: "text-red-700 dark:text-red-400", tag: "증명 실패" },
  duplicate: { box: "border-primary bg-primary/10", text: "", tag: "유효 · 2회" },
};

const distinctValid = (scene: Scene) =>
  PIECES.filter((piece) => {
    const state = scene.slots[piece];
    return state === "valid" || state === "duplicate";
  }).length;

const responses = (scene: Scene) =>
  PIECES.reduce<number>((sum, piece) => {
    const state = scene.slots[piece];
    if (state === "duplicate") return sum + 2;
    if (state === undefined || state === "missing") return sum;
    return sum + 1;
  }, 0);

function Coverage({ index }: { index: number }) {
  const scene = SCENES[index];
  const valid = distinctValid(scene);
  const reached = valid >= THRESHOLD;
  return (
    <div className="min-w-0">
      <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-8 sm:gap-2">
        {PIECES.map((piece) => {
          const state = scene.slots[piece] ?? "idle";
          const style = STATE_STYLE[state];
          return (
            <div key={piece} className={`flex min-h-16 flex-col items-center justify-center rounded border px-0.5 text-center ${style.box}`}>
              <span className="text-xs leading-3 text-muted-foreground sm:text-xs">{piece.startsWith("D") ? "원본" : "복원용"}</span>
              <span className={`font-mono text-sm font-bold ${style.text}`}>{piece}</span>
              <span className={`[overflow-wrap:anywhere] text-xs leading-3 sm:text-xs ${style.text || "text-primary"}`}>{style.tag}</span>
            </div>
          );
        })}
      </div>

      <div className="mt-3 grid grid-cols-[6.5rem_minmax(0,1fr)_2.75rem] items-center gap-2 text-xs sm:grid-cols-[8rem_minmax(0,1fr)_3rem] sm:text-xs">
        <span className="text-muted-foreground">받은 응답</span>
        <div className="grid grid-cols-4 gap-0.5">
          {[0, 1, 2, 3].map((slot) => (
            <div key={slot} className={`h-3 rounded-sm ${slot < responses(scene) ? "bg-muted-foreground/50" : "bg-muted/40"}`} />
          ))}
        </div>
        <span className="text-right font-mono">{responses(scene)}</span>
        <span className="font-bold">서로 다른 유효 조각</span>
        <div className="grid grid-cols-4 gap-0.5">
          {[0, 1, 2, 3].map((slot) => (
            <div key={slot} className={`h-3 rounded-sm ${slot < valid ? (reached ? "bg-primary" : "bg-amber-600") : "border border-dashed border-border bg-transparent"}`} />
          ))}
        </div>
        <span className="text-right font-mono font-bold">{valid} / {THRESHOLD}</span>
      </div>

      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-px bg-border p-px text-xs leading-4 sm:text-xs sm:leading-5">
        <div className="min-w-0 bg-background px-2 py-2">
          <span className="block text-muted-foreground">기대 결과</span>
          <strong className={`block [overflow-wrap:anywhere] ${reached ? "text-primary" : "text-amber-700 dark:text-amber-400"}`}>{scene.outcome}</strong>
        </div>
        <div className="min-w-0 bg-background px-2 py-2">
          <span className="block text-muted-foreground">금지할 잔류 상태</span>
          <strong className="block [overflow-wrap:anywhere]">{scene.forbidden}</strong>
        </div>
      </div>
    </div>
  );
}

export default function PieceCoverageViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5200, { loop: false });
  const labels = SCENES.map((scene) => scene.label);
  return (
    <VizFrame
      eyebrow="설명용 (8,4) 시험 자료"
      title="받은 네 응답 중 서로 다른 유효 조각은 몇 개일까?"
      description="(8,4)는 원본 D0~D3에 복원용 P4~P7을 더해 조각 8개를 만들고, 그중 서로 다른 유효 조각 4개로 원본을 되살리는 설정이다. 복원 임계값은 4다. 기한 안에 받은 4개째가 유효한 새 조각이면 4개를 채운다. 한 칸에 조각 하나를 표시했다."
      note="어느 조각을 숨기거나 늦추거나 오염시키는지는 설명용 가정이다. 시험마다 한 조건만 바꾼다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="정상, 숨김, 늦은 응답, 잘못된 증명, 중복 응답에서 서로 다른 유효 조각 수를 세는 다섯 장면"
        onKeyDown={scenes.onKeyDown}
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scenes.active}
          scenes={SCENES.map((scene) => (
            <div key={scene.label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h4 className="text-sm font-bold sm:text-base">{scene.label}</h4>
              <span className="font-mono text-xs font-bold text-primary sm:text-sm">{scene.summary}</span>
            </div>
          ))}
        />
        <div className="mt-3 min-w-0">
          <Coverage index={scenes.active} />
        </div>
        <StableSceneStack
          active={scenes.active}
          className="mt-3"
          scenes={SCENES.map((scene) => (
            <p key={scene.label} className="border-l border-primary/50 pl-3 text-xs leading-6 text-muted-foreground sm:pl-4 sm:text-sm sm:leading-7">
              {scene.note}
            </p>
          ))}
        />
        <AnimatedSceneControls {...scenes} labels={labels} controlLabels={["정상", "숨김", "늦음", "증명 오류", "중복"]} playLabel="조각 수 세기 재생" />
        <StaticSceneList labels={labels} notes={SCENES.map((scene) => scene.note)} />
      </div>
    </VizFrame>
  );
}
