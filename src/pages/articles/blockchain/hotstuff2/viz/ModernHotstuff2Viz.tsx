import type { ReactNode } from "react";

import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import ResponsiveVizTable from "@/components/viz/ResponsiveVizTable";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const COMMIT_LABELS = ["B20 제안", "첫 표 수집", "C20 생성", "두 번째 표", "다음 뷰", "B20 커밋"] as const;

const COMMIT_STATES = [
  {
    title: "뷰 20의 주 노드가 B19의 인증서를 이어받아 B20을 제안한다.",
    leader: "proposal: B20 · parent B19 · C19(B19)",
    replicas: "각 복제본은 부모의 인증서가 자신의 잠금보다 낮지 않은지 확인한다.",
    evidence: "B20에는 Alice → Bob · 10 요청이 들어 있다.",
    result: "아직 인증되지 않음",
  },
  {
    title: "R0·R1·R2가 같은 B20과 뷰 20에 첫 표를 보낸다.",
    leader: "유효한 첫 표(vote)를 서로 다른 곳에서 3개 모은다.",
    replicas: "n=4, t=1이므로 필요한 표는 2t+1=3개다.",
    evidence: "모든 표가 B20의 해시와 뷰 20을 가리켜야 한다.",
    result: "첫 정족수 충족",
  },
  {
    title: "주 노드가 첫 표 3개로 C20(B20)을 만들어 prepare 메시지를 보낸다.",
    leader: "prepare: C20(B20)",
    replicas: "복제본은 인증서를 검증하고 B20을 새 잠금으로 기록한다.",
    evidence: "C20(B20)은 B20을 인증한 증거다.",
    result: "B20 인증 · 아직 커밋 아님",
  },
  {
    title: "복제본은 C20(B20)을 확인했다는 두 번째 표를 뷰 21의 주 노드에게 보낸다.",
    leader: "다음 주 노드가 두 번째 표(vote2)를 3개 모은다.",
    replicas: "vote2는 블록을 인증한 C20(B20)을 다시 인증한다.",
    evidence: "3표를 모으면 이중 인증서 C20(C20(B20))이 생긴다.",
    result: "뷰 20의 이중 인증서 생성",
  },
  {
    title: "뷰 21의 주 노드는 직전 뷰의 이중 인증서가 있어 더 기다리지 않고 시작한다.",
    leader: "proposal: B21 · C20(B20) · C20(C20(B20))",
    replicas: "직전 뷰의 이중 인증서와 B20을 잇는 B21을 검증한다.",
    evidence: "직전 뷰에서 얻은 증거이므로 아직 알려지지 않은 더 높은 잠금은 있을 수 없다.",
    result: "빠른 진입 경로",
  },
  {
    title: "B21 제안을 받아들인 복제본은 이중 인증서가 가리키는 B20을 확정한다.",
    leader: "다음 블록인 B21의 합의를 계속 진행한다.",
    replicas: "B20과 그 조상에 담긴 요청을 순서대로 실행한다.",
    evidence: "확정한 뒤에도 블록 본문과 상태 전이 결과를 확인해야 한다.",
    result: "Bob 잔액 +10",
  },
] as const;

const COMMIT_NOTES = COMMIT_STATES.map((state) => `${state.title} ${state.result}.`);

const ENTRY_LABELS = ["이중 인증서 없음", "뷰 이동", "잠금 보고", "시간 경계", "가장 높은 인증서", "처리 재개"] as const;

