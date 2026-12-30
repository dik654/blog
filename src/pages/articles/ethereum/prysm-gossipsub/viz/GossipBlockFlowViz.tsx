import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";

const LABELS = [
  "알림 도착",
  "주제 확인",
  "크기 제한",
  "블록 복원",
  "합의 검사",
  "세 판정",
  "전파 허용",
] as const;

const SCENES = [
  {
    question: "P7이 보낸 B352는 어디로 갈까?",
    answer: "우리 노드가 블록 소식 한 건을 받았다. 여러 이웃에게 전해질 수 있어서 먼저 주제를 읽고 내용을 확인한다.",
    object: "보낸 이웃 P7 · 주제 이름 · 압축한 데이터",
    receipt: "수신 완료, 전파 판정 전",
    next: "이 소식이 블록인지 표인지 어떻게 알까?",
  },
  {
    question: "beacon_block 앞뒤도 확인하는 이유는 뭘까?",
    answer: "앞에는 포크를 구별하는 값이, 뒤에는 기록 방식과 압축 방식이 붙는다. 세 부분이 맞아야 B352를 읽을 형식과 검사할 함수를 고를 수 있다.",
    object: "/eth2/{fork}/beacon_block/ssz_snappy",
    receipt: "블록 형식과 검사 함수 선택",
    next: "압축을 풀려면 얼마나 큰 공간이 필요할까?",
  },
  {
    question: "압축한 크기만 재면 될까?",
    answer: "압축한 입력이 12,233,418바이트 이내인지 본다. 이어서 Snappy가 알려 주는 원문 길이도 10 MiB 이내인지 확인한다.",
    object: "압축 입력 상한 12,233,418 B · 원문 상한 10 MiB",
    receipt: "압축 전후의 크기 확인",
    next: "압축을 푼 자료는 어떻게 읽을까?",
  },
  {
    question: "포크에 따라 내용이 달라지면 어떻게 읽을까?",
    answer: "주제의 포크 구분자에 맞춰 Go 타입을 골랐다. Snappy 압축을 풀고 선택한 타입에 맞춰 SSZ 형식의 자료를 읽는다.",
    object: "주제 → 포크별 형식 → SignedBeaconBlock",
    receipt: "검사할 블록 B352",
    next: "B352를 읽었으니 곧바로 전해도 될까?",
  },
  {
    question: "B352가 합의 규칙에 맞는지 어떻게 확인할까?",
    answer: "동기화 상태와 중복 여부, 슬롯 시간, 최종 확정 지점을 살핀다. 부모 블록과 서명, 제안자 번호, 포크별 데이터 조건도 확인한다.",
    object: "중복 여부 · 시간 · 부모 · 서명 · 제안자",
    receipt: "검사 결과와 그 이유",
    next: "처음 받은 블록과 이미 본 블록의 판정은 같을까?",
  },
  {
    question: "전파를 멈춘 이유는 어떻게 구분할까?",
    answer: "새 블록이 검사를 통과하면 Accept다. 서명이 잘못됐다면 Reject다. 이미 봤거나 부모가 아직 없는 경우에는 Ignore가 될 수 있다.",
    object: "Accept / Reject / Ignore",
    receipt: "보낸 이웃의 잘못인지 구별",
    next: "Accept면 최종 확정된 블록일까?",
  },
  {
    question: "Accept를 받은 B352는 어디까지 갔을까?",
    answer: "같은 주제를 구독한 이웃에게 전파할 수 있다. 노드 안의 구독자는 블록을 받아 다음 처리를 시작한다. 상태 갱신과 포크 선택, 최종 확정은 그 뒤의 일이다.",
    object: "이웃에게 전파 허용 · ValidatorData → 구독자",
    receipt: "전파 허용, 최종 확정 전",
    next: "주제 이름에서 포크를 구별하는 부분은 어디일까?",
  },
] as const;

