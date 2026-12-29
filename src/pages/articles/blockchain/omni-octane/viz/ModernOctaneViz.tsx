import { useEffect, useRef } from "react";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "H100 기준",
  "Build 시작",
  "P101 수신",
  "Proposal 포장",
  "후보 검증",
  "B101 Commit",
  "Finalized head",
  "Event branches",
  "경계 확인",
] as const;

type Lane = "consensus" | "adapter" | "execution" | "receipt";

const STATES: readonly {
  call: string;
  consensus: string;
  adapter: string;
  execution: string;
  receipt: string;
  changed: readonly Lane[];
}[] = [
  {
    call: "keeper의 실행 head 조회",
    consensus: "CometBFT의 다음 높이 = 101 · 아직 제안 없음",
    adapter: "AppHash A100과 실행 head H100을 같은 기준점으로 읽음",
    execution: "canonical head=safe=finalized=H100",
    receipt: "출발점만 확인 · P101 바이트와 합의 commit은 아직 없음",
    changed: ["consensus", "adapter", "execution"],
  },
  {
    call: "forkchoiceUpdatedV3(H100, attributes)",
    consensus: "높이 101의 제안자가 PrepareProposal 실행",
    adapter: "timestamp·fee recipient·withdrawals·A100으로 payload 속성 조립",
    execution: "H100 위에서 build 시작 → payloadId=id101",
    receipt: "id101은 로컬 캐시의 build를 가리키는 손잡이 · 블록 해시도 commit도 아님",
    changed: ["adapter", "execution", "receipt"],
  },
  {
    call: "getPayloadV3(id101)",
    consensus: "PrepareProposal의 10초 context 안에서 대기",
    adapter: "설정한 build delay 뒤 id101로 payload envelope 요청",
    execution: "후보 P101의 바이트·블록 해시 EP101·blob commitment 반환",
    receipt: "P101을 받았지만 제안에 담겼거나 다른 노드가 승인한 것은 아님",
    changed: ["adapter", "execution", "receipt"],
  },
  {
    call: "TxEncoder(vote messages + MsgExecutionPayload)",
    consensus: "제안 C101에 거래 한 개 배치",
    adapter: "P101과 blob commitment를 서명 없는 Cosmos 메시지로 포장",
    execution: "로컬 후보 P101은 캐시에 남음",
    receipt: "C101은 합의 후보 · canonical 실행 head는 여전히 H100",
    changed: ["consensus", "adapter", "receipt"],
  },
  {
    call: "ProcessProposal → parseAndVerify → newPayloadV3",
    consensus: "validator마다 C101을 받아들일지 판단",
    adapter: "권한·withdrawals·부모 H100·높이·시각·fee recipient 검사",
    execution: "P101 실행 판정 VALID · canonical 포인터는 H100 유지",
    receipt: "VALID는 후보 실행 확인 · 합의 commit이 아님",
    changed: ["consensus", "adapter", "execution", "receipt"],
  },
  {
    call: "CometBFT prevote·precommit → Commit",
    consensus: "validator 정족수가 C101을 B101로 확정",
    adapter: "Finalize 모드에서 같은 MsgExecutionPayload 실행 준비",
    execution: "노드에 따라 P101이 VALID·SYNCING이거나 아직 없을 수 있음",
    receipt: "B101 commit은 합의 순서의 확인 · 로컬 Engine head 전진과는 다름",
    changed: ["consensus", "adapter", "receipt"],
  },
  {
    call: "Finalize newPayloadV3 → forkchoiceUpdatedV3",
    consensus: "B101은 이미 commit됨",
    adapter: "P101을 다시 넣고, FCU가 SYNCING이면 같은 context에서 재시도",
    execution: "head=safe=finalized=EP101로 전진",
    receipt: "이 노드의 canonical 실행 head가 P101과 맞춰짐",
    changed: ["adapter", "execution", "receipt"],
  },
  {
    call: "FilterLogs → 이벤트별 CacheMultiStore branch",
    consensus: "B101의 순서는 바뀌지 않음",
    adapter: "L0·L1 성공→Write · L2 panic→버림 · L3·L4 성공→Write",
    execution: "EP101의 로그는 그대로 보존",
    receipt: "이벤트 분기 4/5 적용 · 블록 전체가 전부 아니면 전무인 방식이 아님",
    changed: ["adapter", "receipt"],
  },
  {
    call: "실행 head 저장 → withdrawals 삭제 → 앱 commit",
    consensus: "B101 commit 확인",
    adapter: "keeper head=EP101 · 성공한 L0·L1·L3·L4의 상태만 부모 분기에 합침",
    execution: "canonical EP101 확인",
    receipt: "합의·EVM head·이벤트 적용을 따로 확인 · 외부 체인 쪽 성공은 미확인",
    changed: ["consensus", "adapter", "execution", "receipt"],
  },
] as const;

