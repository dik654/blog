import type { CodeRef } from "@/components/code/types";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";
import LinearViz from "./viz/LinearViz";
import LinearShapeGridViz from "./viz/LinearShapeGridViz";

export default function LinearLayer({ onCodeRef }: { onCodeRef: (key: string, ref: CodeRef) => void }) {
  const open = (key: string) => onCodeRef(key, codeRefs[key]);
  return (
    <section id="linear" data-teach-level="0" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Linear layer, shape와 초기화까지 정해야 하는 affine transform</h2>
      <LinearShapeGridViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Linear layer의 순전파는 <code>y = xW + b</code> 한 줄이지만, 구현에서는 입력과 weight의 차원, 배치 축, bias broadcasting을 먼저 못 박아야 한다. 이 계약이 흐리면 forward는 우연히 돌아도 backward에서 엉뚱한 축으로 gradient가 더해질 수 있다.
        </p>
        <p>
          weight는 입력 차원(fan-in)에 맞춰 분산을 조절하는 LeCun 방식으로 초기화한다. 예제는 seed를 둔 LCG로 균등 난수를 만들고 Box–Muller transform으로 정규분포를 뽑아, 외부 RNG 없이도 결과가 재현된다. 다만 실제 학습 라이브러리라면 검증된 RNG와 초기화 구현을 쓰는 편이 안전하다.
        </p>
      </div>
      <ExplainedFormula
        question="Batch 4개, input feature 2개, output 3개인 Linear layer의 shape와 parameter 수는 어떻게 정할까?"
        idea={<>sample마다 길이 2 row가 2×3 weight와 곱해져 길이 3 row가 되고, 길이 3 bias가 모든 sample에 broadcast된다. Parameter는 weight 원소와 bias 원소를 더해 센다.</>}
        formula={String.raw`\begin{aligned}
X&\in\mathbb{R}^{4\times2},\quad
W\in\mathbb{R}^{2\times3},\quad b\in\mathbb{R}^{3},\\
Y&=XW+b\in\mathbb{R}^{4\times3},\\
N_{\mathrm{param}}&=2\cdot3+3=9.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
X&\in\mathbb{R}^{4\times2},\quad
W\in\mathbb{R}^{2\times3},\quad b\in\mathbb{R}^{3},\\
Y&=\underbrace{XW+b}_{\text{affine + broadcast}}\in\mathbb{R}^{4\times3},\\
N_{\mathrm{param}}&=\underbrace{2\cdot3+3=9}_{\text{W 원소 + b 원소}}.
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}X\in\mathbb{R}^{4\times2},\\[8pt]W\in\mathbb{R}^{2\times3},\\[8pt]b\in\mathbb{R}^{3},\\[9pt]Y=\underbrace{XW+b}_{\text{affine + broadcast}}\in\mathbb{R}^{4\times3},\\[9pt]N_{\mathrm{param}}=\underbrace{2\cdot3+3=9}_{\text{W 원소 + b 원소}}.\end{gathered}`}
        operations={[
          { expression: String.raw`XW+b`, annotation: ["길이 2 row × 2×3 weight → 길이 3 row","길이 3 bias가 4개 sample 모두에 broadcast","backward: dX 4×2, dW 2×3, db 길이 3"] },
          { expression: String.raw`2\cdot3+3=9`, annotation: ["weight 원소 2×3=6개 + bias 3개","optimizer state·activation memory는 제외"] },
        ]}
        terms={[
          { symbol: "4", name: "batch size", description: "같은 weight를 통과하는 sample 수." },
          { symbol: "2", name: "input dimension", description: "Sample 하나의 feature 수이자 W의 row 수." },
          { symbol: "3", name: "output dimension", description: "Output feature 수이며 W의 column 수이자 bias 길이." },
        ]}
        assumptions={[
          "Row-major 표기는 설명하기 편하려는 것일 뿐 library memory layout과는 별개다.",
          "Bias는 batch 축으로만 broadcast되고 sample마다 따로 parameter가 생기지 않는다.",
          "Parameter 수에는 optimizer state와 intermediate activation memory를 넣지 않는다.",
        ]}
        interpretation="Forward output은 4×3, trainable parameter는 9개다. Backward에서는 dW가 2×3, db가 길이 3, dX가 4×2여야 한다."
      />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>backward는 행렬곱 두 번으로 돌아온다</h3>
        <p>
          출력 gradient가 <code>gy</code>라면 입력 쪽은 <code>gyWᵀ</code>, weight 쪽은 <code>xᵀgy</code>다. bias gradient는 배치 축을 따라 더해야 한다. 이 세 결과의 shape를 수치 gradient와 견주면 행렬곱과 broadcasting 구현을 한꺼번에 검증할 수 있다.
        </p>
      </div>
      <div className="not-prose my-8"><LinearViz onOpenCode={open} /></div>
    </section>
  );
}
