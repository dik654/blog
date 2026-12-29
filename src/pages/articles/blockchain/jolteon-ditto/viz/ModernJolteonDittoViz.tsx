import type { ReactNode } from "react";

import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import ResponsiveVizTable from "@/components/viz/ResponsiveVizTable";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const COMMIT_LABELS = ["B10 제안", "B10 투표", "QC10", "B11 제안", "QC11", "B10 커밋"] as const;

const COMMIT_STATES = [
  { title: "10라운드의 주 노드가 Alice의 요청을 담은 B10을 제안한다.", message: "B10 · parent QC9 · round 10", replicas: "QC9가 유효한지, B10이 그 증서로 인증한 블록을 직접 잇는지 확인한다.", evidence: "아직 B10을 인증한 증서는 없다." },
  { title: "R0·R1·R2가 B10에 투표한다. 표는 다음 주 노드 L11로 모인다.", message: "vote(B10, round 10) × 3", replicas: "n=4, f=1이므로 서로 다른 표가 2f+1=3개 필요하다.", evidence: "같은 라운드와 블록 해시를 가리키는 표만 센다." },
  { title: "L11은 표 3개로 QC10을 만들고 11라운드를 시작한다.", message: "QC10(B10)", replicas: "QC10을 확인한 복제본은 qchigh를 QC10으로 올린다.", evidence: "B10은 인증만 받았다. 확정하려면 아직 다음 블록의 증거가 필요하다." },
  { title: "L11이 QC10을 부모 인증서로 담아 B11을 제안한다.", message: "B11 · parent QC10 · round 11", replicas: "B11이 B10의 자식이고 라운드가 정확히 하나 높은지 확인한 뒤 투표한다.", evidence: "QC10이 B10을 잠그는 근거(one-chain lock)가 된다." },
  { title: "다음 주 노드인 L12는 B11에 모인 표 3개로 QC11을 만든다.", message: "QC11(B11)", replicas: "인증을 마친 B10과 B11은 직접 이어진 블록이고 라운드도 10과 11로 연속이다.", evidence: "두 인증 블록이 확정에 필요한 연결(two-chain)을 이룬다." },
  { title: "QC11을 받은 복제본은 B10과 그 조상을 확정한다.", message: "commit(B10 and ancestors)", replicas: "B10의 요청을 정해진 순서로 실행하고 상태가 어떻게 바뀌었는지 확인한다.", evidence: "블록을 확정하는 일과 고객에게 결과를 전달하는 일은 따로 확인한다." },
] as const;

const COMMIT_NOTES = COMMIT_STATES.map((state) => `${state.title} ${state.evidence}`);

const TIMEOUT_LABELS = ["주 노드 정지", "시간 초과 알림", "TC11", "B12 제안", "안전 투표"] as const;

const TIMEOUT_STATES = [
  { title: "11라운드의 주 노드가 제안을 보내지 못한 채 대기 시간이 끝났다.", traffic: "새 QC 없음", owner: "각 복제본은 자신의 qchigh와 마지막 TC를 보관한다.", guard: "시간 초과를 이유로 잠금을 낮추거나 블록을 확정하지 않는다." },
  { title: "복제본마다 11라운드라는 정보와 자신이 본 가장 높은 QC를 모두에게 보낸다.", traffic: "timeout(round 11, qchigh) · 전체 전파", owner: "복제본 한 대의 시간 초과만으로는 뷰를 바꿀 근거가 부족하다.", guard: "같은 라운드에 서로 다른 발신자가 보낸 메시지만 센다." },
  { title: "시간 초과 메시지 3개가 모이면 TC11이 된다.", traffic: "TC11 = timeout 3개 + 각 qchigh", owner: "TC11은 다음 라운드의 제안이 지켜야 할 하한을 정한다.", guard: "TC11로는 블록을 인증하거나 확정할 수 없다." },
  { title: "L12는 TC11 안에서 가장 높은 QC를 고르고 그 증서가 인증한 블록을 잇는 B12를 제안한다.", traffic: "B12 · TC11 · max(qchigh in TC11)", owner: "Jolteon은 제안에 TC 전체를 붙이므로 장애 뒤의 제안 크기는 O(n)이다.", guard: "주 노드가 임의로 그보다 낮은 QC를 골라서는 안 된다." },
  { title: "복제본은 B12의 라운드와 QC가 TC11의 조건에 맞을 때만 투표한다.", traffic: "B12.r = TC11.r + 1 · B12.qc ≥ TC11의 최고 QC", owner: "안전 조건에 맞으면 표는 다음 주 노드에게 모인다.", guard: "장애가 난 라운드를 건너뛰어도 이미 확정한 가지보다 아래로 내려가지 않는다." },
] as const;

