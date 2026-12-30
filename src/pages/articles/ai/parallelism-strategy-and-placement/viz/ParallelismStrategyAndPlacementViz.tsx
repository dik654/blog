import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 노드 두 대는 그대로 두고 TP 그룹, 파이프라인 단계, 복제본을 달리 배치한다. */
const SCENES = ["노드 두 대", "A · TP 16", "B · TP 8 × PP 2", "C · TP 8 × DP 2", "토큰당 시간"] as const;

const NOTES = [
  "노드마다 80 GB GPU가 8장씩 있다. 70B 모델의 FP16 가중치 140 GB를 이 16장에 배치한다. 노드 안에서 쓰는 NVSwitch의 대역폭은 900 GB/s다. 두 노드를 잇는 InfiniBand(50 GB/s)의 18배다.",
  "TP 16에서는 GPU 16장의 all-reduce 통신 고리가 두 노드에 걸친다. 층마다 두 번씩, 토큰당 160번 통신한다. 한 번에 1 MB를 주고받는 데 52.5 μs가 걸리므로 통신 시간은 총 8.4 ms다.",
  "TP 8의 all-reduce는 노드 안에서 끝난다. 단계가 바뀔 때만 활성값 1 MB를 한 번 보낸다(35 μs). 토큰 하나는 두 단계를 차례로 거친다. 마이크로배치를 겹쳐도 그 시간은 줄지 않고 처리량만 늘어난다.",
  "노드마다 복제본을 하나씩 두면 두 노드 사이에는 통신이 없다. 노드 안에서 TP 8의 all-reduce에 1.1 ms가 든다. 토큰당 시간(TPOT)은 6.3 ms이고, 요청을 나눠 맡으면 처리량은 복제본 하나일 때의 두 배다.",
  "토큰당 시간은 A가 11 ms, B와 C가 약 6.3 ms다. 통신 시간을 계산 시간으로 나눈 비율 R은 각각 약 3.2, 0.22, 0.21이다. 이 예에서는 A처럼 R이 1을 넘으면 GPU를 더 써도 빨라지지 않는다.",
] as const;

const LINKS = [
  "InfiniBand 50 GB/s",
  "토큰당 all-reduce 160회 · 8.4 ms",
  "토큰당 활성값 1 MB 전송 · 35 μs",
  "전송 없음 · 0바이트",
  "InfiniBand 50 GB/s",
] as const;

const BARS = [
  { name: SCENES[1], comm: 8.4, comp: 2.6 },
  { name: SCENES[2], comm: 1.135, comp: 5.2 },
  { name: SCENES[3], comm: 1.1, comp: 5.2 },
] as const;
const MAX_MS = Math.max(...BARS.map((bar) => bar.comp + bar.comm));
const GPUS = Array.from({ length: 8 }, (_, i) => i);

function gpuLabel(scene: number, node: number, gpu: number) {
  if (scene === 1) return `t${node * 8 + gpu}`;
  if (scene === 2) return `s${node}·t${gpu}`;
  if (scene === 3) return `r${node}·t${gpu}`;
  return `g${gpu}`;
}

function NodeBox({ node, scene }: { node: number; scene: number }) {
  const x = node === 0 ? 16 : 336;
  const linked = scene >= 1 && scene <= 3;
  return (
    <g>
      <text x={x + 6} y={18} fontSize={14} fontWeight={700} fill="currentColor">
        노드 {node} · NVSwitch 900 GB/s
      </text>
      <rect x={x} y={28} width={288} height={88} fill="none" stroke="var(--border)" />
      {GPUS.map((gpu) => {
        const gx = x + 14 + (gpu % 4) * 68;
        const gy = 38 + Math.floor(gpu / 4) * 40;
        return (
          <g key={gpu}>
            <rect x={gx} y={gy} width={56} height={28} fill="var(--primary)" fillOpacity={linked ? 0.14 : 0.04} stroke="var(--border)" />
            <text x={gx + 28} y={gy + 19} fontSize={14} textAnchor="middle" fill="currentColor" className="font-mono">
              {gpuLabel(scene, node, gpu)}
            </text>
            {linked && gpu % 4 !== 3 && (
              <path d={`M${gx + 56} ${gy + 14}h12`} stroke="var(--primary)" strokeDasharray={scene === 2 && node === 1 ? "2 2" : undefined} />
            )}
          </g>
        );
      })}
    </g>
  );
}

function CompactNode({ node, scene }: { node: number; scene: number }) {
  return (
    <div>
      <p className="flex flex-wrap justify-between gap-x-2">
        <strong>노드 {node}</strong>
        <span className="text-muted-foreground">NVSwitch 900 GB/s</span>
      </p>
      <div className="mt-0.5 grid grid-cols-1 gap-0.5 text-center font-mono @min-[5.75rem]:grid-cols-2 @min-[12rem]:grid-cols-4 @min-[24rem]:grid-cols-8">
        {GPUS.map((gpu) => (
          <span key={gpu} className={scene >= 1 && scene <= 3 ? "border border-primary/30 bg-primary/10" : "border border-border"}>
            {gpuLabel(scene, node, gpu)}
          </span>
        ))}
      </div>
    </div>
  );
}