const NOTES = [
  "CometBFT의 높이 101과 EVM payload P101은 같은 것이 아니다. Octane은 commit된 앱 상태의 AppHash A100과 로컬 실행 head H100을 다음 build의 공통 출발점으로 삼는다.",
  "payload ID는 실행 클라이언트 안의 build 시도를 가리키는 임시 손잡이다. 다른 노드와 나눠 갖는 블록 식별자도, 합의가 승인한 영수증도 아니다.",
  "getPayloadV3가 돌려준 envelope에는 실행 payload와 blob 정보가 들어 있지만, 이때는 아직 제안자의 로컬 후보일 뿐이다.",
  "고정한 소스는 vote-extension 메시지와 MsgExecutionPayload를 서명 없는 Cosmos 거래 하나로 인코딩한다. 제안에 담겼다는 것과 commit은 아직 다른 일이다.",
  "ProcessProposal 경로는 누가 계산해도 같은 envelope 조건부터 검사한 다음 newPayloadV3 결과를 본다. INVALID는 거절하지만 SYNCING·ACCEPTED를 VALID로 바꿔 기록하지는 않는다.",
  "CometBFT Commit은 C101의 순서를 확정한다. 다만 다른 validator의 실행 클라이언트가 P101을 canonical head로 반영했다는 것까지 대신 증명해 주지는 않는다.",
  "Finalize 경로는 payload를 다시 넣은 뒤 FCU가 성공할 때까지 재시도한다. 이때 비로소 로컬 실행 클라이언트의 head·safe·finalized가 모두 EP101을 가리킨다.",
  "EVM 로그는 하나씩 별도 캐시 분기에서 처리한다. error나 panic이 난 이벤트만 버리고 다음으로 넘어가므로, 적용 비율과 실패한 이벤트의 식별 정보를 따로 남겨야 한다.",
  "마지막 확인에는 B101의 합의 commit, EP101 canonical head, keeper의 실행 head, 이벤트별 적용 결과가 모두 필요하다. 외부 체인에 메시지가 도착했다는 결론은 이 글의 근거 범위 밖이다.",
] as const;

const laneStyle = (active: boolean) =>
  `grid min-w-0 grid-cols-[5.75rem_minmax(0,1fr)] gap-px border bg-border transition-colors duration-300 motion-reduce:transition-none sm:grid-cols-[8.5rem_minmax(0,1fr)] ${active ? "border-l-4 border-primary" : "border-border"}`;

function StateLane({ label, value, active }: { label: string; value: string; active: boolean }) {
  return (
    <div className={laneStyle(active)}>
      <div className={`bg-background p-2.5 text-[8px] font-black sm:p-3 sm:text-[10px] ${active ? "text-primary" : "text-muted-foreground"}`}>{label}</div>
      <strong className="min-w-0 break-keep bg-background p-2.5 text-[9px] leading-5 sm:p-3 sm:text-xs sm:leading-6">{value}</strong>
    </div>
  );
}