const NOTES = SCENES.map(
  (scene, index) =>
    `${LABELS[index]}. ${scene.question} ${scene.answer} (${scene.receipt})`,
);

export default function GossipBlockFlowViz() {
  const scenes = useAnimatedScenes(SCENES.length, 9000, { loop: false });

  return (
    <VizFrame
      eyebrow="이웃 P7이 보낸 비콘 블록 B352 한 개"
      title="B352를 받은 노드가 전파를 결정하기까지"
      description="받은 알림의 주제를 읽고 블록을 복원한다. 검사를 통과한 뒤 어떤 처리가 남는지 살핀다."
      note="이웃과 블록 루트, 포크 구분자는 예시다. 크기 상한과 판정 조건은 이더리움 명세와 Prysm v7.3.1을 따른다."
      documentFlow
      canvasClassName="p-3 sm:p-6"
    >
      <div
        id={scenes.playbackId}
        tabIndex={0}
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:ring-2 focus-visible:ring-primary"
        role="group"
        aria-label="비콘 블록을 받은 뒤 전파를 판정하는 과정"
      >
        <div data-viz-live-only className="space-y-4">
          <div
            data-viz-scene-stage
            className="min-w-0 space-y-3"
          >
            <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1 text-center text-xs leading-5">
              <div className="min-w-0 border border-border bg-background py-2">
                보낸 이웃<strong className="block">P7</strong>
              </div>
              <span aria-hidden="true">→</span>
              <div className="min-w-0 border border-primary bg-primary/10 py-2">
                우리 노드<strong className="block">B352</strong>
              </div>
              <span className="w-4" aria-hidden="true">{scenes.active === SCENES.length - 1 ? "→" : "·"}</span>
              <div className="min-w-0 border border-border bg-background py-2">
                이웃에게
                <strong className="block">{scenes.active === SCENES.length - 1 ? "전파 허용" : "판정 전"}</strong>
              </div>
            </div>
            <StableSceneStack
              active={scenes.active}
              scenes={SCENES.map((scene, index) => (
                <div key={LABELS[index]} className="min-w-0 space-y-3">
                  <div className="grid grid-cols-1 gap-px bg-border p-px lg:grid-cols-[minmax(0,1.35fr)_minmax(14rem,0.65fr)]">
                    <div className="min-w-0 bg-background p-3 sm:p-5">
                      <p className="text-xs font-black text-primary">
                        {index + 1} / {SCENES.length} · {LABELS[index]}
                      </p>
                      <h4 className="mt-2 wrap-anywhere text-base font-black leading-6 sm:text-lg">
                        {scene.question}
                      </h4>
                      <p className="mt-2 break-keep text-sm leading-6 text-muted-foreground">
                        {scene.answer}
                      </p>
                    </div>
                    <div className="min-w-0 bg-background p-3 sm:p-5">
                      <p className="text-xs font-bold text-muted-foreground">확인할 값</p>
                      <p className="mt-2 wrap-anywhere border-l-2 border-primary pl-3 font-mono text-xs font-bold leading-5">
                        {scene.object}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs leading-5">
                    <div className="min-w-0 border border-primary/60 bg-background p-2.5">
                      <p className="font-bold text-muted-foreground">확인한 결과</p>
                      <p className="mt-1 wrap-anywhere font-bold">{scene.receipt}</p>
                    </div>
                    <div className="min-w-0 border border-border bg-background p-2.5">
                      <p className="font-bold text-muted-foreground">다음 질문</p>
                      <p className="mt-1 break-keep font-bold">{scene.next}</p>
                    </div>
                  </div>
                </div>
              ))}
            />
          </div>

          <AnimatedSceneControls
            {...scenes}
            labels={LABELS}
            controlLabels={LABELS}
            playLabel="비콘 블록 전파 판정 과정 재생"
            compact
          />
        </div>
        <StaticSceneList labels={LABELS} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
