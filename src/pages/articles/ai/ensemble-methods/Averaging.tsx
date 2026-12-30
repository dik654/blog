import ShortExplainer from "@/components/viz/ShortExplainer";
import { ENS_AVG } from "./viz/sectionHeads.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import AveragingViz from "./viz/AveragingViz";
import PercentileRankViz from "./viz/PercentileRankViz";

export default function Averaging() {
  return (
    <section id="averaging" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">뜻이 같은 prediction은 평균하고, scale이 다르면 무엇을 남길지부터 정한다</h2>
      <ShortExplainer spec={ENS_AVG} />
      <div className="prose max-w-none prose-neutral dark:prose-invert">
        <p>
          regression prediction이나 class order가 같은 calibrated probability처럼 숫자의 뜻이 같다면 arithmetic mean이 가장
          읽기 쉬운 baseline이다. probability를 합칠 때는 row마다 class 합이 1인지 확인한다. log target을 쓴 regression이라면 원래
          단위로 inverse transform한 뒤 묶을지, log 공간에서 묶을지를 loss의 뜻에 맞춰 정한다.
        </p>
        <p>
          weighted average는 OOF objective에서 weight를 정한다. 음수 weight까지 마음대로 허용하면 상쇄를 이용해 OOF noise를 지나치게
          맞출 수 있어서, 처음에는 non-negative simplex 제약을 건다. weight를 찾는 일 자체도 model selection이므로, weight search를 여러 가지
          비교했다면 그 비교는 따로 outer evaluation에서 판정한다.
        </p>
      </div>

      <ExplainedFormula
        question="prediction scale을 지키면서 모델마다 다른 비중을 주려면 어떤 제약에서 출발하면 좋을까?"
        idea={<>각 row의 prediction을 non-negative weight로 평균하고 weight 합을 1로 둔다. 그러면 결합값이 base prediction의 범위를 벗어나지 않는다.</>}
        formula={String.raw`\begin{aligned}
          \widehat y_i^{\mathrm{ens}}&=\sum_{m=1}^{M}w_m\widehat y_{im} \\
          w_m&\ge 0 \\
          \sum_{m=1}^{M}w_m&=1
        \end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
          \widehat y_i^{\mathrm{ens}}&=\underbrace{\sum_{m=1}^{M}w_m\widehat y_{im}}_{\text{model별 prediction의 가중 평균}} \\
          w_m&\ge \underbrace{0}_{\text{음수 weight 금지}} \\
          \sum_{m=1}^{M}w_m&=\underbrace{1}_{\text{전체 비중 보존}}
        \end{aligned}`} mobileFormula={String.raw`\begin{gathered}\widehat y_i^{\mathrm{ens}}=\underbrace{\sum_{m=1}^{M}w_m\widehat y_{im}}_{\substack{\text{model별 prediction의}\\[2pt]\text{가중 평균}}}\\[9pt]w_m\ge \underbrace{0}_{\text{음수 weight 금지}}\\[9pt]\sum_{m=1}^{M}w_m=\underbrace{1}_{\text{전체 비중 보존}}\end{gathered}`}
        operations={[
          { expression: String.raw`\sum_{m=1}^{M}w_m\widehat y_{im}`, annotation: ["row i의 각 prediction에 정한 비중을 곱해 더한다."] },
          { expression: String.raw`w_m\ge 0`, annotation: ["음수 weight의 상쇄를 빌려 OOF noise를 맞추지 못하게 막는다."] },
          { expression: String.raw`\sum_{m=1}^{M}w_m=1`, annotation: ["weight 합을 1로 두어 prediction의 scale과 단위를 지킨다."] },
        ]}
        terms={[
          { symbol: "y-hat_im", name: "aligned prediction", description: "row i와 output/class의 뜻까지 같게 맞춘 m번째 model prediction." },
          { symbol: "w_m", name: "simplex weight", description: "0 이상이고 전체 합이 1인 model별 비중." },
          { symbol: "y-hat_i^ens", name: "ensemble prediction", description: "base prediction들의 convex combination으로 얻은 결합 결과." },
        ]}
        assumptions={[
          "row ID·class order·target inverse transform·missing-value 처리 방식이 모든 prediction artifact에서 같다.",
          "weight는 OOF/validation prediction으로 고르고 test prediction으로는 조정하지 않는다.",
          "probability를 평균한 뒤의 calibration은 따로 떼어 둔 calibration data에서 확인한다.",
        ]}
        interpretation="두 모델 prediction이 .2와 .8, weight가 .25와 .75라면 ensemble은 .65다. simplex 안에서는 .2–.8 범위를 벗어나지 않는다."
      />

      <PercentileRankViz />

      <ExplainedFormula
        question="점수의 scale은 못 믿고 순서만 묶고 싶다면, 모델마다의 rank를 어떻게 같은 범위로 맞출까?"
        idea={<>model마다 그 prediction 이하인 OOF 값의 비율을 구해 0–1 percentile rank로 바꾼 다음 평균한다.</>}
        formula={String.raw`\begin{aligned}
          r_{im}&=\frac{1}{n}\sum_{j=1}^{n}
          \mathbf 1(\widehat y_{jm}\le\widehat y_{im}) \\
          r_i^{\mathrm{ens}}&=\sum_m w_m r_{im}
        \end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
          r_{im}&=\underbrace{\frac{1}{n}\sum_{j=1}^{n}
          \mathbf 1(\widehat y_{jm}\le\widehat y_{im})}_{\text{현재 prediction 이하인 OOF 값의 비율}} \\
          r_i^{\mathrm{ens}}&=\underbrace{\sum_m w_m r_{im}}_{\text{model별 percentile rank의 가중 평균}}
        \end{aligned}`} mobileFormula={String.raw`\begin{gathered}r_{im}=\underbrace{\frac{1}{n}\sum_{j=1}^{n} \mathbf 1(\widehat y_{jm}\le\widehat y_{im})}_{\substack{\text{현재 prediction 이하인}\\[2pt]\text{OOF 값의 비율}}}\\[9pt]r_i^{\mathrm{ens}}=\underbrace{\sum_m w_m r_{im}}_{\substack{\text{model별 percentile rank의}\\[2pt]\text{가중 평균}}}\end{gathered}`}
        operations={[
          { expression: String.raw`\frac{1}{n}\sum_{j=1}^{n}
          \mathbf 1(\widehat y_{jm}\le\widehat y_{im})`, annotation: ["model m의 OOF 값 가운데 현재 값 이하인 행을 세어 n으로 나눈다."] },
          { expression: String.raw`\sum_m w_m r_{im}`, annotation: ["서로 다른 score scale을 0–1 rank로 맞춘 다음 weight로 평균한다."] },
        ]}
        terms={[
          { symbol: "r_im", name: "empirical percentile rank", description: "model m에서 row i의 prediction이 OOF sample 가운데 몇 percentile인지 나타낸다." },
          { symbol: "indicator", name: "ordering comparison", description: "j번째 prediction이 i번째 이하면 1, 아니면 0." },
          { symbol: "n", name: "reference rows", description: "rank mapping을 만든 OOF/validation row의 수." },
        ]}
        assumptions={[
          "tie 처리 방식과 test-time의 empirical-CDF mapping 방법은 미리 고정한다.",
          "rank average는 score 사이의 거리와 probability calibration 정보를 버린다.",
          "log loss·expected cost·고정 probability threshold가 목적이라면 rank output을 그대로 probability로 쓰지 않는다.",
        ]}
        interpretation="OOF score가 [0.10, 0.40, 0.40, 0.90]일 때 ‘현재 값 이하’를 세면 0.40의 rank는 3/4=.75다. 모델마다 score 범위가 달라도 0–1 순서 척도로 맞출 수 있지만, 원래 값 사이의 거리와 probability calibration은 사라지니 tie 규칙과 test-time mapping을 고정해야 한다."
      />

      <div className="not-prose my-8"><AveragingViz /></div>
    </section>
  );
}
