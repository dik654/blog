import type { ReactNode } from "react";

import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import ResponsiveVizTable from "@/components/viz/ResponsiveVizTable";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

type ProtocolState = {
  now: string;
  evidence: string;
  pending: string;
};

type TraceState = {
  title: string;
  pbft: ProtocolState;
  hotstuff: ProtocolState;
  autobahn: ProtocolState;
};

const TRACE_LABELS = ["요청 제안", "인증", "확정", "주 노드 장애", "복구"] as const;

const TRACE_STATES: readonly TraceState[] = [
  {
    title: "Alice의 요청 T1이 도착했다. 세 방식 모두 아직 실행 결과를 확정하지 못했다.",
    pbft: {
      now: "주 노드는 뷰 7과 순번 42, T1의 해시를 담아 PRE-PREPARE를 보낸다.",
      evidence: "유효한 주 노드의 제안 1개",
      pending: "PREPARE가 정족수를 채우지 못했고 확정 증거도 없다.",
    },
    hotstuff: {
      now: "주 노드는 부모를 뒷받침하는 QC9를 넣어 T1을 담은 B10을 제안한다.",
      evidence: "부모 B9를 지지하는 QC9",
      pending: "B10 자체는 아직 인증을 받지 못했다.",
    },
    autobahn: {
      now: "복제본 A는 차선 A의 자동차 7번에 T1을 담아 전파한다.",
      evidence: "앞 자동차 A6의 PoA와 A6을 가리키는 해시",
      pending: "A7은 가용성 인증을 받지 못했고 순서도 정해지지 않았다.",
    },
  },
  {
    title: "같은 값에 표가 모이지만 세 프로토콜의 인증서가 증명하는 범위는 다르다.",
    pbft: {
      now: "서로 다른 보조 노드가 보낸 PREPARE 2개가 PRE-PREPARE와 일치해 준비 상태가 된다.",
      evidence: "prepared(view 7, seq 42, digest T1)",
      pending: "다른 복제본의 COMMIT까지 확인하지는 않았다.",
    },
    hotstuff: {
      now: "서로 다른 복제본의 표 3개를 모으면 B10의 인증서 QC10이 생긴다.",
      evidence: "QC10(B10) · 2f+1표",
      pending: "QC 하나만으로 B10을 확정할 수 없다.",
    },
    autobahn: {
      now: "A7에 f+1=2표가 모이면 PoA가 생기고 A7이 인증된 차선 끝점이 된다.",
      evidence: "PoA(A7) · 적어도 한 정상 복제본이 데이터를 보유",
      pending: "PoA는 T1의 전체 순서나 확정을 증명하지 않는다.",
    },
  },
  {
    title: "클라이언트가 성공을 확인하려면 표를 받은 뒤에도 몇 단계를 더 거쳐야 한다.",
    pbft: {
      now: "같은 뷰와 순번, 해시에 대한 COMMIT 3개를 모은 복제본에서 T1을 확정한다.",
      evidence: "local-commit certificate · 2f+1 COMMIT",
      pending: "다른 복제본에서 실행했는지와 클라이언트가 응답을 받았는지는 따로 확인해야 한다.",
    },
    hotstuff: {
      now: "B11·B12·B13이 바로 앞 부모의 QC를 이어 세 단계의 사슬을 만들면 B10을 확정한다.",
      evidence: "연속 부모 관계와 QC10·QC11·QC12",
      pending: "QC 번호만 이어지거나 부모가 같은 형제 블록이면 세 단계의 사슬로 볼 수 없다.",
    },
    autobahn: {
      now: "차선 끝점 목록이 CommitQC를 얻으면 빠진 데이터를 동기화한 뒤 모든 노드가 같은 규칙으로 차선을 엮는다.",
      evidence: "CommitQC(slot s, cut)와 각 끝점의 PoA",
      pending: "CommitQC가 있어도 끝점까지의 기록을 받지 못하면 실행을 마칠 수 없다.",
    },
  },
  {
    title: "세 방식 모두 다음 제안을 받지 못했다. 이때 새 주 노드에 넘기는 증거가 다르다.",
    pbft: {
      now: "복제본이 안정된 체크포인트와 준비 인증서를 VIEW-CHANGE에 담는다.",
      evidence: "서로 다른 복제본 2f+1곳의 VIEW-CHANGE",
      pending: "제한 시간이 지났다고 이미 준비한 요청을 지울 수 없다.",
    },
    hotstuff: {
      now: "페이스메이커가 뷰를 바꾸면 복제본은 자신이 본 가장 높은 QC를 새 주 노드에 보낸다.",
      evidence: "NEW-VIEW 2f+1개와 그 안의 가장 높은 QC",
      pending: "페이스메이커가 있어도 잠금과 안전한 투표 규칙이 필요하다.",
    },
    autobahn: {
      now: "복제본이 자리 번호와 뷰, highQC와 highProp을 담아 Timeout을 퍼뜨린다. 차선은 계속 자랄 수 있다.",
      evidence: "Timeout 2f+1개로 만든 TC",
      pending: "TC와 끝점 목록의 CommitQC는 구분해야 한다.",
    },
  },
  {
    title: "복구하려면 새 번호를 붙일 때 이전에 확정됐을 수 있는 값을 보존해 다시 제안해야 한다.",
    pbft: {
      now: "새 주 노드가 VIEW-CHANGE에 담긴 증거로 안전한 순번표를 만든 뒤 NEW-VIEW를 보낸다.",
      evidence: "체크포인트 뒤의 준비된 요청을 보존한 NEW-VIEW",
      pending: "빠진 요청 본문과 실행 상태는 따로 복구해야 한다.",
    },
    hotstuff: {
      now: "새 주 노드는 가장 높은 유효 QC의 블록을 잇고 복제본은 잠금과 안전한 투표 조건을 다시 확인한다.",
      evidence: "가장 높은 QC와 그 QC가 가리키는 부모 가지",
      pending: "높은 번호만 적은 가짜 QC는 쓸 수 없다.",
    },
    autobahn: {
      now: "TC의 highQC와 f+1회 나타난 highProp을 비교해 규칙에 맞는 제안을 골라 다시 보낸다.",
      evidence: "빠른 경로와 느린 경로에서 확정됐을 수 있는 목록을 보존",
      pending: "새 목록을 확정한 뒤에도 빠진 차선 기록을 동기화해야 할 수 있다.",
    },
  },
] as const;

