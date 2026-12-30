import ShortExplainer from "@/components/viz/ShortExplainer";
import { ENS_OVERVIEW } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import ExplainedFormula from "@/components/ui/explained-formula";
import WhyEnsembleViz from "./viz/WhyEnsembleViz";
import CorrelationVarianceViz from "./viz/CorrelationVarianceViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">앙상블은 모델 수를 늘리는 기법이 아니라, 같은 행에 남는 오류를 서로 지우는 방법</h2>
      <ShortExplainer spec={ENS_OVERVIEW} />
      <div className="prose max-w-none prose-neutral dark:prose-invert">
        <p className="text-lg leading-8">
          같은 OOF row에 model A와 B의 error를 나란히 놓아 보자. row 42는
          <code>+0.6</code>과 <code>−0.5</code>, row 17은 <code>+0.8</code>과
          <code>+0.7</code>이다. 두 prediction을 같은 비중으로 평균하면 row 42의
          error는 <code>+0.05</code>까지 줄지만, row 17에는 <code>+0.75</code>가 그대로 남는다.
        </p>
        <h3>그림을 보기 전에 결과를 먼저 짐작해 보자</h3>
        <ol>
          <li>Row 42에서는 두 error의 방향이 반대이니 단순 평균 error가 +0.05가 될까?</li>
          <li>Row 17에서도 두 모델을 합치기만 하면 큰 error가 사라질까?</li>
          <li>test prediction을 보면서 두 모델의 weight를 골라도 최종 평가가 그대로 유효할까?</li>
        </ol>
        <p>
          첫째만 <strong>예</strong>다. 방향이 반대인 error는 지워지지만 같은 방향 error는 함께
          남기 때문이다. weight와 meta-model도 OOF prediction에서만 골라야 test가
          최종 평가 노릇을 계속할 수 있다.
        </p>
      </div>

      <div className="not-prose my-8"><WhyEnsembleViz /></div>
      <ContentBoundary article="ensemble-methods" />

      <div className="prose max-w-none prose-neutral dark:prose-invert">
        <p>
          두 모델의 accuracy가 높아도 같은 sample을 함께 틀린다면 묶을 이유가 별로 없다. 거꾸로 단독 점수가 조금 낮은 모델이라도 기존
          모델과 다른 곳에서 틀리면 평균 prediction의 흔들림을 줄여 줄 수 있다. 그래서 후보를 고를 때는 model family 이름이 아니라
          같은 out-of-fold(OOF) 행에서 잰 error vector와 covariance를 본다.
        </p>
        <p>
          먼저 model마다 내놓는 prediction의 row ID·target definition·class order·scale이 같은지부터 맞춘다. 그다음 단순 평균을
          baseline으로 세우고, weight나 meta-model은 OOF prediction에서만 학습한다.
        </p>
        <p>
          test prediction을 보며 weight를 고르면 test가 selection data로 바뀌어 버린다. base model이 이미 학습한 행의 in-sample prediction으로
          meta-model을 학습해도 마찬가지로 결합 단계에 평가 정보가 새어 든다.
        </p>
      </div>

      <CorrelationVarianceViz />

      <ExplainedFormula
        question="여러 모델을 평균해 줄어드는 오류는 모델 수보다 무엇에 달려 있을까?"
        idea={<>가중 앙상블의 error는 개별 error의 가중합이다. 그 분산을 전개하면 각 모델의 분산뿐 아니라 같은 행에서 함께 움직이는 covariance까지 모두 남는다.</>}
        formula={String.raw`\begin{aligned}
          e_{\mathrm{ens}}&=\sum_{m=1}^{M}w_m e_m \\
          \operatorname{Var}(e_{\mathrm{ens}})&=\mathbf w^{\top}\Sigma\mathbf w \\
          \Sigma_{jk}&=\operatorname{Cov}(e_j,e_k)
        \end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
          e_{\mathrm{ens}}&=\underbrace{\sum_{m=1}^{M}w_m e_m}_{\text{row-aligned error 계산}} \\
          \operatorname{Var}(e_{\mathrm{ens}})&=\underbrace{\mathbf w^{\top}\Sigma\mathbf w}_{\text{weight로 covariance를 결합한 분산}} \\
          \Sigma_{jk}&=\underbrace{\operatorname{Cov}(e_j,e_k)}_{\text{같은 row에서 두 error가 함께 움직이는 정도}}
        \end{aligned}`} mobileFormula={String.raw`\begin{gathered}e_{\mathrm{ens}}=\underbrace{\sum_{m=1}^{M}w_m e_m}_{\text{row-aligned error 계산}}\\[9pt]\operatorname{Var}(e_{\mathrm{ens}})=\underbrace{\mathbf w^{\top}\Sigma\mathbf w}_{\substack{\text{weight로}\\[2pt]\text{covariance를 결합한}\\[2pt]\text{분산}}}\\[9pt]\Sigma_{jk}=\underbrace{\operatorname{Cov}(e_j,e_k)}_{\substack{\text{같은 row에서 두 error가}\\[2pt]\text{함께 움직이는 정도}}}\end{gathered}`}
        operations={[
          { expression: String.raw`\sum_{m=1}^{M}w_m e_m`, annotation: ["같은 row의 model별 error에 weight를 곱해 ensemble error를 만든다."] },
          { expression: String.raw`\operatorname{Cov}(e_j,e_k)`, annotation: ["model j와 k가 같은 row에서 같은 방향으로 틀리는 정도를 잰다."] },
          { expression: String.raw`\mathbf w^{\top}\Sigma\mathbf w`, annotation: ["각 variance와 pairwise covariance를 weight 쌍으로 합쳐 최종 error 분산을 구한다."] },
        ]}
        terms={[
          { symbol: "e_m", name: "row-aligned error", description: "같은 OOF 행에서 m번째 model prediction과 target으로 만든 residual 또는 loss signal." },
          { symbol: "w_m", name: "ensemble weight", description: "model m의 prediction에 곱하는 계수. 보통 합이 1이라는 제약에서 출발한다." },
          { symbol: "Sigma", name: "error covariance matrix", description: "대각선은 각 error의 분산, 비대각선은 두 model이 함께 흔들리는 정도." },
          { symbol: "M", name: "base-model count", description: "결합 후보 model 수. 수 자체가 variance 감소를 보장하지는 않는다." },
        ]}
        assumptions={[
          "모든 error는 같은 OOF row와 같은 target/metric 방향에서 계산한다.",
          "squared-error 관점의 분산 분해라서, classification의 log loss·ranking은 목적함수를 직접 다시 평가한다.",
          "OOF sample이 작으면 covariance 추정이 불안정할 수 있으니 fold·seed·slice별 결과를 함께 본다.",
        ]}
        interpretation="두 모델의 분산이 σ²로 같고 weight가 1/2씩, correlation이 ρ라면 평균 error 분산은 σ²(1+ρ)/2다. ρ=1이면 줄지 않고, ρ=0이면 절반이 되며, ρ=−1이면 이상적으로 0이다. 다만 모든 행에서 크기가 같고 방향만 반대인 완전한 음의 상관은 실제 예측에서 아주 강한 조건이다."
      />

      <div className="prose max-w-none prose-neutral dark:prose-invert">
        <p>
          여기서 다루는 것은 서로 다른 model의 prediction을 묶는 mean·weighted·rank averaging, OOF stacking, holdout blending, greedy
          selection이다. 한 model 안의 checkpoint averaging은 training artifact 글에서, data augmentation은 augmentation
          글에서 따로 다룬다.
        </p>
        <p>
          diversity audit에서는 먼저 OOF artifact를 row ID와 같은 fold·target으로 정렬한다. 그런 다음 residual covariance와
          correlation, 두 모델이 함께 틀린 행을 살핀다.
        </p>
        <p>
          accuracy 같은 전체 점수만 견주지 않고 group, time, class slice마다 error 방향을 확인한다. ranking이나 F1처럼 행별 loss로 깔끔히
          나뉘지 않는 metric은 결합한 prediction 전체에서 다시 계산한다.
        </p>
        <p>
          이 판단도 seed에 따라 흔들릴 수 있다. 후보 선택은 OOF에서 하고, 최종 이득은 탐색에 쓰지 않은 outer data에서 확인한다.
        </p>
      </div>

    </section>
  );
}
