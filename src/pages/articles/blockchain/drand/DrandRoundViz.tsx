import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const LABELS = [
  "회차 선택",
  "키 생성",
  "부분 서명",
  "대기",
  "서명 복원",
  "검증",
  "추첨",
] as const;

const SCENES = [
  {
    title: "추첨에 쓸 회차부터 참가자에게 알린다",
    detail:
      "지금이 40회차라면 참가 신청을 마감하기 전에 ‘42회차를 쓴다’고 기록한다. 운영자가 결과를 본 뒤 유리한 회차를 고르면 drand가 약속대로 값을 내놓아도 추첨은 공정하지 않다.",
    round: "42 · 공개 전",
    shares: "0 / 3",
    proof: "없음",
    state: "선택 규칙만 고정",
  },
  {
    title:
      "노드 5개가 함께 키를 만들고 각자 자기 몫만 갖는다",
    detail:
      "분산 키 생성(DKG)을 마치면 모두가 같은 공개 키를 알게 된다. 각 노드는 자기 몫의 비밀 값만 갖는다. 비밀 키 전체를 가진 노드는 없다.",
    round: "준비 단계",
    shares: "n=5 · t=3",
    proof: "체인 정보와 공개 키",
    state: "어느 비콘을 쓸지 확정",
  },
  {
    title:
      "42회차에 노드들이 같은 메시지에 부분 서명을 한다",
    detail:
      "독립형(unchained)은 회차를, 연결형(chained)은 직전 서명과 회차를 메시지에 넣는다. 같은 방식으로 같은 회차에 서명한 것만 모은다.",
    round: "42",
    shares: "1번과 3번",
    proof: "σ₁⁴², σ₃⁴²",
    state: "같은 메시지인지 확인",
  },
  {
    title: "지금은 두 개다. 세 개가 모일 때까지 기다린다",
    detail:
      "문턱값이 t=3이므로 아직 난수가 없다. 공개 API의 응답이 늦어도 임의의 바이트나 지난 회차의 값을 대신 쓰지 않는다.",
    round: "42",
    shares: "2 / 3",
    proof: "복원 불가",
    state: "대기 또는 실패",
  },
  {
    title:
      "세 번째 부분 서명이 도착하면 공동 서명이 하나로 정해진다",
    detail:
      "서명한 노드의 번호로 라그랑주 계수를 정해 부분 서명을 합친다. 같은 키로 같은 메시지에 만든 유효한 BLS 서명은 하나라서 참여한 조합이 달라도 결과가 같다.",
    round: "42",
    shares: "1 · 3 · 5 = 3 / 3",
    proof: "공동 서명 σ₄₂",
    state: "비콘 생성, 앱 확인 전",
  },
  {
    title:
      "앱은 약속한 회차의 서명을 확인하고 난수를 다시 계산한다",
    detail:
      "미리 저장한 체인 정보에서 서명 방식과 공동 공개 키를 읽는다. 42회차 메시지의 BLS 서명을 검증한 뒤 SHA-256(signature)가 응답에 실린 난수와 같은지 확인한다.",
    round: "예정 42 · 수신 42",
    shares: "공동 서명으로 확인",
    proof: "BLS 통과 · H(σ₄₂)",
    state: "비콘 검증 완료",
  },
  {
    title:
      "앱은 추첨용 값을 계산하고 회차를 정한 기록과 검증 결과를 남긴다",
    detail:
      "추첨과 게임이 같은 비콘을 써도 값을 구분하도록 용도를 나타내는 표지를 넣어 해시한다. 중계 서버가 멈추면 다른 서버에서 같은 회차를 받아 다시 검증한다. 확인하지 못한 값은 쓰지 않는다.",
    round: "42",
    shares: "검증 기록 보관",
    proof: "H(app-tag ∥ chain ∥ 42 ∥ σ₄₂)",
    state: "추첨에 사용 가능",
  },
] as const;

const NOTES = SCENES.map(
  (scene, index) =>
    `${LABELS[index]}. ${scene.title}. ${scene.detail} 진행 상태 · ${scene.state}`,
);

