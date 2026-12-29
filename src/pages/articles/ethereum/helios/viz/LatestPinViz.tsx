import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: #request-path — "Provider가 돌려준 숫자와 proof를 서로 다른 latest 시점에서 가져오지 않게 하는 경계".
 * 위 두 칸 = 호출 시점마다 latest가 가리키는 block. 아래 두 줄 = 두 번의 호출과 각 호출이 가리키는 block.
 * 두 호출 사이에 새 block H′가 생긴다는 설정은 설명용 가정이다.
 */
type Tone = "idle" | "ok" | "bad";

interface Call {
  request: string;
  target: string;
  tone: Tone;
}

interface Scene {
  label: string;
  summary: string;
  call1: Call;
  call2: Call;
  verdict: string;
  verdictTone: Tone;
  note: string;
}

const WAIT: Call = { request: "—", target: "—", tone: "idle" };

const SCENES: readonly Scene[] = [
  {
    label: "latest는 움직이는 이름",
    summary: "첫 호출 H → 둘째 호출 H′",
    call1: WAIT,
    call2: WAIT,
    verdict: "같은 latest라도 호출 시점마다 다른 block일 수 있다",
    verdictTone: "idle",
    note: "latest는 호출하는 순간의 최신 블록을 가리킨다. 두 호출 사이에 새 블록 H′가 생겼다고 하자.",
  },
  {
    label: "latest로 따로 물으면",
    summary: "숫자는 H, 증명은 H′",
    call1: { request: "잔액 숫자 · latest", target: "H", tone: "bad" },
    call2: { request: "계정 증명 · latest", target: "H′", tone: "bad" },
    verdict: "숫자와 proof가 서로 다른 latest 시점에서 온다",
    verdictTone: "bad",
    note: "두 번 모두 latest로 요청하면 처음 받은 잔액은 H의 값이고 나중에 온 증명은 H′의 것일 수 있다.",
  },
  {
    label: "블록부터 고정",
    summary: "경과 시간 확인 → 헤더 해시 H",
    call1: { request: "경과 시간 확인 후 블록 조회 · latest", target: "H · 해시 기록", tone: "ok" },
    call2: WAIT,
    verdict: "이후 호출은 latest 대신 H의 header hash를 쓴다",
    verdictTone: "idle",
    note: "헬리오스는 먼저 최신 블록이 너무 오래되지 않았는지 살핀다. 이어 실행 자료를 가져오는 쪽에서 블록을 읽고 헤더 해시 H를 기억한다.",
  },
  {
    label: "같은 해시로 증명 요청",
    summary: "latest = H′여도 요청은 H",
    call1: { request: "경과 시간 확인 후 블록 조회 · latest", target: "H · 해시 기록", tone: "ok" },
    call2: { request: "eth_getProof · 블록 ID = H", target: "H", tone: "ok" },
    verdict: "두 호출이 같은 block H를 가리킨다",
    verdictTone: "ok",
    note: "둘째 호출 때 latest가 H′로 바뀌어도 eth_getProof에 블록 ID로 해시 H를 지정하면 H의 증명이 돌아온다.",
  },
  {
    label: "같은 헤더의 루트에 대조",
    summary: "P ↔ R(H) 통과 → 7 ETH",
    call1: { request: "경과 시간 확인 후 블록 조회 · latest", target: "H · 루트 R", tone: "ok" },
    call2: { request: "eth_getProof · 블록 ID = H", target: "P (H)", tone: "ok" },
    verdict: "호출 없이 로컬에서 P를 R에 대조해 통과하면 balance 7 ETH를 반환한다",
    verdictTone: "ok",
    note: "계정 증명은 헤더의 상태 루트 R에 대조하고 저장소 증명은 계정의 저장소 루트와 대조한다. 검사를 모두 통과한 계정에서 잔액을 읽어 돌려준다. 7 ETH는 가정한 값이다.",
  },
];

const TONE_CLASS: Record<Tone, string> = {
  idle: "border-border text-muted-foreground",
  ok: "border-primary text-foreground",
  bad: "border-red-600 text-red-700 dark:text-red-400",
};

function CallRow({ index, call }: { index: number; call: Call }) {
  return (
    <div className="grid grid-cols-[3.25rem_minmax(0,1fr)_5.5rem] sm:grid-cols-[3.25rem_minmax(0,1fr)_7.5rem] items-stretch gap-2 text-xs leading-5">
      <span className="self-center font-mono text-[11px] font-bold text-muted-foreground">호출 {index}</span>
      <span className={`min-w-0 [overflow-wrap:anywhere] rounded-md border px-2 py-1.5 ${TONE_CLASS[call.tone]}`}>{call.request}</span>
      <span className={`flex items-center justify-center [overflow-wrap:anywhere] rounded-md border px-2 py-1.5 text-center font-mono font-bold ${TONE_CLASS[call.tone]}`}>
        {call.target}
      </span>
    </div>
  );
}

export default function LatestPinViz() {
  const scenes = useAnimatedScenes(SCENES.length, 4800);
  const labels = SCENES.map((scene) => scene.label);

  return (
    <VizFrame
      eyebrow="Request path · latest 고정"
      title="최신 블록을 두 번 고르지 않도록 해시를 고정한다"
      description="위 두 칸은 호출 시점에 latest가 가리키는 블록이다. 아래 두 줄은 실제 호출과 요청한 블록을 표시한다. 두 호출 사이에 새 블록 H′가 생겼다고 가정했다."
      note="H는 헬리오스가 검증한 블록의 해시, R은 그 블록의 실행 상태 루트, P는 계정 증명이다. 본문 코드의 1~6단계를 따른다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="latest를 두 번 해석할 때와 block hash를 먼저 고정할 때 두 호출이 가리키는 block 비교"
        onKeyDown={scenes.onKeyDown}
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scenes.active}
          scenes={SCENES.map((scene) => (
            <div key={scene.label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h4 className="text-base font-bold">{scene.label}</h4>
              <span className="font-mono text-sm font-bold text-primary">{scene.summary}</span>
            </div>
          ))}
        />

        <div className="mt-4 grid grid-cols-2 gap-2 text-center text-xs leading-5">
          <div className="rounded-md border border-border px-2 py-2">
            <span className="block text-[11px] text-muted-foreground">첫 호출 시점</span>
            <span className="font-mono font-bold">latest = H</span>
          </div>
          <div className="rounded-md border border-dashed border-border px-2 py-2">
            <span className="block text-[11px] text-muted-foreground">둘째 호출 시점</span>
            <span className="font-mono font-bold">latest = H′ (가정)</span>
          </div>
        </div>

        <StableSceneStack
          active={scenes.active}
          className="mt-3"
          scenes={SCENES.map((scene) => (
            <div key={scene.label} className="space-y-2">
              <CallRow index={1} call={scene.call1} />
              <CallRow index={2} call={scene.call2} />
              <p className={`[overflow-wrap:anywhere] rounded-md border px-3 py-2 text-xs font-semibold leading-5 ${TONE_CLASS[scene.verdictTone]}`}>
                {scene.verdict}
              </p>
            </div>
          ))}
        />

        <StableSceneStack
          active={scenes.active}
          className="mt-4"
          scenes={SCENES.map((scene) => (
            <p key={scene.label} className="border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
              {scene.note}
            </p>
          ))}
        />
        <AnimatedSceneControls {...scenes} labels={labels} />
        <StaticSceneList labels={labels} notes={SCENES.map((scene) => scene.note)} />
      </div>
    </VizFrame>
  );
}
