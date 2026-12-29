import { useEffect, useRef } from "react";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "채널 등록",
  "연결 인증",
  "Envelope 생성",
  "로컬 큐 수용",
  "Packet 선택",
  "Message 재조립",
  "Reactor 전달",
  "CheckTx 판정",
  "재전파·실패",
] as const;

type StateKey = "link" | "queue" | "wire" | "dispatch" | "mempool";

const STATES: readonly {
  method: string;
  owner: string;
  input: string;
  link: string;
  queue: string;
  wire: string;
  dispatch: string;
  mempool: string;
  receipt: string;
  changed: readonly StateKey[];
}[] = [
  {
    method: "AddReactor",
    owner: "Switch",
    input: "mempool Reactor · channel 0x30",
    link: "연결 전",
    queue: "0x30 · priority 5",
    wire: "없음",
    dispatch: "0x30 → mempool",
    mempool: "변화 없음",
    receipt: "같은 채널 번호를 맡는 Reactor는 하나다.",
    changed: ["queue", "dispatch"],
  },
  {
    method: "upgrade · handshake",
    owner: "MultiplexTransport",
    input: "TCP connection · remote public key · NodeInfo",
    link: "peer ID 인증 · 0x30 지원",
    queue: "비어 있음",
    wire: "SecretConnection 준비",
    dispatch: "0x30 → mempool",
    mempool: "변화 없음",
    receipt: "연결 상대와 지원하는 채널을 확인했다. 아직 거래는 건네지 않았다.",
    changed: ["link", "wire"],
  },
  {
    method: "Peer.Send",
    owner: "보내는 peer",
    input: "alice→bob 10 · Envelope{0x30, Txs}",
    link: "peer 실행 중",
    queue: "protobuf marshal 전",
    wire: "전송 전",
    dispatch: "0x30 owner 확인",
    mempool: "보낸 node에만 존재",
    receipt: "연결이 작동하고 상대가 0x30을 지원해야 거래를 바이트로 바꿔 대기열에 넣어 본다.",
    changed: ["link", "dispatch"],
  },
  {
    method: "MConnection.Send",
    owner: "Channel 0x30 queue",
    input: "protobuf bytes",
    link: "연결 유지",
    queue: "1 message 수용",
    wire: "아직 미전송",
    dispatch: "깨우기 signal",
    mempool: "remote 미판정",
    receipt: "Send=true가 확인해 주는 것은 이쪽 대기열이 바이트를 받았다는 사실까지다.",
    changed: ["queue"],
  },
  {
    method: "selectChannelToGossipOn",
    owner: "sendRoutine",
    input: "recentlySent / priority",
    link: "연결 유지",
    queue: "0x30 message 분할 중",
    wire: "Packet 1 · EOF=false",
    dispatch: "아직 remote 미도착",
    mempool: "remote 미판정",
    receipt: "최근 전송량을 우선순위로 나눈 값이 가장 작은 채널에서 한도 안에 드는 조각을 보낸다.",
    changed: ["queue", "wire"],
  },
  {
    method: "recvPacketMsg",
    owner: "remote recvRoutine",
    input: "Packet 1 … Packet n · EOF=true",
    link: "연결 유지",
    queue: "sender queue 감소",
    wire: "message bytes 완성",
    dispatch: "decode 전",
    mempool: "remote 미판정",
    receipt: "EOF까지 모으면 메시지 하나가 완성된다. 거래가 유효한지는 아직 모른다.",
    changed: ["queue", "wire"],
  },
  {
    method: "onReceive",
    owner: "peer · 같은 recvRoutine",
    input: "FilterMsgBytes → Unmarshal → Unwrap",
    link: "peer source 보존",
    queue: "다음 packet 대기",
    wire: "0x30 Txs decode",
    dispatch: "mempool.Receive 호출",
    mempool: "판정 직전",
    receipt: "원본 바이트 검사를 거쳐 메시지를 풀고 나면 담당자가 Envelope를 받는다.",
    changed: ["wire", "dispatch"],
  },
  {
    method: "mempool.CheckTx",
    owner: "Mempool Reactor",
    input: "transaction bytes · SenderID",
    link: "peer 연결 유지",
    queue: "remote channel 비어 있음",
    wire: "수신 완료",
    dispatch: "Reactor 처리 완료",
    mempool: "CheckTx 통과 시 수용",
    receipt: "여기서 처음 거래 접수를 판단한다. 블록에 싣고 합의로 확정하는 일은 아직 남았다.",
    changed: ["dispatch", "mempool"],
  },
  {
    method: "broadcastTxRoutine · stopForError",
    owner: "caller와 connection",
    input: "수용 transaction 또는 queue/filter/decode 오류",
    link: "정상은 gossip · framing 오류는 disconnect",
    queue: "full이면 Send=false",
    wire: "다음 peer로 재전파 가능",
    dispatch: "invalid CheckTx는 기록 후 종료",
    mempool: "수용 또는 거절",
    receipt: "대기열에 자리가 없을 때, 통신 규칙을 어겼을 때, 거래가 잘못됐을 때 멈추는 곳이 다르다.",
    changed: ["link", "queue", "wire", "dispatch", "mempool"],
  },
] as const;

