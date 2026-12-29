import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: #release — primary 밖 sender의 Ineligible, 같은 peer의 duplicate 이동,
 * deque_size를 넘긴 eviction, primary에서 빠진 peer의 reference 감소를 한 cache에서 차례로 본다.
 * deque_size=2, digest 이름(d3·d5·d7·d8·d9), C가 primary 밖이라는 설정은 모두 설명용 가정이다.
 * count는 #cache-eligibility의 c(d) = 그 digest를 가진 eligible peer deque 수.
 */

type PeerKey = "A" | "B" | "C";

interface Scene {
  label: string;
  summary: string;
  note: string;
  deques: Record<PeerKey, readonly string[]>;
  eligible: Record<PeerKey, boolean>;
  changedPeer: PeerKey | null;
  waiter: string;
}

const DIGESTS = ["d3", "d5", "d7", "d8", "d9"] as const;
const PEERS: readonly PeerKey[] = ["A", "B", "C"];

const SCENES: readonly Scene[] = [
  {
    label: "출발 상태",
    summary: "d7 count = 2",
    note: "A와 B는 latest.primary 안에 있고 C는 밖에 있다고 가정하자. A의 큐에는 최신 d3 뒤에 d7이, B의 큐에는 d7과 d5가 있다. items에 있는 d7 원문은 하나지만 큐 두 개에서 참조해 그 수가 2다. Bob은 d9를 구독해 기다리고 있다고 가정한다.",
    deques: { A: ["d3", "d7"], B: ["d7", "d5"], C: [] },
    eligible: { A: true, B: true, C: false },
    changedPeer: null,
    waiter: "d9 · pending",
  },
  {
    label: "primary 밖의 발신자",
    summary: "대기 요청 응답 · 캐시는 Ineligible",
    note: "C가 d9를 보낸다. 엔진은 대기 목록부터 꺼내 응답하므로 Bob은 기다리던 d9 항목을 받는다. 그다음 검사에서 C가 latest.primary 밖이어서 캐시 삽입이 Ineligible로 끝난다. d9는 어떤 큐에도, items에도 남지 않는다.",
    deques: { A: ["d3", "d7"], B: ["d7", "d5"], C: [] },
    eligible: { A: true, B: true, C: false },
    changedPeer: "C",
    waiter: "d9 · 응답함",
  },
  {
    label: "같은 상대가 중복 전송",
    summary: "d7을 앞으로 · 참조 수는 2",
    note: "A가 큐에 이미 있는 d7을 다시 보낸다. 같은 상대의 큐에서는 중복된 요약값을 앞으로 옮길 뿐 참조를 더하지 않는다. d7의 참조 수는 2로 유지되고 순서만 [d3, d7]에서 [d7, d3]으로 바뀐다.",
    deques: { A: ["d7", "d3"], B: ["d7", "d5"], C: [] },
    eligible: { A: true, B: true, C: false },
    changedPeer: "A",
    waiter: "d9 · 응답함",
  },
  {
    label: "deque_size 초과",
    summary: "d3이 밀려나 참조 0개로 제거",
    note: "A가 새로 d8을 보낸다. deque_size를 2로 가정했으므로 A의 큐에서 가장 오래된 d3이 밀려난다. A의 큐에서만 참조하던 d3의 참조 수가 1에서 0이 된다. 그러면 items에서도 d3을 지운다. 새로 들어온 d8의 참조 수는 1이다.",
    deques: { A: ["d8", "d7"], B: ["d7", "d5"], C: [] },
    eligible: { A: true, B: true, C: false },
    changedPeer: "A",
    waiter: "d9 · 응답함",
  },
  {
    label: "B가 primary에서 빠짐",
    summary: "d7 2 → 1 유지 · d5 1 → 0 제거",
    note: "상대 목록을 갱신할 때 B가 latest.primary에서 빠지면 B의 참조를 모두 줄인다. d7은 A의 큐가 여전히 참조하므로 참조가 1개 남는다. B만 참조하던 d5는 참조 수가 0이 되어 사라진다. 이 수로 수신자 정족수나 영구 사본 수를 알 수는 없다.",
    deques: { A: ["d8", "d7"], B: [], C: [] },
    eligible: { A: true, B: false, C: false },
    changedPeer: "B",
    waiter: "d9 · 응답함",
  },
];

const countOf = (scene: Scene, digest: string) =>
  PEERS.filter((peer) => scene.eligible[peer] && scene.deques[peer].includes(digest)).length;