const ENTRY_STATES = [
  {
    title: "직전 뷰의 이중 인증서가 없는 채로 뷰 22를 시작한다.",
    timing: "이전 주 노드가 멈췄거나 일부 복제본에만 증거를 보냈을 수 있다.",
    message: "새 주 노드는 어느 부모를 고르면 안전할지 바로 확정할 수 없다.",
    safety: "대기 시간이 끝났다는 이유만으로 기존 잠금을 지우지 않는다.",
  },
  {
    title: "페이스메이커가 시간 초과 인증서로 복제본을 뷰 22에 모은다.",
    timing: "정상 복제본들이 같은 뷰에 들어오는 시각의 최대 차이를 Ppc로 둔다.",
    message: "뷰를 옮길 근거와 합의에서 잠금을 지킬 근거는 역할이 다르다.",
    safety: "뷰 번호만 커졌다고 해서 새 블록에 투표하지 않는다.",
  },
  {
    title: "복제본마다 가장 높은 잠금 인증서를 새 주 노드에게 보낸다.",
    timing: "주 노드는 첫 2t+1개의 보고를 받고도 제안을 미룬다.",
    message: "보고를 한데 묶어 제안에 붙이는 상태 인증서도 만들지 않는다.",
    safety: "늦게 들어온 정상 복제본이 더 높은 잠금을 갖고 있을 수 있다.",
  },
  {
    title: "새 주 노드는 Ppc + Δ가 지날 때까지 기다린다.",
    timing: "GST 뒤라면 이 시간 안에 모든 정상 복제본의 잠금 보고가 도착한다.",
    message: "기다리는 시간을 둔 덕분에 모든 보고를 전파할 때 드는 제곱 규모의 통신량을 피한다.",
    safety: "GST 전에는 처리가 멈출 수 있지만 충돌하는 블록을 함께 확정할 수는 없다.",
  },
  {
    title: "도착한 보고에서 가장 높은 유효 인증서 하나를 고른다.",
    timing: "GST 뒤에는 기다린 시간 덕분에 이 인증서가 모든 정상 복제본의 잠금보다 낮지 않음을 알 수 있다.",
    message: "제안에는 선택한 인증서만 담고 보고 묶음은 붙이지 않는다.",
    safety: "제안을 받은 복제본은 인증서가 자신의 잠금보다 낮지 않은지 다시 확인한다.",
  },
  {
    title: "주 노드는 선택한 인증서의 블록을 잇는 제안을 보내 두 단계 합의를 다시 시작한다.",
    timing: "느린 경로에서는 Ppc + Δ가 지난 뒤 새 제안을 보낸다.",
    message: "주 노드와 복제본이 직접 메시지를 주고받으므로 한 뷰의 통신량은 선형으로 유지된다.",
    safety: "다음 뷰에 이중 인증서를 넘기면 다시 빠른 경로로 들어간다.",
  },
] as const;

const ENTRY_NOTES = ENTRY_STATES.map((state) => `${state.title} ${state.safety}`);

function EvidenceRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-px bg-border p-px sm:grid-cols-[9rem_minmax(0,1fr)]">
      <strong className="bg-background p-3 text-[10px] text-muted-foreground">{label}</strong>
      <p className="min-w-0 break-keep bg-background p-3 text-xs font-bold leading-5">{children}</p>
    </div>
  );
}

export function Hotstuff2CommitViz() {
  const scenes = useAnimatedScenes(COMMIT_LABELS.length, 5600, { loop: false });
  const state = COMMIT_STATES[scenes.active];
  return (
    <VizFrame
      eyebrow="HotStuff-2 · n=4, t=1"
      title="두 번 정족수를 채운 B20은 다음 뷰에서 확정된다"
      description="블록 인증서와 이중 인증서를 만들 때 어느 주 노드가 어떤 표를 모으는지 따라가 보자."
      note="HotStuff-2 논문의 그림 1(Figure 1)을 Alice의 송금 사례에 적용했다."
      documentFlow
      canvasClassName="p-2.5 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        tabIndex={0}
        role="group"
        aria-label="HotStuff-2 커밋의 여섯 단계"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div data-viz-scene-stage className="min-h-[35rem] sm:min-h-[21rem]">
          <p className="min-h-14 border-y border-border py-3 text-sm font-bold leading-6">{state.title}</p>
          <div className="mt-3 grid gap-px bg-border p-px sm:grid-cols-2">
            <div className="bg-background p-3">
              <strong className="text-[10px] text-muted-foreground">주 노드</strong>
              <p className="mt-2 break-keep text-xs font-bold leading-5">{state.leader}</p>
            </div>
            <div className="bg-background p-3">
              <strong className="text-[10px] text-muted-foreground">복제본</strong>
              <p className="mt-2 break-keep text-xs font-bold leading-5">{state.replicas}</p>
            </div>
          </div>
          <div className="mt-3 space-y-px">
            <EvidenceRow label="현재 증거">{state.evidence}</EvidenceRow>
            <EvidenceRow label="지금 가능한 일">{state.result}</EvidenceRow>
          </div>
        </div>
        <AnimatedSceneControls {...scenes} labels={COMMIT_LABELS} controlLabels={COMMIT_LABELS} playLabel="HotStuff-2 커밋 재생" />
      </div>
      <StaticSceneList labels={COMMIT_LABELS} notes={COMMIT_NOTES} />
    </VizFrame>
  );
}