const NOTES = [
  "Switch는 Mempool Reactor의 ChannelDescriptor를 읽어 0x30에 담당자 한 곳과 protobuf 형식을 등록한다. 다른 Reactor가 같은 번호를 쓰려 하면 시작 단계에서 panic이 발생한다.",
  "TCP 연결 위에서 SecretConnection으로 상대의 공개 키를 확인하고 NodeInfo를 주고받는다. 상대가 알린 ID와 인증한 ID가 다르면 연결을 거부한다.",
  "송신 측은 거래를 Txs 메시지에 담아 0x30 채널에 싣는다. Peer.Send는 연결 상태와 상대가 지원하는 채널을 확인하고 나서 메시지를 protobuf 바이트로 바꾼다.",
  "대기열에 자리가 없으면 MConnection.Send는 제한 시간까지 기다리고 TrySend는 바로 false를 반환한다. 두 함수 모두 true를 반환해도 상대가 받았는지는 알 수 없다.",
  "sendRoutine은 보낼 자료가 있는 채널 중 recentlySent/priority가 가장 작은 곳을 고른다. 큰 메시지는 여러 PacketMsg로 쪼개고 마지막 조각에만 EOF=true를 붙인다.",
  "수신 측의 recvRoutine은 같은 채널로 들어온 조각을 이어 붙인다. 크기가 RecvMessageCapacity를 넘거나 알 수 없는 채널이면 연결 오류로 중지한다.",
  "다 모은 바이트를 검사하고 protobuf 형식을 풀어 겉봉을 벗긴다. 같은 recvRoutine이 Reactor.Receive를 호출한다. Reactor가 늦게 끝나면 그 상대에게서 다음 패킷을 읽는 일도 미뤄진다.",
  "Mempool Reactor는 노드가 동기화 중인지, Txs가 비었는지 확인한다. 보낸 상대의 정보를 붙여 거래별로 CheckTx를 부른다. 성공해도 이 노드의 대기열에 접수된 단계다.",
  "접수한 거래는 보낸 노드를 뺀 다른 노드들에 알린다. 대기열이 차면 호출자가 재시도를 결정한다. 크기 초과, 모르는 채널, 해독 오류는 연결을 끊는다. CheckTx가 거래를 거절해도 통신 오류로 처리하지 않는다.",
] as const;

function StateCell({ label, value, active }: { label: string; value: string; active: boolean }) {
  return (
    <div className={`min-w-0 border p-2.5 ${active ? "border-primary bg-primary/10" : "border-border bg-background"}`}>
      <span className="block text-[9px] font-black text-muted-foreground">{label}</span>
      <strong className="mt-1 block break-keep text-[10px] leading-5 sm:text-xs">{value}</strong>
    </div>
  );
}

export default function P2PTransactionTraceViz() {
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
      eyebrow="CometBFT v0.40.0 · 한 transaction의 P2P 경로"
      title="앨리스가 밥에게 10을 보냈다. 상대는 언제 CheckTx를 부를까?"
      description="alice→bob 10을 보내면 연결, 대기열, 패킷 전송, 담당자 호출, 거래 접수에서 각각 무슨 기록이 남을까?"
      note="함수 호출과 오류 처리 순서는 v0.40.0의 소스 커밋 0880b4d3을 따른다."
      canvasClassName="p-1.5 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-cometbft-p2p-scene={scenes.active}
        tabIndex={0}
        role="group"
        aria-label="alice에서 bob으로 보내는 transaction의 P2P 경로를 아홉 장면으로 추적"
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
              <section className="border border-border bg-background p-2.5 sm:p-3" aria-label="연결과 전송 상태">
                <span className="text-[9px] font-black text-muted-foreground">CONNECTION</span>
                <div className="mt-2 grid gap-1.5">
                  <StateCell label="PEER LINK" value={state.link} active={active("link")} />
                  <StateCell label="CHANNEL QUEUE" value={state.queue} active={active("queue")} />
                  <StateCell label="WIRE · RECEIVE" value={state.wire} active={active("wire")} />
                </div>
              </section>

              <section className="border border-border bg-background p-2.5 sm:p-3" aria-label="프로토콜과 mempool 상태">
                <span className="text-[9px] font-black text-muted-foreground">PROTOCOL</span>
                <div className="mt-2 grid gap-1.5">
                  <StateCell label="DISPATCH" value={state.dispatch} active={active("dispatch")} />
                  <StateCell label="MEMPOOL" value={state.mempool} active={active("mempool")} />
                  <StateCell label="현재 OWNER" value={`${state.method} · ${state.owner}`} active />
                </div>
              </section>
            </div>

            <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-px bg-border p-px sm:grid-cols-[8.5rem_minmax(0,1fr)]">
              <div className="bg-background p-3 text-[9px] font-bold text-muted-foreground">남은 사실</div>
              <div className="min-w-0 bg-background p-3 text-[10px] font-bold leading-5 sm:text-xs">{state.receipt}</div>
            </div>

            <p data-scene-note className="mt-3 min-h-[6rem] border-l-2 border-primary/50 pl-3 text-[10px] leading-5 text-muted-foreground sm:min-h-[7rem] sm:text-sm sm:leading-6">
              {NOTES[scenes.active]}
            </p>
          </div>
        </div>

        <AnimatedSceneControls {...scenes} labels={SCENES} controlLabels={SCENES} playLabel="P2P 전달 경로 재생" compact />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
