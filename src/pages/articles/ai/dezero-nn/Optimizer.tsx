import type { CodeRef } from "@/components/code/types";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";
import OptimizerViz from "./viz/OptimizerViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DZ_OPTIMIZER } from "./viz/section-flows.shorts";
import AdamBiasCorrectionViz from "./viz/AdamBiasCorrectionViz";

export default function Optimizer({ onCodeRef }: { onCodeRef: (key: string, ref: CodeRef) => void }) {
  const open = (key: string) => onCodeRef(key, codeRefs[key]);
  return (
    <section id="optimizer" data-teach-level="2" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Optimizer, gradient와 파라미터별 상태를 묶는 갱신 규칙</h2>
      <div className="not-prose my-8"><ShortExplainer spec={DZ_OPTIMIZER} /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          가장 단순한 기준점은 SGD다. 현재 gradient에 학습률을 곱해 파라미터에서 뺀다. 모델 참조를 받아 파라미터를 순회하게 만들면 새 레이어를 더해도 optimizer 코드는 바뀌지 않고, gradient가 없는 파라미터는 건너뛴다.
        </p>
      </div>
      <AdamBiasCorrectionViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Adam은 파라미터마다 gradient의 1차 모멘트와 제곱 gradient의 2차 모멘트를 저장한다. 두 상태가 0에서 출발해 초기에는 작게 추정되므로 bias correction을 적용하고, 분모가 작아지지 않게 epsilon을 더한다. AdamW는 weight decay를 gradient 기반 update와 떼어 적용하며, Adam에 L2 penalty를 더하기만 하는 방식과는 다르다.
        </p>
      </div>
      <ExplainedFormula
        question="SGD 한 step은 parameter를 어느 쪽으로 얼마나 옮길까?"
        idea={<>Gradient는 loss가 가장 빨리 커지는 방향을 가리키니, 그 반대로 learning rate만큼 움직인다. 이 단순한 update를 기준으로 삼으면 Adam의 state와 bias correction이 무엇을 더하는지 따로 볼 수 있다.</>}
        formula={String.raw`\begin{aligned}
\theta_{t+1}&=\theta_t-\eta g_t,\\
\theta_t=2,\ \eta=0.1,\ g_t=0.5
&\Rightarrow \theta_{t+1}=1.95.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
\theta_{t+1}&=\theta_t-\underbrace{\eta g_t}_{\text{gradient 반대로 이동}},\\
\theta_t=2,\ \eta=0.1,\ g_t=0.5
&\Rightarrow \theta_{t+1}=1.95.
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\theta_{t+1}=\theta_t-\underbrace{\eta g_t}_{\text{gradient 반대로 이동}},\\[9pt]\theta_t=2,\ \eta=0.1,\ g_t=0.5\\[8pt]\Rightarrow \theta_{t+1}=1.95.\end{gathered}`}
        operations={[
          { expression: String.raw`\eta g_t`, annotation: ["loss가 가장 빨리 커지는 방향 g_t에 η를 곱해","그 반대로 뺌: η=0.1, g_t=0.5면 0.05 감소","θ=2 → 1.95"] },
        ]}
        terms={[
          { symbol: "θ_t", name: "current parameter", description: "Update 전에 optimizer가 읽은 parameter 값." },
          { symbol: "g_t", name: "current gradient", description: "현재 batch loss의 θ에 대한 미분." },
          { symbol: "η", name: "learning rate", description: "Gradient 방향을 실제 parameter 이동량으로 바꾸는 양수 scale." },
        ]}
        assumptions={[
          "Gradient는 현재 parameter와 같은 update step에서 계산된 값이다.",
          "momentum·weight decay·gradient clipping이 없는 scalar SGD 예제다.",
          "한 step에서 loss가 줄어도 새 data에서 성능이 좋아진다는 보장은 없다.",
        ]}
        interpretation="Gradient 0.5는 θ를 늘리면 loss가 커진다는 local 신호다. 그래서 θ는 0.05 줄어 1.95가 된다."
      />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>상태는 파라미터와 순서·shape가 같아야</h3>
        <p>
          Adam의 <code>m</code>과 <code>v</code>를 lazy initialization하면 첫 update 때 실제 gradient shape를 보고 배열을 만들 수 있다. 다만 파라미터 순회 순서가 실행마다 바뀌면 상태가 다른 weight에 붙을 수 있어 안정적인 ID나 결정적인 순회가 필요하다. checkpoint에는 weight뿐 아니라 optimizer state와 step도 담아야 같은 학습이 이어진다.
        </p>
      </div>
      <div className="not-prose my-8"><OptimizerViz onOpenCode={open} /></div>
    </section>
  );
}