export function Hotstuff2EntryViz() {
  const scenes = useAnimatedScenes(ENTRY_LABELS.length, 6200, { loop: false });
  const state = ENTRY_STATES[scenes.active];
  return (
    <VizFrame
      eyebrow="느린 뷰 진입 · 대기 시간과 통신량"
      title="이중 인증서가 없으면 정상 복제본의 잠금 보고가 모두 도착할 시간을 기다린다"
      description="보고를 2t+1개 받더라도 바로 제안하거나 보고 묶음을 모두에게 보내지 않는다. 정해진 시간이 지나면 가장 높은 인증서 하나만 고른다."
      documentFlow
      canvasClassName="p-2.5 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        tabIndex={0}
        role="group"
        aria-label="HotStuff-2에서 뷰에 느리게 진입하는 여섯 단계"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div data-viz-scene-stage className="min-h-[36rem] sm:min-h-[22rem]">
          <p className="text-[10px] font-black text-primary">{String(scenes.active + 1).padStart(2, "0")} · {ENTRY_LABELS[scenes.active]}</p>
          <h4 className="mt-2 min-h-14 break-keep text-base font-bold leading-7">{state.title}</h4>
          <div className="mt-3 space-y-px">
            <EvidenceRow label="시간 조건">{state.timing}</EvidenceRow>
            <EvidenceRow label="전달하는 정보">{state.message}</EvidenceRow>
            <EvidenceRow label="지킬 안전 조건">{state.safety}</EvidenceRow>
          </div>
          <div className="mt-4 grid grid-cols-6 gap-1" aria-hidden="true">
            {ENTRY_LABELS.map((label, index) => (
              <div key={label} className={`h-2 ${index <= scenes.active ? "bg-primary" : "bg-border"}`} />
            ))}
          </div>
        </div>
        <AnimatedSceneControls {...scenes} labels={ENTRY_LABELS} controlLabels={ENTRY_LABELS} playLabel="느린 뷰 진입 재생" />
      </div>
      <StaticSceneList labels={ENTRY_LABELS} notes={ENTRY_NOTES} />
    </VizFrame>
  );
}

const ENTRY_DECISION_LABELS = ["증거 확인", "빠른 진입", "잠금 보고", "시간 대기", "부모 선택"] as const;

const ENTRY_DECISION_STATES = [
  {
    code: "if doubleCertificate.view == currentView - 1",
    input: "현재 뷰 21 · 이중 인증서의 뷰 20",
    decision: "20 = 21 - 1 · 직전 뷰의 증거",
    action: "빠른 경로로 들어갈 조건을 갖췄다.",
    guard: "이중 인증서의 두 정족수와 블록 해시부터 검증한다.",
  },
  {
    code: "enter_without_wait()",
    input: "직전 뷰 20의 C20(C20(B20))",
    decision: "아직 드러나지 않은 더 높은 잠금은 없음",
    action: "Ppc+Δ를 기다리지 않고 B20의 자식 B21을 제안한다.",
    guard: "오래된 이중 인증서나 서명이 틀린 증거로는 이 경로에 들어가지 않는다.",
  },
  {
    code: "else: send_locked_certificate_to_leader()",
    input: "직전 뷰의 이중 인증서 없음",
    decision: "느린 경로",
    action: "복제본마다 가장 높은 잠금 인증서를 새 주 노드에게 보낸다.",
    guard: "보고를 2t+1개 받았더라도 부모를 바로 고르지 않는다.",
  },
  {
    code: "wait(Ppc + delta)",
    input: "GST 뒤 · 정상 복제본의 뷰 진입 차이 ≤ Ppc · 메시지 지연 ≤ Δ",
    decision: "모든 정상 잠금 보고가 도착할 시간 경과",
    action: "늦게 들어온 정상 복제본이 가진 더 높은 잠금도 비교한다.",
    guard: "GST 전에는 그 시간 안에 전달된다는 보장이 없어 진행이 멈출 수 있다.",
  },
  {
    code: "parent = highest_valid_certificate(receivedLocks)",
    input: "도착한 유효한 잠금 인증서 전체",
    decision: "가장 높은 인증서 하나 선택",
    action: "그 인증서가 가리키는 블록을 부모로 새 블록을 제안한다.",
    guard: "보고를 한데 묶어 제안에 붙이는 상태 인증서를 만들지 않는다.",
  },
] as const;

