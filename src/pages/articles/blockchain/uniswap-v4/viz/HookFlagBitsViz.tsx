import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: #hook-permission-boundary — hook 주소의 하위 14비트 flag layout.
 * 근거: 이 글의 "Hook 주소의 14개 flag" 코드 보기(Hooks.sol, v4.0.0 commit e50237c).
 * 비트 13~4 = lifecycle callback 10개, 비트 3~0 = delta 반환 권한 4개.
 */
const FLAGS = [
  { bit: 13, short: "초기화 전", name: "BEFORE_INITIALIZE" },
  { bit: 12, short: "초기화 후", name: "AFTER_INITIALIZE" },
  { bit: 11, short: "추가 전", name: "BEFORE_ADD_LIQUIDITY" },
  { bit: 10, short: "추가 후", name: "AFTER_ADD_LIQUIDITY" },
  { bit: 9, short: "제거 전", name: "BEFORE_REMOVE_LIQUIDITY" },
  { bit: 8, short: "제거 후", name: "AFTER_REMOVE_LIQUIDITY" },
  { bit: 7, short: "교환 전", name: "BEFORE_SWAP" },
  { bit: 6, short: "교환 후", name: "AFTER_SWAP" },
  { bit: 5, short: "기부 전", name: "BEFORE_DONATE" },
  { bit: 4, short: "기부 후", name: "AFTER_DONATE" },
  { bit: 3, short: "교환 전 Δ", name: "BEFORE_SWAP_RETURNS_DELTA" },
  { bit: 2, short: "교환 후 Δ", name: "AFTER_SWAP_RETURNS_DELTA" },
  { bit: 1, short: "추가 후 Δ", name: "AFTER_ADD_LIQUIDITY_RETURNS_DELTA" },
  { bit: 0, short: "제거 후 Δ", name: "AFTER_REMOVE_LIQUIDITY_RETURNS_DELTA" },
] as const;

const FLAG_BITS = FLAGS.length;
const ADDRESS_BITS = 160;
const UPPER_BITS = ADDRESS_BITS - FLAG_BITS;

const SCENES = [
  {
    label: "주소 끝 14비트 읽기",
    values: false,
    summary: `160비트 중 하위 ${FLAG_BITS}비트`,
    focus: "all",
    on: [] as readonly number[],
    result: `Mask = (1 << 14) − 1 · 상위 ${UPPER_BITS}비트는 권한 표시에서 제외`,
    note: `훅 주소는 160비트다. 핵심 계약은 맨 아래 ${FLAG_BITS}비트만 권한 표시로 읽고 나머지 ${UPPER_BITS}비트는 권한 표시로 쓰지 않는다. 칸 하나가 스위치 하나로 1이면 켜지고 0이면 꺼진다.`,
  },
  {
    label: "비트 13~4의 호출 시점",
    values: false,
    summary: "콜백 시점 10개",
    focus: "callback",
    on: [] as readonly number[],
    result: "초기화·유동성 추가·유동성 제거·교환·기부 전후",
    note: "위쪽 10비트는 초기화, 유동성 추가와 제거, 교환, 기부 각각의 앞과 뒤를 표시한다. 관리 계약은 해당 칸이 켜진 시점에만 훅 함수를 호출한다.",
  },
  {
    label: "비트 3~0의 차액 반환 권한",
    values: false,
    summary: "차액 반환 표시 4개",
    focus: "delta",
    on: [] as readonly number[],
    result: "Δ = 라우터가 내거나 받을 양을 적은 값",
    note: "아래 4비트는 훅이 교환이나 유동성 변경에서 생긴 차액을 조정해 반환할 수 있는지 나타낸다. 해당 권한을 켜면 회계 결과도 달라질 수 있다.",
  },
  {
    label: "교환 전후만 켠 훅 예시(가정)",
    values: true,
    summary: "비트 7·6 = 1",
    focus: "all",
    on: [7, 6] as readonly number[],
    result: "교환 순서 · beforeSwap → pool.swap → afterSwap · 다른 시점은 호출 없음",
    note: "주소 끝 14비트가 00000011000000이면 교환 전후 콜백만 켜진다. 유동성 추가나 기부 시에는 이 훅을 부르지 않는다. Δ 칸이 꺼져 있어 차액을 바꿔 반환할 수도 없다.",
  },
  {
    label: "콜백 없이 Δ만 켠 경우",
    values: true,
    summary: "비트 3 = 1, 비트 7 = 0",
    focus: "all",
    on: [3] as readonly number[],
    result: "isValidHookAddress → false · 유효한 훅 주소가 아님",
    note: "교환 전 Δ 권한(비트 3)을 켜고 교환 전 콜백(비트 7)을 끄면 그 권한을 쓸 시점이 없다. 공식 Hooks.sol은 이런 조합을 유효하지 않은 훅 주소로 판정한다.",
  },
  {
    label: "핵심 계약의 확인 범위",
    values: true,
    summary: "권한 조합과 함수 식별자",
    focus: "all",
    on: [7, 6] as readonly number[],
    result: "가격 정책 · 접근 권한 · 업그레이드 안전성은 판정하지 않음",
    note: "관리 계약은 권한 표시의 조합과 콜백이 돌려준 함수 식별자가 맞는지 확인한다. 훅이 실제로 수행하는 동작은 훅과 이를 연결하는 쪽이 책임진다. 훅 주소도 PoolKey에 포함되므로 주소를 바꾸면 PoolId도 달라진다.",
  },
] as const;

