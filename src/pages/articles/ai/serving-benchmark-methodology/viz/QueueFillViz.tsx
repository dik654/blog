import { motion } from "framer-motion";
import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

// 정상 상태에서 L = ρ + Lq이고 서버가 바쁜 시간의 비율이 ρ다.
const MU = 10;
const SERVICE = 1 / MU;
const QUEUE_SLOTS = 20;

interface Scene {
  label: string;
  lambda: number;
  note: string;
}

const SCENES: readonly Scene[] = [
  {
    label: "λ = 5 · ρ 50%",
    lambda: 5,
    note: "초당 5개가 들어오고 한 요청이 평균 0.2초 머문다. L = 5 × 0.2 = 1개다. 처리와 대기에 각각 평균 0.1초가 걸려 두 칸이 반씩 찬다.",
  },
  {
    label: "λ = 8 · ρ 80%",
    lambda: 8,
    note: "평균 체류 시간이 0.5초로 늘면 L = 8 × 0.5 = 4개다. 서버는 80%의 시간 동안 바쁘다. 처리 중인 0.8개를 빼면 평균 3.2개가 기다린다.",
  },
  {
    label: "λ = 9.5 · ρ 95%",
    lambda: 9.5,
    note: "평균 체류 시간 2.0초 중 1.9초가 대기 시간이다. L = 9.5 × 2.0 = 19개 중 처리 중인 0.95개를 빼면 평균 18.05개가 기다린다.",
  },
  {
    label: "λ = 12 · ρ > 1",
    lambda: 12,
    note: "초당 평균 12개가 들어오고 서버는 쉬지 않고 일해도 평균 10개를 처리한다. 요청을 버리지 않으면 줄은 장기적으로 초당 평균 2개씩 늘어난다. W와 L의 정상 상태 평균은 없다.",
  },
];

export default function QueueFillViz() {
  const scenes = useAnimatedScenes(SCENES.length, 4600);
  const scene = SCENES[scenes.active];
  const reduced = scenes.reducedMotion;
  const stable = scene.lambda < MU;
  const W = stable ? 1 / (MU - scene.lambda) : null;
  const L = W !== null ? scene.lambda * W : null;
  const rho = scene.lambda / MU;
  const waiting = L === null ? null : L - rho;
  const shown = waiting === null ? QUEUE_SLOTS : Math.ceil(waiting);
  // 체류 시간 막대의 눈금: 2.0초 = 100%
  const scale = (s: number) => `${Math.min(100, (s / 2) * 100)}%`;

  return (
    <VizFrame
      eyebrow="Queue fill · Little's law"
      title="서버 칸은 하나, λ가 μ에 다가갈수록 앞의 줄이 불어난다"
      description="한 칸이 요청 한 개다. 파란색은 처리 중인 요청, 노란색은 기다리는 요청의 평균 개수를 나타낸다. 두 색을 합치면 전체 평균 L = λW다. 아래 막대는 한 요청이 머무는 시간 W를 같은 색으로 나눈다."
      note="서버가 하나인 M/M/1 모형에서 도착은 포아송 과정을 따르고 처리 시간은 지수 분포를 따른다. 평균 0.5개를 처리 중이라는 말은 서버가 절반의 시간 동안 바쁘다는 뜻이다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="도착률에 따른 대기열 길이"
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-full min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div data-viz-live-only className="flex shrink-0 flex-col">
          <div className="flex min-h-[3.7rem] flex-wrap content-start items-baseline justify-between gap-x-2 gap-y-1 sm:min-h-0">
            <h4 className="text-base font-bold">{scene.label}</h4>
            <span className="font-mono text-sm font-bold text-primary">
              {L !== null ? `L = ${scene.lambda} × ${W!.toFixed(1)} = ${L}개` : "정상 상태 없음"}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap justify-between gap-1 text-xs font-bold">
            <span>{stable ? `처리 중 ${rho.toFixed(2)}개` : "서버 포화"}</span>
            <span>{waiting !== null ? `대기 ${waiting.toFixed(2)}개` : "대기 줄이 계속 늘어난다"}</span>
          </div>
          <div aria-hidden="true" className="mt-2 grid grid-cols-[repeat(11,minmax(0,1fr))] gap-1">
            <div className="row-span-2">
              <div className="aspect-square overflow-hidden rounded-sm bg-muted ring-1 ring-inset ring-primary/30">
                <motion.div
                  className="h-full origin-left bg-[#2563eb]"
                  initial={false}
                  animate={{ scaleX: Math.min(1, rho) }}
                  transition={{ duration: reduced ? 0 : 0.3 }}
                />
              </div>
            </div>
            {Array.from({ length: QUEUE_SLOTS }, (_, i) => (
              <div key={i} className="aspect-square overflow-hidden rounded-sm bg-muted ring-1 ring-inset ring-border">
                {i < shown && (
                  <motion.div
                    key={scenes.active}
                    className={`h-full origin-left ${stable ? "bg-[#fbbf24]" : "bg-[#dc2626]"}`}
                    initial={reduced ? false : { scaleX: 0 }}
                    animate={{ scaleX: waiting === null ? 1 : Math.min(1, waiting - i) }}
                    transition={{ duration: reduced ? 0 : 0.2, delay: reduced ? 0 : i * 0.05 }}
                  />
                )}
              </div>
            ))}
          </div>

          <p className="mt-4 text-[11px] font-bold text-muted-foreground">{stable ? "한 요청의 평균 체류 시간 W · 막대 끝 = 2.0초" : "평균 체류 시간에 유한한 한계가 없다"}</p>
          <div className="relative mt-1 h-7 overflow-hidden rounded-sm border border-border">
            {W !== null ? (
              <>
                <motion.div
                  className="absolute inset-y-0 left-0 bg-[#2563eb]"
                  initial={false}
                  animate={{ width: scale(SERVICE) }}
                  transition={{ duration: reduced ? 0 : 0.4 }}
                />
                <motion.div
                  className="absolute inset-y-0 bg-[#fcd34d]"
                  initial={false}
                  animate={{ left: scale(SERVICE), width: scale(W - SERVICE) }}
                  transition={{ duration: reduced ? 0 : 0.6 }}
                />
              </>
            ) : (
              <div className="absolute inset-0 border-r-2 border-dashed border-[#dc2626] bg-[#fee2e2]" />
            )}
          </div>

          <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 font-mono text-xs sm:grid-cols-4">
            <div>
              <dt className="text-muted-foreground">ρ = λ/μ</dt>
              <dd className="font-bold">{Math.round(rho * 100)}%</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">처리</dt>
              <dd className="font-bold text-[#2563eb]">0.1초</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">기다림</dt>
              <dd className="font-bold text-[#b45309]">{W !== null ? `${(W - SERVICE).toFixed(1)}초` : "계속 증가"}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">처리량</dt>
              <dd className="font-bold">{Math.min(scene.lambda, MU)} req/s</dd>
            </div>
          </dl>

          <p className="mt-3 min-h-[10.5rem] border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground min-[390px]:min-h-[9rem] sm:min-h-[3.5rem]">
            {scene.note}
          </p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES.map((s) => s.label)} />
        <ol className="static-reading-only mt-4 space-y-3 text-sm leading-6">
          {SCENES.map((item, index) => <li key={item.label}><strong>{index + 1}. {item.label}</strong><span className="mt-1 block text-muted-foreground">{item.note}</span></li>)}
        </ol>
      </div>
    </VizFrame>
  );
}
