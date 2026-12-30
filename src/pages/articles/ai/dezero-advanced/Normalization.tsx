import type { CodeRef } from "@/components/code/types";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";
import NormViz from "./viz/NormViz";
import NormAxisViz from "./viz/NormAxisViz";

export default function Normalization({ onCodeRef }: { onCodeRef: (key: string, ref: CodeRef) => void }) {
  const open = (key: string) => onCodeRef(key, codeRefs[key]);
  return (
    <section id="normalization" data-teach-level="2" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">LayerNorm은 어느 축을 잴까?</h2>
      <div className="not-prose my-8"><NormAxisViz /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          LayerNorm은 마지막 feature 축에서 평균과 분산을 구해 <code>(x-mean)/sqrt(var+eps)</code>로 값을 정규화한다. 배치 전체의 통계를 쓰는 BatchNorm과 달리 sample마다 따로 계산하므로, 배치 크기나 시퀀스 길이가 달라도 규칙이 그대로다.
        </p>
        <p>
          정규화한 뒤에는 학습 가능한 <code>gamma</code>와 <code>beta</code>로 scale과 shift를 건다. gamma를 1, beta를 0으로 두고 시작하면 처음에는 정규화된 값이 그대로 나가고, 학습이 진행되면서 레이어가 필요한 표현 범위를 되찾을 수 있다.
        </p>
      </div>
      <ExplainedFormula
        question="한 sample의 feature [1,3]을 LayerNorm하면 어떤 값이 될까?"
        idea={<>Feature 축 평균을 빼고 같은 축의 population variance에 epsilon을 더한 값의 제곱근으로 나눈다. Epsilon은 분산이 0에 가까울 때 분모가 0이 되지 않게 막고, 그 뒤의 scale과 shift는 gamma와 beta가 학습한다.</>}
        formula={String.raw`\begin{aligned}
\mu&=(1+3)/2=2,\\
\sigma^2&=((1-2)^2+(3-2)^2)/2=1,\\
\hat{x}&=(x-\mu)/\sqrt{\sigma^2+\varepsilon}
\approx[-1,1].
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
\mu&=\underbrace{(1+3)/2=2}_{\text{feature 축 평균}},\\
\sigma^2&=\underbrace{((1-2)^2+(3-2)^2)/2=1}_{\text{population variance}},\\
\hat{x}&=\underbrace{(x-\mu)}_{\text{평균 빼기}}/\underbrace{\sqrt{\sigma^2+\varepsilon}}_{\text{표준편차로 scale}}
\approx[-1,1].
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\mu=\underbrace{(1+3)/2=2}_{\text{feature 축 평균}},\\[9pt]\sigma^2\\[8pt]=\underbrace{\begin{gathered}((1-2)^2+(3-2)^2)\\[8pt]/2=1\end{gathered}}_{\text{population variance}},\\[9pt]\hat{x}=\underbrace{(x-\mu)}_{\text{평균 빼기}}/\underbrace{\sqrt{\sigma^2+\varepsilon}}_{\substack{\text{표준편차로}\\[2pt]\text{scale}}}\\[8pt]\approx[-1,1].\end{gathered}`}
        operations={[
          { expression: String.raw`(1+3)/2=2`, annotation: ["한 sample의 feature 1과 3을","feature 축으로 평균내 μ=2"] },
          { expression: String.raw`\begin{gathered}((1-2)^2+(3-2)^2)\\[8pt]/2=1\end{gathered}`, annotation: ["평균과의 제곱 편차를 n=2로 나눈","population variance(n−1 아님) = 1"] },
          { expression: String.raw`(x-\mu)`, annotation: ["[1,3]에서 2를 빼 [-1,1]로 중심 이동"] },
          { expression: String.raw`\sqrt{\sigma^2+\varepsilon}`, annotation: ["√(1+ε)≈1로 나눠 scale을 맞춤","상수 입력이면 ε가 0 나눗셈을 막음"] },
        ]}
        terms={[
          { symbol: "μ", name: "feature mean", description: "이 sample에서 정규화하는 feature의 평균." },
          { symbol: "σ²", name: "population variance", description: "대상 feature 수로 나눈 squared deviation의 평균." },
          { symbol: "ε", name: "stability epsilon", description: "분모가 0이 되거나 지나치게 작아지지 않게 하는 양수." },
        ]}
        assumptions={[
          "설명에서는 ε가 1보다 훨씬 작고 gamma=1, beta=0이라 근사값을 [-1,1]로 적는다.",
          "정규화 축은 마지막 feature 축이고 batch·time 축과 섞지 않는다.",
          "Population variance를 쓰므로 sample variance의 n−1 분모와는 구분한다.",
        ]}
        interpretation="정규화한 두 값은 평균이 0에, variance가 1에 가깝다. 상수 입력에서는 epsilon 덕분에 finite한 0이 나와야 한다."
      />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>정규화 축과 수치 안정성 테스트</h3>
        <p>
          forward에서 구한 normalized value와 inverse standard deviation은 backward가 다시 쓰므로 안전하게 캐시한다. 상수 입력처럼 분산이 0에 가까울 때 NaN이 생기지 않는지, gamma와 beta의 gradient가 정규화 축이 아닌 차원을 올바르게 더하는지는 수치 gradient로 확인한다.
        </p>
      </div>
      <div className="not-prose my-8"><NormViz onOpenCode={open} /></div>
    </section>
  );
}
