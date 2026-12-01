import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 한 Viz 에 한 mechanism: 기동 단계마다 driver/worker process 가 무엇을 하고
 * GPU memory 지도가 어느 구역부터 채워지는지. 모바일은 같은 관계를 세로로 배치한다.
 */
const SCENES = ["Process 분리", "Weight shard 적재", "Profile run", "KV pool 확정", "Warmup · ready"] as const;

const NOTES = [
  "Driver 가 GPU 마다 worker process 를 하나씩 띄웁니다. 아직 GPU memory 는 비어 있고 utilization 상한(0.9 × 80 GB = 72 GB)만 정해져 있습니다.",
  "균등 분할을 가정하면 worker의 GPU에 weight 17.5 GB가 남습니다. disk에서 읽는 양은 checkpoint 배치와 loader에 따라 이보다 클 수 있습니다.",
  "설정에 맞는 dummy 입력으로 activation과 kernel workspace의 peak를 잽니다. 이 그림은 측정값을 4.5 GB라고 가정해 실행 공간을 남깁니다.",
  "72 − 17.5 − 4.5 − 1 = 49 GB 가 KV pool 로 확정되고 driver 의 scheduler 는 이 block 수를 하드 예산으로 받습니다.",
  "선택한 shape를 warmup하고 CUDA graph를 기록합니다(1 GB 가정). 필요한 준비와 대표 입력의 실행을 확인한 뒤 ready 상태가 됩니다.",
] as const;

// GPU bar geometry: 80 GB → 354 px
const BAR_X = 270;
const BAR_W = 354;
const PX_PER_GB = BAR_W / 80;
const SEG = { weight: 17.5, peak: 4.5, graph: 1, kv: 49 } as const;

function Bar({ y, label, stage }: { y: number; label: string; stage: number }) {
  const wX = BAR_X;
  const wW = SEG.weight * PX_PER_GB;
  const pX = wX + wW;
  const pW = SEG.peak * PX_PER_GB;
  const gX = pX + pW;
  const gW = SEG.graph * PX_PER_GB;
  const kX = gX + gW;
  const kW = SEG.kv * PX_PER_GB;
  const uX = BAR_X + 72 * PX_PER_GB;
  return (
    <g>
      <text x={BAR_X} y={y - 6} fontSize="10" fill="currentColor" className="text-muted-foreground">
        {label}
      </text>
      <rect x={BAR_X} y={y} width={BAR_W} height={36} fill="none" stroke="var(--border)" strokeWidth="1" />
      {stage >= 1 && (
        <g>
          <rect x={wX} y={y} width={wW} height={36} fill="var(--primary)" fillOpacity={0.35} stroke="var(--primary)" strokeWidth="1" />
          <text x={wX + 4} y={y + 22} fontSize="10" fill="currentColor" className="text-foreground">
            weight 17.5
          </text>
        </g>
      )}
      {stage >= 2 && (
        <g>
          <rect
            x={pX}
            y={y}
            width={pW}
            height={36}
            fill="var(--primary)"
            fillOpacity={stage === 2 ? 0.1 : 0.18}
            stroke="var(--primary)"
            strokeWidth="1"
            strokeDasharray={stage === 2 ? "3 2" : undefined}
          />
          <text x={pX + pW / 2} y={y + 48} fontSize="9" textAnchor="middle" fill="currentColor" className="text-muted-foreground">
            {stage === 2 ? "peak 4.5" : "ws 4.5"}
          </text>
        </g>
      )}
      {stage >= 3 && (
        <g>
          <rect x={kX} y={y} width={kW} height={36} fill="var(--primary)" fillOpacity={0.2} stroke="var(--primary)" strokeWidth="1" />
          <text x={kX + 6} y={y + 22} fontSize="10" fill="currentColor" className="text-foreground">
            KV pool 49
          </text>
        </g>
      )}
      {stage >= 4 && (
        <g>
          <rect x={gX} y={y} width={gW} height={36} fill="var(--foreground)" fillOpacity={0.5} stroke="none" />
          <text x={gX + gW / 2} y={y - 6} fontSize="9" textAnchor="middle" fill="currentColor" className="text-muted-foreground">
            graph 1
          </text>
        </g>
      )}
      <path d={`M${uX} ${y - 3}V${y + 39}`} stroke="var(--primary)" strokeWidth="1" strokeDasharray="2 2" fill="none" />
      <text x={uX + 3} y={y + 22} fontSize="9" fill="currentColor" className="text-muted-foreground">
        0.9
      </text>
      <text x={BAR_X + BAR_W} y={y - 6} fontSize="9" textAnchor="end" fill="currentColor" className="text-muted-foreground">
        80 GB
      </text>
    </g>
  );
}

