import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const FLOW_SCENES = [
  "요약값 구독",
  "전파 요청",
  "로컬 접수",
  "네트워크 전송",
  "Bob decode",
  "대기 요청에 응답",
  "캐시 보관",
  "업무 판단",
] as const;

const FLOW_SHORT_LABELS = ["구독", "호출", "접수", "전송", "decode", "응답", "cache", "업무"] as const;

const FLOW_NOTES = [
  "Bob의 앱이 설명자의 요약값을 계산하고 subscribe(d7)을 호출한다. 여기서 d7은 hash(descriptor bytes)를 줄여 쓴 이름이다. 캐시가 아직 비어 있으므로 Bob 쪽 엔진은 한 번만 응답할 통로를 대기 목록에 남겨 둔다.",
  "Alice의 앱이 같은 설명자와 수신자 목록을 넣어 전파를 요청한다. 수신함에 Broadcast 명령을 넣으려는 시점이므로 Bob 쪽 상태는 아직 바뀌지 않는다.",
  "Alice의 수신함은 Feedback::Ok를 돌려주거나, 용량을 초과한 요청을 보관한 경우 Feedback::Backoff를 돌려준다. 둘 다 로컬에서 접수했다는 뜻이다. Alice 쪽 엔진이 전송을 마쳤는지, Bob이 받았는지는 아직 모른다.",
  "Alice 쪽 엔진은 명령을 꺼내 요약값 d7에 해당하는 항목을 로컬 캐시에 넣는다. 그다음 네트워크 송신기의 send_ref를 호출한다. 이 경로에서는 Bob의 앱이 보낼 확인 응답을 기다리지 않는다.",
  "Bob 쪽 엔진은 상대 정보와 프레임을 받은 뒤 Codec으로 메시지를 해석한다. 해석에 실패하면 해당 프레임을 Invalid로 기록하고 대기 목록과 캐시는 그대로 둔다. 성공하면 메시지에서 요약값을 다시 계산한다.",
  "Bob 쪽 엔진은 d7의 대기 목록을 꺼내 Arc<Message>를 보낸다. 이제 Bob의 앱이 정해진 자료형의 항목을 받은 사실을 노드에서 확인할 수 있다. 전체 순서와 디스크 보관, 업무 승인은 아직 알 수 없다.",
  "발신자 Alice가 latest.primary에 있으면 Alice의 한도 내에서 큐에 d7을 넣고 공유 맵 items에 한 번만 저장한다. 이 집합 밖에서 보낸 항목도 이미 대기 중인 구독자가 받을 수 있다. 다만 캐시에는 남지 않는다.",
  "Bob의 앱이 예상한 요약값과 발신자 신원, 스키마와 업무 규칙을 따로 확인한다. 이 판단은 전파 패키지의 범위 밖이다. 로컬 접수와 수신 노드에서의 항목 수신, 앱 승인을 따로 기록해야 한다.",
] as const;

const ACTORS = [
  ["BOB APP", "d7 subscriber"],
  ["ALICE APP", "broadcast caller"],
  ["ALICE MAILBOX", "bounded ingress"],
  ["ALICE ENGINE", "cache · send_ref"],
  ["P2P CHANNEL", "peer · encoded bytes"],
  ["BOB ENGINE", "decode · waiter · cache"],
] as const;

const ACTIVE: readonly (readonly number[])[] = [
  [0, 5],
  [1, 2],
  [1, 2],
  [3, 4],
  [4, 5],
  [0, 5],
  [5],
  [0],
];

const STATE = [
  ["Alice request", "없음", "Bob waiter", "d7 · pending", "d7 item", "없음"],
  ["Alice request", "대기열에 추가 시도", "Bob waiter", "d7 · pending", "d7 item", "없음"],
  ["local feedback", "Ok 또는 Backoff", "Bob receipt", "없음", "network", "아직"],
  ["Alice cache", "d7", "network", "send_ref", "Bob waiter", "pending"],
  ["Bob decode", "성공", "computed digest", "d7", "Bob waiter", "pending"],
  ["Bob receipt", "Arc<Message>", "Bob waiter", "resolved", "durable", "아님"],
  ["Alice eligible", "yes", "peer deque", "d7", "items[d7]", "resident"],
  ["업무 검사", "별도", "전파 완료", "node-local", "application", "판단 필요"],
] as const;

