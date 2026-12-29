import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const LABELS = [
  "세대 고정",
  "빠른 관측",
  "L1 재구성",
  "Engine 전달",
  "EVM 실행",
  "확정 전진",
  "앱 승인",
] as const;

const SCENES = [
  {
    title: "실행할 체인의 규칙을 한 세대로 묶는다",
    detail:
      "GIWA Sepolia의 체인 ID 91342, 초기 상태, 롤업 설정, L1 실행 계층과 비콘 데이터 출처, GIWA 노드 v0.6.1을 함께 고정한다. 이름이 같아도 이 묶음이 다르면 같은 실행 조건으로 보지 않는다.",
    input: "체인 91342 · 초기 상태 · 롤업",
    decision: "실행 세대 G 계산",
    state: "동기화 시작 전",
    effect: "외부 효과 금지",
  },
  {
    title: "시퀀서가 거래 T를 L2 블록 120에 넣어 먼저 보여 준다",
    detail:
      "사용자는 영수증을 빨리 받지만 지금 블록 120은 unsafe 상태다. 실행 결과가 먼저 보였을 뿐 아직 L1 데이터에서 다시 만들지는 않았다.",
    input: "시퀀서 블록 120 · T",
    decision: "unsafe 갈래로 수용",
    state: "unsafe 120 · safe 118",
    effect: "되돌릴 수 있는 미리보기만",
  },
  {
    title: "op-node가 Sepolia L1의 거래 묶음에서 같은 페이로드를 만든다",
    detail:
      "L1 블록, 영수증, 비콘 데이터와 거래 묶음의 조각을 현재 규칙대로 읽는다. v0.6.1은 Glamsterdam 이후 L1 헤더를 검증할 수 있는 op-node v1.19.5를 쓴다. 구버전이면 이 과정이 멈출 수 있다.",
    input: "기준 L1 · 거래 묶음 · 설정",
    decision: "페이로드 P₁₂₀ 재구성",
    state: "T의 기준 L1 블록 확인 중",
    effect: "아직 외부 지급 보류",
  },
  {
    title: "op-node가 인증한 Engine API로 페이로드를 넘긴다",
    detail:
      "공유 JWT로 op-node가 op-reth의 비공개 Engine API를 호출할 권한을 확인한다. JWT가 맞아도 페이로드가 정확한지, L1 RPC 응답을 신뢰할 수 있는지까지 알 수는 없다.",
    input: "페이로드 · 직전 상태 · 갈래 선택",
    decision: "JWT 확인 뒤 Engine 호출",
    state: "실행 대기",
    effect: "호출 권한만 확인",
  },
  {
    title: "op-reth가 페이로드를 실행하고 영수증과 상태 루트를 계산한다",
    detail:
      "op-reth는 직전 상태에서 T가 든 페이로드를 EVM으로 실행한다. 페이로드 해시, 영수증, 상태 루트가 기준 노드와 다르면 RPC가 응답해도 같은 체인을 검증했다고 볼 수 없다.",
    input: "S₁₁₉ · P₁₂₀",
    decision: "EVM 실행과 루트 비교",
    state: "T 영수증 재현",
    effect: "실행 일치 확인",
  },
  {
    title: "L1에서 거래 묶음을 확인하고 기준 블록이 확정되면 헤드가 전진한다",
    detail:
      "처음에는 unsafe 120, safe 118, finalized 115다. L1 거래 묶음에서 블록 120을 다시 만들면 safe가 120으로, 기준 L1 블록이 확정되면 finalized도 120으로 전진한다. L1 갈래가 바뀌면 공통 조상까지 되감는다.",
    input: "L1 기준 갈래와 확정",
    decision: "조상과 기준 블록 갱신",
    state: "unsafe → safe → finalized",
    effect: "정책별 승인 가능",
  },
  {
    title: "앱은 처리 금액과 되돌릴 수 있는지에 따라 확인 단계를 정한다",
    detail:
      "미리보기는 unsafe로 할 수 있다. 배송이나 다른 네트워크로의 지급에는 safe 또는 finalized와 중복 방지 식별자를 확인한다. 블록이 확정돼도 스테이블코인의 준비금이나 상환 능력까지 보장되지는 않는다.",
    input: "세대 · 영수증 · 헤드 · 처리 ID",
    decision: "네 조건을 AND로 판정",
    state: "승인 또는 보류",
    effect: "정책을 통과한 효과만 1회 실행",
  },
] as const;