const TRACE_NOTES = TRACE_STATES.map((state) =>
  `${state.title} PBFT: ${state.pbft.evidence} (${state.pbft.pending}) HotStuff: ${state.hotstuff.evidence} (${state.hotstuff.pending}) Autobahn: ${state.autobahn.evidence} (${state.autobahn.pending})`,
);

function StateBand({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-px bg-border p-px">
      <strong className="bg-background px-3 pt-2.5 text-[10px] leading-5 text-muted-foreground">{label}</strong>
      <p className="min-w-0 break-keep bg-background px-3 pb-3 text-xs font-semibold leading-5">{children}</p>
    </div>
  );
}

function ProtocolColumn({ name, state }: { name: string; state: ProtocolState }) {
  return (
    <section className="min-w-0 border border-border bg-background">
      <header className="border-b border-border px-3 py-2.5">
        <h4 className="text-sm font-black text-foreground">{name}</h4>
      </header>
      <div className="space-y-px">
        <StateBand label="현재 동작">{state.now}</StateBand>
        <StateBand label="생긴 증거">{state.evidence}</StateBand>
        <StateBand label="남은 확인">{state.pending}</StateBand>
      </div>
    </section>
  );
}

function SceneProgress({ active, total }: { active: number; total: number }) {
  return (
    <div className="mt-4 grid gap-1" style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }} aria-hidden="true">
      {Array.from({ length: total }, (_, index) => <div key={index} className={`h-2 ${index <= active ? "bg-primary" : "bg-border"}`} />)}
    </div>
  );
}

