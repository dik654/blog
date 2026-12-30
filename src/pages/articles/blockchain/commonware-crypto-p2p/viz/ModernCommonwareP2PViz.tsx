import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";

const FLOW_SCENES = [
  "채널 등록",
  "상대 확인",
  "Syn 검증",
  "연결 준비",
  "로컬 접수",
  "중계 전송",
  "Bob의 확인",
  "프로그램 수신",
] as const;

const FLOW_SHORT_LABELS = ["등록", "상대", "Syn", "연결", "접수", "전송", "검사", "수신"] as const;

const FLOW_NOTES = [
  "두 프로그램이 7번 채널을 등록한다. Bob의 수신함 크기는 허용한 상대 수와 상대별 순간 허용량을 곱해 정한다. 아직 연결도 m7도 없다.",
  "Alice가 고정 공개 키를 보낸다. 연결을 받는 Bob은 허용된 상대인지 확인한 뒤에야 다음 메시지를 읽는다. 이때는 아직 m7을 받지 않았다.",
  "Alice가 보낸 Syn에는 시각과 임시 공개 키, 연결 기록에 붙인 서명이 있다. Bob은 양쪽이 쓰는 이름과 역할, 신원, 시각 범위를 확인하고 서명을 검증한다.",
  "Bob의 SynAck와 Alice의 Ack에서 확인값까지 맞으면 양방향으로 ChaCha20-Poly1305를 쓸 준비가 끝난다. Alice에서 Bob으로 가는 방향과 반대 방향은 각각 별도의 키와 카운터를 쓴다.",
  "Alice가 7번 채널로 m7을 보낸다. 전송 한도를 확인하고 라우터 대기열에 넣었다. 여기까지는 Alice 노드의 접수 기록이다.",
  "라우터가 Bob과 연결된 중계 경로를 찾아 우선순위에 맞는 대기열에 m7을 넣는다. 상대와 연결이 끊겼거나 중계 대기열이 다 찼더라도 이 결과는 처음 요청한 쪽에 수신 확인으로 돌아가지 않는다.",
  "Bob이 암호화된 프레임을 열어 등록한 채널인지 확인한다. Alice에게 적용할 수신 한도를 다 썼다면 다음 허용 시각까지 기다린다. 수신함에 넣을 때는 빈자리를 기다리지 않는다.",
  "Bob의 수신 함수가 Alice의 공개 키와 원문 m7을 돌려준다. 이제 Bob의 프로그램이 받았다. 디스크 저장, 업무 승인과 Alice에게 수신을 알리는 일은 프로그램의 몫이다.",
] as const;

const ACTORS = [
  ["Alice의 앱", "7번 채널로 전송"],
  ["Alice의 라우터", "한도 확인과 접수"],
  ["암호화된 연결", "중계와 전송"],
  ["Bob의 노드", "채널과 한도 확인"],
  ["7번 수신함", "용량이 정해진 대기열"],
  ["Bob의 앱", "공개 키와 원문 수신"],
] as const;

const ACTIVE: readonly (readonly number[])[] = [
  [0, 4, 5],
  [0, 2, 3],
  [0, 2, 3],
  [0, 2, 3],
  [0, 1],
  [1, 2, 3],
  [3, 4],
  [4, 5],
];

const TOKEN_AT = [-1, -1, -1, -1, 1, 2, 3, 5] as const;

const STATE = [
  ["연결", "없음", "m7", "없음", "Bob 수신", "없음"],
  ["상대", "허용 여부", "연결", "준비 중", "m7", "없음"],
  ["Syn", "서명 확인", "시각", "범위 안", "연결", "준비 중"],
  ["확인값", "일치", "양방향", "준비 완료", "m7", "아직 없음"],
  ["Alice 쪽", "접수", "m7 위치", "대기열", "Bob 수신", "미확인"],
  ["중계", "Bob 연결", "m7 위치", "연결 통로", "수신 응답", "없음"],
  ["7번 채널", "등록 확인", "수신 한도", "허용·대기", "m7 위치", "Bob 노드"],
  ["수신 함수", "(Alice, m7)", "Bob 수신", "확인", "저장", "별도"],
] as const;