const TIMEOUT_NOTES = TIMEOUT_STATES.map((state) => `${state.title} ${state.guard}`);

const FALLBACK_LABELS = ["시간 초과 3개", "증거 전파", "확인과 높은 QC", "MVBA 입력", "유효성 검사", "MVBA 결정", "정상 경로 복귀"] as const;

const FALLBACK_STATES = [
  { title: "같은 뷰의 시간 초과 메시지를 3개 받은 복제본이 대체 경로를 연다.", code: "if valid_timeouts(view) >= 2*f+1: fallback = true", state: "fallback=true · vcur=v+1", traffic: "시간 초과 메시지에는 현재 뷰의 서명 조각과 qchigh가 들어 있다.", result: "복제본 하나의 대기 시간만 끝났다면 이 경로를 열지 않는다." },
  { title: "복제본마다 새 뷰와 자신의 qchigh를 증거 메시지(proof)에 담아 모두에게 보낸다.", code: "multicast(proof(vcur, qchigh))", state: "proof(vcur, qchigh)", traffic: "후보 블록을 만들기 전에 다른 정상 복제본이 어떤 블록에 잠겨 있는지 비교한다.", result: "아직 MVBA를 호출할 단계는 아니다." },
  { title: "받은 QC가 내 qchigh보다 낮지 않으면 확인 응답(ack)을 보낸다. 더 낮다면 내가 아는 높은 QC를 돌려준다.", code: "reply(receivedQC >= qchigh ? ack : higherQC)", state: "확인 서명 조각 또는 더 높은 QC", traffic: "증거에 서명한 표 3개를 모으거나 더 높은 QC를 하나 받으면 다음 단계로 옮긴다.", result: "낮은 인증서에 기대는 가지는 후보에서 제외한다." },
  { title: "복제본은 선택한 qchigh가 인증한 블록을 직접 잇는 후보를 만들어 MVBA에 넘긴다.", code: "mvba_input(child_of(highestQC), proof_or_higherQC)", state: "B=[parent qchigh, qchigh.r+1, vcur]", traffic: "증거에 대한 서명이나 더 높은 QC를 받은 경로를 함께 전달한다.", result: "복제본마다 후보를 하나씩 낼 수 있다." },
  { title: "현재 상태를 반영해 뷰와 부모 QC, 라운드와 증거를 함께 검증한다.", code: "external_validity(B, proof, local_qchigh)", state: "external validity(B, proof, local qchigh)", traffic: "자신이 아는 qchigh보다 낮은 후보를 MVBA의 유효한 출력으로 허용하지 않는다.", result: "대체 경로에서도 정상 경로의 잠금 규칙을 지켜야 한다." },
  { title: "MVBA가 유효한 블록 B 하나를 결정하면 복제본은 B와 그 조상을 확정한다.", code: "on_decide(B): commit(B_and_ancestors)", state: "MVBA output=B · commit ancestors", traffic: "모든 정상 복제본이 같은 결과를 얻는다는 MVBA의 합의 조건을 이용한다.", result: "결정한 블록 B의 인증서는 아직 만들어야 한다." },
  { title: "복제본은 B에 서명한 조각을 전파한다. B가 인증될 때까지 기다린 뒤 정상 경로로 돌아간다.", code: "vote(B); fallback=false; wait_until_certified(B)", state: "fallback=false · wait QC(B)", traffic: "vcur와 마지막으로 투표한 라운드를 맞추고 다음 주 노드로 이어지는 경로를 연다.", result: "결정과 인증, 실행과 고객에게 결과를 보내는 일은 따로 확인한다." },
] as const;

