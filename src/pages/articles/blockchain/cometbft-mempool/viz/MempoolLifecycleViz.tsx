import { useEffect, useRef } from "react";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "두 요청 도착",
  "1차 gate",
  "Cache 선점",
  "CheckTx 응답",
  "Callback 경쟁",
  "Proposal 후보",
  "B41 Commit",
  "Update 제거",
  "Recheck 정리",
] as const;

type StateKey = "app" | "cache" | "pool" | "proposal";

const STATES: readonly {
  method: string;
  owner: string;
  input: string;
  app: string;
  cache: string;
  pool: string;
  proposal: string;
  receipt: string;
  changed: readonly StateKey[];
}[] = [
  {
    method: "CheckTx",
    owner: "RPC · P2P caller",
    input: "h40 · pool 900/1000B · T1 80B · T2 80B",
    app: "X40",
    cache: "T1·T2 없음",
    pool: "기존 900B",
    proposal: "기존 후보만",
    receipt: "두 요청이 같은 node에 도착했지만 아직 cache에도 pool에도 들어가지 않았다.",
    changed: [],
  },
  {
    method: "isFull · preCheck",
    owner: "CListMempool",
    input: "각 요청이 900+80≤1000을 관찰",
    app: "X40",
    cache: "T1·T2 없음",
    pool: "기존 900B",
    proposal: "변화 없음",
    receipt: "거래 수·pool bytes·한 건의 크기·preCheck를 통과했지만, application이 유효하다고 볼지는 아직 모른다.",
    changed: ["pool"],
  },
  {
    method: "cache.Push",
    owner: "TxCache",
    input: "TxKey(T1) · TxKey(T2)",
    app: "X40",
    cache: "T1·T2 선점",
    pool: "기존 900B",
    proposal: "변화 없음",
    receipt: "cache 선점은 같은 CheckTx를 되풀이하지 않으려는 표식일 뿐, active pool에 들어갔다는 뜻이 아니다.",
    changed: ["cache"],
  },
  {
    method: "CheckTxAsync",
    owner: "ABCI application",
    input: "T1 OK · T2 OK · GasWanted 반환",
    app: "X40 기준 판정",
    cache: "T1·T2 있음",
    pool: "Callback 전 900B",
    proposal: "아직 후보 아님",
    receipt: "application이 두 건 모두 OK라고 답해도, callback이 pool에 넣기 전까지는 제안 후보가 아니다.",
    changed: ["app"],
  },
  {
    method: "resCbFirstTime · addTx",
    owner: "서로 다른 callback",
    input: "둘 다 900+80≤1000을 본 뒤 addTx",
    app: "X40",
    cache: "T1·T2 있음",
    pool: "T1·T2 · 1060B",
    proposal: "둘 다 local 후보",
    receipt: "두 번째 용량 검사도 삽입과 원자적으로 묶이지 않아, pool이 설정 한도보다 커질 수 있다.",
    changed: ["pool", "proposal"],
  },
  {
    method: "ReapMaxBytesMaxGas",
    owner: "Proposer 쪽 mempool",
    input: "List 순서 · encoded bytes · GasWanted",
    app: "X40",
    cache: "T1·T2 있음",
    pool: "T1 앞 · T2 뒤",
    proposal: "T1 선택 · T2 잔류",
    receipt: "reap은 내 node의 목록을 읽어 낼 뿐, 다른 node의 순서나 블록 포함을 확정하지 않는다.",
    changed: ["proposal"],
  },
  {
    method: "Commit",
    owner: "BlockExecutor · application",
    input: "B41에 T1과 Carol 잔액을 쓰는 다른 tx 포함",
    app: "X41 영속화",
    cache: "아직 T1·T2 있음",
    pool: "Update 전 T1·T2",
    proposal: "B41 결정",
    receipt: "mempool을 잠그고 대기 중인 CheckTx를 모두 끝낸 뒤 application이 X41을 Commit한다.",
    changed: ["app", "proposal"],
  },
  {
    method: "Update(41)",
    owner: "CListMempool",
    input: "B41 tx와 TxResults · 새 pre/postCheck",
    app: "X41",
    cache: "T1 유지 · T2 유지",
    pool: "T1 제거 · T2 잔류",
    proposal: "새 height signal 재설정",
    receipt: "Commit된 T1은 pool에서 빠지지만, valid였던 key는 cache에 남아 곧바로 다시 들어오는 것을 막는다.",
    changed: ["cache", "pool", "proposal"],
  },
  {
    method: "CheckTxType_Recheck",
    owner: "Recheck cursor",
    input: "남은 T2를 X41에서 다시 판정 · invalid",
    app: "X41 기준 거절",
    cache: "설정에 따라 T2 제거",
    pool: "T2 제거",
    proposal: "새 후보 없음",
    receipt: "recheck는 Commit으로 조건이 바뀐 잔류 거래를 지운다. timeout은 남은 거래가 모두 valid라는 증명이 아니다.",
    changed: ["app", "cache", "pool", "proposal"],
  },
] as const;