function FlowMap({ active }: { active: number }) {
  return (
    <div aria-label="Alice의 채널 등록부터 Bob의 프로그램이 데이터를 받기까지의 경로">
      <div className="grid grid-cols-2 gap-px bg-border p-px xl:grid-cols-3">
        {ACTORS.map(([name, role], index) => {
          const isActive = ACTIVE[active].includes(index);
          const hasToken = TOKEN_AT[active] === index;
          return (
            <div key={name} className={`relative min-w-0 wrap-anywhere bg-background px-2 py-2 sm:min-h-28 sm:p-3 ${isActive ? "ring-2 ring-inset ring-primary" : "opacity-45"}`}>
              <div className="flex items-start justify-between gap-2">
                <span className={`text-xs font-bold ${isActive ? "text-primary" : "text-muted-foreground"}`}>{name}</span>
                <span className="font-mono text-[8px] text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <strong className="mt-2 block break-keep text-xs leading-5">{role}</strong>
              {hasToken && (
                <span className="mt-2 inline-flex min-h-7 items-center border border-primary bg-primary/10 px-2 font-mono text-[10px] font-black text-primary" aria-label="메시지 m7의 현재 위치">
                  m7 · 7번
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-3 grid grid-cols-3 gap-px bg-border p-px text-center text-[9px] leading-4 sm:text-xs sm:leading-5">
        {[0, 1, 2].map((index) => (
          <div key={STATE[active][index * 2]} className="min-w-0 bg-background px-2 py-3">
            <span className="block break-keep text-muted-foreground">{STATE[active][index * 2]}</span>
            <strong className="mt-1 block break-keep text-primary">{STATE[active][index * 2 + 1]}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CommonwareP2PFlowViz() {
  const scenes = useAnimatedScenes(FLOW_SCENES.length, 5200, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="메시지 한 건 · Commonware v2026.9.0"
      title="Alice의 전송 요청이 Bob의 프로그램에 닿기까지"
      description="여섯 칸에서 m7이 어느 단계에 있는지 찾는다. 7번 채널을 등록하고 상대를 확인한 뒤 메시지를 보내고 받는다."
      note="7번은 예시로 고른 채널 번호다. m7은 같은 데이터를 가리키려고 이 글에서 붙인 이름이다."
      canvasClassName="p-1.5 sm:p-5"
      documentFlow
    >
      <div id={scenes.playbackId} data-viz-live-only data-commonware-p2p-scene={active} tabIndex={0} role="group" aria-label="Commonware P2P가 메시지 한 건을 전달하는 여덟 장면" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div data-viz-scene-stage>
          <div className="min-w-0" aria-label="Commonware P2P 전달 경로의 여덟 장면">
            <div className="grid grid-cols-4 gap-px bg-border p-px sm:grid-cols-8">
              {FLOW_SCENES.map((scene, index) => (
                <button type="button" key={scene} aria-pressed={index === active} onClick={() => scenes.setActive(index)} className={`min-h-11 min-w-11 bg-background px-0.5 py-1 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary lg:min-w-0 lg:py-2 ${index === active ? "text-primary" : index < active ? "text-foreground" : "text-muted-foreground"}`}>
                  <span className="block font-mono text-[8px] font-black">{String(index + 1).padStart(2, "0")}</span>
                  <strong className="mt-1 block break-keep text-[11px] leading-4 lg:hidden">{FLOW_SHORT_LABELS[index]}</strong>
                  <strong className="mt-1 hidden break-keep text-xs leading-4 lg:block">{scene}</strong>
                </button>
              ))}
            </div>
          </div>
          <StableSceneStack
            active={active}
            className="mt-2 sm:mt-3"
            scenes={FLOW_NOTES.map((note, i) => (
              <div key={FLOW_SCENES[i]}>
                <FlowMap active={i} />
                <p
                  data-scene-note={active === i ? "" : undefined}
                  className="mt-2 border-l-2 border-primary/50 pl-2.5 text-xs leading-5 text-muted-foreground sm:mt-3 sm:pl-4 sm:text-sm sm:leading-6"
                >
                  {note}
                </p>
              </div>
            ))}
          />
        </div>
        <AnimatedSceneControls {...scenes} labels={FLOW_SCENES} controlLabels={FLOW_SHORT_LABELS} playLabel="P2P 전달 경로 재생" className="mt-0 sm:mt-4" compact />
      </div>
      <StaticSceneList labels={FLOW_SCENES} notes={FLOW_NOTES} />
    </VizFrame>
  );
}

export function CommonwareHandshakeViz() {
  const messages = [
    ["ALICE → BOB", "static public key", "Bob이 연결을 허용한 상대인지 먼저 확인한다."],
    ["ALICE → BOB", "Syn(time, epk, sig)", "Bob이 허용 시각 범위와 Alice의 서명을 확인한다."],
    ["BOB → ALICE", "SynAck(time, epk, sig, confirmation)", "Alice가 Bob의 서명과 공유 비밀값, 확인값을 검증한다."],
    ["ALICE → BOB", "Ack(confirmation)", "Bob도 같은 기록을 확인한 뒤 통신에 쓸 객체를 돌려준다."],
  ] as const;

  return (
    <VizFrame eyebrow="연결을 열 때 주고받는 네 가지 값" title="연결할 상대를 확인하고 세 메시지를 주고받는다" description="Syn, SynAck, Ack를 주고받기 전에 Alice가 고정 공개 키를 Bob에게 보낸다." note="여기서 다루는 범위는 신원과 세션 키 확인, 메시지의 기밀성과 무결성이다. 프로그램의 권한과 영구 저장 여부는 따로 확인한다." canvasClassName="p-2 sm:p-5">
      <ol className="grid gap-px bg-border p-px sm:grid-cols-2" aria-label="Commonware에서 암호화된 연결을 여는 순서">
        {messages.map(([direction, message, result], index) => (
          <li key={message} className="min-w-0 bg-background p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-primary">{String(index + 1).padStart(2, "0")} · {direction}</span>
              <span className="text-primary" aria-hidden>{direction.includes("ALICE →") ? "→" : "←"}</span>
            </div>
            <strong className="mt-2 block wrap-anywhere font-mono text-[11px] leading-5 sm:text-xs">{message}</strong>
            <p className="mt-1 break-keep text-[10px] leading-5 text-muted-foreground sm:text-xs">{result}</p>
          </li>
        ))}
      </ol>
      <div className="mt-3 grid gap-px bg-border p-px sm:grid-cols-2">
        <p className="bg-background p-3 text-xs leading-6"><strong className="block text-primary">Alice → Bob</strong>이 방향에 쓸 키와 카운터</p>
        <p className="bg-background p-3 text-xs leading-6"><strong className="block text-primary">Bob → Alice</strong>반대 방향 표시와 별도의 키, 카운터</p>
      </div>
    </VizFrame>
  );
}

export function CommonwareChannelCapacityViz() {
  return (
    <VizFrame eyebrow="공식 테스트의 수신함 용량" title="두 상대에게 두 건씩 허용하면 수신함에 네 건이 들어간다" description="채널 하나에 여러 상대의 메시지가 모인다. 채널을 등록할 때 max_peers × burst_size로 용량을 구한다." note="네 칸 중 몇 칸을 쓸 수 있는지는 프로그램이 얼마나 빨리 꺼내는지에 달려 있다. 모두 찬 상태라면 다섯 번째를 넣을 때 Rejected가 나온다." canvasClassName="p-2 sm:p-5">
      <div className="grid gap-px bg-border p-px sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-stretch" aria-label="상대 두 명과 순간 허용량 두 건에서 채널 수신함의 용량 네 건을 구하는 과정">
        <div className="min-w-0 bg-background p-3 text-center"><span className="text-xs font-bold text-primary">MAX PEERS</span><strong className="mt-2 block text-2xl">2</strong><p className="mt-1 text-[10px] text-muted-foreground">허용된 발신자 수</p></div>
        <span className="hidden items-center bg-background px-2 text-primary sm:flex" aria-hidden>×</span>
        <div className="min-w-0 bg-background p-3 text-center"><span className="text-xs font-bold text-primary">BURST SIZE</span><strong className="mt-2 block text-2xl">2</strong><p className="mt-1 text-[10px] text-muted-foreground">한 상대의 순간 허용량</p></div>
        <span className="hidden items-center bg-background px-2 text-primary sm:flex" aria-hidden>=</span>
        <div className="min-w-0 bg-background p-3 text-center ring-2 ring-inset ring-primary"><span className="text-xs font-bold text-primary">INBOX CAPACITY</span><strong className="mt-2 block text-2xl">4</strong><p className="mt-1 text-[10px] text-muted-foreground">한 채널의 수신함 용량</p></div>
      </div>
      <div className="mt-3 grid grid-cols-5 gap-px bg-border p-px text-center text-[9px] leading-4 sm:text-xs sm:leading-5" aria-label="네 건 접수 뒤 다섯 번째 새 도착이 버려지는 상태">
        {["1 · 접수", "2 · 접수", "3 · 접수", "4 · 접수", "5 · 버림"].map((label, index) => (
          <div key={label} className={`min-w-0 bg-background px-1 py-3 ${index === 4 ? "text-destructive ring-2 ring-inset ring-destructive" : "text-primary"}`}><strong className="break-keep">{label}</strong></div>
        ))}
      </div>
    </VizFrame>
  );
}

export function CommonwareP2PBoundaryViz() {
  const boundaries = [
    ["SESSION", "Ack 확인값 일치", "상대 확인 후 암호화된 연결 준비"],
    ["LOCAL SUBMISSION", "한도 확인과 라우터 대기열", "Alice 노드가 m7을 접수"],
    ["NODE-LOCAL RECEIPT", "Receiver → (Alice, m7)", "Bob의 프로그램이 원문을 받음"],
    ["APPLICATION", "메시지 형식과 서명, 업무 상태", "프로그램이 맡는 승인과 저장"],
  ] as const;

  return (
    <VizFrame eyebrow="어디까지 끝났을까?" title="연결과 접수, 수신과 업무 완료를 따로 기록한다" description="재시도할지 정하려면 m7이 어디까지 갔는지 먼저 확인해야 한다." note="Alice가 전송 요청을 접수해도 Bob의 수신 여부는 알 수 없다. Bob이 받은 뒤에도 디스크 저장이나 업무 처리가 실패할 수 있다." canvasClassName="p-2 sm:p-5">
      <div className="grid gap-px bg-border p-px sm:grid-cols-2" aria-label="Commonware P2P 과정의 네 가지 완료 상태">
        {boundaries.map(([name, evidence, meaning]) => (
          <div key={name} className="min-w-0 bg-background p-3"><span className="text-xs font-bold text-primary">{name}</span><strong className="mt-1 block break-keep text-xs sm:text-sm">{evidence}</strong><p className="mt-1 break-keep text-[10px] leading-5 text-muted-foreground sm:text-xs">{meaning}</p></div>
        ))}
      </div>
    </VizFrame>
  );
}
