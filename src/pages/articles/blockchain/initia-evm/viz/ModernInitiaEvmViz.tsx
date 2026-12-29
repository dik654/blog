import { useEffect, useRef } from "react";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "기준 상태",
  "RPC 접수",
  "봉투 변환",
  "Ante",
  "EVM 진입",
  "요청 예약",
  "Snapshot 합치기",
  "Cosmos 실행",
  "Block commit",
] as const;

type Lane = "rpc" | "sdk" | "evm" | "module" | "receipt";

const STATES: readonly {
  call: string;
  rpc: string;
  sdk: string;
  evm: string;
  module: string;
  receipt: string;
  changed: readonly Lane[];
}[] = [
  {
    call: "아직 요청 없음",
    rpc: "Alice가 서명한 T7 · nonce 7 · to=Cosmos precompile",
    sdk: "계정 sequence=7 · 거래용 임시 사본 없음",
    evm: "StateDB snapshot 없음 · 실행 요청 대기 목록 없음",
    module: "ufoo 잔액 · Alice 100 / Bob 0",
    receipt: "출발 상태만 확인 · 거래 해시와 블록 receipt는 아직 없음",
    changed: ["rpc", "sdk", "module"],
  },
  {
    call: "eth_sendRawTransaction(T7) → BroadcastTxSync",
    rpc: "원본 바이트 해석 · EIP-155 보호 서명 검사 · hash(T7) 반환",
    sdk: "Cosmos 거래로 바꿔 담은(encode) 뒤 전송 응답 확인",
    evm: "아직 EVM 호출 실행 전",
    module: "잔액 변화 없음",
    receipt: "hash(T7)와 broadcast code=0 · 블록 포함이나 상태 commit은 아님",
    changed: ["rpc", "sdk", "receipt"],
  },
  {
    call: "ConvertEthereumTxToCosmosTx(T7)",
    rpc: "보낸 사람·chain ID·nonce·gas·to·value·data를 읽음",
    sdk: "MsgCall{to=Cosmos precompile, input=execute_cosmos(MsgSend 10ufoo)}",
    evm: "Ethereum 서명 방식과 nonce 7을 SDK 서명에 보존",
    module: "MsgSend는 아직 실행되지 않음",
    receipt: "표현만 바뀌었고 실행·성공·commit은 확인하지 못함",
    changed: ["rpc", "sdk", "evm", "receipt"],
  },
  {
    call: "IncrementSequenceDecorator → BaseApp commitAnteCache",
    rpc: "같은 T7 그대로",
    sdk: "Alice sequence 7→8 · Ante 사본을 메시지 사본보다 먼저 블록 작업 상태에 반영",
    evm: "MsgCall 경로는 다시 올리지 않도록 flag를 읽을 준비",
    module: "Alice 100 / Bob 0",
    receipt: "뒤의 메시지가 실패해도 sequence 8은 남을 수 있음 · 아직 블록 commit 전",
    changed: ["sdk", "evm", "receipt"],
  },
  {
    call: "MsgServer.Call → handleSequenceIncremented → EVMCall",
    rpc: "컨트랙트 주소와 ABI 입력을 EVM 자료형으로 복원",
    sdk: "CALL이므로 Ante가 이미 올린 8을 유지 · flag=false",
    evm: "StateDB와 snapshot을 만들고 Cosmos precompile에 evm.Call 실행",
    module: "MsgSend 처리기는 아직 부르지 않음",
    receipt: "요청 하나에 sequence가 정확히 한 번 늘어난 후보 경로",
    changed: ["sdk", "evm", "receipt"],
  },
  {
    call: "CosmosPrecompile.execute_cosmos",
    rpc: "ABI 입력 안의 MsgSend JSON을 sdk.Msg로 해석",
    sdk: "readOnly·dispatch 허용·caller=signer·gas 조건 검사",
    evm: "Snapshot 전용 queue에 ExecuteRequest{MsgSend 10ufoo} 추가",
    module: "Bank keeper는 아직 부르지 않음 · Alice 100 / Bob 0",
    receipt: "Precompile return=true는 요청 예약 성공 · 송금 완료가 아님",
    changed: ["sdk", "evm", "receipt"],
  },
  {
    call: "EVM success → StateDB.Commit",
    rpc: "EVM 반환 바이트와 로그 생성",
    sdk: "안쪽 snapshot의 상태와 ExecuteRequest를 parent 거래 context에 합침",
    evm: "REVERT 없이 호출 종료 · 환급(refund)을 반영해 gas 사용량 계산",
    module: "MsgSend는 parent queue에 왔지만 모듈 상태는 아직 100 / 0",
    receipt: "EVM 호출 성공 · 블록 commit과 Cosmos 하위 메시지 성공은 아직 별도",
    changed: ["sdk", "evm", "receipt"],
  },
  {
    call: "dispatchMessages → bank MsgSend handler",
    rpc: "클라이언트의 추가 호출 없음",
    sdk: "하위 메시지 전용 CacheContext에서 처리기 실행 · 성공할 때만 commit()",
    evm: "필요하면 callback을 다시 EVMCall로 전달",
    module: "거래 사본의 후보 값 · Alice 90 / Bob 10",
    receipt: "Cosmos 하위 메시지 성공 · 아직 블록의 앱 상태 commit 전",
    changed: ["sdk", "evm", "module", "receipt"],
  },
  {
    call: "FinalizeBlock transaction success → CometBFT Commit",
    rpc: "eth_getTransactionReceipt에서 commit된 결과를 조회할 수 있음",
    sdk: "바깥 거래 사본이 블록 상태에 반영 · sequence=8",
    evm: "EVM 로그와 실행 status가 commit된 거래 결과에 연결",
    module: "영구 저장된 잔액 · Alice 90 / Bob 10",
    receipt: "이제야 T7의 sequence·EVM·MsgSend 결과를 같은 commit 블록에 묶어 확인",
    changed: ["rpc", "sdk", "evm", "module", "receipt"],
  },
] as const;

