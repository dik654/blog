import ExplainedFormula from "@/components/ui/explained-formula";
import ScalingDecisionViz from "./viz/ScalingDecisionViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SCALING_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function ScalingLaws() {
  return (
    <section id="scaling-laws" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        스케일링 법칙으로 관측한 범위 안에서 학습 예산을 나눠 본다
      </h2>

      <ShortExplainer spec={SCALING_HEAD_SHORT} />

      <ScalingDecisionViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          Language-model validation loss는 일정 범위 안에서 parameter 수와 training
          token 수에 대해 매끄러운 power-law 경향을 보였다. 이 곡선은 작은 pilot
          run으로 큰 run의 loss를 추정하고 고정 compute를 model과 data에 나누는 데
          쓸모가 있다.
        </p>
        <p className="leading-8">
          다만 architecture·data mixture·optimizer·evaluation domain이 바뀌면
          coefficient도 다시 추정해야 한다.
        </p>
      </div>

      <div id="paper-scaling-laws" className="not-prose mt-8 scroll-mt-24 border-l border-border/80 pl-4">
        <p className="text-xs font-bold text-primary">논문 해설 · Scaling Laws for Neural Language Models</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Kaplan 등은 고정된 실험 family에서 loss가 model size·data·compute에 대해 power-law로 변하는 경향과 compute allocation을
            분석했다. Fitted exponent는 architecture·data·optimization 범위에 딸린 값이다. 특정 capability나 serving cost까지
            직접 예측하는 universal law는 아니다.
          </p>
      </div>
      <div id="paper-chinchilla" className="not-prose mt-6 scroll-mt-24 border-l border-border/80 pl-4">
        <p className="text-xs font-bold text-primary">논문 해설 · Training Compute-Optimal Large Language Models</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Chinchilla 연구는 고정 training compute에서 model parameter와 training token을 함께 늘려야 한다는 배분을 재추정하고 70B
            model을 1.4T token으로 학습해 비교했다.
          </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
            이 비율이 최적이라고 말할 수 있는 범위는 당시 model family·data·FLOP 회계의 training-optimal까지이다.
            Inference traffic과 latency까지 계산에 넣은 product optimum과는 다르다.
          </p>
      </div>

      <ExplainedFormula
        question="Parameter N과 training token D가 늘어날 때 reducible loss를 어떻게 근사하는가?"
        idea={
          <>
            무한한 model·data에서도 남는 irreducible term에 parameter-limited
            term과 data-limited term을 더한다. 각 term은 power law로 줄어들며
            exponent와 coefficient는 실험 family에 fit한다.
          </>
        }
        formula={String.raw`L(N,D)\approx L_\infty+aN^{-\alpha}+bD^{-\beta}`}
        annotatedFormula={String.raw`L(N,D)\approx\underbrace{L_\infty}_{\text{scale로 못 없앨 바닥}}+\underbrace{aN^{-\alpha}}_{\text{model 크기 부족분}}+\underbrace{bD^{-\beta}}_{\text{data 부족분}}`}
        mobileFormula={String.raw`\begin{gathered}
          L(N,D)\approx\underbrace{L_\infty}_{\text{scale로 못 없앨 바닥}}\\[8pt]
          {}+\underbrace{aN^{-\alpha}}_{\text{model 크기 부족분}}\\[8pt]
          {}+\underbrace{bD^{-\beta}}_{\text{data 부족분}}
        \end{gathered}`}
        operations={[
          { expression: String.raw`L_\infty`, annotation: ["model·data가 무한해도 남는 loss","data 분포와 objective가 정하는 바닥"] },
          { expression: String.raw`aN^{-\alpha}`, annotation: ["parameter가 모자라 생기는 loss","N을 키우면 power law로 줄어든다","a·α는 실험 family에 fit한 값"] },
          { expression: String.raw`bD^{-\beta}`, annotation: ["training token이 모자라 생기는 loss","Chinchilla는 70B를 1.4T token으로,","parameter당 약 20 token을 배분"] },
        ]}
        terms={[
          {
            symbol: "L_\\infty",
            name: "irreducible floor",
            description:
              "주어진 data distribution과 objective에서 scale만으로 없애기 어려운 loss floor이다.",
          },
          {
            symbol: "N",
            name: "model parameters",
            description:
              "연구마다 non-embedding parameter 등 counting contract가 다를 수 있다.",
          },
          {
            symbol: "D",
            name: "training tokens",
            description:
              "Deduplication·quality·epoch reuse를 포함한 실제 학습 token budget이다.",
          },
          {
            symbol: "\\alpha,\\beta",
            name: "empirical exponents",
            description:
              "Observed range의 run에 fit한 감소율이며 universal constant가 아니다.",
          },
        ]}
        assumptions={[
          "같은 model family·data distribution·training recipe 안에서의 근사이다.",
          "FLOPs budget·inference cost·memory·latency constraint는 이 두-variable 식 밖에서 별도로 고려한다.",
        ]}
        interpretation="Chinchilla의 parameter당 약 20 token은 해당 실험 범위의 compute-optimal 근사이다. 반복 serving 비용이나 data scarcity가 중요하면 training-optimal 지점과 product-optimal 지점은 달라질 수 있다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          Aggregate loss가 매끄럽게 감소한다고 해서 특정 benchmark capability가 언제 나타날지까지 따라 나오지는 않는다. Metric threshold와
          prompt format, sampling variance와 contamination이 겉보기의 emergent jump를 만들기도 한다. Scale claim에
          evaluation protocol과 confidence interval을 함께 남기는 이유이다.
        </p>
      </div>
    </section>
  );
}
