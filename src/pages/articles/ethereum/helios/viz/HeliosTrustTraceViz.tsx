import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "전체 흐름",
  "기준점",
  "검증한 블록",
  "잔액 요청",
  "증명 요청",
  "루트 대조",
  "검증한 응답",
] as const;

const NOTES = [
  "헬리오스는 시작할 때부터 블록을 동기화하고 사용자의 JSON-RPC 요청이 오면 잔액을 조회한다. 두 절차는 검증한 실행 블록의 해시와 상태 루트에서 만난다.",
  "합의 클라이언트가 네트워크를 확인한 뒤 체크포인트 C를 기준으로 초기 자료와 갱신 자료를 검증한다. 출처를 신뢰할 수 있는지는 경량 클라이언트의 규칙 밖에서 판단한다.",
  "통과한 갱신 자료만 저장소의 잠정 헤더와 확정 헤더를 바꿀 수 있다. 이 헤더가 가리키는 실행 자료에서 블록 해시 H와 상태 루트 R을 얻는다.",
  "지갑이 주소 A의 잔액을 묻는 요청 q-7을 로컬 JSON-RPC로 보낸다. 블록 지정값이 latest라서 노드가 먼저 최신 블록이 얼마나 오래됐는지 살핀다.",
  "실행 자료를 가져오는 쪽에서 검증한 블록 H를 읽는다. 외부 실행 RPC에 H를 정확히 지정하고 주소 A의 EIP-1186 계정 증명을 요청한다.",
  "헬리오스가 머클 패트리샤 증명으로 응답의 계정 항목을 R에 대조한다. 증명이 다른 루트를 가리키면 잔액이 그럴듯해도 요청 전체를 거절한다.",
  "확인한 잔액 7 ETH를 q-7에 돌려준다. 나중에 재현하려면 네트워크와 체크포인트, 블록 해시 H와 상태 루트 R, 증명 판정과 헬리오스 커밋(SHA)을 함께 기록한다.",
] as const;

type NodeState = "idle" | "active" | "done" | "error";

function nodeState(active: number, start: number, end = start): NodeState {
  if (active < start) return "idle";
  if (active <= end) return "active";
  return "done";
}

function SystemNode({
  eyebrow,
  title,
  role,
  state,
  value,
}: {
  eyebrow: string;
  title: string;
  role: string;
  state: NodeState;
  value?: string;
}) {
  return (
    <div
      className={`min-w-0 border-l-2 bg-background px-2 py-2.5 transition-colors sm:px-3 ${
        state === "active"
          ? "border-primary bg-primary/[0.055]"
          : state === "done"
            ? "border-foreground/35"
            : state === "error"
              ? "border-destructive"
              : "border-border"
      }`}
    >
      <span className="block font-mono text-xs font-black tracking-wide text-muted-foreground">{eyebrow}</span>
      <strong className="mt-1 block [overflow-wrap:anywhere] text-[11px] leading-4 text-foreground sm:text-xs">{title}</strong>
      <span className="mt-1 block [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground">{role}</span>
      {value && <span className={`mt-1 block [overflow-wrap:anywhere] font-mono text-xs font-bold ${state === "active" || state === "done" ? "text-primary" : "text-muted-foreground"}`}>{value}</span>}
    </div>
  );
}

function Arrow({ label, active }: { label: string; active: boolean }) {
  return (
    <div className={`flex min-w-0 flex-col items-center justify-center px-1 text-center ${active ? "text-primary" : "text-muted-foreground/60"}`}>
      <span className="font-mono text-base leading-none">→</span>
      <span className="mt-1 [overflow-wrap:anywhere] text-xs leading-3">{label}</span>
    </div>
  );
}

function MobileStep({
  number,
  title,
  body,
  active,
  done,
}: {
  number: number;
  title: string;
  body: string;
  active: boolean;
  done: boolean;
}) {
  return (
    <li className={`grid grid-cols-[1.7rem_minmax(0,1fr)] gap-2 border-l-2 py-1.5 pl-2 ${active ? "border-primary bg-primary/[0.045]" : done ? "border-foreground/30" : "border-border"}`}>
      <span className={`font-mono text-xs font-black ${active ? "text-primary" : "text-muted-foreground"}`}>{String(number).padStart(2, "0")}</span>
      <div className="min-w-0">
        <strong className="block [overflow-wrap:anywhere] text-[11px] leading-4">{title}</strong>
        <span className="mt-0.5 block [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground">{body}</span>
      </div>
    </li>
  );
}

