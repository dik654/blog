import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import { StableSceneStack } from "@/components/viz/StableSceneStack";

const LABELS = [
  "묶음 등록",
  "시점 확인",
  "표본 선택",
  "조각 찾기",
  "경로 확인",
  "증명 기록",
  "서비스 판정",
] as const;

const SCENES = [
  {
    question: "무슨 데이터를 검사할까?",
    answer: "조각 A의 리프 60개 뒤에 B의 리프 40개를 붙이면 리프가 총 100개다. 이 순서로 등록한다.",
    dataset: "A [0–59] · B [60–99]",
    clock: "표본 선택 전",
    sample: "아직 없음",
    receipt: "setId·roots·counts",
  },
  {
    question: "언제 증명을 낼 수 있을까?",
    answer:
      "계약에 검사가 실제로 예약돼 있고, 현재 블록이 예약 시점(nextChallengeEpoch)에 도달해야 한다.",
    dataset: "challengeRange = 100",
    clock: "block ≥ challenge epoch",
    sample: "비콘 값 대기",
    receipt: "예약 시점 도달",
  },
  {
    question: "계약은 어느 번호를 고를까?",
    answer:
      "예약한 시점의 비콘 값, 묶음 번호(setId), 증명 순번을 함께 해시한다. 그 결과를 100으로 나눈 나머지가 73이라고 가정하자.",
    dataset: "L = 리프 100개",
    clock: "seed = beacon(epoch)",
    sample: "keccak(seed,setId,0) mod 100 = 73",
    receipt: "전체 73번",
  },
  {
    question: "전체 73번은 어느 조각에 있을까?",
    answer:
      "계약이 합계 트리에서 누적 리프 수를 이진 탐색한다. A의 60개를 지나면 B가 시작하므로 전체 73번은 B의 13번이다.",
    dataset: "A 60개를 건너 B 선택",
    clock: "같은 증명 기간",
    sample: "조각 B · 13번",
    receipt: "PieceIdAndOffset",
  },
  {
    question: "제출한 리프가 B의 13번인지 어떻게 알까?",
    answer:
      "제출한 리프에 머클 경로의 형제 값을 차례대로 결합한다. 그 결과가 등록된 B의 루트와 일치하는지 확인한다.",
    dataset: "expected root = root(B)",
    clock: "증명 제출 중",
    sample: "리프 13 + 머클 경로",
    receipt: "루트 일치 여부",
  },
  {
    question: "표본 하나가 맞으면 기록이 바뀔까?",
    answer:
      "요구한 표본이 모두 맞아야 마지막 증명 시점이 바뀐다. 이때 결과를 받는 서비스 계약에 possessionProven 통지가 간다.",
    dataset: "같은 버전의 묶음",
    clock: "last proven = current block",
    sample: "증명 K개 모두 통과",
    receipt: "PossessionProven 이벤트",
  },
  {
    question: "이 기록으로 파일 전체를 받을 수 있다고 판단해도 될까?",
    answer:
      "영수증에는 이번에 고른 리프를 제공자가 제시했다는 사실이 남는다. 전체 파일을 받을 수 있는지와 전송 속도는 따로 시험한다.",
    dataset: "표본 보관 확인",
    clock: "이번 기간 성공",
    sample: "다음 기간은 미확인",
    receipt: "파일 전달은 따로 확인",
  },
] as const;

const NOTES = SCENES.map(
  (scene, index) =>
    `${LABELS[index]}. ${scene.question} ${scene.answer} [${scene.receipt}]`,
);

