import { motion } from "framer-motion";
import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * KV pool의 token slot을 칸으로 깔고, 요청 하나가 몇 칸을 예약하는지 덮어 본다.
 * 한 mechanism: 동시에 받을 수 있는 요청 수 = pool token ÷ 요청 하나가 예약하는 token.
 * 1칸 = 16,384 token, 요청 하나(65,536 token) = 4칸. 모든 값은 (가정)이다.
 */
const CELL = 16384;
const PER_ROW = 16;
const ROWS = 7;

interface Scene {
  label: string;
  pool: number;
  request: number;
  claimed?: number;
  assumed?: boolean;
  note: string;
}

const SCENES: readonly Scene[] = [
  {
    label: "byte → token slot",
    pool: 40960,
    request: 65536,
    assumed: true,
    note: "(가정) 남은 KV 예산 10 GiB를 token 하나의 KV 256 KiB로 나누면 40,960 token, 곧 2.5칸입니다. 요청 하나(4칸)도 온전히 들어가지 않습니다.",
  },
  {
    label: "Gemma · full 할당",
    pool: 95325,
    request: 65536,
    assumed: true,
    note: "(가정) 80 GiB ÷ 880 KiB = 95,325 token은 5.8칸입니다. 요청 1개(4칸) 뒤에 1.8칸이 남아 95,325 ÷ 65,536 ≈ 1.45입니다.",
  },
  {
    label: "Gemma · local block 회수",
    pool: 906877,
    request: 65536,
    assumed: true,
    note: "(가정) 요청 하나가 5.78 GiB만 잡으면 80 GiB에 13.84개가 들어갑니다. token-equivalent로 쓰면 906,877 token, 55.4칸입니다. 같은 byte인데 칸이 9.5배입니다.",
  },
  {
    label: "Qwen · attention KV만",
    pool: 1310720,
    request: 65536,
    assumed: true,
    note: "(가정) 80 GiB ÷ 64 KiB = 1,310,720 token은 80칸, 정확히 20개입니다. 48개 DeltaNet 층의 request당 recurrent state는 이 계산에 넣지 않았습니다.",
  },
  {
    label: "Muse · 52 KiB",
    pool: 1613193,
    request: 65536,
    assumed: true,
    note: "(가정) 80 GiB ÷ 52 KiB = 1,613,193 token은 98.5칸이고 요청 24개(96칸)를 채우고 2.5칸이 남아 24.61입니다.",
  },
  {
    label: "배수가 어긋나는 로그",
    pool: 100000,
    request: 65536,
    claimed: 5,
    assumed: true,
    note: "(가정) 로그가 100,000 token과 5.00×를 찍었다면 직접 나눗셈은 1.53입니다. 5.00×를 그리려면 빨간 점선까지 20칸이 필요합니다. 차이 3.47×는 표시 단위를 확인하라는 신호입니다.",
  },
  {
    label: "Gemma · max_model_len 절반",
    pool: 95325,
    request: 32768,
    assumed: true,
    note: "(가정) 같은 pool에서 요청 하나의 예약을 32,768 token(2칸)으로 줄이면 2개가 들어가고 1.8칸이 남아 2.91입니다. full 할당에서는 예산이 그대로인데 배수가 두 배입니다.",
  },
  {
    label: "Muse · p95 24k 요청",
    pool: 1613193,
    request: 24576,
    assumed: true,
    note: "(가정) 실제 요청이 p95 길이 24k(1.5칸)라면 같은 98.5칸에 65개가 들어갑니다. 그래서 admission 상한은 max_model_len이 아니라 실제 길이 분포를 재생해 정합니다.",
  },
];

const fmt = (n: number) => n.toLocaleString();

export default function PoolToRequestViz() {
  const scenes = useAnimatedScenes(SCENES.length, 4800);
  const scene = SCENES[scenes.active];
  const reduced = scenes.reducedMotion;
  const poolCells = scene.pool / CELL;
  const unit = scene.request / CELL;
  const fullRequests = Math.floor(scene.pool / scene.request);
  const claimedCells = scene.claimed ? (scene.claimed * scene.request) / CELL : 0;
  const total = ROWS * PER_ROW;

  return (
    <VizFrame
      eyebrow="Memory → admission"
      title="pool의 token 칸을 요청 하나가 예약하는 칸으로 나눠 셉니다"
      description="칸 하나는 16,384 token, 4칸이 max_model_len 65,536 요청 하나입니다. 같은 색 묶음이 요청 하나가 예약한 칸이고 회색은 요청 하나를 채우지 못한 나머지입니다."
      note="모든 장면의 값은 (가정)입니다. 80 GiB 예산과 모델별 token당 byte는 본문 식에서 나옵니다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="KV pool token 칸과 요청 예약 단위"
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-full min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div key={scenes.active} className="flex shrink-0 flex-col">
          <h4 className="text-base font-bold">{scene.label}</h4>

          <div className="mt-3 grid grid-cols-[repeat(16,minmax(0,1fr))] gap-[3px]" aria-label={`pool ${poolCells.toFixed(1)}칸`}>
            {Array.from({ length: total }, (_, i) => {
              const fill = Math.max(0, Math.min(1, poolCells - i));
              const inRequest = i < fullRequests * unit;
              const req = Math.floor(i / unit);
              const color = !inRequest ? "#94a3b8" : req % 2 === 0 ? "#2563eb" : "#60a5fa";
              const overClaim = !fill && scene.claimed && i < claimedCells;
              const delay = reduced ? 0 : 0.2 + i * 0.012;
              return (
                <span
                  key={i}
                  className={`relative h-4 overflow-hidden rounded-[2px] border sm:h-5 ${overClaim ? "border-dashed border-[#dc2626]" : fill ? "border-transparent" : "border-dashed border-border"}`}
                >
                  {fill > 0 ? (
                    <motion.span
                      className="absolute inset-y-0 left-0"
                      style={{ backgroundColor: color }}
                      initial={{ width: "0%" }}
                      animate={{ width: `${fill * 100}%` }}
                      transition={{ delay, duration: reduced ? 0 : 0.2 }}
                    />
                  ) : null}
                </span>
              );
            })}
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 font-mono text-xs sm:grid-cols-4">
            <div>
              <dt className="text-muted-foreground">pool</dt>
              <dd className="font-bold text-foreground">
                {fmt(scene.pool)} = {poolCells.toFixed(1)}칸
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">요청 하나 예약</dt>
              <dd className="font-bold text-foreground">
                {fmt(scene.request)} = {unit}칸
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">pool ÷ 예약</dt>
              <dd className="font-bold text-[#2563eb]">{(scene.pool / scene.request).toFixed(2)}개</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{scene.claimed ? "로그 보고값" : "온전히 들어간 요청"}</dt>
              <dd className={`font-bold ${scene.claimed ? "text-[#dc2626]" : "text-foreground"}`}>
                {scene.claimed ? `${scene.claimed}× = ${claimedCells.toFixed(1)}칸` : `${fullRequests}개`}
              </dd>
            </div>
          </dl>

          <p className="mt-3 min-h-[10.5rem] border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground min-[390px]:min-h-[9rem] sm:min-h-[3.5rem]">
            {scene.note}
          </p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES.map((s) => s.label)} />
      </div>
    </VizFrame>
  );
}
