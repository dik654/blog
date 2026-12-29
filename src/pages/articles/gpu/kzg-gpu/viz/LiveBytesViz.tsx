import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: #srs-residency — B_live 예시 n=8, sP=96, sF=32, nq=7, MSM=4096, out=192, 실행 환경=1024.
 * 768 + 256 + 224 + 4096 + 192 + 1024 = 6,560B. 기준점는 768/6560 = 11.7%.
 */
const PARTS = [
  { key: "srs", label: "기준점", calc: "8 × 96", bytes: 768, color: "#2563eb" },
  { key: "coef", label: "계수", calc: "8 × 32", bytes: 256, color: "#475569" },
  { key: "quot", label: "몫의 계수", calc: "7 × 32", bytes: 224, color: "#94a3b8" },
  { key: "msm", label: "MSM 작업 공간", calc: "부분합 저장", bytes: 4096, color: "#475569" },
  { key: "out", label: "출력", calc: "증명 임시 저장", bytes: 192, color: "#94a3b8" },
  { key: "rt", label: "실행 환경", calc: "문맥용 여유분", bytes: 1024, color: "#475569" },
] as const;

const TOTAL = PARTS.reduce<number>((sum, p) => sum + p.bytes, 0);

/** 장면마다 보이는 부품 수 */
const VISIBLE = [1, 3, 4, 6] as const;

const fmt = (n: number) => n.toLocaleString("en-US");

const cumulative = (count: number) => PARTS.slice(0, count).reduce<number>((sum, p) => sum + p.bytes, 0);

const SCENES = [
  {
    label: "기준점만 세면",
    summary: `${fmt(cumulative(1))}B`,
    note: "검사하고 변환한 기준점 하나가 96바이트다. 장치에 계속 두는 여덟 개가 768바이트다. 점선 안에는 다른 자료를 넣을 자리도 필요하다.",
  },
  {
    label: "원래 계수와 몫의 계수를 더하면",
    summary: `${fmt(cumulative(3))}B`,
    note: "원래 계수 여덟 개와 몫의 계수 일곱 개를 동시에 쓴다. 하나가 32바이트이므로 256바이트와 224바이트를 합친 480바이트가 더 필요하다.",
  },
  {
    label: "MSM 작업 공간을 더하면",
    summary: `${fmt(cumulative(4))}B`,
    note: "각 점에 짝지은 스칼라를 곱한 뒤 모두 더하는 MSM에 작업 공간이 4,096바이트 든다. 이 예에서 가장 큰 부분으로 기준점 공간의 다섯 배가 넘는다.",
  },
  {
    label: "출력과 실행 환경까지 더하면",
    summary: `${fmt(TOTAL)}B · SRS ${((cumulative(1) / TOTAL) * 100).toFixed(1)}%`,
    note: "증명 출력에 192바이트, 실행 환경에 1,024바이트를 더하면 최대 6,560바이트다. 기준점이 차지하는 768바이트는 이 예에서 전체의 약 11.7%다.",
  },
] as const;

const W = 480;
const BAR_X = 1;
const BAR_W = W - 2 * BAR_X;
const BAR_Y = 1;
const BAR_H = 28;

function Stack({ count }: { count: number }) {
  const shown = PARTS.slice(0, count);
  const used = cumulative(count);
  return (
    <div className="min-w-0">
      <div className="flex justify-between font-mono text-xs text-muted-foreground">
        <span>0B</span>
        <span>{fmt(TOTAL)}B</span>
      </div>
      <svg viewBox={`0 0 ${W} ${BAR_H + 2}`} className="mt-1 h-auto w-full" role="img" aria-label={`누적 ${fmt(used)}B / 전체 ${fmt(TOTAL)}B`}>
        <rect x={BAR_X} y={BAR_Y} width={BAR_W} height={BAR_H} rx={3} fill="none" stroke="#94a3b8" strokeWidth={1} strokeDasharray="3 3" />
        {shown.map((p, i) => {
          const x = BAR_X + (cumulative(i) / TOTAL) * BAR_W;
          const w = (p.bytes / TOTAL) * BAR_W;
          return <rect key={p.key} x={x} y={BAR_Y} width={Math.max(w - 1, 1)} height={BAR_H} fill={p.color} opacity={0.85} />;
        })}
      </svg>
      <p className="mt-1 text-sm font-bold">누적 {fmt(used)}B</p>
      <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-xs sm:grid-cols-2 sm:text-sm">
        {PARTS.map((p, i) => {
          const on = i < count;
          return (
            <li key={p.key} className={`flex min-w-0 items-center gap-2 ${on ? "" : "opacity-35"}`}>
              <svg width={12} height={12} viewBox="0 0 12 12" aria-hidden className="flex-none">
                <rect x={0} y={0} width={12} height={12} rx={2} fill={on ? p.color : "none"} stroke={p.color} strokeWidth={1} />
              </svg>
              <span className="min-w-0 flex-1">
                <span className="font-semibold">{p.label}</span> <span className="text-muted-foreground">{p.calc}</span>
              </span>
              <span className="flex-none font-mono">{on ? `${fmt(p.bytes)}B` : "−"}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function LiveBytesViz() {
  const scenes = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);

  return (
    <VizFrame
      eyebrow="peak live bytes"
      title="기준점 여덟 개는 필요한 메모리의 일부다"
      description="한 요청에서 동시에 쓰는 버퍼가 가장 클 때의 합은 6,560바이트다. 파란 칸은 기준점이고 나머지 회색 칸은 아래 목록 순서다. 길이는 바이트 수에 비례한다."
      note="점 하나에 96바이트, 계수 하나에 32바이트를 잡았다. 점 여덟 개와 몫의 계수 일곱 개를 쓰는 예다. 실제로는 장치의 정렬 조건을 반영한 할당량을 잰다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="기준점의 크기부터 가장 많이 쓸 때의 합인 6,560바이트까지 더해 가는 과정"
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-full min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scenes.active}
          scenes={SCENES.map((item) => (
            <div key={item.label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h4 className="text-base font-bold">{item.label}</h4>
              <span className="font-mono text-sm font-bold text-primary">{item.summary}</span>
            </div>
          ))}
        />
        <StableSceneStack active={scenes.active} className="mt-4" scenes={VISIBLE.map((count) => <Stack key={count} count={count} />)} />
        <StableSceneStack
          active={scenes.active}
          className="mt-4"
          scenes={SCENES.map((item) => (
            <p key={item.label} className="border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
              {item.note}
            </p>
          ))}
        />
        <AnimatedSceneControls {...scenes} labels={labels} />
        <StaticSceneList labels={labels} notes={SCENES.map((s) => s.note)} />
      </div>
    </VizFrame>
  );
}
