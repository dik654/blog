import LstmSceneShell from "./LstmSceneShell";

/**
 * 본문 대응: #gates — [xₜ;hₜ₋₁]를 한 번 곱해 4H 출력을 만들고 H씩 네 구간으로 나눈다.
 * 구간 순서는 라이브러리마다 다를 수 있다(i,f,g,o 또는 i,f,o,g). 순서가 다른 체크포인트를
 * 그대로 복사하면 후보 구간과 출력 게이트 구간이 뒤바뀐다.
 */
type Part = { key: string; act: string; range: string; tone: "gate" | "cand" };

const PART: Record<"f" | "i" | "g" | "o", Part> = {
  f: { key: "f", act: "σ", range: "0~1 남김", tone: "gate" },
  i: { key: "i", act: "σ", range: "0~1 기록", tone: "gate" },
  g: { key: "g", act: "tanh", range: "−1~1 후보", tone: "cand" },
  o: { key: "o", act: "σ", range: "0~1 출력", tone: "gate" },
};

const ARTICLE_ORDER = [PART.f, PART.i, PART.g, PART.o];
const SAVED = [PART.i, PART.f, PART.g, PART.o];
const READ = [PART.i, PART.f, PART.o, PART.g];

const SCENES = [
  {
    label: "두 입력",
    summary: "uₜ = [xₜ ; hₜ₋₁]",
    note: "세 게이트와 후보 값을 구할 때 모두 같은 입력을 쓴다. 지금 읽은 입력 xₜ 뒤에 직전 은닉 상태 hₜ₋₁을 이어 붙인 벡터가 uₜ다.",
  },
  {
    label: "행렬 곱",
    summary: "aₜ = W·uₜ + b",
    note: "네 묶음에 쓸 가중치를 한 행렬 W에 모은 뒤 한 번에 곱하고 편향을 더한다. 은닉 상태의 크기가 H라면 점수 벡터 aₜ의 길이는 4H다.",
  },
  {
    label: "네 구간",
    summary: "시그모이드 세 번 · tanh 한 번",
    note: "길이 4H를 H씩 넷으로 나눈다. 세 구간은 시그모이드를 거쳐 0과 1 사이의 비율이 된다. 남은 구간은 tanh로 −1과 1 사이의 후보 값을 만든다. 여기서는 식과 같은 f, i, g, o 순서로 그렸다.",
  },
  {
    label: "순서를 바꾸면",
    summary: "3번과 4번이 뒤바뀐다",
    note: "i, f, g, o로 저장한 가중치를 i, f, o, g 순서로 읽으면 어떻게 될까? 후보 자리에 출력 게이트가 오고 출력 게이트 자리에 후보가 온다. 모양이 같아도 계산은 틀린다.",
  },
] as const;

function Seg({ part, warn = false, dim = false }: { part: Part; warn?: boolean; dim?: boolean }) {
  const tone = part.tone === "cand" ? "border-amber-600/70 bg-amber-500/[0.07]" : "border-primary/50 bg-primary/[0.05]";
  return (
    <div className={`min-w-0 rounded-md border px-0.5 py-2 text-center ${warn ? "border-red-600 bg-red-500/[0.07]" : tone} ${dim ? "opacity-40" : ""}`}>
      <p className="font-mono text-sm font-bold">a_{part.key}<br />↓<br />{part.key}ₜ</p>
      <p className="mt-1 font-mono text-sm text-muted-foreground">{part.act}</p>
      <p className="mt-1 break-keep text-sm leading-5 text-muted-foreground">{part.range}</p>
    </div>
  );
}

function Concat({ faded = false }: { faded?: boolean }) {
  return (
    <div className={`grid grid-cols-[1fr_1fr] gap-px rounded-md border border-border bg-border ${faded ? "opacity-60" : ""}`}>
      <div className="bg-background px-2 py-3 text-center"><p className="font-mono text-sm font-bold">xₜ</p><p className="mt-1 text-sm text-muted-foreground">현재 입력</p></div>
      <div className="bg-background px-2 py-3 text-center"><p className="font-mono text-sm font-bold">hₜ₋₁</p><p className="mt-1 text-sm text-muted-foreground">직전 은닉 상태 (H)</p></div>
    </div>
  );
}

