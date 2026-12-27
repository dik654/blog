import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: which-rule — 규칙에 따라 누구의 주의가 움직이는가 */
const SCENES = [
  "아무도 책임지지 않게 두면",
  "일으킨 쪽이 무조건 물면",
  "기준을 넘겼을 때만 물면",
  "기준을 낮게 잡으면 거기서 멈춘다",
] as const;

const OK = "#10b981";
const WARN = "#ef4444";
const ACCENT = "#6366f1";
const MUTED = "#94a3b8";

type Side = {
  injurer: boolean;
  victim: boolean;
  /** 좁은 그림에 맞춰 줄을 나눈 한 문장 */
  note: readonly string[];
  injurerText?: string;
  injurerWhy?: readonly string[];
};

const RULES: Array<{ title: string; detail: string } & Side> = [
  {
    title: "책임 없음",
    detail: "손해는 난 자리에 남는다",
    injurer: false,
    victim: true,
    note: ["일으킨 쪽은 물지 않으니 조심할 이유가 없다"],
  },
  {
    title: "무과실 책임",
    detail: "일으킨 쪽이 결과만으로 문다",
    injurer: true,
    victim: false,
    note: ["당한 쪽은 어차피 다 받으니 조심할 이유가 없다"],
  },
  {
    title: "과실 책임",
    detail: "기준을 넘겼을 때만 문다",
    injurer: true,
    victim: true,
    note: ["일으킨 쪽은 기준을 맞추고,", "남는 손해를 지는 당한 쪽도 조심한다"],
  },
  {
    title: "기준이 낮은 과실 책임",
    detail: "기준이 최적보다 아래에 있다",
    injurer: false,
    victim: true,
    injurerText: "낮은 기준까지만 조심한다",
    injurerWhy: ["그 위로는 조심해도", "면책이 달라지지 않음"],
    note: ["기준만 맞추면 면하니 그 낮은 기준에서 멈춘다"],
  },
];

const CX = 10;
const CW = 136;

export default function LiabilityRuleViz() {
  const scenes = useAnimatedScenes(SCENES.length, 3800);
  const step = scenes.active;
  const rule = RULES[step];
  const both = rule.injurer && rule.victim;

  const NOTES = [
    "손해를 난 자리에 그대로 두면 일으킨 쪽은 아무것도 물지 않는다. 조심해 봐야 비용만 자기 몫이라 조심할 이유가 없고, 당한 쪽 혼자 조심하게 된다.",
    "결과만으로 물게 하면 거꾸로다. 일으킨 쪽은 이제 사고 손해를 자기 것으로 보고 앞 절의 계산을 하지만, 당한 쪽은 어차피 다 받으니 조심할 이유가 사라진다.",
    "기준을 넘겼을 때만 물게 하면 둘 다 움직인다. 일으킨 쪽은 기준을 맞춰 책임을 면하려 하고, 기준을 맞춘 사고의 손해는 당한 쪽에 남으니 당한 쪽도 조심한다.",
    "다만 기준이 옳게 잡혔을 때의 이야기다. 기준이 최적보다 낮으면 일으킨 쪽은 그 낮은 기준까지만 조심하고 멈춘다. 결과를 정하는 것은 규칙의 이름이 아니라 기준의 위치다.",
  ] as const;

  return (
    <VizFrame
      eyebrow="책임 규칙"
      title="같은 사고, 규칙마다 다른 조심"
      description="앞 절의 계산은 손해를 지는 쪽만 하게 된다."
      note="양쪽 모두 조심할 수 있는 사고를 전제한 비교다. 한쪽만 조심할 수 있는 사고라면 그쪽에 손해를 지우는 것으로 충분하다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="책임 규칙별 주의 유인"
        onKeyDown={scenes.onKeyDown}
        className="flex h-[min(30rem,calc(100svh-15rem))] min-h-[23rem] min-w-0 flex-col overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">
            Scene · {String(step + 1).padStart(2, "0")}
          </p>
          <h4 className="mt-2 text-base font-bold">{SCENES[step]}</h4>

          <div className="mt-4 w-full min-w-0 overflow-x-auto">
            <svg
              viewBox="0 0 300 228"
              role="img"
              aria-label={SCENES[step]}
              className="mx-auto block h-auto w-full max-w-[24rem]"
            >
              <rect x={10} y={4} width={280} height={40} rx={4} fill={ACCENT} fillOpacity={0.12} stroke={ACCENT} strokeWidth={1} />
              <text x={150} y={21} textAnchor="middle" fontSize={11} fontWeight={700} fill={ACCENT}>
                {rule.title}
              </text>
              <text x={150} y={36} textAnchor="middle" fontSize={9} fill={MUTED}>
                {rule.detail}
              </text>

              {[
                {
                  label: "일으킨 쪽",
                  takes: rule.injurer,
                  text: rule.injurerText,
                  why: rule.injurerWhy,
                },
                { label: "당한 쪽", takes: rule.victim, text: undefined, why: undefined },
              ].map((side, i) => {
                const x = CX + i * (CW + 8);
                const color = side.takes ? OK : WARN;
                return (
                  <g key={side.label}>
                    <rect x={x} y={52} width={CW} height={78} rx={4} fill={color} fillOpacity={0.1} stroke={color} strokeWidth={1} />
                    <text x={x + CW / 2} y={70} textAnchor="middle" fontSize={10} fontWeight={700} fill={color}>
                      {side.label}
                    </text>
                    <text x={x + CW / 2} y={90} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={color}>
                      {side.text ?? (side.takes ? "조심한다" : "조심하지 않는다")}
                    </text>
                    {(side.why ?? [side.takes ? "손해가 자기 몫이 됨" : "조심해도 얻는 것이 없음"]).map((line, row) => (
                      <text key={line} x={x + CW / 2} y={108 + row * 13} textAnchor="middle" fontSize={9} fill={MUTED}>
                        {line}
                      </text>
                    ))}
                  </g>
                );
              })}

              <rect x={10} y={138} width={280} height={28} rx={4} fill={both ? OK : WARN} fillOpacity={0.08} stroke={both ? OK : WARN} strokeWidth={1} />
              <text x={150} y={156} textAnchor="middle" fontSize={10} fontWeight={700} fill={both ? OK : WARN}>
                {both ? "양쪽 다 조심한다" : "한쪽의 주의가 모자란다"}
              </text>

              {rule.note.map((line, row) => (
                <text key={line} x={150} y={186 + row * 14} textAnchor="middle" fontSize={9} fill={MUTED}>
                  {line}
                </text>
              ))}

              {step === 3 && (
                <text x={150} y={220} textAnchor="middle" fontSize={9} fontWeight={700} fill={WARN}>
                  결과를 정하는 것은 규칙 이름이 아니라 기준의 위치다
                </text>
              )}
              {step === 2 && (
                <text x={150} y={220} textAnchor="middle" fontSize={9} fontWeight={700} fill={OK}>
                  기준이 옳게 잡혔다는 전제에서만 이렇게 된다
                </text>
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