export default function HeliosTrustTraceViz() {
  const scenes = useAnimatedScenes(SCENES.length, 9000, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="Helios 전체 지도 · 요청 q-7"
      title="블록을 먼저 확인한 뒤 잔액 증명을 그 블록의 상태 루트에 대조한다"
      description="위에서는 시작할 때부터 블록을 동기화하고 아래에서는 잔액 요청을 처리한다. q-7은 설명용 요청 ID다."
      note="7 ETH와 C, H, R은 설명용 값이다. a16z/helios 커밋 43a8c9f3과 이더리움 합의 규격 v1.6.1, EIP-1186을 기준으로 한다."
      canvasClassName="px-2 py-2 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-helios-scene={active}
        tabIndex={0}
        role="group"
        aria-label="체크포인트에서 블록을 확인하고 잔액 증명을 대조하는 일곱 장면"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="flex min-h-7 items-center justify-between border-b border-border px-1 md:hidden">
          <strong className="text-xs">{String(active + 1).padStart(2, "0")} · {SCENES[active]}</strong>
          <span className="font-mono text-xs text-muted-foreground">{active + 1}/7</span>
        </div>

        <div className="hidden space-y-4 md:block">
          <section aria-label="Consensus trust path">
            <div className="mb-2 flex items-center justify-between gap-3">
              <strong className="font-mono text-xs tracking-wide text-muted-foreground">합의 검증 · 시작과 12초 주기 갱신</strong>
              <span className="text-xs text-muted-foreground">결과 · 검증된 H와 R</span>
            </div>
            <div className="grid grid-cols-[minmax(0,1fr)_2.75rem_minmax(0,1fr)_2.75rem_minmax(0,1fr)_2.75rem_minmax(0,1fr)] items-stretch gap-px bg-border p-px">
              <SystemNode eyebrow="신뢰할 기준" title="체크포인트 C" role="네트워크와 루트 출처를 정함" state={nodeState(active, 1)} value="C" />
              <Arrow label="초기화" active={active >= 1} />
              <SystemNode eyebrow="외부 입력" title="합의 RPC" role="초기 자료와 갱신 자료 전달" state={nodeState(active, 1, 2)} value="헤더와 경로, BLS" />
              <Arrow label="검사" active={active >= 2} />
              <SystemNode eyebrow="검증 주체" title="합의 클라이언트" role="경로와 BLS 서명, 기간 검사" state={nodeState(active, 2)} value="PASS / REJECT" />
              <Arrow label="반영" active={active >= 2} />
              <SystemNode eyebrow="확인한 상태" title="경량 저장소" role="잠정 및 확정 헤더 유지" state={nodeState(active, 2)} value="블록 H와 루트 R" />
            </div>
          </section>

          <section aria-label="JSON-RPC request path">
            <div className="mb-2 flex items-center justify-between gap-3">
              <strong className="font-mono text-xs tracking-wide text-muted-foreground">잔액 검증 · 요청마다 실행</strong>
              <span className="text-xs text-muted-foreground">같은 ID · q-7</span>
            </div>
            <div className="grid grid-cols-[minmax(0,.8fr)_2.25rem_minmax(0,1fr)_2.25rem_minmax(0,1.12fr)_2.5rem_minmax(0,1fr)_2.25rem_minmax(0,.9fr)] items-stretch gap-px bg-border p-px">
              <SystemNode eyebrow="요청자" title="지갑" role="주소 A의 잔액 요청" state={nodeState(active, 3, 6)} value={active >= 3 ? "q-7" : "대기"} />
              <Arrow label="요청" active={active >= 3} />
              <SystemNode eyebrow="호출 창구" title="로컬 JSON-RPC" role="조회 기능과 블록 지정값 수신" state={nodeState(active, 3, 6)} value="getBalance · latest" />
              <Arrow label="블록 H" active={active >= 4} />
              <SystemNode eyebrow="실행 자료" title="자료 제공자" role="증명 요청과 루트 대조" state={nodeState(active, 4, 5)} value={active >= 5 ? "H 고정 · P 검증" : "H를 고정"} />
              <Arrow label="증명" active={active >= 4} />
              <SystemNode eyebrow="외부 입력" title="실행 RPC" role="블록 H의 계정 증명 전달" state={nodeState(active, 4)} value="잔액 7과 증명 P" />
              <Arrow label="검증값" active={active >= 6} />
              <SystemNode eyebrow="결과" title="q-7 응답" role="검증한 잔액 반환" state={nodeState(active, 6)} value={active >= 6 ? "7 ETH · PASS" : "대기"} />
            </div>
          </section>
        </div>

        <div className="mt-2 md:hidden">
          <div className="grid grid-cols-2 gap-px bg-border p-px text-center text-xs leading-4">
            <div className={`bg-background p-2 ${active <= 2 ? "text-primary" : "text-muted-foreground"}`}><strong className="block text-xs">블록 검증</strong>시작·동기화</div>
            <div className={`bg-background p-2 ${active >= 3 ? "text-primary" : "text-muted-foreground"}`}><strong className="block text-xs">잔액 요청</strong>요청 q-7</div>
          </div>
          <ol className="mt-2 space-y-1">
            <MobileStep number={1} title="체크포인트 C" body="네트워크와 시작 루트를 정한다." active={active === 1} done={active > 1} />
            <MobileStep number={2} title="합의 검증" body="경로와 BLS 서명, 기간을 검사해 H와 R을 저장한다." active={active === 2} done={active > 2} />
            <MobileStep number={3} title="지갑에서 로컬 RPC로" body="q-7로 주소 A와 latest를 보낸다." active={active === 3} done={active > 3} />
            <MobileStep number={4} title="실행 증명 요청" body="블록 H에서 A의 계정 증명을 요청한다." active={active === 4} done={active > 4} />
            <MobileStep number={5} title="상태 루트 대조" body="증명 P로 R에서 잔액 7을 확인한다." active={active === 5} done={active > 5} />
            <MobileStep number={6} title="응답 q-7" body="7 ETH를 돌려주고 H와 R, PASS는 검증 기록에 남긴다." active={active === 6} done={false} />
          </ol>
        </div>

        <section className="mt-3 border-y border-border bg-background px-2 py-2.5 sm:px-4">
          <div className="flex items-center justify-between gap-3">
            <strong className="[overflow-wrap:anywhere] text-xs">현재 판정</strong>
            <span className="font-mono text-xs font-bold text-primary">{active < 6 ? "검증 중" : "검증 완료"}</span>
          </div>
          <p className="mt-1 [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground sm:text-xs sm:leading-5">{NOTES[active]}</p>
        </section>

        <AnimatedSceneControls
          labels={SCENES}
          controlLabels={["지도", "기준", "블록", "요청", "증명", "대조", "응답"]}
          active={active}
          playing={scenes.playing}
          reducedMotion={scenes.reducedMotion}
          setActive={scenes.setActive}
          setPlaying={scenes.setPlaying}
          playLabel="경로 재생"
        />
      </div>

      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
