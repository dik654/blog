import { StableSceneStack } from "@/components/viz/StableSceneStack";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #parameter-contract — u32 word 8개의 포장.
 * L32=n=8, L64=n/2=4, q_j=m_2j + 2^32·m_(2j+1), INV_w=−p_0⁻¹ mod 2^w. r2는 입력 그대로.
 */
const WORDS = [0, 1, 2, 3, 4, 5, 6, 7];
const PAIRS = [0, 1, 2, 3];
const SUB = "₀₁₂₃₄₅₆₇";

const SCENES = [
  { label: "입력은 여덟 칸", summary: "u32 × 8", note: "GpuField에서 one, r2, modulus를 받는다. 세 배열은 32비트 정수를 낮은 자리부터 순서대로 담는다." },
  { label: "CUDA 경로", summary: "L₃₂ = 8", note: "CUDA 소스는 32비트 정수 하나를 한 칸에 담는다. 입력과 같은 여덟 칸이다." },
  { label: "OpenCL 경로", summary: "L₆₄ = 8 ÷ 2 = 4", note: "이웃한 두 칸을 하나로 합친다. 왼쪽은 하위 32비트, 오른쪽은 상위 32비트다. 네 칸에 같은 256비트를 담는다." },
  { label: "R²는 유지하고 INV는 계산한다", summary: "폭마다 다른 INV", note: "법을 나눠 담은 가장 낮은 자리의 폭이 다르다. 테두리 칸의 값으로 32비트와 64비트에서 INV를 따로 구한다. r2는 입력으로 받은 값을 쓴다." },
] as const;

const FOOT = [
  "아직 입력 배열만 있다.",
  "m₀부터 m₇까지 한 칸씩 쓴다.",
  "64비트 q₀ = m₀ + 2³²·m₁, q₁ = m₂ + 2³²·m₃, …",
  "INV_w = −p₀⁻¹ mod 2^w",
];

function Cell({ text, on, strong = false }: { text: string; on: boolean; strong?: boolean }) {
  return (
    <div className={`flex h-9 min-w-0 items-center justify-center rounded border font-mono text-xs sm:text-sm ${strong ? "border-primary bg-background font-bold text-primary" : on ? "border-border bg-background" : "border-dashed border-border/50 text-muted-foreground/50"}`}>
      {text}
    </div>
  );
}

function PairCell({ low, on, strong }: { low: number; on: boolean; strong: boolean }) {
  return (
    <div className={`col-span-2 flex h-9 min-w-0 items-center overflow-hidden rounded border font-mono text-xs sm:text-sm ${strong ? "border-primary bg-background font-bold text-primary" : on ? "border-border bg-background" : "border-dashed border-border/50 text-muted-foreground/50"}`}>
      <span className="min-w-0 flex-1 text-center">m{SUB[low]}</span>
      <span className="min-w-0 flex-1 border-l border-border/60 text-center opacity-70">m{SUB[low + 1]}</span>
    </div>
  );
}

export default function LimbPackingViz() {
  return (
    <SceneShell
      eyebrow="장치별 배열"
      title="같은 32비트 정수 여덟 개를 CUDA는 여덟 칸, OpenCL은 네 칸에 담는다"
      description="큰 수를 나눠 담는 한 칸을 림(limb)이라고 한다. 세 줄에서 위아래로 겹치는 칸은 같은 비트 자리를 가리킨다. 16d38ef 판의 입력을 여덟 칸으로 둔 예다."
      ariaLabel="32비트 정수 여덟 개를 CUDA는 32비트 여덟 칸에, OpenCL은 64비트 네 칸에 담는 모습"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0 space-y-4">
          <div className="space-y-1.5">
            <p className="text-sm font-semibold">GpuField가 준 32비트 정수</p>
            <div className="grid grid-cols-8 gap-1">
              {WORDS.map((word) => <Cell key={word} text={`m${SUB[word]}`} on />)}
            </div>
          </div>
          <div className="space-y-1.5">
            <p className={`text-sm font-semibold ${active === 1 || active === 3 ? "" : "text-muted-foreground"}`}>CUDA 소스의 32비트 여덟 칸</p>
            <div className="grid grid-cols-8 gap-1">
              {WORDS.map((word) => <Cell key={word} text={`m${SUB[word]}`} on={active === 1 || active === 3} strong={active === 3 && word === 0} />)}
            </div>
          </div>
          <div className="space-y-1.5">
            <p className={`text-sm font-semibold ${active >= 2 ? "" : "text-muted-foreground"}`}>OpenCL 소스의 64비트 네 칸</p>
            <div className="grid grid-cols-8 gap-1">
              {PAIRS.map((pair) => <PairCell key={pair} low={pair * 2} on={active >= 2} strong={active === 3 && pair === 0} />)}
            </div>
          </div>
          <StableSceneStack
            active={active}
            scenes={FOOT.map((line) => <p key={line} className="font-mono text-sm text-muted-foreground">{line}</p>)}
          />
        </div>
      )}
    />
  );
}