function PeerColumn({ scene, peer, previous }: { scene: Scene; peer: PeerKey; previous: Scene | null }) {
  const eligible = scene.eligible[peer];
  const changed = scene.changedPeer === peer;
  const slots = [0, 1].map((slot) => scene.deques[peer][slot] ?? null);
  return (
    <div className={`min-w-0 rounded-lg border p-2 sm:p-3 ${changed ? "border-primary" : "border-border"}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-2">
        <span className="font-mono text-[10px] font-black text-primary sm:text-xs">PEER {peer}</span>
        <span className={`text-[9px] leading-4 sm:text-[10px] ${eligible ? "text-muted-foreground" : "font-bold text-amber-700 dark:text-amber-400"}`}>
          {eligible ? "primary 안" : "primary 밖"}
        </span>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-1">
        {slots.map((digest, slot) => {
          const isNew = digest !== null && previous !== null && previous.deques[peer][slot] !== digest;
          return (
            <div
              key={slot}
              className={`flex min-h-9 flex-col items-center justify-center rounded border px-1 text-center ${
                digest === null ? "border-dashed border-border/60 text-muted-foreground/60" : isNew ? "border-primary bg-primary/10" : "border-border bg-background"
              }`}
            >
              <span className="font-mono text-[11px] font-bold sm:text-sm">{digest ?? "—"}</span>
              <span className="text-[8px] leading-3 text-muted-foreground sm:text-[9px]">{slot === 0 ? "최신" : "오래됨"}</span>
            </div>
          );
        })}
      </div>
      <p className="mt-2 min-h-8 break-keep text-[9px] leading-4 text-muted-foreground sm:text-[10px]">
        {peer === "C" ? (scene.changedPeer === "C" ? "d9 전송 · 큐 없음" : "캐시 참조 없음") : eligible ? "deque_size 2 (가정)" : "참조 모두 해제"}
      </p>
    </div>
  );
}

function CacheState({ index }: { index: number }) {
  const scene = SCENES[index];
  const previous = index > 0 ? SCENES[index - 1] : null;
  return (
    <div className="min-w-0">
      <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
        {PEERS.map((peer) => (
          <PeerColumn key={peer} scene={scene} peer={peer} previous={previous} />
        ))}
      </div>
      <p className="mt-3 text-[10px] font-bold text-muted-foreground sm:text-xs">Global items · count(digest)</p>
      <div className="mt-1 grid grid-cols-5 gap-1 sm:gap-2">
        {DIGESTS.map((digest) => {
          const count = countOf(scene, digest);
          const before = previous === null ? count : countOf(previous, digest);
          const removed = before > 0 && count === 0;
          const resident = count > 0;
          return (
            <div
              key={digest}
              className={`flex min-h-16 flex-col items-center justify-center rounded border px-0.5 text-center ${
                resident ? "border-primary/60 bg-background" : removed ? "border-dashed border-red-600" : "border-dashed border-border/60"
              }`}
            >
              <span className={`font-mono text-[11px] font-bold sm:text-sm ${resident ? "" : "text-muted-foreground/70"}`}>{digest}</span>
              <span className="font-mono text-[10px] sm:text-xs">
                {before !== count ? `${before}→${count}` : `${count}`}
              </span>
              <span className={`text-[8px] leading-3 sm:text-[10px] ${resident ? "text-primary" : removed ? "font-bold text-red-700 dark:text-red-400" : "text-muted-foreground"}`}>
                {resident ? "보관" : removed ? "제거" : "없음"}
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded border border-border px-2 py-1.5 text-[10px] sm:text-xs">
        <span className="text-muted-foreground">Bob waiter</span>
        <strong className={scene.waiter.includes("응답") ? "text-primary" : "text-muted-foreground"}>{scene.waiter}</strong>
      </div>
    </div>
  );
}

export default function CacheLifecycleViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5200, { loop: false });
  const labels = SCENES.map((scene) => scene.label);
  return (
    <VizFrame
      eyebrow="캐시에 남는 조건 · 다섯 장면"
      title="받은 항목도 보관 자격이 있는 상대의 큐가 참조해야 캐시에 남는다"
      description="한 칸이 상대별 큐의 자리다. deque_size는 2로 가정했다. 아래에는 요약값마다 원문을 하나씩 두는 items 맵과 그 요약값을 참조하는 유효한 큐의 수(count)를 표시했다."
      note="상대 이름과 요약값, deque_size는 예시로 가정했다. 참조 수가 0이 되어야 원문을 지운다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="primary 밖의 발신자와 중복 요약값, 큐 용량 초과와 상대 제외에 따라 참조 수가 변하는 다섯 장면"
        onKeyDown={scenes.onKeyDown}
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scenes.active}
          scenes={SCENES.map((scene) => (
            <div key={scene.label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h4 className="text-sm font-bold sm:text-base">{scene.label}</h4>
              <span className="font-mono text-xs font-bold text-primary sm:text-sm">{scene.summary}</span>
            </div>
          ))}
        />
        <div className="mt-3 min-w-0">
          <CacheState index={scenes.active} />
        </div>
        <StableSceneStack
          active={scenes.active}
          className="mt-3"
          scenes={SCENES.map((scene) => (
            <p key={scene.label} className="border-l border-primary/50 pl-3 text-xs leading-6 text-muted-foreground sm:pl-4 sm:text-sm sm:leading-7">
              {scene.note}
            </p>
          ))}
        />
        <AnimatedSceneControls {...scenes} labels={labels} controlLabels={["출발", "primary 밖", "중복", "초과", "B 제외"]} playLabel="캐시 보관 과정 재생" />
        <StaticSceneList labels={labels} notes={SCENES.map((scene) => scene.note)} />
      </div>
    </VizFrame>
  );
}
