import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: overview·why-regulate — 한 칸의 손실이 그물을 타고 번지는 경로 */
const SCENES = [
  "한 은행에서 손실이 난다",
  "받지 못한 결제 대금이 손실이 된다",
  "급매로 다른 은행의 자산 평가액도 줄어든다",
  "은행 A의 결정에 다른 은행도 비용을 치른다",
] as const;

const NOTES = [
  "자산이 깎이면 먼저 그 은행의 자본이 줄어든다. 여기까지는 그 은행의 문제이다.",
  "은행 A가 정산 전에 무너지면 은행 B가 결제 대금의 일부나 전부를 받지 못할 수 있다.",
  "자산을 급히 팔면 가격이 내려가고, 같은 자산을 들고 있던 다른 기관의 장부도 함께 깎인다.",
  "결정에 참여하지 않은 은행들도 손실을 부담한다. 각자 정한 자본으로는 사회 전체가 질 손실에 충분히 대비하지 못할 수 있다.",
] as const;

const OK = "#10b981";
const WARN = "#ef4444";
const MUTED = "#94a3b8";

const BANKS = [
  { id: "A", label: "은행 A", x: 8, y: 92 },
  { id: "B", label: "은행 B", x: 144, y: 46 },
  { id: "C", label: "은행 C", x: 144, y: 138 },
  { id: "D", label: "은행 D", x: 280, y: 92 },
];

const NODE_W = 72;
const NODE_H = 32;

/** 각 장면에서 손실이 닿은 기관 */
const HIT: Record<number, string[]> = {
  0: ["A"],
  1: ["A", "B"],
  2: ["A", "B", "C", "D"],
  3: ["A", "B", "C", "D"],
};

export default function ContagionViz() {
  const scenes = useAnimatedScenes(SCENES.length, 3400);
  const step = scenes.active;
  const hit = new Set(HIT[step]);

  return (
    <VizFrame
      eyebrow="손실의 전염"
      title="은행 A가 입은 손실이 다른 은행에 번지는 과정"
      description="결제받을 돈이 남아 있을 때와 같은 자산을 보유할 때를 비교한다."
      note="기관 수와 연결은 구조를 보이기 위한 단순화이다. 실제 금융망은 훨씬 조밀하고 비은행 기관도 포함한다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="미결제 대금과 급매를 통한 손실 전파"
        onKeyDown={scenes.onKeyDown}
        className="flex h-[min(30rem,calc(100svh-15rem))] min-h-[23rem] min-w-0 flex-col overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">
            장면 · {String(step + 1).padStart(2, "0")}
          </p>
          <h4 className="mt-2 text-base font-bold">{SCENES[step]}</h4>

          <div className="mt-4 w-full min-w-0 overflow-x-auto">
            <svg
              viewBox="0 0 360 200"
              role="img"
              aria-label={SCENES[step]}
              className="h-auto w-full max-w-[30rem] mx-auto"
            >
              <line
                x1={BANKS[0].x + NODE_W}
                y1={BANKS[0].y + 10}
                x2={BANKS[1].x}
                y2={BANKS[1].y + NODE_H / 2}
                stroke={step >= 1 ? WARN : MUTED}
                strokeWidth={step >= 1 ? 1.25 : 1}
              />
              <text x={88} y={58} textAnchor="middle" fontSize={11} fill={step >= 1 ? WARN : MUTED}>
                미결제 잔액
              </text>

              <line
                x1={BANKS[1].x + NODE_W}
                y1={BANKS[1].y + NODE_H / 2}
                x2={BANKS[3].x}
                y2={BANKS[3].y + 10}
                stroke={step >= 2 ? WARN : MUTED}
                strokeWidth={1}
                strokeDasharray="4 3"
              />
              <line
                x1={BANKS[2].x + NODE_W}
                y1={BANKS[2].y + NODE_H / 2}
                x2={BANKS[3].x}
                y2={BANKS[3].y + NODE_H - 8}
                stroke={step >= 2 ? WARN : MUTED}
                strokeWidth={1}
                strokeDasharray="4 3"
              />

              {step >= 2 && (
                <g>
                  <rect x={112} y={176} width={148} height={18} fill={WARN} fillOpacity={0.08} stroke={WARN} strokeWidth={1} />
                  <text x={186} y={189} textAnchor="middle" fontSize={11} fontWeight={700} fill={WARN}>
                    같은 자산을 함께 보유
                  </text>
                  <line x1={BANKS[2].x + 20} y1={BANKS[2].y + NODE_H} x2={166} y2={176} stroke={WARN} strokeWidth={1} strokeDasharray="3 3" />
                  <line x1={BANKS[3].x + 20} y1={BANKS[3].y + NODE_H} x2={248} y2={176} stroke={WARN} strokeWidth={1} strokeDasharray="3 3" />
                </g>
              )}

              {BANKS.map((bank) => {
                const struck = hit.has(bank.id);
                const color = struck ? WARN : OK;
                return (
                  <g key={bank.id}>
                    <rect
                      x={bank.x}
                      y={bank.y}
                      width={NODE_W}
                      height={NODE_H}
                      fill={color}
                      fillOpacity={struck ? 0.16 : 0.07}
                      stroke={color}
                      strokeWidth={struck ? 1.25 : 1}
                    />
                    <text x={bank.x + NODE_W / 2} y={bank.y + 20} textAnchor="middle" fontSize={13} fontWeight={700} fill={color}>
                      {bank.label}
                    </text>
                  </g>
                );
              })}

              {step === 0 && (
                <text x={8} y={150} fontSize={12} fill={WARN}>
                  자산 하락 → 자본 감소
                </text>
              )}

              {step === 3 && (
                <g>
                  <rect x={238} y={26} width={114} height={52} fill={WARN} fillOpacity={0.06} stroke={WARN} strokeWidth={1} />
                  <text x={295} y={44} textAnchor="middle" fontSize={12} fontWeight={700} fill={WARN}>
                    결정은 A가
                  </text>
                  <text x={295} y={58} textAnchor="middle" fontSize={12} fontWeight={700} fill={WARN}>
                    비용은 B·C·D도
                  </text>
                  <text x={295} y={72} textAnchor="middle" fontSize={11} fill={MUTED}>
                    외부효과
                  </text>
                </g>
              )}
            </svg>
          </div>

          <p className="mt-5 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
            {NOTES[step]}
          </p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