const NOTES = [
  "설명용 예(가정)다. Alice의 sequence는 7, ufoo 잔액은 100이고 Bob은 0이다. T7은 Cosmos precompile에 MsgSend 10ufoo를 요청한다.",
  "SendRawTransaction은 원래 Ethereum 해시를 돌려주는데, 버전을 고정한 소스를 보면 안에서 BroadcastTxSync를 쓴다. 이 응답을 블록 commit과 같은 완료 신호로 읽으면 안 된다.",
  "MiniEVM은 별도의 Ethereum 실행 프로그램에 Engine API로 payload를 넘기지 않는다. 같은 Cosmos 앱 안에서 Ethereum 거래를 MsgCall 또는 MsgCreate가 든 SDK 거래로 바꾼다.",
  "버전을 고정한 Cosmos SDK BaseApp은 성공한 Ante cache를 runMsgs보다 먼저 블록 작업 상태에 쓴다. 뒤의 EVM·MsgSend가 실패해도 sequence 증가는 남고, 블록 commit 뒤에 영구 저장된다.",
  "MsgCall은 Ante가 올린 sequence를 그대로 쓰고 flag를 내린다. CREATE 경로에는 EVM 자체의 nonce 증가와 겹치지 않도록 다른 보정이 들어간다.",
  "execute_cosmos precompile은 Cosmos keeper를 곧바로 부르지 않는다. Snapshot 전용 queue에 요청을 넣어 두어 EVM REVERT가 요청까지 함께 버릴 수 있게 한다.",
  "StateDB Commit은 성공한 중첩 snapshot을 지금의 Cosmos 거래 context에 합친다. 이 단계도 블록 데이터베이스의 최종 commit과는 다르다.",
  "Queue의 MsgSend는 별도 CacheContext에서 실행된다. 성공한 사본만 parent 거래에 합치며, allowFailure와 callback 옵션에 따라 실패를 전달하는 방식이 달라진다.",
  "해시 반환, EVM 반환, 하위 메시지 commit만으로는 최종 완료라고 할 수 없다. 같은 블록 commit에서 sequence 8, Alice 90, Bob 10과 receipt를 함께 확인해야 한다.",
] as const;

const laneClass = (active: boolean) =>
  `grid min-w-0 grid-cols-[5.4rem_minmax(0,1fr)] gap-px border bg-border sm:grid-cols-[8rem_minmax(0,1fr)] ${active ? "border-l-4 border-primary" : "border-border"}`;

function StateLane({ label, value, active }: { label: string; value: string; active: boolean }) {
  return (
    <div className={laneClass(active)}>
      <div className={`bg-background p-2 text-[8px] font-black sm:p-3 sm:text-[10px] ${active ? "text-primary" : "text-muted-foreground"}`}>{label}</div>
      <strong className="min-w-0 break-keep bg-background p-2 text-[9px] leading-5 sm:p-3 sm:text-xs sm:leading-6">{value}</strong>
    </div>
  );
}