const ENTRY_DECISION_NOTES = ENTRY_DECISION_STATES.map((state) => `${state.code}. ${state.action} ${state.guard}`);

export function Hotstuff2EntryDecisionViz() {
  const scenes = useAnimatedScenes(ENTRY_DECISION_LABELS.length, 7000, { loop: false });
  const state = ENTRY_DECISION_STATES[scenes.active];

  return (
    <VizFrame
      eyebrow="HotStuff-2 Figure 1·2 · 진입 의사코드"
      title="직전 뷰의 이중 인증서가 있으면 빠른 경로로 들어간다"
      description="각 코드 줄에서 무엇을 확인하는지, 그 결과 어떤 동작을 하고 어떤 조건을 지키는지 함께 본다."
      note="빠른 경로에서도 증거는 필요하다. 직전 뷰의 유효한 이중 인증서가 있으면 느린 경로에서처럼 기다릴 필요가 없다."
      documentFlow
      canvasClassName="p-2.5 sm:p-5"
    >
      <div id={scenes.playbackId} data-viz-live-only tabIndex={0} role="group" aria-label="HotStuff-2 뷰 진입 의사코드 다섯 단계" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div data-viz-scene-stage className="min-h-[39rem] border-y border-border py-4 sm:min-h-[24rem]">
          <p className="text-[10px] font-black text-primary">{String(scenes.active + 1).padStart(2, "0")} · {ENTRY_DECISION_LABELS[scenes.active]}</p>
          <code className="mt-3 block whitespace-pre-wrap break-words border border-border bg-muted/40 p-3 text-xs font-bold leading-6">{state.code}</code>
          <div className="mt-3 space-y-px">
            <EvidenceRow label="들어온 상태">{state.input}</EvidenceRow>
            <EvidenceRow label="이번 판정">{state.decision}</EvidenceRow>
            <EvidenceRow label="다음 동작">{state.action}</EvidenceRow>
            <EvidenceRow label="빠뜨리면 안 될 조건">{state.guard}</EvidenceRow>
          </div>
        </div>
        <AnimatedSceneControls {...scenes} labels={ENTRY_DECISION_LABELS} controlLabels={ENTRY_DECISION_LABELS} playLabel="HotStuff-2 뷰 진입 판정 재생" />
      </div>
      <StaticSceneList labels={ENTRY_DECISION_LABELS} notes={ENTRY_DECISION_NOTES} />
    </VizFrame>
  );
}

const FAILURE_ROWS = [
  ["첫 잠금 보고 2t+1개만 받고 제안", "늦게 들어온 정상 복제본에 더 높은 잠금이 있을 수 있음", "Ppc + Δ 경과 전 제안 금지"],
  ["보고서 2t+1개를 제안에 첨부", "각 제안의 전달량이 O(n²)로 커짐", "가장 높은 인증서 하나만 첨부"],
  ["직전 뷰의 이중 인증서", "아직 드러나지 않은 더 높은 잠금은 없음", "기다림 없이 다음 뷰 진입"],
  ["인증서만 있고 블록 본문 없음", "요청과 부모 블록을 실행할 수 없음", "본문 동기화와 해시 검증 뒤 실행"],
];

export function Hotstuff2FailureTable() {
  return (
    <ResponsiveVizTable
      columns={["상황", "문제", "안전한 처리"]}
      rows={FAILURE_ROWS}
      desktopMinWidthClassName="min-w-[760px]"
    />
  );
}