function ProcessBox({
  x,
  y,
  w,
  h,
  title,
  sub,
  active,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  active: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={active ? "var(--primary)" : "none"}
        fillOpacity={active ? 0.08 : 0}
        stroke={active ? "var(--primary)" : "var(--border)"}
        strokeWidth="1"
      />
      <text x={x + 8} y={y + 16} fontSize="10" fontWeight="700" fill="currentColor" className="text-foreground">
        {title}
      </text>
      {sub && (
        <text x={x + 8} y={y + 30} fontSize="9" fill="currentColor" className="text-muted-foreground">
          {sub}
        </text>
      )}
    </g>
  );
}

const DRIVER_SUB = ["worker spawn", "load_model 지시", "profile 결과 min 취합", "block 수 확정", "ready · busy loop"] as const;
const WORKER_SUB = ["init_device", "load_model", "profile_run", "initialize_from_config", "capture_model"] as const;

/** 작은 memory 구역의 글자는 막대 안에 넣지 않고 두 GPU가 공유하는 범례로 읽는다. */
function MobileRuntimeDiagram({ stage }: { stage: number }) {
  const memory = [
    { label: "Weight", gb: SEG.weight, start: 1, waiting: "미적재", fill: "bg-primary/35" },
    { label: "Peak / workspace", gb: SEG.peak, start: 2, waiting: "미측정", fill: "bg-primary/15" },
    { label: "CUDA graph", gb: SEG.graph, start: 4, waiting: "미생성", fill: "bg-foreground/50" },
    { label: "KV pool", gb: SEG.kv, start: 3, waiting: "미확정", fill: "bg-primary/20" },
  ];
  const facts = [
    "상한 0.9 × 80 GB = 72 GB",
    "checkpoint 140 GB → rank별 17.5 GB",
    "profile 입력 → peak 4.5 GB (가정)",
    "72 − 17.5 − 4.5 − 1 = 49 GB",
    "capture shapes [1, 2, 4, …] 준비",
  ];

  return (
    <div className="mt-4 min-w-0 sm:hidden">
      <div className={`border px-3 py-2 ${stage === 4 ? "border-primary bg-primary/5" : "border-border"}`}>
        <p className="text-sm font-semibold">Frontend · API server</p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">
          {stage === 4 ? "ready 수신 · 요청 접수" : "tokenize · stream"}
        </p>
      </div>
      <p className="my-2 text-center text-xs leading-5 text-muted-foreground">↓ ZMQ</p>
      <div className="border border-primary bg-primary/5 px-3 py-2">
        <p className="text-sm font-semibold">Driver · EngineCore</p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">scheduler · executor</p>
        <p className="text-xs leading-5">{DRIVER_SUB[stage]}</p>
      </div>

      <div className="ml-3 mt-4 space-y-4 border-l border-border pl-4">
        {[0, 1].map((worker) => (
          <div key={worker} className="relative min-w-0">
            <span aria-hidden="true" className="absolute -left-4 top-3 w-3 border-t border-border" />
            <p className="text-sm font-semibold">Worker {worker} · ModelRunner</p>
            <p className="text-xs leading-5 text-muted-foreground">{WORKER_SUB[stage]}</p>
            <div className="mt-2 flex justify-between gap-2 text-xs leading-5">
              <span>↓ GPU {worker} memory</span>
              <span>80 GB</span>
            </div>
            <div aria-hidden="true" className="relative mt-1 flex h-6 w-full border border-border">
              {memory.map((segment) => (
                <span
                  key={segment.label}
                  className={stage >= segment.start ? `${segment.fill} border-r border-primary/60` : ""}
                  style={{ width: `${segment.gb / 80 * 100}%` }}
                />
              ))}
              <span className="absolute inset-y-0 left-[90%] border-l border-dashed border-primary" />
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 min-h-10 text-sm font-medium leading-5">{facts[stage]}</p>
      <p className="text-xs leading-5 text-muted-foreground">GPU 한 장의 예산 · 점선은 72 GB 상한</p>
      <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-3 text-xs leading-5">
        {memory.map((segment) => (
          <div key={segment.label}>
            <dt className="flex items-center gap-1.5 text-muted-foreground">
              <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 border border-primary/60 ${segment.fill}`} />
              {segment.label}
            </dt>
            <dd className="font-semibold">{stage >= segment.start ? `${segment.gb} GB` : segment.waiting}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function InferenceRuntimeAnatomyViz() {
  const scenes = useAnimatedScenes(SCENES.length, 2800);
  const s = scenes.active;
  return (
    <VizFrame
      eyebrow="Inference runtime 기동"
      title="고정 pool의 준비 예제: weight → peak → KV pool → graph"
      description="Frontend에서 driver와 worker로 이어지는 구조와 worker가 쥔 GPU 두 장의 memory 지도입니다. 모바일에서는 위에서 아래로 읽습니다. 각 장면에서 준비한 값이 다음 단계의 입력이 됩니다."
      note="70B FP16을 TP 8로 균등 분할한 설명용 예산입니다. 모두 십진 GB이며 복제 weight·별도 통신 버퍼는 생략했습니다. Extensible KV 모드의 정확한 기동 순서를 나타내지는 않습니다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="Inference runtime 기동 단계와 GPU memory 지도"
        onKeyDown={scenes.onKeyDown}
        className="flex h-[min(34rem,calc(100svh-15rem))] min-h-[27rem] min-w-0 flex-col overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <h4 className="text-base font-bold">{SCENES[s]}</h4>
          <MobileRuntimeDiagram stage={s} />
          <svg viewBox="0 12 640 281" className="mt-2 hidden h-auto w-full sm:block" aria-hidden="true">
            <ProcessBox x={16} y={16} w={220} h={40} title="Frontend · API server" sub={s === 4 ? "ready 수신 · 요청 접수" : "tokenize · stream"} active={s === 4} />
            <ProcessBox x={16} y={84} w={220} h={44} title="Driver · EngineCore" sub={`scheduler · executor · ${DRIVER_SUB[s]}`} active />
            <ProcessBox x={16} y={168} w={220} h={44} title="Worker 0 · ModelRunner" sub={WORKER_SUB[s]} active={s >= 1} />
            <ProcessBox x={16} y={240} w={220} h={44} title="Worker 1 · ModelRunner" sub={WORKER_SUB[s]} active={s >= 1} />
            <path d="M126 56V84" stroke={s === 4 ? "var(--primary)" : "var(--border)"} strokeWidth="1" strokeDasharray={s === 4 ? undefined : "3 2"} fill="none" />
            <text x={132} y={74} fontSize="9" fill="currentColor" className="text-muted-foreground">
              ZMQ
            </text>
            <path d="M60 128V168M60 212V240" stroke="var(--border)" strokeWidth="1" fill="none" />
            <path d="M236 190H270M236 262H270" stroke={s >= 1 ? "var(--primary)" : "var(--border)"} strokeWidth="1" fill="none" />
            {s === 1 && (
              <text x={300} y={112} fontSize="10" fill="currentColor" className="text-foreground">
                checkpoint 140 GB → rank 별 17.5 GB
              </text>
            )}
            {s === 2 && (
              <text x={300} y={112} fontSize="10" fill="currentColor" className="text-foreground">
                profile 입력 → peak 4.5 GB (가정)
              </text>
            )}
            {s === 3 && (
              <text x={300} y={112} fontSize="10" fill="currentColor" className="text-foreground">
                72 − 17.5 − 4.5 − 1 = 49 GB → block 수
              </text>
            )}
            {s === 4 && (
              <text x={300} y={112} fontSize="10" fill="currentColor" className="text-foreground">
                capture shapes [1, 2, 4, …] 준비
              </text>
            )}
            <Bar y={168} label="GPU 0" stage={s} />
            <Bar y={240} label="GPU 1" stage={s} />
          </svg>
          <p className="mt-2 min-h-[11rem] border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground min-[390px]:min-h-[9.5rem] sm:min-h-0 sm:leading-6">
            {NOTES[s]}
          </p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