export function MiniEvmTransactionViz() {
  const scenes = useAnimatedScenes(SCENES.length, 7600, { loop: false });
  const tabsRef = useRef<HTMLDivElement>(null);
  const state = STATES[scenes.active];
  const active = (lane: Lane) => state.changed.includes(lane);

  useEffect(() => {
    const scroller = tabsRef.current;
    if (!scroller) return;
    const keepSelectedVisible = () => {
      const selected = scroller.querySelector<HTMLElement>('button[aria-pressed="true"]');
      if (!selected) return;
      const left = selected.getBoundingClientRect().left - scroller.getBoundingClientRect().left + scroller.scrollLeft;
      scroller.scrollTo({ left: left - (scroller.clientWidth - selected.offsetWidth) / 2, behavior: "auto" });
    };
    keepSelectedVisible();
    const onResize = () => window.requestAnimationFrame(keepSelectedVisible);
    const observer = new ResizeObserver(keepSelectedVisible);
    observer.observe(scroller);
    window.addEventListener("resize", onResize);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [scenes.active]);

  return (
    <VizFrame
      eyebrow="MiniEVM · transaction T7 한 건"
      title="Ethereum 해시 반환부터 Cosmos 블록 commit까지, 아홉 장면"
      description="JSON-RPC, SDK 거래, EVM snapshot, Cosmos 모듈 상태가 각각 언제 바뀌는지 같은 요청으로 따라간다."
      note="수치와 주소는 설명용 예(가정)이며, 처리 순서는 MiniEVM v1.2.19 commit 27e60c5의 tx.go·txutils.go·sequence.go·context.go·snapshot.go에 맞췄다."
      canvasClassName="p-1.5 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-minievm-scene={scenes.active}
        tabIndex={0}
        role="group"
        aria-label="MiniEVM 거래 T7의 RPC 접수부터 블록 commit까지 아홉 장면으로 추적"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div data-viz-scene-stage>
          <div ref={tabsRef} className="overflow-x-auto">
            <div className="grid grid-cols-9 gap-px bg-border p-px" style={{ width: "max(100%, 756px)" }}>
              {SCENES.map((label, index) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={index === scenes.active}
                  onClick={() => scenes.setActive(index)}
                  className={`min-h-11 min-w-0 bg-background px-1 py-1 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${index === scenes.active ? "text-primary" : index < scenes.active ? "text-foreground" : "text-muted-foreground"}`}
                >
                  <span className="block font-mono text-[8px] font-black">{String(index + 1).padStart(2, "0")}</span>
                  <strong className="mt-1 block break-keep text-[8px] leading-3">{label}</strong>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 border-y border-border py-3 sm:py-4">
            <div className="grid gap-1.5">
              <StateLane label="CLIENT · RPC" value={state.rpc} active={active("rpc")} />
              <StateLane label="COSMOS TX" value={state.sdk} active={active("sdk")} />
              <StateLane label="EVM · STATEDB" value={state.evm} active={active("evm")} />
              <StateLane label="COSMOS MODULE" value={state.module} active={active("module")} />
            </div>
            <div className="mt-2 grid grid-cols-[5.4rem_minmax(0,1fr)] gap-px bg-border p-px sm:grid-cols-[8rem_minmax(0,1fr)]">
              <div className="bg-background p-2 text-[8px] font-bold text-muted-foreground sm:p-3 sm:text-[10px]">현재 호출</div>
              <div className="min-w-0 break-keep bg-background p-2 text-[9px] font-bold leading-5 sm:p-3 sm:text-xs">{state.call}</div>
            </div>
            <div className={`mt-2 border-l-2 p-2.5 ${active("receipt") ? "border-primary bg-primary/10" : "border-border bg-background"}`}>
              <span className="text-[8px] font-black text-muted-foreground sm:text-[9px]">현재 확인한 사실</span>
              <p className="mt-1 break-keep text-[9px] font-bold leading-5 sm:text-xs sm:leading-6">{state.receipt}</p>
            </div>
            <p data-scene-note className="mt-3 min-h-[5.5rem] border-l-2 border-primary/50 pl-3 text-[9px] leading-5 text-muted-foreground sm:min-h-[6.5rem] sm:text-sm sm:leading-6">{NOTES[scenes.active]}</p>
          </div>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} controlLabels={SCENES} playLabel="MiniEVM 거래 단계 재생" compact />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}

const RECEIPTS = [
  ["hash(T7)", "원본 거래 해석과 전송 응답 반환", "대기열(mempool) 잔류·블록 포함·EVM 성공"],
  ["BroadcastTxSync code=0", "CheckTx 경로가 오류 없이 응답", "FinalizeBlock 실행·영구 저장된 상태"],
  ["EVM return success", "호출 단계와 StateDB snapshot이 성공", "대기 목록의 Cosmos 메시지와 바깥 거래 commit"],
  ["Submessage commit", "MsgSend 임시 사본이 parent 거래에 합쳐짐", "CometBFT 블록 commit"],
  ["Committed receipt", "Sequence 8과 잔액 90/10이 같은 블록 상태에 반영", "이후의 재구성(reorg)·외부 시스템에 미치는 효과"],
] as const;

export function MiniEvmReceiptBoundaryViz() {
  return (
    <figure data-viz="minievm-receipt-boundary" className="not-prose my-8 border-y border-border py-5">
      <figcaption>
        <p className="text-xs font-bold text-primary">완료 신호마다 확인하는 범위가 다르다</p>
        <p className="mt-1 max-w-3xl text-sm leading-6 text-muted-foreground">앞 단계의 성공을 블록 commit으로 넓혀 읽지 않고, 실제로 확인한 상태와 아직 남은 상태를 나눈다.</p>
      </figcaption>
      <div data-viz-canvas className="mt-5 grid gap-px bg-border p-px">
        <div className="hidden grid-cols-[11rem_minmax(0,1fr)_minmax(0,1fr)] gap-px bg-border text-[10px] font-black text-muted-foreground sm:grid">
          <span className="bg-background p-3">완료 신호</span><span className="bg-background p-3">확인한 상태</span><span className="bg-background p-3">아직 모르는 상태</span>
        </div>
        {RECEIPTS.map(([receipt, proves, limit]) => (
          <div key={receipt} className="grid gap-px bg-border sm:grid-cols-[11rem_minmax(0,1fr)_minmax(0,1fr)]">
            <strong className="bg-background p-3 text-[10px] leading-5 text-primary sm:text-xs">{receipt}</strong>
            <span className="bg-background p-3 text-xs leading-5">{proves}</span>
            <span className="bg-background p-3 text-xs leading-5 text-muted-foreground">{limit}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}

const FAILURE_ROWS = [
  ["ABI·signer 검사 실패", "Precompile snapshot 되돌림", "Sequence 8 · 잔액 100/0", "T7 실패 · nonce 소비"],
  ["EVM REVERT", "StateDB snapshot과 안쪽 queue 폐기", "Sequence 8 · 잔액 100/0", "T7 실패 · nonce 소비"],
  ["MsgSend 실패 · allowFailure=false", "하위 메시지 사본 미반영 · 오류 전달", "Sequence 8 · 잔액 100/0", "바깥 거래 실패"],
  ["MsgSend 실패 · allowFailure=true", "하위 메시지 사본 미반영 · 선택적 callback", "Sequence 8 · 잔액 100/0", "바깥 거래 계속 가능"],
  ["모든 단계 성공", "Snapshot→parent→하위 메시지→블록 commit", "Sequence 8 · 잔액 90/10", "Commit된 receipt"],
] as const;

export function MiniEvmFailureViz() {
  return (
    <figure data-viz="minievm-failure-boundary" className="not-prose my-8 border-y border-border py-5">
      <figcaption>
        <p className="text-xs font-bold text-primary">실패한 위치마다 되돌아가는 사본이 다르다</p>
        <p className="mt-1 max-w-3xl text-sm leading-6 text-muted-foreground">Ante를 통과했다면 메시지 사본이 실패해도 sequence 8은 남을 수 있다. Queue, 잔액, 바깥 거래의 결과는 따로 확인한다.</p>
      </figcaption>
      <div data-viz-canvas className="mt-5 grid gap-px bg-border p-px">
        {FAILURE_ROWS.map(([failure, boundary, state, receipt], index) => (
          <section key={failure} className="grid gap-px bg-border lg:grid-cols-[2.5rem_12rem_minmax(0,1.2fr)_minmax(0,1fr)_10rem]">
            <span className="bg-background p-3 font-mono text-[10px] font-black text-primary">{String(index + 1).padStart(2, "0")}</span>
            <strong className="bg-background p-3 text-xs leading-5">{failure}</strong>
            <span className="bg-background p-3 text-xs leading-5 text-muted-foreground">{boundary}</span>
            <span className="bg-background p-3 text-xs leading-5">{state}</span>
            <span className="bg-background p-3 text-xs font-bold leading-5">{receipt}</span>
          </section>
        ))}
      </div>
    </figure>
  );
}
