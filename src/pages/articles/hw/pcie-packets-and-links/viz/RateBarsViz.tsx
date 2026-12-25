import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 한 mechanism: 세대별 x16 막대(헤더 빼기 전, 256바이트 패킷 기준 뺀 뒤)와 100·200·400·800Gb/s 네트워크 선의 위치 관계.
 * 본문 대응: 8절 계산 장부. 4세대 x16 31.508 → 28.8, 5세대 x16 63.015 → 57.6GB/s(패킷당 덧붙임 24바이트 가정, 효율 91.4%).
 * 선: 100·200·400·800Gb/s = 12.5, 25, 50, 100GB/s.
 */
const SCENES = ["표의 값", "헤더를 빼면", "200G와 400G", "800G까지"] as const;

const NOTES = [
  "표에 적힌 한 방향 값은 4세대 x16이 31.5GB/s, 5세대 x16이 63.0GB/s입니다. 아직 패킷 헤더를 빼기 전의 천장입니다.",
  "256바이트 패킷이면 효율이 약 91.4%라서 막대가 28.8GB/s와 57.6GB/s로 짧아집니다. 덧붙임 24바이트는 가정이고 실제 값은 장치마다 다릅니다.",
  "네트워크 선은 비트를 바이트로 바꿔 8로 나눈 위치입니다. 200G는 25GB/s, 400G는 50GB/s라서 4세대 막대 28.8은 200G까지 담고 400G 선에는 못 미칩니다.",
  "5세대 막대 57.6은 400G(50)를 넘지만 800G 선(100GB/s)에는 한참 모자랍니다. 완료와 확인 패킷을 더 빼면 400G 위 여유 약 15%도 줄어듭니다.",
] as const;

const X0 = 70;
const SPAN = 380; // 0~100GB/s
const x = (gbps: number) => X0 + (gbps / 100) * SPAN;
const ROWS = [
  { label: "4세대 천장", value: 31.5, y: 22, kind: "raw" },
  { label: "4세대 헤더 뺌", value: 28.8, y: 54, kind: "net" },
  { label: "5세대 천장", value: 63.0, y: 96, kind: "raw" },
  { label: "5세대 헤더 뺌", value: 57.6, y: 128, kind: "net" },
] as const;
const LINES = [
  { label: "100G", gb: 12.5, minScene: 2 },
  { label: "200G", gb: 25, minScene: 2 },
  { label: "400G", gb: 50, minScene: 2 },
  { label: "800G", gb: 100, minScene: 3 },
] as const;

function Chart({ scene }: { scene: number }) {
  return (
    <svg viewBox="0 0 480 200" className="h-auto w-full" role="img" aria-label={`PCIe 세대별 처리량과 네트워크 선 · ${SCENES[scene]}`}>
      {ROWS.map((row) => {
        const hidden = row.kind === "net" && scene < 1;
        const ghost = row.kind === "raw" && scene >= 1;
        return (
          <g key={row.label} opacity={hidden ? 0 : 1}>
            <text x={6} y={row.y + 14} fontSize={12} fill="#0f172a" fontWeight={600}>{row.label}</text>
            <rect x={X0} y={row.y} width={(row.value / 100) * SPAN} height={20} fill={row.kind === "raw" ? (ghost ? "#cbd5e1" : "#93c5fd") : "#1d4ed8"} />
            <text x={x(row.value) + 4} y={row.y + 14} fontSize={12} fill="#475569">{row.value.toFixed(1)}</text>
          </g>
        );
      })}
      {LINES.map((line) => (
        <g key={line.label} opacity={scene >= line.minScene ? 1 : 0}>
          <line x1={x(line.gb)} y1={14} x2={x(line.gb)} y2={158} stroke="#d97706" strokeWidth={1} strokeDasharray="4 3" />
          <text x={Math.min(x(line.gb), 452)} y={172} textAnchor="middle" fontSize={12} fill="#b45309" fontWeight={600}>{line.label}</text>
          <text x={Math.min(x(line.gb), 452)} y={188} textAnchor="middle" fontSize={12} fill="#b45309">{line.gb}</text>
        </g>
      ))}
      <text x={6} y={188} fontSize={12} fill="#64748b">GB/s</text>
    </svg>
  );
}

export default function RateBarsViz() {
  const scenes = useAnimatedScenes(SCENES.length, 4200);
  const scene = scenes.active;
  return (
    <VizFrame
      eyebrow="세대별 처리량과 네트워크 속도"
      title="4세대와 5세대 x16은 어느 네트워크 선까지 담을까"
      description="한 방향 막대에 100·200·400·800Gb/s 네트워크의 선을 겹쳐 놓고, 헤더를 빼기 전과 뺀 뒤를 견줍니다."
      note="막대는 한 방향이고 패킷당 덧붙임 24바이트(가정), 256바이트 패킷 기준입니다. 완료·확인 패킷은 넣지 않았습니다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="세대별 처리량 막대와 네트워크 선"
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-full min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <p className="text-[11px] font-black text-primary">Scene · {String(scene + 1).padStart(2, "0")}</p>
        <h4 className="mt-2 text-base font-bold">{SCENES[scene]}</h4>
        <div className="mt-3 grid min-w-0 gap-3 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center">
          <div className="w-full min-w-0">
            <StableSceneStack active={scene} scenes={SCENES.map((name, index) => <Chart key={name} scene={index} />)} />
          </div>
          <StableSceneStack
            active={scene}
            scenes={NOTES.map((note) => (
              <p key={note} className="border-l border-primary/50 pl-4 text-sm leading-6 text-muted-foreground lg:leading-7">
                {note}
              </p>
            ))}
          />
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
        <StaticSceneList labels={SCENES} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