const NOTES = [
  "Node N의 현재 높이는 40이고 active pool의 raw bytes는 900이다. T1은 alice→bob 10, T2는 carol→dave 5이며 둘 다 80 bytes라고 두자.",
  "CheckTx는 update read lock을 잡은 채 현재 거래 수와 bytes, 한 건의 크기, preCheck, application 연결을 차례로 확인한다. 거래 내용이 유효한지는 이 검사로 정해지지 않는다.",
  "TxCache.Push가 false를 돌려주면 이미 본 bytes라서 application에 다시 보내지 않는다. cache에 있다는 것과 지금 CList(pool의 연결 목록)에 있다는 것은 다른 사실이다.",
  "처음 보는 거래는 CheckTxAsync로 application에 보낸다. 요청마다 붙은 callback이 보낸 쪽 정보를 적고 첫 접수를 처리한다.",
  "resCbFirstTime은 Code와 postCheck를 본 뒤 isFull을 다시 호출한다. 그런데 isFull과 addTx를 한 mutex(한 번에 하나만 들어가는 잠금)로 묶지 않아, 동시에 도는 callback이 같은 900을 읽을 수 있다.",
  "reap은 목록 앞에서부터 protobuf encoded size와 GasWanted를 더해 간다. 한도를 넘기는 마지막 거래는 반환 slice에서 뺀다.",
  "BlockExecutor는 mempool을 잠그고 대기 중인 CheckTx를 비운 뒤 Commit한다. Update는 별도 goroutine에서 돌지만 잠금은 Update가 끝날 때까지 풀리지 않는다.",
  "Update는 블록에 담긴 T1을 내 pool에서 지우고, valid였던 key는 cache에 남긴다. 높이마다 한 번 울리는 TxsAvailable 표식도 다시 시작한다.",
  "남아 있던 T2는 CheckTxType_Recheck 유형으로 X41에서 다시 검사한다. 블록의 다른 거래가 Carol의 잔액을 썼다면 T2는 이제 invalid라서 pool에서 빠진다.",
] as const;

function StateCell({ label, value, active }: { label: string; value: string; active: boolean }) {
  return (
    <div className={`min-w-0 border p-2.5 ${active ? "border-primary bg-primary/10" : "border-border bg-background"}`}>
      <span className="block text-[9px] font-black text-muted-foreground">{label}</span>
      <strong className="mt-1 block break-keep text-[10px] leading-5 sm:text-xs">{value}</strong>
    </div>
  );
}

