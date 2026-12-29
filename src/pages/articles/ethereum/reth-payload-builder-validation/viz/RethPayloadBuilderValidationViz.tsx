import { StableSceneStack } from "@/components/viz/StableSceneStack";
import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const labels = ["기준선", "속성", "자원", "조회", "재시작", "복구"] as const;
const notes = [
  "기준판과 변경판의 커밋을 각각 고정한다. ChainSpec과 부모 상태, 거래 원본, 블록 속성과 일정을 맞춘다.",
  "시각이나 포크 필드를 한 번에 하나만 바꾼다. 두 판이 같은 사유로 요청을 거절하고 조립을 시작하지 않는지 확인한다.",
  "거래 순번과 가스, 블롭 수와 첨부 자료, 블록 크기 조건을 바꾼다. 거래 순서와 영수증, 루트와 후보의 가치를 대조한다.",
  "첫 조립 전과 도중, 후보를 만든 뒤에 getPayload를 호출한다. 대체 후보와 응답 시간, 번호를 지운 시점과 다시 조회한 결과를 기록한다.",
  "재시작으로 메모리의 작업 목록에서 사라진 번호를 보낸다. UnknownPayload가 나와야 한다. 다른 후보가 나오면 실패다.",
  "차이가 나면 변경판으로 요청을 보내지 않는다. 원래 실행 파일과 설정, 요청 경로를 복원하고 시험을 전부 반복한다.",
] as const;

export default function RethPayloadBuilderValidationViz() {
  const scenes = useAnimatedScenes(labels.length, 9800, { loop: false });
  const active = scenes.active;
  const rows = (step: number) => [
    ["입력", step === 0 ? "판본과 부모, 속성과 거래" : "같은 입력에 조건 하나 변경"],
    ["기준판", step === 5 ? "다시 사용" : "기준 기록"],
    ["변경판", step === 5 ? "중지와 격리" : step === 0 ? "비교 기록" : "장애 처리 결과"],
    ["대조", step === 0 ? "비교 준비" : step < 5 ? "응답과 바이트, 시각" : "복구 후 재생"],
  ] as const;

  return (
    <VizFrame
      eyebrow="격리한 노드에서 하는 시험"
      title="같은 입력에 장애를 하나씩 더해 두 판의 결과를 비교한다"
      description="요청 거절과 자원 한도, 조회 시점, 재시작과 이전 판 복구를 정상 실행 결과와 함께 한 기록에 남긴다."
      note="실제 운영 환경에서 얻은 측정값은 없다. 이 순서대로 검증한 다음 채택 여부를 판단한다."
      canvasClassName="flex flex-col justify-center px-2 py-0 sm:px-5 sm:py-0"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-reth-payload-builder-validation-scene={active}
        tabIndex={0}
        role="group"
        aria-label="같은 입력과 장애로 Reth 블록 조립기의 두 판을 대조하는 과정"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="grid grid-cols-6 gap-1">
          {labels.map((label, index) => (
            <div key={label} className="min-w-0 text-center">
              <span className={`block h-1 ${index === active ? "bg-primary" : index < active ? "bg-primary/35" : "bg-border"}`} />
              <span className={`mt-1 block break-keep font-mono text-[8px] font-black ${index === active ? "text-foreground" : "text-muted-foreground"}`}>{String(index + 1).padStart(2, "0")}<span className="hidden sm:inline"> · {label}</span></span>
            </div>
          ))}
        </div>
        <StableSceneStack
          active={active}
          scenes={labels.map((_, step) => (
            <div key={step} className="mt-3 grid gap-px bg-border p-px sm:grid-cols-4">
              {rows(step).map(([title, body], index) => (
                <div key={title} className={`bg-background p-3 transition-colors ${index === step % 4 ? "text-foreground" : "text-muted-foreground"}`}>
                  <strong className="text-xs">{title}</strong>
                  <p className="mt-2 break-keep text-[10px] leading-4">{body}</p>
                </div>
              ))}
            </div>
          ))}
        />
        <StableSceneStack
          active={active}
          scenes={labels.map((_, step) => (
            <div key={step} className="mt-3 grid grid-cols-[minmax(0,1fr)_2rem_minmax(0,1fr)] items-center gap-2 text-center text-xs">
              <div className="border border-border px-3 py-3"><strong>기준 기록</strong><span className="mt-1 block text-[10px] text-muted-foreground">후보와 영수증, 상태와 시각</span></div>
              <span className="text-primary" aria-hidden>↔</span>
              <div className={`border px-3 py-3 ${step === 5 ? "border-amber-500" : "border-primary"}`}><strong>{step === 5 ? "복구 기록" : "변경판 기록"}</strong><span className="mt-1 block text-[10px] text-muted-foreground">첫 차이와 기록 출처</span></div>
            </div>
          ))}
        />
        <StableSceneStack
          active={active}
          scenes={labels.map((_, step) => {
            const content = <>
              <strong className="mb-1 block font-mono text-[9px] text-primary">{String(step + 1).padStart(2, "0")}/{String(labels.length).padStart(2, "0")} · {labels[step]}</strong>
              {notes[step]}
            </>;
            return step === active
              ? <p key={step} data-scene-note className="mt-3 min-h-32 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-16 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>
              : <p key={step} className="mt-3 min-h-32 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-16 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>;
          })}
        />
        <AnimatedSceneControls
          {...scenes}
          labels={labels}
          controlLabels={["기준", "속성", "자원", "조회", "재시작", "복구"]}
          playLabel="블록 조립기 검증 과정 재생"
          className="mt-0 sm:!min-h-0 sm:!border-t-0 sm:!pt-2 [&>p]:hidden [&_[data-viz-desktop-controls]]:gap-1 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button]:px-1 [&_[data-viz-desktop-controls]>button]:py-1 [&_[data-viz-desktop-controls]>button:last-child]:w-20"
        />
      </div>
      <StaticSceneList labels={labels} notes={notes} />
    </VizFrame>
  );
}