export function BFTSameTraceViz() {
  const scenes = useAnimatedScenes(TRACE_LABELS.length, 6200, { loop: false });
  const state = TRACE_STATES[scenes.active];

  return (
    <VizFrame
      eyebrow="같은 조건 · n=4, f=1 · 요청 T1"
      title="세 방식에서 같은 요청을 받은 뒤 같은 주 노드 장애를 겪는다"
      description="단계마다 지금 하는 일과 새로 생긴 증거, 아직 증명할 수 없는 사실을 나란히 비교한다."
      note="PBFT와 HotStuff, Autobahn 논문의 메시지 규칙을 같은 사례에 적용했다. 이 그림으로 프로토콜마다 몇 번 왕복하는지나 처리량의 차이를 비교할 수는 없다."
      documentFlow
      canvasClassName="p-2.5 sm:p-5"
    >
      <div id={scenes.playbackId} data-viz-live-only tabIndex={0} role="group" aria-label="BFT 세 프로토콜의 동일 요청과 장애 비교" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div data-viz-scene-stage className="min-h-[1110px] sm:min-h-[1040px] lg:min-h-[990px] xl:min-h-[510px]">
          <p className="text-[10px] font-black text-primary">{String(scenes.active + 1).padStart(2, "0")} · {TRACE_LABELS[scenes.active]}</p>
          <h4 className="mt-2 min-h-14 break-keep text-base font-bold leading-7">{state.title}</h4>
          <div className="mt-3 grid min-w-0 gap-3 xl:grid-cols-3">
            <ProtocolColumn name="PBFT" state={state.pbft} />
            <ProtocolColumn name="HotStuff" state={state.hotstuff} />
            <ProtocolColumn name="Autobahn" state={state.autobahn} />
          </div>
          <SceneProgress active={scenes.active} total={TRACE_LABELS.length} />
        </div>
        <AnimatedSceneControls {...scenes} labels={TRACE_LABELS} controlLabels={TRACE_LABELS} playLabel="동일 장애 비교 재생" />
      </div>
      <StaticSceneList labels={TRACE_LABELS} notes={TRACE_NOTES} />
    </VizFrame>
  );
}

const LANE_LABELS = ["자동차 제안", "PoA", "목록 제안", "목록 확정", "동기화·실행"] as const;

const LANE_STATES = [
  {
    title: "각 복제본은 다른 복제본을 기다리지 않고 자기 차선에서 데이터를 제안한다.",
    state: "A7(T1) → parent A6 · B5 → B4 · C8 → C7 · D6 → D5",
    evidence: "새 자동차에는 바로 앞 자동차의 해시와 그 자동차의 PoA가 들어간다.",
    boundary: "같은 시각에도 복제본마다 차선 끝점이 다르게 보일 수 있다.",
  },
  {
    title: "A7에 f+1=2표가 모이면 적어도 한 정상 복제본이 A7을 갖고 있다는 증거인 PoA가 생긴다.",
    state: "PoA(A7) = VoteA + VoteB · certified tip A7",
    evidence: "한 차선 안에서 순서대로 투표하므로 A7의 PoA는 A0부터 A7까지의 기록을 다시 받을 수 있다는 근거가 된다.",
    boundary: "비잔틴 장애가 있는 차선은 갈라질 수 있다. PoA만으로 전체 기록의 일관성을 보장하지는 않는다.",
  },
  {
    title: "해당 합의 자리의 주 노드는 자신이 본 각 차선의 최신 인증 끝점을 모아 목록을 제안한다.",
    state: "cut s = [A7, B5, C8, D6]",
    evidence: "여러 끝점의 참조와 PoA를 제안 하나에 담으면 밀린 작업이 아무리 많아도 짧게 가리킬 수 있다.",
    boundary: "복제본은 빠진 끝점 기록을 비동기로 받으면서도 목록에 투표할 수 있다.",
  },
  {
    title: "느린 경로에서 PrepareQC를 만든 뒤 Confirm-Ack 2f+1개를 모으면 CommitQC가 생긴다.",
    state: "PrepareQC(s, cut) → Confirm-Ack ×3 → CommitQC(s, cut)",
    evidence: "통신이 좋은 구간의 빠른 경로에서는 준비 표 n개를 모두 모으면 Confirm 단계를 생략할 수 있다.",
    boundary: "PoA와 PrepareQC, CommitQC는 각각 다른 사실을 증명한다.",
  },
  {
    title: "각 복제본은 목록에 담긴 끝점까지 빠진 기록을 모두 받고 차선의 거래를 같은 규칙으로 엮어 요청을 실행한다.",
    state: "SYNC missing suffix → zip(A history, B history, C history, D history)",
    evidence: "차선마다 마지막으로 확정한 위치 뒤에 빈틈없이 이어지는 구간만 새 기록에 넣는다.",
    boundary: "목록 확정과 거래 원문 동기화, 항상 같은 순서로 실행하는 일과 클라이언트 응답을 따로 확인한다.",
  },
] as const;