function FourH({ labels }: { labels: readonly string[] }) {
  return (
    <div className="grid grid-cols-4 gap-px rounded-md border border-border bg-border">
      {labels.map((label, index) => (
        <div key={`${label}-${index}`} className="bg-background px-1 py-2 text-center font-mono text-sm font-bold">{label}</div>
      ))}
    </div>
  );
}

function Down({ text }: { text: string }) {
  return <p className="my-2 text-center font-mono text-sm text-primary">↓ {text}</p>;
}

export default function FusedGateSplitViz() {
  return (
    <LstmSceneShell
      eyebrow="게이트와 후보의 계산"
      title="한 번에 계산한 점수 4H개를 H개씩 나눈다"
      description="결과의 네 칸은 각각 길이가 H다. 처음 두 입력은 비교하기 쉽게 같은 폭으로 그렸고 실제 xₜ의 길이는 H와 다를 수 있다."
      note="i, f, g, o와 i, f, o, g는 서로 다른 저장 순서의 예다. 실제 체크포인트에서는 라이브러리가 어떤 순서를 쓰는지 확인한다."
      ariaLabel="두 입력을 이어 붙여 계산한 점수를 네 묶음으로 나누고 순서가 바뀐 경우를 비교하는 그림"
      scenes={SCENES}
      render={(active) => {
        if (active === 0) {
          return (
            <div className="mx-auto max-w-xl">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-md border border-dashed border-border px-2 py-3 text-center"><p className="font-mono text-sm font-bold">xₜ</p><p className="mt-1 text-sm text-muted-foreground">현재 입력</p></div>
                <div className="rounded-md border border-dashed border-border px-2 py-3 text-center"><p className="font-mono text-sm font-bold">hₜ₋₁</p><p className="mt-1 text-sm text-muted-foreground">직전 은닉 상태 (H)</p></div>
              </div>
              <Down text="이어 붙이기" />
              <Concat />
              <p className="mt-3 text-center text-sm text-muted-foreground">네 계산에 모두 uₜ를 쓴다.</p>
            </div>
          );
        }
        if (active === 1) {
          return (
            <div className="mx-auto max-w-xl">
              <Concat faded />
              <Down text="W·uₜ + b  (행렬 곱 한 번)" />
              <FourH labels={["H", "H", "H", "H"]} />
              <p className="mt-2 text-center font-mono text-sm text-muted-foreground">aₜ 길이 = 4H</p>
            </div>
          );
        }
        if (active === 2) {
          return (
            <div className="mx-auto max-w-xl">
              <FourH labels={["a_f", "a_i", "a_g", "a_o"]} />
              <Down text="구간마다 다른 함수" />
              <div className="grid grid-cols-4 gap-1">
                {ARTICLE_ORDER.map((part) => <Seg key={part.key} part={part} />)}
              </div>
            </div>
          );
        }
        return (
          <div className="mx-auto max-w-xl space-y-3">
            <div>
              <p className="mb-1.5 text-sm font-semibold">저장한 순서 i, f, g, o</p>
              <div className="grid grid-cols-4 gap-1">{SAVED.map((part, index) => <Seg key={part.key} part={part} warn={index >= 2} dim={index < 2} />)}</div>
            </div>
            <p className="text-center font-mono text-sm text-red-700 dark:text-red-400">↓ 자리를 바꾸지 않고 복사</p>
            <div>
              <p className="mb-1.5 text-sm font-semibold">읽는 쪽 순서 i, f, o, g</p>
              <div className="grid grid-cols-4 gap-1">{READ.map((part, index) => <Seg key={part.key} part={part} warn={index >= 2} dim={index < 2} />)}</div>
            </div>
          </div>
        );
      }}
    />
  );
}