const FALLBACK_NOTES = FALLBACK_STATES.map((state) => `${state.title} ${state.result}`);

function StateRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-px bg-border p-px sm:grid-cols-[9rem_minmax(0,1fr)]">
      <strong className="bg-background p-3 text-[10px] text-muted-foreground">{label}</strong>
      <p className="min-w-0 break-keep bg-background p-3 text-xs font-bold leading-5">{children}</p>
    </div>
  );
}

function SceneProgress({ active, total }: { active: number; total: number }) {
  return <div className="mt-4 grid gap-1" style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }} aria-hidden="true">{Array.from({ length: total }, (_, index) => <div key={index} className={`h-2 ${index <= active ? "bg-primary" : "bg-border"}`} />)}</div>;
}

export function JolteonPathViz() {
  const scenes = useAnimatedScenes(COMMIT_LABELS.length, 5800, { loop: false });
  const state = COMMIT_STATES[scenes.active];
  return (
    <VizFrame eyebrow="Jolteon 정상 경로 · n=4, f=1" title="인증 블록 둘이 연속 라운드에서 직접 이어져야 B10을 확정한다" description="블록 높이와 라운드, 부모 QC를 확인하고 인증서가 실제로 도착하는 순서를 따라간다." note="Jolteon and Ditto 논문 그림 2(Figure 2)의 정상 경로를 Alice의 요청에 적용했다." documentFlow canvasClassName="p-2.5 sm:p-5">
      <div id={scenes.playbackId} data-viz-live-only tabIndex={0} role="group" aria-label="Jolteon two-chain 커밋의 여섯 단계" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div data-viz-scene-stage className="min-h-[34rem] sm:min-h-[21rem]">
          <p className="text-[10px] font-black text-primary">{String(scenes.active + 1).padStart(2, "0")} · {COMMIT_LABELS[scenes.active]}</p>
          <h4 className="mt-2 min-h-14 break-keep text-base font-bold leading-7">{state.title}</h4>
          <div className="mt-3 space-y-px"><StateRow label="메시지·인증서">{state.message}</StateRow><StateRow label="복제본의 판단">{state.replicas}</StateRow><StateRow label="이 단계의 결과">{state.evidence}</StateRow></div>
          <SceneProgress active={scenes.active} total={COMMIT_LABELS.length} />
        </div>
        <AnimatedSceneControls {...scenes} labels={COMMIT_LABELS} controlLabels={COMMIT_LABELS} playLabel="Jolteon 커밋 재생" />
      </div>
      <StaticSceneList labels={COMMIT_LABELS} notes={COMMIT_NOTES} />
    </VizFrame>
  );
}

