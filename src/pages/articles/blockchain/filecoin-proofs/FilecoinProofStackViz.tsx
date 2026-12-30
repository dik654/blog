import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import { StableSceneStack } from "@/components/viz/StableSceneStack";

const LABELS = [
  "원본 받기",
  "PoRep 만들기",
  "PoRep 검증",
  "시간 경과",
  "정기 점검",
  "후보 자격",
  "결과 구분",
] as const;

const SCENES = [
  {
    title: "처음에는 원본과 빈 저장 공간만 있다",
    detail:
      "제공자, 섹터 ID와 티켓을 정하고 원본을 대표하는 커밋값 CommD를 구한다. 아직 복제본과 PoRep가 없으므로 저장이 끝났는지 알 수 없다.",
    claim: "아직 증명 없음",
    api: "PoRepConfig 확인",
    statement: "CommD · 제공자 · 섹터 · 티켓",
    receipt: "실링 작업 접수",
  },
  {
    title:
      "제공자는 이 섹터에 전용 복제본을 만들었는지 PoRep로 증명한다",
    detail:
      "PC1과 PC2를 거치며 복제본과 커밋값을 만들고 C1과 C2에서 증명 바이트를 만든다. 다른 섹터의 캐시를 끌어 쓰면 작업 기록이 달라진다.",
    claim: "처음 만든 복제본",
    api: "seal_* · PC1→PC2→C1→C2",
    statement: "CommD와 CommR의 관계",
    receipt: "단계별 PoRep 결과",
  },
  {
    title: "PoRep를 검증할 때는 원래 요청을 다시 확인한다",
    detail:
      "CommD와 CommR, 제공자, 섹터, 난수와 증명 설정을 다시 묶는다. 검증을 통과하면 처음 만든 복제본과 원본의 관계를 확인할 수 있다. 이후에 계속 보관했는지는 아직 알 수 없다.",
    claim: "원본과 복제본의 관계",
    api: "verify_seal",
    statement: "요청한 입력과 검증 키",
    receipt: "PoRep 검증 성공",
  },
  {
    title: "어제 만든 복제본이 오늘도 디스크에 있을까?",
    detail:
      "어제의 PoRep만으로는 오늘도 해당 섹터를 보관하고 있는지 알 수 없다. 그래서 체인에서 얻은 새 난수로 보관 상태를 확인하는 PoSt가 필요하다.",
    claim: "지금도 보관하는가?",
    api: "PoStConfig 확인",
    statement: "새 난수로 정한 검사 대상",
    receipt: "PoSt 작업 필요",
  },
  {
    title: "WindowPoSt로 마감마다 해당 섹터들을 확인한다",
    detail:
      "마감 기준 시점의 섹터 목록과 순서, CommR, 난수를 Window 설정에 넣는다. 증명을 만든 뒤 메시지를 제출하는 일과 그 메시지가 체인에 포함되는 일은 별도 단계다.",
    claim: "정기 보관 확인",
    api: "window_post",
    statement: "마감 기준 시점의 섹터",
    receipt: "WindowPoSt 검증 성공",
  },
  {
    title: "WinningPoSt로는 이번에 블록을 만들 후보의 자격을 확인한다",
    detail:
      "후보 선정을 위한 난수로 고른 섹터를 증명한다. 머클 트리와 SNARK를 함께 쓰더라도 정기 점검을 대신할 수 없다. 블록이 체인에 포함될지도 아직 모른다.",
    claim: "이번 에포크의 후보 자격",
    api: "winning_post",
    statement: "이번에 뽑힌 섹터",
    receipt: "블록 후보 입력 확인",
  },
  {
    title:
      "검증 기록을 읽을 때는 어떤 질문에 답했는지부터 본다",
    detail:
      "PoRep는 처음 만든 복제본, Window는 주기적인 보관 상태, Winning은 이번 에포크의 후보 자격을 확인한다. 증명 목적, 설정, 공개 정보, 검증기가 맞아야 각 작업의 승인 기록이 남는다.",
    claim: "세 가지 증명 목적",
    api: "자료형으로 구분하고 불일치 시 거부",
    statement: "서로 다른 설정에 재사용 금지",
    receipt: "작업별 검증 기록",
  },
] as const;

const NOTES = SCENES.map(
  (scene, index) =>
    `${LABELS[index]}. ${scene.title} ${scene.detail} [${scene.receipt}]`,
);

