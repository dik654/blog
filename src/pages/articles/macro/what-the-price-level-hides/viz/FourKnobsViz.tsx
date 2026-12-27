import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: four-knobs·not-a-cause 절. 네 경우 모두 Fisher 개정판 19~21쪽의 예시 */
const SCENES = [
  "첫해를 기준으로 삼는다",
  "돈을 두 배 자주 쓰면 가격도 두 배다",
  "물량이 두 배면 가격은 절반이다",
  "돈이 두 배여도 가격은 같을 수 있다",
] as const;

/** [가진 돈 배수, 손 바뀜 배수, 물량 배수] */
const CASES = [
  { m: 1, v: 1, q: 1, label: "기준" },
  { m: 1, v: 2, q: 1, label: "손 바뀜 ×2" },
  { m: 1, v: 1, q: 2, label: "물량 ×2" },
  { m: 2, v: 0.5, q: 1, label: "돈 ×2 · 손 바뀜 ÷2" },
] as const;

const M0 = 5_000_000;
const V0 = 20;

const MONEY_C = "#6366f1";
const TURN_C = "#0ea5e9";
const QTY_C = "#14b8a6";
const PRICE_C = "#ef4444";
const MUTED = "#94a3b8";

export default function FourKnobsViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5200);
  const s = scenes.active;
  const c = CASES[s];
  /** 값 수준은 나머지 셋이 정하면 따라옵니다 */
  const priceIdx = (c.m * c.v) / c.q;

  const ROWS = [
    { key: "m", label: "가진 돈", color: MONEY_C, mult: c.m, base: `${M0 / 10_000}만 달러` },
    { key: "v", label: "손 바뀜", color: TURN_C, mult: c.v, base: `한 해 ${V0}번` },
    { key: "q", label: "오간 물량", color: QTY_C, mult: c.q, base: "기준 물량" },
  ] as const;

  const NOTES = [
    `돈 ${M0 / 10_000}만 달러가 한 해에 ${V0}번씩 손을 바꾸고 그만큼의 물건을 사고판다. 돈의 양과 쓰인 횟수, 물량이 정해지면 물가도 정해진다. 이때를 1로 두고 다음 세 장면과 견준다.`,
    `같은 돈이 한 해에 ${V0 * 2}번씩 쓰이면 오간 돈은 두 배다. 물량은 그대로라 물가가 두 배가 된다. 빵은 0.1달러에서 0.2달러, 석탄은 5달러에서 10달러로 오른다.`,
    `돈의 양과 쓰인 횟수가 그대로인데 물량이 두 배가 됐다. 같은 금액으로 물건을 두 배 사니 가격은 절반이다. 빵은 0.05달러, 석탄은 2.5달러가 된다.`,
    `돈이 두 배로 늘어도 손을 바꾼 횟수가 절반이면 오간 금액은 같다. 물량이 같으면 물가도 그대로다. 피셔(Fisher)도 돈을 두 배로 늘린다고 늘 가격이 두 배가 되지는 않는다고 썼다.`,
  ] as const;

  return (
    <VizFrame
      eyebrow="네 자리"
      title="셋을 알면 나머지가 정해지지만 물가 하나로는 무엇이 바뀌었는지 알 수 없다"
      description="돈의 양과 쓰인 횟수, 거래한 물량이 다르게 바뀌어도 물가는 똑같이 변할 수 있다."
      note="네 경우 모두 피셔(Fisher)의 개정판 19~21쪽에 수치가 있다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="세 자리를 바꿀 때 값 수준이 어떻게 따라오는지"
        onKeyDown={scenes.onKeyDown}
        className="flex h-[min(30rem,calc(100svh-15rem))] min-h-[23rem] min-w-0 flex-col max-[389px]:[&_[data-viz-mobile-controls]>p]:min-h-[3rem] overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">
            Scene · {String(s + 1).padStart(2, "0")}
          </p>
          <h4 className="mt-2 text-base font-bold min-h-[3rem] min-[390px]:min-h-0">{SCENES[s]}</h4>

          <div className="mt-4 w-full min-w-0 overflow-x-auto">
            <svg
              viewBox="0 0 480 200"
              role="img"
              aria-label={SCENES[s]}
              className="h-auto w-full min-w-[30rem] max-w-2xl"
            >
              {ROWS.map((r, i) => {
                const y = 48 + i * 34;
                const w = 92 * r.mult;
                const changed = r.mult !== 1;
                return (
                  <g key={r.key}>
                    <text x={14} y={y + 4} fontSize={8.5} fontWeight={700} fill={r.color}>
                      {r.label}
                    </text>
                    <rect x={86} y={y - 9} width={Math.min(w, 196)} height={18} rx={3} fill={r.color} opacity={changed ? 0.72 : 0.3} />
                    <text x={90 + Math.min(w, 196)} y={y + 4} fontSize={8} fontWeight={700} fill={changed ? r.color : MUTED}>
                      {r.mult === 1 ? r.base : `×${r.mult}`}
                    </text>
                  </g>
                );
              })}

              <line x1={86} y1={154} x2={300} y2={154} stroke={MUTED} strokeWidth={0.75} />
              <text x={14} y={176} fontSize={8.5} fontWeight={700} fill={PRICE_C}>
                값 수준
              </text>
              <rect x={86} y={163} width={Math.min(92 * priceIdx, 196)} height={18} rx={3} fill={PRICE_C} opacity={0.72} />
              <text x={90 + Math.min(92 * priceIdx, 196)} y={176} fontSize={9} fontWeight={700} fill={PRICE_C}>
                ×{priceIdx}
              </text>

              {/* 오른쪽 셈 */}
              <text x={330} y={44} fontSize={8} fontWeight={700} fill={MUTED}>
                건너간 돈
              </text>
              <text x={330} y={64} fontSize={13} fontWeight={700} fill={MONEY_C}>
                ×{c.m * c.v}
              </text>
              <text x={330} y={88} fontSize={8} fontWeight={700} fill={MUTED}>
                건너온 물량
              </text>
              <text x={330} y={108} fontSize={13} fontWeight={700} fill={QTY_C}>
                ×{c.q}
              </text>
              <text x={330} y={134} fontSize={8} fontWeight={700} fill={MUTED}>
                그래서 값 수준
              </text>
              <text x={330} y={156} fontSize={16} fontWeight={700} fill={PRICE_C}>
                ×{priceIdx}
              </text>

              <text x={14} y={196} fontSize={7.5} fill={MUTED}>
                {s === 0
                  ? `기준: 가진 돈 ${M0 / 10_000}만 달러 × 손 바뀜 ${V0}번 = 한 해에 건너간 돈`
                  : s === 1
                    ? "가진 돈은 같은데 오간 돈은 두 배가 됐다"
                    : s === 2
                      ? "같은 돈으로 물건을 두 배 산다"
                      : "두 변화가 서로 상쇄돼 물가는 그대로다"}
              </text>
            </svg>
          </div>

          <p className="mt-5 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground min-h-[12.25rem] min-[390px]:min-h-[8.75rem] sm:min-h-0">
            {NOTES[s]}
          </p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