export default function MempoolLifecycleViz() {
  const scenes = useAnimatedScenes(SCENES.length, 7000, { loop: false });
  const tabsRef = useRef<HTMLDivElement>(null);
  const state = STATES[scenes.active];
  const active = (key: StateKey) => state.changed.includes(key);

  useEffect(() => {
    const scroller = tabsRef.current;
    const selected = scroller?.querySelector<HTMLElement>('button[aria-pressed="true"]');
    if (!scroller || !selected) return;
    const left = selected.getBoundingClientRect().left - scroller.getBoundingClientRect().left + scroller.scrollLeft;
    scroller.scrollTo({ left: left - (scroller.clientWidth - selected.offsetWidth) / 2, behavior: "auto" });
  }, [scenes.active]);

  return (
    <VizFrame
      eyebrow="CometBFT v0.40.0 · local mempool 한 세대"
      title="거래 두 건이 접수부터 Commit 뒤 재검사까지 거치는 상태"
      description="cache, active pool, 제안용 사본, application 상태를 따로 보여 준다."
      note="호출 순서와 동시 실행의 경계는 content commit 0880b4d3의 CListMempool·BlockExecutor 구현에 맞췄다."
      canvasClassName="p-1.5 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-cometbft-mempool-scene={scenes.active}
        tabIndex={0}
        role="group"
        aria-label="거래 두 건을 접수부터 Commit 뒤 재검사까지 아홉 장면으로 추적"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div data-viz-scene-stage>
          <div ref={tabsRef} className="overflow-x-auto">
            <div className="grid grid-cols-9 gap-px bg-border p-px" style={{ width: "max(100%, 720px)" }}>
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

          <div className="mt-3 min-h-[31rem] border-y border-border py-3 sm:min-h-[32rem] sm:py-4">
            <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-px bg-border p-px sm:grid-cols-[8.5rem_minmax(0,1fr)]">
              <div className="bg-background p-3 text-[9px] font-bold text-muted-foreground">이번 입력</div>
              <div className="min-w-0 bg-background p-3 font-mono text-[10px] font-bold leading-5 text-primary sm:text-xs">{state.input}</div>
            </div>

            <div className="my-3 grid grid-cols-2 gap-2 sm:gap-3">
              <section className="border border-border bg-background p-2.5 sm:p-3" aria-label="application과 cache 상태">
                <span className="text-[9px] font-black text-muted-foreground">VALIDATION</span>
                <div className="mt-2 grid gap-1.5">
                  <StateCell label="APPLICATION" value={state.app} active={active("app")} />
                  <StateCell label="SEEN CACHE" value={state.cache} active={active("cache")} />
                </div>
              </section>

              <section className="border border-border bg-background p-2.5 sm:p-3" aria-label="pool과 proposal 상태">
                <span className="text-[9px] font-black text-muted-foreground">CANDIDATES</span>
                <div className="mt-2 grid gap-1.5">
                  <StateCell label="ACTIVE POOL" value={state.pool} active={active("pool")} />
                  <StateCell label="PROPOSAL VIEW" value={state.proposal} active={active("proposal")} />
                </div>
              </section>
            </div>

            <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-px bg-border p-px sm:grid-cols-[8.5rem_minmax(0,1fr)]">
              <div className="bg-background p-3 text-[9px] font-bold text-muted-foreground">현재 owner</div>
              <div className="min-w-0 bg-background p-3 text-[10px] font-bold leading-5 sm:text-xs">{state.method} · {state.owner}</div>
            </div>
            <div className="mt-px grid grid-cols-[5.5rem_minmax(0,1fr)] gap-px bg-border p-px sm:grid-cols-[8.5rem_minmax(0,1fr)]">
              <div className="bg-background p-3 text-[9px] font-bold text-muted-foreground">남은 사실</div>
              <div className="min-w-0 bg-background p-3 text-[10px] font-bold leading-5 sm:text-xs">{state.receipt}</div>
            </div>

            <p data-scene-note className="mt-3 min-h-[5rem] border-l-2 border-primary/50 pl-3 text-[10px] leading-5 text-muted-foreground sm:min-h-[6rem] sm:text-sm sm:leading-6">
              {NOTES[scenes.active]}
            </p>
          </div>
        </div>

        <AnimatedSceneControls {...scenes} labels={SCENES} controlLabels={SCENES} playLabel="Mempool 상태 전이 재생" compact />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
