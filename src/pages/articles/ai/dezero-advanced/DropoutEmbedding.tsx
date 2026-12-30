import type { CodeRef } from "@/components/code/types";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";
import DropEmbedViz from "./viz/DropEmbedViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DZ_DROP_EMBED } from "./viz/section-flows.shorts";
import EmbeddingScatterViz from "./viz/EmbeddingScatterViz";

export default function DropoutEmbedding({ onCodeRef }: { onCodeRef: (key: string, ref: CodeRef) => void }) {
  const open = (key: string) => onCodeRef(key, codeRefs[key]);
  return (
    <section id="dropout-embedding" data-teach-level="3" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Dropout과 Embedding, forward의 선택을 backward가 다시 쓴다</h2>
      <div className="not-prose my-8"><ShortExplainer spec={DZ_DROP_EMBED} /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Inverted dropout은 학습 중에 확률 <code>p</code>로 원소를 0으로 만들고, 남은 값에 <code>1/(1-p)</code>를 곱해 출력의 기댓값을 지킨다. backward도 같은 mask를 써야 하므로 forward에서 만든 mask를 저장한다. 평가 모드에서는 무작위성 없이 입력을 그대로 돌려준다.
        </p>
      </div>
      <div className="not-prose my-8"><EmbeddingScatterViz /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Embedding은 정수 ID에 해당하는 weight 행을 고르는 lookup이다. one-hot vector와 행렬 전체를 곱하지 않고 필요한 행만 읽으니 계산량이 준다. backward는 forward에서 쓴 ID를 기억했다가 그 행에 gradient를 scatter-add하고, 같은 ID가 여러 번 나오면 기여를 더한다.
        </p>
      </div>
      <ExplainedFormula
        question="Inverted dropout은 일부 값을 0으로 만드는데 평균 출력은 왜 그대로일까?"
        idea={<>값은 keep probability만큼만 남으니, 남은 값을 그 확률로 나눠 키운다. Drop되면 0, keep되면 x/(1-p)이고 두 경우를 각 확률로 가중해 평균하면 원래 x가 나온다.</>}
        formula={String.raw`\begin{aligned}
y&=\frac{m}{1-p}x,\quad m\sim\operatorname{Bernoulli}(1-p),\\
x=2,\ p=.25&\Rightarrow y\in\{0,\ 2/.75\},\\
\mathbb{E}[y]&=.25\cdot0+.75\cdot(2/.75)=2.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
y&=\underbrace{\frac{m}{1-p}}_{\text{keep이면 확대}}x,\quad \underbrace{m\sim\operatorname{Bernoulli}(1-p)}_{\text{원소별 keep mask}},\\
x=2,\ p=.25&\Rightarrow \underbrace{y\in\{0,\ 2/.75\}}_{\text{drop 0, keep 약 2.667}},\\
\mathbb{E}[y]&=\underbrace{.25\cdot0}_{\text{drop 25\%}}+\underbrace{.75\cdot(2/.75)}_{\text{keep 75\%}}=2.
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}y=\underbrace{\frac{m}{1-p}}_{\text{keep이면 확대}}x,\\[8pt]\underbrace{m\sim\operatorname{Bernoulli}(1-p)}_{\text{원소별 keep mask}},\\[9pt]x=2,\ p=.25\\[8pt]\Rightarrow \underbrace{y\in\{0,\ 2/.75\}}_{\text{drop 0, keep 약 2.667}},\\[9pt]\mathbb{E}[y]=\underbrace{.25\cdot0}_{\text{drop 25\%}}\\[8pt]{}+\underbrace{.75\cdot(2/.75)}_{\text{keep 75\%}}=2.\end{gathered}`}
        operations={[
          { expression: String.raw`m\sim\operatorname{Bernoulli}(1-p)`, annotation: ["원소마다 1-p 확률로 mask 1(keep),","p 확률로 mask 0(drop)을 뽑음"] },
          { expression: String.raw`\frac{m}{1-p}`, annotation: ["keep된 값만 1/(1-p)배로 키움","p=.25면 2가 2/.75≈2.667"] },
          { expression: String.raw`.75\cdot(2/.75)`, annotation: ["keep 확률 .75 × 확대값 2/.75 = 2","drop 쪽 .25·0을 더해도 평균은 x=2"] },
        ]}
        terms={[
          { symbol: "p", name: "drop probability", description: "Train mode에서 activation을 0으로 만드는 확률." },
          { symbol: "m", name: "keep mask", description: "Forward에서 sampling해 backward에 그대로 다시 쓰는 0·1 mask." },
          { symbol: "1/(1−p)", name: "inverted scale", description: "Keep된 activation을 키워 conditional expectation을 지키는 배율." },
        ]}
        assumptions={[
          "Mask sampling은 입력값과 독립이고 0≤p<1이다.",
          "식은 train mode의 것이고, eval mode에서는 mask와 scaling 없이 y=x다.",
          "Expectation이 같아도 실행마다 출력이 같거나 variance가 준다는 뜻은 아니다.",
        ]}
        interpretation="입력 2는 25% 확률로 0, 75% 확률로 약 2.667이 되니 평균은 2다. backward에 같은 mask를 쓰지 않으면 forward가 고른 경로와 다른 gradient가 흐른다."
      />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>실행 모드와 랜덤 상태도 재현 대상</h3>
        <p>
          Dropout의 train/eval 전환을 전역 boolean 하나로만 관리하면 중첩 평가나 병렬 실행에서 상태가 새기 쉽다. 가능하면 모델이나 execution context에 모드를 명시하고 RNG seed와 state도 checkpoint에 넣는다. Embedding은 음수나 범위 밖 ID를 분명히 거부하고, padding index의 gradient를 어떻게 다룰지도 따로 정해 둔다.
        </p>
      </div>
      <div className="not-prose my-8"><DropEmbedViz onOpenCode={open} /></div>
    </section>
  );
}