const NOTES = SCENES.map(
  (scene, index) =>
    `${LABELS[index]}. ${scene.title} ${scene.detail} 현재 상태 · ${scene.state}`,
);

export default function ModernGiwaNodeViz() {
  const scenes = useAnimatedScenes(SCENES.length, 8400, { loop: false });
  const scene = SCENES[scenes.active];

  return (
    <VizFrame
      eyebrow="GIWA Sepolia · 거래 T · L2 블록 120"
      title="거래 T가 화면에 보인 뒤 외부 지급을 승인할 때까지"
      description="op-node가 입력을 정하고 op-reth가 실행하는 과정을 따라가며 unsafe, safe, finalized가 언제 바뀌는지 살핀다."
      note="120·118·115는 예시의 블록 높이다. 실제로는 블록 해시, 기준 L1 블록과 조상 관계를 함께 확인한다."
      documentFlow
      canvasClassName="p-3 sm:p-6"
    >
      <div
        id={scenes.playbackId}
        tabIndex={0}
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label="GIWA 거래와 node 검증 장면 탐색기"
      >
        <div data-viz-live-only className="space-y-4">
          <div
            data-viz-scene-stage
            className="min-h-[43rem] space-y-4 sm:min-h-[34rem] xl:min-h-[29rem]"
          >
            <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-7">
              {LABELS.map((label, index) => (
                <div
                  key={label}
                  className={`border px-1 py-2 text-center text-xs font-black ${
                    index === scenes.active
                      ? "border-primary bg-primary/10"
                      : index < scenes.active
                        ? "border-foreground/30 bg-background"
                        : "border-border bg-background text-muted-foreground"
                  }`}
                >
                  {index + 1}. {label}
                </div>
              ))}
            </div>

            <div className="grid gap-px bg-border p-px lg:grid-cols-[minmax(0,1.45fr)_minmax(13rem,0.55fr)]">
              <div className="min-w-0 bg-background p-4 sm:p-5">
                <p className="text-xs font-black text-primary">
                  지금 답할 질문 · {LABELS[scenes.active]}
                </p>
                <h4 className="mt-2 break-keep text-base font-black leading-6 sm:text-lg">
                  {scene.title}
                </h4>
                <p className="mt-2 break-keep text-xs leading-6 text-muted-foreground">
                  {scene.detail}
                </p>
              </div>
              <div className="min-w-0 bg-background p-4 sm:p-5">
                <p className="text-xs font-bold text-muted-foreground">
                  이 단계에서 확정된 것
                </p>
                <p className="mt-2 border-l-2 border-primary pl-3 font-mono text-xs font-black leading-5">
                  {scene.state}
                </p>
                <p className="mt-4 break-keep text-xs leading-5 text-muted-foreground">
                  앞 단계가 끝나도 다음 단계는 별도로 확인한다.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
              {[
                ["입력 증거", scene.input],
                ["이 단계의 판단", scene.decision],
                ["현재 head·상태", scene.state],
                ["허용할 효과", scene.effect],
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
                  <p className="mt-2 break-keep font-mono text-xs font-black leading-5 sm:text-xs">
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
                    index <= scenes.active ? "bg-primary" : "bg-border"
                  }`}
                />
              ))}
            </div>
          </div>

          <AnimatedSceneControls
            {...scenes}
            labels={LABELS}
            controlLabels={LABELS}
            playLabel="GIWA 거래 T의 검증 경로 재생"
            compact
          />
        </div>
        <StaticSceneList labels={LABELS} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