export function OctanePayloadTraceViz() {
  const scenes = useAnimatedScenes(SCENES.length, 7600, { loop: false });
  const tabsRef = useRef<HTMLDivElement>(null);
  const state = STATES[scenes.active];
  const active = (lane: Lane) => state.changed.includes(lane);

  useEffect(() => {
    const scroller = tabsRef.current;
    if (!scroller) return;
    const centerSelected = () => {
      const selected = scroller.querySelector<HTMLElement>('button[aria-pressed="true"]');
      if (!selected) return;
      const left = selected.getBoundingClientRect().left - scroller.getBoundingClientRect().left + scroller.scrollLeft;
      scroller.scrollTo({ left: left - (scroller.clientWidth - selected.offsetWidth) / 2, behavior: "auto" });
    };
    centerSelected();
    const handleResize = () => window.requestAnimationFrame(centerSelected);
    const resizeObserver = new ResizeObserver(centerSelected);
    resizeObserver.observe(scroller);
    window.addEventListener("resize", handleResize);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, [scenes.active]);

  return (
    <VizFrame
      eyebrow="Omni Octane · payload P101 한 건"
      title="build 손잡이, 합의 commit, 실행 head를 차례로 가려 본다"
      description="CometBFT, Halo·Octane, 실행 클라이언트가 각자 맡은 상태를 높이 101 한 건으로 따라간다."
      note="호출 순서는 Omni commit 9864f25의 abci.go, proposal_server.go, msg_server.go, engineclient.go에 맞췄다."
      canvasClassName="p-1.5 sm:p-5"
      documentFlow
    >
      <div id={scenes.playbackId} data-viz-live-only data-octane-scene={scenes.active} tabIndex={0} role="group" aria-label="Octane payload P101의 build부터 이벤트 적용까지 아홉 장면으로 추적" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div data-viz-scene-stage>
          <div ref={tabsRef} className="overflow-x-auto">
            <div className="grid grid-cols-9 gap-px bg-border p-px" style={{ width: "max(100%, 756px)" }}>
              {SCENES.map((label, index) => (
                <button key={label} type="button" aria-pressed={index === scenes.active} onClick={() => scenes.setActive(index)} className={`min-h-11 min-w-0 bg-background px-1 py-1 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${index === scenes.active ? "text-primary" : index < scenes.active ? "text-foreground" : "text-muted-foreground"}`}>
                  <span className="block font-mono text-[8px] font-black">{String(index + 1).padStart(2, "0")}</span>
                  <strong className="mt-1 block break-keep text-[8px] leading-3">{label}</strong>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 min-h-[27rem] border-y border-border py-3 sm:min-h-[30rem] sm:py-4">
            <div className="grid gap-2">
              <StateLane label="COMETBFT" value={state.consensus} active={active("consensus")} />
              <StateLane label="HALO · OCTANE" value={state.adapter} active={active("adapter")} />
              <StateLane label="EXECUTION CLIENT" value={state.execution} active={active("execution")} />
            </div>

            <div className="mt-3 grid grid-cols-[5.75rem_minmax(0,1fr)] gap-px bg-border p-px sm:grid-cols-[8.5rem_minmax(0,1fr)]">
              <div className="bg-background p-2.5 text-[8px] font-bold text-muted-foreground sm:p-3 sm:text-[10px]">현재 호출</div>
              <div className="min-w-0 break-keep bg-background p-2.5 text-[9px] font-bold leading-5 sm:p-3 sm:text-xs">{state.call}</div>
            </div>
            <div className={`mt-2 border-l-2 p-3 ${active("receipt") ? "border-primary bg-primary/10" : "border-border bg-background"}`}>
              <span className="text-[8px] font-black text-muted-foreground sm:text-[9px]">현재 확인한 사실</span>
              <p className="mt-1 break-keep text-[9px] font-bold leading-5 sm:text-xs sm:leading-6">{state.receipt}</p>
            </div>
            <p data-scene-note className="mt-3 min-h-[5.5rem] border-l-2 border-primary/50 pl-3 text-[9px] leading-5 text-muted-foreground sm:min-h-[6.5rem] sm:text-sm sm:leading-6">{NOTES[scenes.active]}</p>
          </div>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} controlLabels={SCENES} playLabel="Octane payload 단계 재생" compact />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}

const EVIDENCE_ROWS = [
  ["payloadId=id101", "로컬 build 시도를 다시 찾음", "payload 바이트·유효성·합의 commit"],
  ["newPayloadV3 VALID", "한 실행 클라이언트가 P101을 실행할 수 있다고 판정", "CometBFT commit·canonical head"],
  ["B101 Commit", "validator 정족수가 제안의 순서를 확정", "각 노드의 Engine head·이벤트 적용"],
  ["FCU 성공", "로컬 head·safe·finalized가 EP101을 가리킴", "모든 이벤트 processor의 성공"],
  ["Event branch Write", "해당 로그의 앱 상태를 합침", "다른 이벤트·외부 체인의 효과"],
] as const;

export function OctaneEvidenceBoundaryViz() {
  return (
    <figure data-viz="octane-evidence-boundary" className="not-prose my-8 border-y border-border py-5">
      <figcaption>
        <p className="text-xs font-bold text-primary">확인 신호마다 알려 주는 상태가 다르다</p>
        <p className="mt-1 max-w-3xl text-sm leading-6 text-muted-foreground">앞 단계의 성공을 다음 단계의 성공으로 넓혀 읽지 않고, 실제로 확인한 상태와 아직 남은 상태를 나눈다.</p>
      </figcaption>
      <div data-viz-canvas className="mt-5 grid gap-px bg-border p-px">
        <div className="hidden grid-cols-[11rem_minmax(0,1fr)_minmax(0,1fr)] gap-px bg-border text-[10px] font-black text-muted-foreground sm:grid">
          <span className="bg-background p-3">확인 신호</span><span className="bg-background p-3">확인한 상태</span><span className="bg-background p-3">확인하지 못한 상태</span>
        </div>
        {EVIDENCE_ROWS.map(([evidence, proves, limit]) => (
          <div key={evidence} className="grid gap-px bg-border sm:grid-cols-[11rem_minmax(0,1fr)_minmax(0,1fr)]">
            <strong className="bg-background p-3 text-[10px] leading-5 text-primary sm:text-xs">{evidence}</strong>
            <span className="bg-background p-3 text-[10px] font-bold leading-5 sm:text-xs">{proves}</span>
            <span className="bg-background p-3 text-[10px] leading-5 text-muted-foreground sm:text-xs">{limit}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}