const LANE_NOTES = LANE_STATES.map((state) => `${state.title} ${state.evidence} ${state.boundary}`);

export function AutobahnLaneCutViz() {
  const scenes = useAnimatedScenes(LANE_LABELS.length, 6200, { loop: false });
  const state = LANE_STATES[scenes.active];

  return (
    <VizFrame
      eyebrow="Autobahn 확대 · 데이터 전파와 순서 결정 분리"
      title="PoA는 데이터를 가리키고 CommitQC는 끝점 목록의 순서를 확정한다"
      description="가용성 인증과 합의 인증, 원문 동기화와 실행을 단계별로 구분한다."
      note="Autobahn v4의 §5.1–5.3과 그림 2–4를 바탕으로 n=4, f=1에 맞춘 설명용 값이다."
      documentFlow
      canvasClassName="p-2.5 sm:p-5"
    >
      <div id={scenes.playbackId} data-viz-live-only tabIndex={0} role="group" aria-label="Autobahn 차선과 끝점 목록 처리의 다섯 단계" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div data-viz-scene-stage className="min-h-[420px]">
          <p className="text-[10px] font-black text-primary">{String(scenes.active + 1).padStart(2, "0")} · {LANE_LABELS[scenes.active]}</p>
          <h4 className="mt-2 min-h-14 break-keep text-base font-bold leading-7">{state.title}</h4>
          <div className="mt-3 space-y-px">
            <StateBand label="현재 상태">{state.state}</StateBand>
            <StateBand label="증거의 역할">{state.evidence}</StateBand>
            <StateBand label="아직 알 수 없는 것">{state.boundary}</StateBand>
          </div>
          <SceneProgress active={scenes.active} total={LANE_LABELS.length} />
        </div>
        <AnimatedSceneControls {...scenes} labels={LANE_LABELS} controlLabels={LANE_LABELS} playLabel="Autobahn 흐름 재생" />
      </div>
      <StaticSceneList labels={LANE_LABELS} notes={LANE_NOTES} />
    </VizFrame>
  );
}

const COMPARISON_ROWS = [
  ["데이터가 들어오는 곳", "주 노드의 거래 묶음", "주 노드의 블록", "복제본별 차선의 자동차"],
  ["첫 인증의 뜻", "준비된 요청과 순번을 지지", "한 블록을 지지하는 2f+1표로 QC 생성", "PoA로 정상 복제본 한 곳 이상이 데이터를 보유함을 확인"],
  ["확정 시점과 이후 절차", "각 복제본이 COMMIT 2f+1개 확인", "부모 QC로 잇는 세 단계 사슬", "목록의 CommitQC 뒤 기록 동기화와 일관된 실행"],
  ["장애 때 넘기는 상태", "Checkpoint·prepared certificate", "Highest QC·locked branch", "TC의 highQC와 f+1회 나온 highProp, 계속 자라는 차선"],
  ["직접 재야 할 비용", "단계별 통신량과 서명 검증, 뷰 변경 지연", "QC chain latency·payload bytes·pacemaker recovery", "자동차와 PoA 비용, 목록 지연, SYNC 바이트와 밀린 작업 처리 시간"],
  ["이 표로 알 수 없는 것", "현대 구현의 고정 성능", "변형마다 사슬 길이가 같다는 보장", "다른 장비에서도 논문 수치가 유지된다는 보장"],
] as const;

export function BFTAxisTableViz() {
  return (
    <ResponsiveVizTable
      columns={["비교 항목", "PBFT", "HotStuff", "Autobahn"]}
      rows={COMPARISON_ROWS}
      desktopMinWidthClassName="min-w-[920px]"
    />
  );
}