const CALLBACK = "#2563eb";
const DELTA = "#d97706";

function BitCell({ flag, scene }: { flag: (typeof FLAGS)[number]; scene: (typeof SCENES)[number] }) {
  const isDelta = flag.bit <= 3;
  const color = isDelta ? DELTA : CALLBACK;
  const inFocus = scene.focus === "all" || (scene.focus === "delta") === isDelta;
  const showValues = scene.values;
  const on = scene.on.includes(flag.bit);
  return (
    <div
      title={flag.name}
      className={`flex min-w-0 flex-col items-center rounded-[4px] border px-0.5 py-1.5 text-center ${isDelta ? "border-dashed" : ""}`}
      style={{
        borderColor: inFocus ? color : "#cbd5e1",
        backgroundColor: on ? color : "transparent",
        opacity: inFocus ? 1 : 0.35,
      }}
    >
      <span className={`font-mono text-xs ${on ? "text-white" : "text-muted-foreground"}`}>{flag.bit}</span>
      <span className={`mt-0.5 font-mono text-sm font-bold leading-5 ${on ? "text-white" : ""}`}>{showValues ? (on ? "1" : "0") : "·"}</span>
      <span className={`mt-0.5 break-words text-xs leading-3 sm:text-xs ${on ? "text-white" : "text-muted-foreground"}`}>{flag.short}</span>
    </div>
  );
}

function Diagram({ active }: { active: number }) {
  const scene = SCENES[active];
  return (
    <div className="min-w-0">
      <div className="flex min-w-0 items-stretch gap-1 font-mono text-xs">
        <div className="flex min-w-0 flex-1 items-center justify-center rounded-[4px] border border-border bg-muted/40 px-2 py-1.5 text-muted-foreground">
          상위 {UPPER_BITS}비트 · 권한 표시에서 제외
        </div>
        <div className="flex flex-none items-center justify-center rounded-[4px] border px-2 py-1.5 font-bold" style={{ borderColor: CALLBACK, color: CALLBACK }}>
          하위 {FLAG_BITS}비트 ↓
        </div>
      </div>
      <div className="mt-2 grid grid-cols-5 gap-1 sm:grid-cols-7 xl:grid-cols-14">
        {FLAGS.map((flag) => <BitCell key={flag.bit} flag={flag} scene={scene} />)}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1.5"><span className="inline-block size-3 rounded-[3px] border" style={{ borderColor: CALLBACK }} />실선은 콜백 시점(비트 13~4)</span>
        <span className="flex items-center gap-1.5"><span className="inline-block size-3 rounded-[3px] border border-dashed" style={{ borderColor: DELTA }} />점선은 차액 Δ 반환 권한(비트 3~0)</span>
        <span className="flex items-center gap-1.5"><span className="inline-block size-3 rounded-[3px]" style={{ backgroundColor: CALLBACK }} />채운 칸 = 1(켜짐), 빈 칸 = 0</span>
      </div>
    </div>
  );
}

export default function HookFlagBitsViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5200);
  const labels = SCENES.map((scene) => scene.label);
  return (
    <VizFrame
      eyebrow="훅 주소에 담긴 권한"
      title="주소 끝 14칸에서 훅 호출 시점과 차액 반환 권한을 읽는다"
      description="칸 하나가 한 비트다. 비트 13부터 0까지 차례로 읽는다. 이 글의 Hooks.sol 원문(v4.0.0)과 같은 순서다."
      note="장면 4~6은 비트 조합을 가정한 예다. 실제 켜진 칸은 훅마다 다르다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="훅 주소 하위 14비트가 콜백 시점과 차액 반환 권한을 나타내는 방식"
        onKeyDown={scenes.onKeyDown}
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div data-viz-live-only className="min-w-0">
          <StableSceneStack
            active={scenes.active}
            scenes={SCENES.map((scene) => (
              <div key={scene.label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <h4 className="break-keep text-base font-bold">{scene.label}</h4>
                <span className="font-mono text-sm font-bold text-primary">{scene.summary}</span>
              </div>
            ))}
          />
          <div className="mt-4 min-w-0"><Diagram active={scenes.active} /></div>
          <StableSceneStack
            active={scenes.active}
            className="mt-3"
            scenes={SCENES.map((scene) => (
              <p key={scene.label} className="break-keep border border-border px-3 py-2 font-mono text-[11px] leading-5 sm:text-xs">{scene.result}</p>
            ))}
          />
          <StableSceneStack
            active={scenes.active}
            className="mt-4"
            scenes={SCENES.map((scene) => (
              <p key={scene.label} className="border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">{scene.note}</p>
            ))}
          />
        </div>
        <AnimatedSceneControls {...scenes} labels={labels} />
        <StaticSceneList labels={labels} notes={SCENES.map((scene) => `${scene.result} — ${scene.note}`)} />
      </div>
    </VizFrame>
  );
}