export default function DrandRoundViz() {
  const scenes = useAnimatedScenes(SCENES.length, 8200, { loop: false });
  const scene = SCENES[scenes.active];

  return (
    <VizFrame
      eyebrow="n=5 · t=3 · 42회차 추첨"
      title="참가자가 확인할 수 있는 추첨 기록은 어떻게 남길까?"
      description="앱이 추첨에 쓸 회차를 정한다. 노드들의 부분 서명이 모이면 앱은 공동 서명과 공개 난수를 확인한다. 이 과정을 추첨 기록과 함께 살펴본다."
      note="42회차와 n=5, t=3은 예시다. 실제로는 믿을 수 있는 경로로 체인 정보를 받아 체인 해시와 서명 방식, 공개 키, 주기와 시작 시각을 미리 정한다."
      documentFlow
      canvasClassName="p-3 sm:p-6"
    >
      <div
        id={scenes.playbackId}
        tabIndex={0}
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label="drand가 난수를 공개하고 앱이 추첨에 쓰는 과정"
      >
        <div data-viz-live-only className="space-y-4">
          <div
            data-viz-scene-stage
            className="min-h-[44rem] space-y-4 sm:min-h-[31rem] xl:min-h-[27rem]"
          >
            <div className="grid grid-cols-2 gap-1.5 min-[380px]:grid-cols-3 sm:grid-cols-4 xl:grid-cols-7">
              {LABELS.map((label, index) => (
                <div
                  key={label}
                  className={`border px-1 py-2 text-center text-sm font-black ${index === scenes.active ? "border-primary bg-primary/10" : index < scenes.active ? "border-foreground/30 bg-background" : "border-border bg-background text-muted-foreground"}`}
                >
                  {index + 1}. {label}
                </div>
              ))}
            </div>

            <div className="grid gap-px bg-border p-px lg:grid-cols-[minmax(0,1.4fr)_minmax(13rem,0.6fr)]">
              <div className="bg-background p-4 sm:p-5">
                <p className="text-sm font-black text-primary">
                  {LABELS[scenes.active]}
                </p>
                <h4 className="mt-2 break-keep text-base font-black leading-6 sm:text-lg">
                  {scene.title}
                </h4>
                <p className="mt-2 break-keep text-sm leading-6 text-muted-foreground">
                  {scene.detail}
                </p>
              </div>
              <div className="bg-background p-4 sm:p-5">
                <p className="text-sm font-bold text-muted-foreground">
                  이 단계의 완료 상태
                </p>
                <p className="mt-2 border-l-2 border-primary pl-3 font-mono text-sm font-black leading-5">
                  {scene.state}
                </p>
                <p className="mt-4 text-sm leading-5 text-muted-foreground">
                  비콘을 만든 뒤에도 앱이 처음 약속한 회차를 지켰는지 확인해야 한다.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
              {[
                ["회차", scene.round],
                ["참여 기록", scene.shares],
                ["검증 재료", scene.proof],
                ["현재 상태", scene.state],
              ].map(([label, value], index) => (
                <article
                  key={label}
                  className={`min-w-0 border bg-background p-3 ${index === 3 ? "border-primary/60" : "border-border"}`}
                >
                  <p className="text-sm font-bold text-muted-foreground">
                    {label}
                  </p>
                  <p className="mt-2 [overflow-wrap:anywhere] font-mono text-sm font-black leading-5">
                    {value}
                  </p>
                </article>
              ))}
            </div>

            <div className="flex gap-1" aria-hidden="true">
              {LABELS.map((label, index) => (
                <span
                  key={label}
                  className={`h-1.5 flex-1 ${index <= scenes.active ? "bg-primary" : "bg-border"}`}
                />
              ))}
            </div>
          </div>

          <AnimatedSceneControls
            {...scenes}
            labels={LABELS}
            controlLabels={LABELS}
            playLabel="drand가 값을 공개하고 앱이 검증하는 과정 재생"
            compact
          />
        </div>
        <StaticSceneList labels={LABELS} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