export function FilecoinProofStackViz() {
  const scenes = useAnimatedScenes(SCENES.length, 8200, { loop: false });

  return (
    <VizFrame
      eyebrow="섹터 한 곳 · 첫 저장과 이후의 확인"
      title="복제본을 처음 만든 기록과 나중에 보관을 확인한 기록을 구분한다"
      description="같은 섹터에서 PoRep를 만든 뒤 WindowPoSt로 정기 점검을 하고 WinningPoSt로 블록 후보 자격을 확인하는 과정을 따라가 보자."
      note="검증 기록에는 요청한 내용에 맞는 증명이었다는 사실이 남는다. 메시지와 블록이 체인에 포함되고 확정됐는지, 파일을 받을 수 있는지는 따로 확인한다."
      documentFlow
      canvasClassName="min-w-0 wrap-anywhere p-3 sm:p-6"
    >
      <div
        id={scenes.playbackId}
        tabIndex={0}
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label="파일코인에서 PoRep와 PoSt를 쓰는 시점과 목적"
      >
        <div data-viz-live-only className="space-y-4">
          <div data-viz-scene-stage>
            <StableSceneStack active={scenes.active} scenes={SCENES.map((scene, active) => (
              <div key={scene.title} className="min-w-0 space-y-4">
                <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-7">
                  {LABELS.map((label, index) => (
                    <div
                      key={label}
                      className={`border px-1 py-2 text-center text-xs font-black ${index === active ? "border-primary bg-primary/10" : index < active ? "border-foreground/30 bg-background" : "border-border bg-background text-muted-foreground"}`}
                    >
                      {index + 1}. {label}
                    </div>
                  ))}
                </div>
                <div className="grid gap-px bg-border p-px lg:grid-cols-[minmax(0,1.4fr)_minmax(13rem,0.6fr)]">
                  <div className="min-w-0 bg-background p-4 sm:p-5">
                    <p className="text-xs font-black text-primary">
                      {LABELS[active]}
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
                      이 단계의 기록
                    </p>
                    <p className="mt-2 border-l-2 border-primary pl-3 font-mono text-xs font-black leading-5">
                      {scene.receipt}
                    </p>
                    <p className="mt-4 text-xs leading-5 text-muted-foreground">
                      증명을 만들고 검증한 뒤 체인에 반영되기까지 각 시점을 따로 기록한다.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    ["확인할 내용", scene.claim],
                    ["API", scene.api],
                    ["검증할 정보", scene.statement],
                    ["결과", scene.receipt],
                  ].map(([label, value], index) => (
                    <article
                      key={label}
                      className={`min-w-0 border bg-background p-3 ${index === 3 ? "border-primary/60" : "border-border"}`}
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
                      className={`h-1.5 flex-1 ${index <= active ? "bg-primary" : "bg-border"}`}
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
            playLabel="파일코인 저장 증명 과정 재생"
            compact
          />
        </div>
        <StaticSceneList labels={LABELS} notes={NOTES} />
      </div>
    </VizFrame>
  );
}

export function ProofPurposeViz() {
  return (
    <VizFrame
      documentFlow
      eyebrow="같은 섹터에서 갈리는 세 가지 요청"
      title="확인할 내용에 따라 호출할 함수가 달라진다"
      note="요청 종류와 등록한 설정이 일치하는지 먼저 본다. 알 수 없는 유형이나 일치하지 않는 설정은 호출 전에 거부한다."
      canvasClassName="min-w-0 wrap-anywhere p-3 sm:p-6"
    >
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        {[
          ["처음 저장할 때", "원본으로 전용 복제본을 만들었나?", "PoRep", "seal_*"],
          ["정기 점검 때", "마감에 해당하는 섹터들을 보관 중인가?", "WindowPoSt", "window_post"],
          ["블록 후보를 정할 때", "이번 에포크의 후보 자격을 확인했나?", "WinningPoSt", "winning_post"],
        ].map(([time, question, kind, api]) => (
          <div key={kind} className="min-w-0 border-l-2 border-primary bg-muted/40 p-3 text-sm leading-6">
            <p className="text-muted-foreground">{time}</p>
            <p className="font-bold">{question}</p>
            <p className="mt-2">{kind} → <code>{api}</code></p>
          </div>
        ))}
      </div>
    </VizFrame>
  );
}

export function ProofReleaseViz() {
  return (
    <VizFrame
      documentFlow
      eyebrow="새 버전의 시험 기록"
      title="판정과 소요 시간을 확인하고 일부 작업에 먼저 적용한다"
      note="두 버전의 증명 종류와 설정, 입력 분포를 맞춘다. 매개변수를 처음 읽는 경우와 이미 캐시에 둔 경우의 시간은 나눠서 비교한다."
      canvasClassName="min-w-0 wrap-anywhere p-3 sm:p-6"
    >
      <ol className="divide-y text-sm leading-6">
        {[
          ["판정 대조", "맞는 입력은 승인하고 조건 하나가 틀린 입력은 거부하는지 독립된 검증기로 대조한다."],
          ["시간 측정", "접수부터 검증이 끝날 때까지 실제로 흐른 시간과 단계별 시간을 비교한다."],
          ["일부 적용", "검사를 통과한 새 버전을 일부 작업에 먼저 적용하고 결과를 확인한다."],
        ].map(([label, detail], i) => (
          <li key={label} className="grid grid-cols-1 gap-1 py-2 sm:grid-cols-[7rem_1fr]">
            <strong>{i + 1}. {label}</strong><span>{detail}</span>
          </li>
        ))}
      </ol>
      <div className="mt-3 grid grid-cols-1 gap-2 text-sm leading-6 sm:grid-cols-2">
        <p className="border border-primary bg-primary/10 p-3"><strong>조건 충족</strong> → 새 버전 채택</p>
        <p className="border border-dashed p-3"><strong>실패</strong> → 실행 파일·매개변수 목록·검증 키 허용 목록을 이전 버전으로 복구</p>
      </div>
    </VizFrame>
  );
}