export function PdpChallengeViz() {
  const scenes = useAnimatedScenes(SCENES.length, 8200, { loop: false });

  return (
    <VizFrame
      eyebrow="조각 A 60개 · 조각 B 40개 · 전체 73번"
      title="PDP가 전체 73번을 고르면 제공자는 B의 13번 리프를 제시한다"
      description="데이터를 등록하고 표본을 고른 뒤 머클 경로를 검사한다. 마지막에는 영수증에서 어디까지 확인할 수 있는지 살펴본다."
      note="73은 계산 과정을 보여 주기 위한 예다. 실제로는 해당 시점의 비콘 값과 setId, 증명 순번으로 번호가 정해진다."
      documentFlow
      canvasClassName="min-w-0 wrap-anywhere p-3 sm:p-6"
    >
      <div
        id={scenes.playbackId}
        tabIndex={0}
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label="PDP 표본 선택과 증명 과정"
      >
        <div data-viz-live-only className="space-y-4">
          <div data-viz-scene-stage>
            <StableSceneStack active={scenes.active} scenes={SCENES.map((scene, active) => (
              <div key={scene.question} className="min-w-0 space-y-4">
                <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-7">
                  {LABELS.map((label, index) => (
                    <div
                      key={label}
                      className={`border px-1 py-2 text-center text-xs font-black ${
                        index === active
                          ? "border-primary bg-primary/10"
                          : index < active
                            ? "border-foreground/30 bg-background"
                            : "border-border bg-background text-muted-foreground"
                      }`}
                    >
                      {index + 1}. {label}
                    </div>
                  ))}
                </div>

                <div className="grid gap-px bg-border p-px lg:grid-cols-[minmax(0,1.35fr)_minmax(12rem,0.65fr)]">
                  <div className="min-w-0 bg-background p-4 sm:p-5">
                    <p className="text-xs font-black text-primary">
                      {LABELS[active]}
                    </p>
                    <h4 className="mt-2 break-keep text-base font-black leading-6 sm:text-lg">
                      {scene.question}
                    </h4>
                    <p className="mt-2 break-keep text-xs leading-6 text-muted-foreground">
                      {scene.answer}
                    </p>
                  </div>
                  <div className="min-w-0 bg-background p-4 sm:p-5">
                    <p className="text-xs font-bold text-muted-foreground">
                      이 단계에서 확인한 내용
                    </p>
                    <p className="mt-2 border-l-2 border-primary pl-3 font-mono text-xs font-black leading-5">
                      {scene.receipt}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    ["데이터 묶음", scene.dataset],
                    ["제출 일정", scene.clock],
                    ["표본", scene.sample],
                    ["확인 기록", scene.receipt],
                  ].map(([label, value], index) => (
                    <article
                      key={label}
                      className={`min-w-0 border bg-background p-3 ${
                        index === 3 ? "border-primary/60" : "border-border"
                      }`}
                    >
                      <p className="text-xs font-bold text-muted-foreground">
                        {label}
                      </p>
                      <p className="mt-2 break-keep font-mono text-xs font-black leading-5">
                        {value}
                      </p>
                    </article>
                  ))}
                </div>

                <div className="flex gap-1" aria-hidden="true">
                  {LABELS.map((label, index) => (
                    <span
                      key={label}
                      className={`h-1.5 flex-1 ${
                        index <= active ? "bg-primary" : "bg-border"
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))} />
          </div>

          <AnimatedSceneControls
            {...scenes}
            labels={LABELS}
            controlLabels={LABELS}
            playLabel="PDP 증명 한 번의 과정 재생"
            compact
          />
        </div>
        <StaticSceneList labels={LABELS} notes={NOTES} />
      </div>
    </VizFrame>
  );
}

export function PdpSampleViz() {
  return (
    <VizFrame
      documentFlow
      eyebrow="표본 한 개의 위치"
      title="첫 번째 증명에 쓰는 번호가 73이라면 어느 루트와 대조할까?"
      note="검사할 조각과 위치는 계약이 정한다. 제공자가 낸 경로는 그 조각을 등록할 때 기록한 루트와 대조한다."
      canvasClassName="min-w-0 wrap-anywhere p-3 sm:p-6"
    >
      <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {[
          ["표본을 고를 때 쓰는 값", "예약 시점의 비콘 값 · setId · 증명 순번 0"],
          ["전체 번호", "해시값을 100으로 나눈 나머지 → 73"],
          ["조각 안의 번호", "B의 시작점 60을 뺀다 → 73 − 60 = 13"],
          ["등록한 루트와 대조", "B의 13번 리프와 머클 경로 → B의 루트와 일치하는가?"],
        ].map(([label, value], index) => (
          <li key={label} className="min-w-0 border-l-2 border-primary bg-muted/40 p-3 text-sm leading-6">
            <span className="text-muted-foreground">{index + 1}. {label}</span>
            <strong className="mt-1 block">{value}</strong>
          </li>
        ))}
      </ol>
    </VizFrame>
  );
}

export function PdpApprovalViz() {
  return (
    <VizFrame
      documentFlow
      eyebrow="이번 기간의 보관 기록"
      title="네 가지 조건을 모두 확인한 뒤 이번 기간을 성공으로 기록한다"
      note="파일 전체를 받을 수 있는지와 전송 속도는 이 네 가지 조건으로 알 수 없다. 실제로 내려받아 시험한다."
      canvasClassName="min-w-0 wrap-anywhere p-3 sm:p-6"
    >
      <dl className="divide-y text-sm leading-6">
        {[
          ["데이터 묶음", "등록한 순서와 버전이 일치하는가?"],
          ["제출 일정", "정해진 기간에 규칙에 맞게 제출했는가?"],
          ["머클 증명", "요구한 K개가 모두 맞는가?"],
          ["체인 기록", "거래가 현재 체인에 남아 있는가?"],
        ].map(([label, question]) => (
          <div key={label} className="grid grid-cols-1 gap-1 py-2 sm:grid-cols-[8rem_1fr]">
            <dt className="font-bold">{label}</dt>
            <dd>{question}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
        <p className="border border-primary bg-primary/10 p-3">전부 충족 → <strong>승인(A = 1)</strong></p>
        <p className="border border-dashed p-3">하나라도 불충족 → <strong>미승인(A = 0)</strong></p>
      </div>
    </VizFrame>
  );
}