export function JolteonTimeoutViz() {
  const scenes = useAnimatedScenes(TIMEOUT_LABELS.length, 6000, { loop: false });
  const state = TIMEOUT_STATES[scenes.active];
  return (
    <VizFrame eyebrow="Jolteon 장애 라운드 · TC" title="TC는 다음 제안이 지켜야 할 하한을 정한다" description="시간 초과 메시지 2f+1개에 담긴 qchigh를 모두 비교한다. 그래야 장애 뒤의 제안이 기존에 확정된 가지보다 아래로 내려가는 일을 막을 수 있다." documentFlow canvasClassName="p-2.5 sm:p-5">
      <div id={scenes.playbackId} data-viz-live-only tabIndex={0} role="group" aria-label="Jolteon 시간 초과 인증서의 다섯 단계" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div data-viz-scene-stage className="min-h-[35rem] sm:min-h-[22rem]">
          <p className="text-[10px] font-black text-primary">{String(scenes.active + 1).padStart(2, "0")} · {TIMEOUT_LABELS[scenes.active]}</p>
          <h4 className="mt-2 min-h-14 break-keep text-base font-bold leading-7">{state.title}</h4>
          <div className="mt-3 space-y-px"><StateRow label="전달되는 정보">{state.traffic}</StateRow><StateRow label="증거의 역할">{state.owner}</StateRow><StateRow label="안전 조건">{state.guard}</StateRow></div>
          <SceneProgress active={scenes.active} total={TIMEOUT_LABELS.length} />
        </div>
        <AnimatedSceneControls {...scenes} labels={TIMEOUT_LABELS} controlLabels={TIMEOUT_LABELS} playLabel="Jolteon 시간 초과 재생" />
      </div>
      <StaticSceneList labels={TIMEOUT_LABELS} notes={TIMEOUT_NOTES} />
    </VizFrame>
  );
}

export function DittoFallbackViz() {
  const scenes = useAnimatedScenes(FALLBACK_LABELS.length, 6400, { loop: false });
  const state = FALLBACK_STATES[scenes.active];
  return (
    <VizFrame eyebrow="Ditto · 비동기 대체 경로" title="시간이 초과돼도 증거와 상태를 확인한 뒤 MVBA를 시작한다" description="대체 경로에서 어떤 후보가 유효한지, 결정된 블록이 어떤 과정을 거쳐 정상 경로로 돌아가는지 따라가 보자." documentFlow canvasClassName="p-2.5 sm:p-5">
      <div id={scenes.playbackId} data-viz-live-only tabIndex={0} role="group" aria-label="Ditto 대체 경로의 일곱 단계" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div data-viz-scene-stage className="min-h-[45rem] sm:min-h-[27rem]">
          <p className="text-[10px] font-black text-primary">{String(scenes.active + 1).padStart(2, "0")} · {FALLBACK_LABELS[scenes.active]}</p>
          <h4 className="mt-2 min-h-14 break-keep text-base font-bold leading-7">{state.title}</h4>
          <code className="mt-3 block whitespace-pre-wrap break-words border border-border bg-muted/40 p-3 text-xs font-bold leading-6">{state.code}</code>
          <div className="mt-3 space-y-px"><StateRow label="현재 상태">{state.state}</StateRow><StateRow label="메시지 흐름">{state.traffic}</StateRow><StateRow label="이 단계의 결과">{state.result}</StateRow></div>
          <SceneProgress active={scenes.active} total={FALLBACK_LABELS.length} />
        </div>
        <AnimatedSceneControls {...scenes} labels={FALLBACK_LABELS} controlLabels={FALLBACK_LABELS} playLabel="Ditto 대체 경로 재생" />
      </div>
      <StaticSceneList labels={FALLBACK_LABELS} notes={FALLBACK_NOTES} />
    </VizFrame>
  );
}

const FAILURE_ROWS = [
  ["QC와 TC가 모두 2f+1", "역할도 같다고 오해", "QC는 블록 인증, TC는 다음 제안의 안전 하한"],
  ["인증 블록 두 개", "라운드가 빠졌거나 형제인 블록", "직접 부모이며 라운드가 연속일 때만 확정"],
  ["한 복제본의 시간 초과 한 번", "혼자 대체 경로 진입", "같은 뷰의 시간 초과 메시지 2f+1개 확인"],
  ["MVBA가 B 결정", "즉시 클라이언트 성공", "B와 조상 커밋, B 재인증, 결정적 실행 확인"],
  ["Aptos v1.48.6 코드", "논문 Ditto 구현으로 단정", "고정한 버전이 실제로 다루는 메시지와 논문을 구분"],
];

export function JolteonDittoFailureTable() {
  return <ResponsiveVizTable columns={["관찰", "잘못된 결론", "확인할 경계"]} rows={FAILURE_ROWS} desktopMinWidthClassName="min-w-[800px]" />;
}
