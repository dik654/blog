import { StableSceneStack } from "@/components/viz/StableSceneStack";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #preconditioning — 같은 네 수를 묶는 순서만 다른 두 경로.
 * 수식: −0.02/0.19≈−0.105263 → ÷(2+1e−8)≈−0.052632 → θ−0.1×(…)=θ+0.0052631579.
 * 원문: 0.1/0.19≈0.5263157895 → −0.02/(2+1e−8)≈−0.01 → −0.5263…×(−0.01)≈+0.0052631579.
 * 분모: √0.007996/√0.001999=√4=2.
 */
const TILES = [
  { name: "이동 크기 η", value: "0.1" },
  { name: "1−β₁²", value: "0.19" },
  { name: "방향 장부 m", value: "−0.02" },
  { name: "분모", value: "2+10⁻⁸" },
] as const;

const SCENES: readonly {
  label: string;
  summary: string;
  note: string;
  group: readonly number[];
  steps: readonly (readonly [string, string])[];
}[] = [
  {
    label: "9절의 수식 순서",
    summary: "먼저 m을 보정",
    note: "방향 장부의 m을 0.19로 나누면 보정한 m̂가 나온다. 이를 분모로 나누고 학습률을 곱한 뒤 θ에서 뺀다.",
    group: [1, 2],
    steps: [
      ["m̂ = m ÷ 0.19", "≈ −0.105263"],
      ["m̂ ÷ 분모", "≈ −0.052632"],
      ["θ − 0.1 × 위 값", "θ에 약 +0.0052631579"],
    ],
  },
  {
    label: "원문의 순서",
    summary: "먼저 η를 보정",
    note: "코드에서는 η÷0.19를 먼저 구해 step_size에 넣는다. m은 보정하지 않고 분모와 함께 addcdiv_에 넘긴다. 이 연산은 θ에 value×(분자÷분모)를 더하므로 결과는 9절과 같다.",
    group: [0, 1],
    steps: [
      ["step_size = 0.1 ÷ 0.19", "≈ 0.5263157895"],
      ["m ÷ 분모", "≈ −0.01"],
      ["addcdiv_, value = −step_size", "θ에 약 +0.0052631579"],
    ],
  },
  {
    label: "두 분모 비교",
    summary: "둘 다 2+10⁻⁸",
    note: "양의 실수에서는 두 식이 같다. 실제로 계산할 때는 정밀도가 유한해 연산 순서도 확인해야 한다. 두 식 모두 제곱근을 구한 뒤에 ε를 더한다.",
    group: [3],
    steps: [
      ["수식: √v̂ + ε", "√4 + 10⁻⁸"],
      ["원문: √v ÷ √(1−β₂²) + ε", "√0.007996 ÷ √0.001999 + 10⁻⁸"],
      ["두 경로의 값", "2 + 10⁻⁸"],
    ],
  },
];

export default function FactorOrderViz() {
  return (
    <SceneShell
      eyebrow="계산 순서"
      title="네 수를 묶는 순서가 달라도 이동량은 같다"
      description="두 번째로 갱신할 때(t=2) 쓴 네 수다(가정). 각 장면에서 먼저 묶어 계산하거나 비교할 수에 진한 테두리를 둘렀다."
      ariaLabel="수식 순서와 PyTorch 원문 순서가 같은 네 수에서 같은 이동량을 내는 과정"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0 space-y-4">
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 sm:gap-2">
            {TILES.map((tile, index) => {
              const on = SCENES[active].group.includes(index);
              return (
                <div key={tile.name} className={`min-w-0 rounded-lg border bg-background px-1 py-2 text-center ${on ? "border-primary" : "border-border"}`}>
                  <span className={`block text-xs leading-4 ${on ? "font-semibold text-primary" : "text-muted-foreground"}`}>{tile.name}</span>
                  <span className="mt-1 block font-mono text-xs font-semibold sm:text-sm">{tile.value}</span>
                </div>
              );
            })}
          </div>
          <StableSceneStack
            active={active}
            scenes={SCENES.map((scene) => (
              <ol key={scene.label} className="space-y-2">
                {scene.steps.map(([left, right], index) => (
                  <li key={left} className="grid grid-cols-[1.5rem_minmax(0,1fr)] items-baseline gap-1 border-b border-border/60 pb-2 text-sm">
                    <span className="font-mono text-muted-foreground">{index + 1}</span>
                    <span className="flex min-w-0 flex-wrap justify-between gap-x-3">
                      <span className="min-w-0">{left}</span>
                      <span className="min-w-0 break-words font-mono font-semibold">{right}</span>
                    </span>
                  </li>
                ))}
              </ol>
            ))}
          />
        </div>
      )}
    />
  );
}