function FlowMap({ active }: { active: number }) {
  return (
    <div aria-label="Bob의 요약값 구독과 Alice의 전파 요청, Bob이 해당 자료형의 항목을 받기까지의 과정">
      <div className="grid gap-px bg-border p-px sm:grid-cols-2 xl:grid-cols-3">
        {ACTORS.map(([name, role], index) => {
          const isActive = ACTIVE[active].includes(index);
          return (
            <div
              key={name}
              className={`min-w-0 bg-background px-2.5 py-3 transition-colors sm:min-h-24 sm:px-3 ${isActive ? "ring-2 ring-inset ring-primary" : "opacity-45"}`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className={`block break-keep font-mono text-[8px] font-black sm:text-[9px] ${isActive ? "text-primary" : "text-muted-foreground"}`}>{name}</span>
                <span className="font-mono text-[8px] text-muted-foreground" aria-label={`${index + 1}번째 구성 요소`}>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <strong className="mt-1 block break-keep text-[11px] leading-5 sm:text-xs">{role}</strong>
            </div>
          );
        })}
      </div>

      <div className="mt-3 grid grid-cols-3 gap-px bg-border p-px text-center text-[9px] leading-4 sm:text-xs sm:leading-5">
        {[0, 1, 2].map((index) => (
          <div key={STATE[active][index * 2]} className="min-w-0 bg-background px-2 py-2.5 sm:py-3">
            <span className="block break-keep text-muted-foreground">{STATE[active][index * 2]}</span>
            <strong className="mt-1 block break-keep text-primary">{STATE[active][index * 2 + 1]}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BroadcastFlowViz() {
  const scenes = useAnimatedScenes(FLOW_SCENES.length, 4300, { loop: false });
  const active = scenes.active;
  return (
    <VizFrame
      eyebrow="요약값 하나 추적 · Commonware v2026.9.0"
      title="Alice가 접수 응답을 받아도 Bob은 아직 기다릴 수 있다"
      description="설명자 요약값 d7을 따라 Bob의 구독과 Alice의 전파, 메시지 해석과 대기 요청 응답, 캐시 보관을 확인한다."
      note="d7은 설명용 이름이다. 전파 패키지는 앱의 승인이나 전체 순서 결정, 영구 저장을 맡지 않는다."
      canvasClassName="p-1.5 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-commonware-broadcast-scene={active}
        tabIndex={0}
        role="group"
        aria-label="Bob이 구독한 요약값으로 전파한 항목을 받는 여덟 장면"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div data-viz-scene-stage>
          <div className="min-w-0" aria-label="Commonware Broadcast에서 메시지가 전달되는 여덟 장면">
            <div className="grid min-w-0 grid-cols-4 gap-px bg-border p-px sm:grid-cols-8">
              {FLOW_SCENES.map((scene, index) => (
                <button
                  type="button"
                  key={scene}
                  aria-pressed={index === active}
                  onClick={() => scenes.setActive(index)}
                  className={`min-h-11 min-w-0 bg-background px-0.5 py-1 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary lg:min-w-0 lg:py-2 ${index === active ? "text-primary" : index < active ? "text-foreground" : "text-muted-foreground"}`}
                >
                  <span className="block font-mono text-[8px] font-black">{String(index + 1).padStart(2, "0")}</span>
                  <strong className="mt-1 block break-keep text-[10px] leading-3 lg:hidden">{FLOW_SHORT_LABELS[index]}</strong>
                  <strong className="mt-1 hidden break-keep text-[8px] leading-3 lg:block">{scene}</strong>
                </button>
              ))}
            </div>
          </div>
          <div className="mt-2 sm:mt-3"><FlowMap active={active} /></div>
          <p data-scene-note className="mt-2 min-h-[9.5rem] border-l-2 border-primary/50 pl-2.5 text-[10px] leading-4 text-muted-foreground sm:mt-3 sm:min-h-[6rem] sm:pl-4 sm:text-sm sm:leading-6">{FLOW_NOTES[active]}</p>
        </div>
        <AnimatedSceneControls {...scenes} labels={FLOW_SCENES} controlLabels={FLOW_SCENES} playLabel="전파 과정 재생" className="mt-0 sm:mt-4" compact />
      </div>
      <StaticSceneList labels={FLOW_SCENES} notes={FLOW_NOTES} />
    </VizFrame>
  );
}

export function BroadcastCacheViz() {
  return (
    <VizFrame
      eyebrow="항목 하나를 여러 상대가 참조"
      title="모든 상대의 큐에서 d7이 빠지면 공유 항목도 지운다"
      description="A와 B가 같은 요약값을 보냈어도 원문은 공유 맵 items에 하나만 둔다. 보관 자격이 있는 상대의 큐마다 참조를 하나씩 둔다."
      note="여기서 세는 것은 캐시 참조다. 수신자 정족수와 영구 사본 수, 합의 표 수는 따로 확인한다."
      canvasClassName="p-2 sm:p-5"
    >
      <div className="grid gap-px bg-border p-px sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-stretch" aria-label="A와 B의 요약값 큐가 공유 항목 d7을 가리키는 구조">
        <div className="min-w-0 bg-background p-3">
          <span className="font-mono text-[9px] font-black text-primary">PEER A DEQUE</span>
          <strong className="mt-2 block text-sm">d7 · d3</strong>
          <p className="mt-1 text-[10px] leading-5 text-muted-foreground sm:text-xs">최신 요약값을 앞에 둔다.</p>
        </div>
        <div className="hidden items-center bg-background px-1 text-primary sm:flex" aria-hidden>→</div>
        <div className="min-w-0 bg-background p-3 ring-2 ring-inset ring-primary">
          <span className="font-mono text-[9px] font-black text-primary">GLOBAL ITEMS</span>
          <strong className="mt-2 block text-sm">items[d7] · Arc 하나</strong>
          <p className="mt-1 text-[10px] leading-5 text-muted-foreground sm:text-xs">count(d7)=2</p>
        </div>
        <div className="hidden items-center bg-background px-1 text-primary sm:flex" aria-hidden>←</div>
        <div className="min-w-0 bg-background p-3">
          <span className="font-mono text-[9px] font-black text-primary">PEER B DEQUE</span>
          <strong className="mt-2 block text-sm">d7 · d5</strong>
          <p className="mt-1 text-[10px] leading-5 text-muted-foreground sm:text-xs">같은 원문을 다시 저장하지 않는다.</p>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-[1fr_auto_1fr_auto_1fr] gap-px bg-border p-px text-center text-[9px] leading-4 sm:text-xs sm:leading-5">
        <p className="bg-background px-2 py-3"><strong className="block text-primary">A·B 참조</strong>count=2 · 항목 유지</p>
        <span className="flex items-center bg-background px-1 text-primary" aria-hidden>→</span>
        <p className="bg-background px-2 py-3"><strong className="block text-primary">A에서 빠짐</strong>count=1 · 항목 유지</p>
        <span className="flex items-center bg-background px-1 text-primary" aria-hidden>→</span>
        <p className="bg-background px-2 py-3"><strong className="block text-primary">B에서도 빠짐</strong>count=0 · 항목 제거</p>
      </div>
    </VizFrame>
  );
}

export function BroadcastBoundaryViz() {
  const boundaries = [
    ["LOCAL FEEDBACK", "Ok · Backoff · Closed", "Alice의 로컬 접수 상태"],
    ["NODE-LOCAL RECEIPT", "subscribe(d7) → item", "Bob의 프로세스가 받은 항목"],
    ["CACHE RESIDENCE", "eligible peer · deque", "Bob의 메모리에 남는 기간"],
    ["APPLICATION", "발신자와 스키마, 업무 규칙", "패키지 밖의 승인"],
  ] as const;
  return (
    <VizFrame
      eyebrow="완료 증거의 차이"
      title="전파를 한 번 요청해도 네 가지 상태를 따로 확인한다"
      description="어디서 처리가 멈췄는지에 따라 장애 원인과 재시도 방법이 달라진다."
      note="네트워크 단절과 메시지 해석 오류는 엔진이 메시지를 받는 과정에서 생긴다. 업무 승인을 거절하는 판단은 자료형에 맞는 항목을 받은 뒤 앱이 내린다."
      canvasClassName="p-2 sm:p-5"
    >
      <div className="grid gap-px bg-border p-px sm:grid-cols-2" aria-label="전파 과정에서 구분해야 하는 네 가지 완료 상태">
        {boundaries.map(([name, evidence, meaning]) => (
          <div key={name} className="min-w-0 bg-background p-3">
            <span className="font-mono text-[9px] font-black text-primary">{name}</span>
            <strong className="mt-1 block break-keep text-xs sm:text-sm">{evidence}</strong>
            <p className="mt-1 break-keep text-[10px] leading-5 text-muted-foreground sm:text-xs">{meaning}</p>
          </div>
        ))}
      </div>
    </VizFrame>
  );
}