function CompareBars({ scene }: { scene: number }) {
  return (
    <div className="mt-3 grid gap-1.5 tabular-nums">
      <div className="flex flex-wrap items-center gap-x-3">
        <strong>토큰당 시간</strong>
        <span className="flex items-center gap-1"><span className="size-2.5 bg-primary/20" />계산</span>
        <span className="flex items-center gap-1"><span className="size-2.5 bg-primary/80" />통신</span>
      </div>
      {BARS.map((bar, i) => {
        const on = i < scene;
        return (
          <div key={bar.name}>
            <p className="flex flex-wrap justify-between gap-x-2">
              <span className={on ? "font-semibold" : "font-semibold text-muted-foreground"}>{bar.name}</span>
              <span className={on ? "" : "invisible"} aria-hidden={!on}>
                {(bar.comp + bar.comm).toFixed(1)} ms · R {(bar.comm / bar.comp).toFixed(2)}
              </span>
            </p>
            <div
              role="img"
              aria-hidden={!on}
              aria-label={`계산 ${bar.comp} ms, 통신 ${bar.comm} ms`}
              className={`flex h-2 @min-[35rem]:h-3 ${on ? "" : "opacity-20"}`}
            >
              <span className="bg-primary/20" style={{ width: `${(bar.comp / MAX_MS) * 100}%` }} />
              <span className="bg-primary/80" style={{ width: `${(bar.comm / MAX_MS) * 100}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function SceneFigure({ scene }: { scene: number }) {
  // 글의 실제 폭으로 전환한다. 두 배치 모두 같은 GPU 번호와 막대 눈금을 쓴다.
  // 노드 사이의 여러 선은 반복 통신을 뜻한다. 실제 횟수는 아래에 따로 적는다.
  const links = scene === 1 ? 6 : scene === 3 ? 0 : 1;
  const ranges = [0, 1].map((node) =>
    `노드 ${node}에 ${gpuLabel(scene, node, 0)}부터 ${gpuLabel(scene, node, 7)}까지 배치한다.`,
  );
  const link = (
    <StableSceneStack
      active={scene}
      className="my-1 text-center font-semibold text-primary"
      scenes={LINKS.map((label, i) => <p key={i}>노드 사이 · {label}</p>)}
    />
  );
  return (
    <div className="@container mt-3 min-w-0 text-[max(13px,0.75rem)] leading-5">
      <div className="@min-[35rem]:hidden">
        <CompactNode node={0} scene={scene} />
        {link}
        <CompactNode node={1} scene={scene} />
      </div>
      <div className="hidden @min-[35rem]:block">
        <svg
          viewBox="0 0 640 118"
          className="h-auto w-full"
          role="img"
          aria-label={`노드마다 GPU 8장을 NVSwitch 900 GB/s로 연결한다. ${ranges.join(" ")}`}
        >
          <NodeBox node={0} scene={scene} />
          <NodeBox node={1} scene={scene} />
          {Array.from({ length: links }, (_, i) => (
            <path
              key={i}
              d={`M304 ${links === 1 ? 72 : 37 + i * 14}H336`}
              stroke="var(--primary)"
              strokeDasharray={scene === 0 || scene === 4 ? "2 2" : undefined}
            />
          ))}
        </svg>
        {link}
      </div>
      <CompareBars scene={scene} />
    </div>
  );
}

export default function ParallelismStrategyAndPlacementViz() {
  const scenes = useAnimatedScenes(SCENES.length, 3000);
  const s = scenes.active;
  return (
    <VizFrame
      eyebrow="GPU 16장의 병렬화 격자와 배치"
      title="두 노드에 걸친 TP 16에서는 통신 시간이 계산 시간의 약 3배다"
      description="각 칸은 GPU 한 장이다. g는 GPU, t는 텐서 조각, s는 파이프라인 단계, r은 복제본의 번호다. 막대에서 옅은 부분은 계산 시간, 진한 부분은 통신 시간이다. R은 통신 시간을 계산 시간으로 나눈 값이다."
      note="70B FP16 모델의 층 수는 80, 은닉 차원은 8192, 디코딩 배치 크기는 64로 가정했다. 대역폭과 고정 지연 시간(α)은 NVSwitch에서 900 GB/s와 5 μs, InfiniBand에서 50 GB/s와 15 μs로 잡았다. 실제 값은 nccl-tests로 잰다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="GPU 16장을 두 노드에 배치하는 세 가지 방법과 노드 사이의 통신량"
        onKeyDown={scenes.onKeyDown}
        className="flex h-[min(34rem,calc(100svh-15rem))] min-h-[27rem] min-w-0 flex-col overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <StableSceneStack
            active={s}
            scenes={SCENES.map((label) => <h4 key={label} className="text-base font-bold">{label}</h4>)}
          />
          <SceneFigure scene={s} />
          <StableSceneStack
            active={s}
            className="mt-4"
            scenes={NOTES.map((note) => (
              <p key={note} className="border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
                {note}
              </p>
            ))}
          />
        </div>
        <ol className="static-reading-only mt-4 list-decimal space-y-3 pl-5 text-sm leading-6">
          {SCENES.map((label, index) => (
            <li key={label}>
              <strong>{label}</strong>: {NOTES[index]}
            </li>
          ))}
        </ol>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
