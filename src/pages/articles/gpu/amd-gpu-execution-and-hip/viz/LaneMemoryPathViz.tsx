import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: #mechanism — 37번 lane이 읽는 위치와 CDNA4의 읽기 경로.
 * 모든 띠의 가로 위치가 같은 번호 0–63을 뜻하므로 37번 자리가 한 세로줄에 놓입니다.
 * 주소는 37 × 4바이트 = 148바이트, 유효 읽기는 입력 하나당 64 × 4 = 256바이트입니다.
 */
const SCENES = [
  { label: "읽을 위치", summary: "37 × 4 = 148바이트", note: "레인 64개가 웨이브프런트 하나를 이룬다. 원소가 4바이트이므로 37번 레인은 A와 B 각각의 시작점에서 148바이트 떨어진 값을 읽는다." },
  { label: "읽기 경로", summary: "L1 → L2 → Infinity Cache → HBM", note: "캐시는 주 메모리에 가기 전에 값을 찾는 저장소다. L1과 연산 칩(XCD)별 L2, 인피니티 캐시(Infinity Cache)에서도 값을 찾지 못하면 제어기를 거쳐 HBM에서 읽는다." },
  { label: "캐시에서 찾으면", summary: "다음 단계에서 덜 읽는다", note: "L2에서 값을 찾았다고 가정한다. 입력당 유효 데이터가 256바이트로 두 입력을 합치면 512바이트여도 실제 전송량은 계층마다 다를 수 있다." },
  { label: "더하고 쓰기", summary: "레인 64개 → 결과 256바이트", note: "읽은 값은 레인별 VGPR에 놓인다. 벡터 덧셈을 마치면 결과를 쓴다. 쓰기 경로의 캐시는 생략했다." },
] as const;

const W = 340;
const H = 300;
const STRIP_X = 64;
const STRIP_W = 262;
const CELL = STRIP_W / 64;
const X37 = STRIP_X + 37.5 * CELL;
const BLUE = "#2563eb";
const AMBER = "#d97706";
const MUTED = "#64748b";
const LINE = "#94a3b8";

const Y = { lane: 30, vgpr: 60, l1: 84, l2: 124, cache: 162, a: 222, b: 244, out: 266 } as const;

function Strip({ y, label, mark, fillAll = false, color = BLUE }: { y: number; label: string; mark: boolean; fillAll?: boolean; color?: string }) {
  return (
    <g>
      <text x={14} y={y + 12} fontSize={13} fill={MUTED}>{label}</text>
      {fillAll && <rect x={STRIP_X} y={y} width={STRIP_W} height={14} fill={`${color}33`} />}
      <rect x={STRIP_X} y={y} width={STRIP_W} height={14} fill="none" stroke={LINE} strokeWidth={0.75} />
      {[8, 16, 24, 32, 40, 48, 56].map((n) => (
        <line key={n} x1={STRIP_X + n * CELL} x2={STRIP_X + n * CELL} y1={y} y2={y + 14} stroke={LINE} strokeWidth={0.5} />
      ))}
      {mark && <rect x={STRIP_X + 37 * CELL - 1} y={y - 1} width={CELL + 2} height={16} fill={color} />}
    </g>
  );
}

function Layer({ y, name }: { y: number; name: string }) {
  return (
    <g>
      <rect x={6} y={y} width={W - 12} height={26} rx={4} fill="none" stroke={MUTED} strokeWidth={1} />
      <text x={14} y={y + 18} fontSize={13} fontWeight={700} fill={MUTED}>{name}</text>
    </g>
  );
}

export default function LaneMemoryPathViz() {
  const scenes = useAnimatedScenes(SCENES.length, 4600);
  const active = scenes.active;
  const pathEnd = active === 1 ? Y.a - 3 : active === 2 ? Y.l2 + 12 : null;

  return (
    <VizFrame
      eyebrow="실행 단위와 저장소"
      title="37번 레인이 읽은 값은 어느 계층을 거쳐 VGPR에 도착할까?"
      description="MI350X와 MI355X의 CDNA4에서 스레드 64개짜리 블록 하나를 실행한다고 가정한다. 띠의 가로 위치는 원소 번호를 나타낸다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="37번 레인이 읽은 값이 캐시 계층을 거쳐 VGPR에 도착하고 결과를 쓰는 과정"
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-full min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={active}
          scenes={SCENES.map((scene) => (
            <div key={scene.label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h4 className="text-base font-bold">{scene.label}</h4>
              <span className="font-mono text-sm font-bold text-primary">{scene.summary}</span>
            </div>
          ))}
        />
        <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto mt-3 h-auto w-full max-w-[480px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          <rect x={6} y={4} width={W - 12} height={112} rx={4} fill="none" stroke={MUTED} strokeWidth={1} />
          <text x={14} y={20} fontSize={13} fontWeight={700} fill={MUTED}>CU · 웨이브프런트 1개</text>
          <text x={X37} y={Y.lane - 3} textAnchor="middle" fontSize={12} fontWeight={700} fill={BLUE}>37</text>
          <Strip y={Y.lane} label="lane" mark />
          <Strip y={Y.vgpr} label="VGPR" mark={active === 3} fillAll={active === 3} />
          <rect x={14} y={Y.l1} width={W - 28} height={26} rx={4} fill="none" stroke={MUTED} strokeWidth={1} />
          <text x={22} y={Y.l1 + 18} fontSize={13} fontWeight={700} fill={MUTED}>L1</text>
          <Layer y={Y.l2} name="XCD별 L2" />
          <Layer y={Y.cache} name="Infinity Cache · 제어기" />
          <rect x={6} y={198} width={W - 12} height={94} rx={4} fill="none" stroke={MUTED} strokeWidth={1} />
          <text x={14} y={214} fontSize={13} fontWeight={700} fill={MUTED}>HBM · 37번 = 148바이트</text>
          <Strip y={Y.a} label="입력 A" mark={active !== 3} color={BLUE} />
          <Strip y={Y.b} label="입력 B" mark={active !== 3} color={BLUE} />
          <Strip y={Y.out} label="결과" mark={active === 3} fillAll={active === 3} color={AMBER} />
          {pathEnd !== null && (
            <g>
              <line x1={X37} x2={X37} y1={Y.lane + 15} y2={pathEnd} stroke={BLUE} strokeWidth={1.25} />
              <polygon points={`${X37 - 4},${pathEnd - 6} ${X37 + 4},${pathEnd - 6} ${X37},${pathEnd}`} fill={BLUE} />
            </g>
          )}
          {active === 2 && (
            <g>
              <line x1={X37} x2={X37} y1={Y.l2 + 16} y2={Y.a - 3} stroke={LINE} strokeWidth={1} strokeDasharray="3 3" />
              <text x={X37 - 8} y={Y.l2 + 18} textAnchor="end" fontSize={12} fontWeight={700} fill={BLUE}>찾음 (가정)</text>
            </g>
          )}
          {active === 3 && <text x={X37 + 8} y={Y.vgpr - 3} fontSize={12} fontWeight={700} fill={BLUE}>64칸 덧셈</text>}
        </svg>
        <StableSceneStack
          active={active}
          className="mt-3"
          scenes={SCENES.map((scene) => (
            <p key={scene.label} className="border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
              {scene.note}
            </p>
          ))}
        />
        <AnimatedSceneControls {...scenes} labels={SCENES.map((scene) => scene.label)} />
        <StaticSceneList labels={SCENES.map((scene) => scene.label)} notes={SCENES.map((scene) => scene.note)} />
      </div>
    </VizFrame>
  );
}
