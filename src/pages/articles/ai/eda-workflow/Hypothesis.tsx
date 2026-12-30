import HypothesisViz from "./viz/HypothesisViz";
import ExplainedFormula from "@/components/ui/explained-formula";

export default function Hypothesis() {
  return (
    <section id="hypothesis" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">EDA의 산출물은 재현 가능한 가설과 다음 실험이다</h2>
      <div className="not-prose my-8"><HypothesisViz /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          차트에서 패턴을 발견했다면 “어떤 조건에서 무엇이 달라지고, 이를 어떤 지표로 확인할 것인가”를 문장으로 남긴다. “로봇 수가 적을 때 지연이 커진다”에서 멈추면 안 되고, 주문량과 시간대를 통제해도 같은 관계가 유지되는지, 어떤 validation slice에서 비교할지까지 정해야 한다.
        </p>
        <p>
          관찰한 상관을 원인으로 바꿔 말하지 않는 것도 중요하다. 시각화가 만들어 주는 것은 후보 가설까지여서, 반례 slice와 confounder를 확인한 다음 feature ablation이나 후속 실험으로 검증해야 한다.
        </p>
      </div>
      <ExplainedFormula
        question="두 validation slice의 차이는 p-value 하나 말고 어떤 효과와 불확실성으로 남겨야 할까?"
        idea={<>먼저 같은 metric 단위의 차이를 effect estimate로 계산하고, resampling이나 model 가정으로 confidence interval을 만든다. Interval과 practical threshold를 함께 정해 두면 sample size가 커서 드러난 작은 차이와 실제로 중요한 차이를 가를 수 있다.</>}
        formula={String.raw`\begin{aligned}
\widehat{\Delta}&=\bar{y}_A-\bar{y}_B,\\
\bar{y}_A=12.0\text{ min},\ \bar{y}_B=10.5\text{ min}
&\Rightarrow \widehat{\Delta}=1.5\text{ min}.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
\widehat{\Delta}&=\underbrace{\bar{y}_A}_{\text{slice A 평균}}-\underbrace{\bar{y}_B}_{\text{slice B 평균}},\\
\bar{y}_A=12.0\text{ min},\ \bar{y}_B=10.5\text{ min}
&\Rightarrow \underbrace{\widehat{\Delta}=1.5\text{ min}}_{\text{metric 단위 effect}}.
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\widehat{\Delta}=\underbrace{\bar{y}_A}_{\text{slice A 평균}}-\underbrace{\bar{y}_B}_{\text{slice B 평균}},\\[9pt]\bar{y}_A=12.0\text{ min},\\[8pt]\bar{y}_B=10.5\text{ min}\\[8pt]\Rightarrow \underbrace{\widehat{\Delta}=1.5\text{ min}}_{\text{metric 단위 effect}}.\end{gathered}`}
        operations={[
          { expression: String.raw`\bar{y}_A-\bar{y}_B`, annotation: ["같은 정의로 잰 A의 평균 12.0분에서 B의 평균 10.5분을 뺀다.", "관측 effect는 원래 metric 단위인 1.5분으로 남는다."] },
        ]}
        terms={[
          { symbol: String.raw`\bar{y}_A,\bar{y}_B`, name: "slice means", description: "같은 metric과 cutoff로 계산한 두 slice의 평균이다." },
          { symbol: "Δ̂", name: "estimated effect", description: "A와 B의 관측 평균 차이이며 원래 metric 단위를 그대로 쓴다." },
          { symbol: "confidence interval", name: "sampling-uncertainty interval", description: "반복 sampling에서 정해 둔 절차가 만드는 estimate 범위다." },
        ]}
        assumptions={[
          "두 slice의 analysis unit, cutoff, metric과 missing policy를 똑같이 고정한다.",
          "Interval 계산법의 independence·cluster·time dependence 가정을 확인한다.",
          "EDA에서 고른 여러 가설을 같은 data로 확정하면 selection bias가 생기므로 별도 holdout이나 multiplicity 계획이 필요하다.",
        ]}
        interpretation="관측 차이는 1.5분이다. Confidence interval이 practical threshold를 포함하는지, holdout에서 방향이 재현되는지를 본 뒤에야 intervention 후보로 올린다."
      />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>가설에서 피처와 검증 계획을 함께 만든다</h3>
        <p>
          비율·차이·구간화·interaction, 시계열의 lag와 rolling statistic은 도메인 가설을 모델 입력으로 옮기는 방법이다. 피처는 계산 시점에 이용할 수 있는 값으로만 만들고, 미래 정보가 섞이지 않도록 cutoff와 group boundary를 먼저 고정한다.
        </p>
        <p>
          가설마다 사용한 data version, slice, 집계 코드, 예상한 변화와 실제 validation 결과를 연결해 둔다. 효과가 없었던 가설도 남겨 두면 같은 아이디어를 되풀이하는 일이 줄고, 모델 오류가 발견됐을 때 어떤 전제부터 다시 확인할지 알 수 있다.
        </p>
        <p>
          차트를 잔뜩 살핀 뒤 가장 큰 차이만 골라 같은 data에서 p-value를 보고하면 우연한 pattern을 확정하기 쉽다. 그래서 탐색 중에 만든 가설은 ledger에 모두 남긴다.
        </p>
        <p>
          이어서 confirmatory test의 primary metric·slice·방향·practical threshold와 multiplicity 처리 방식을 미리 정한 다음 별도 holdout이나 이후 기간에서 다시 확인한다. 실패한 가설도 지우지 않고 data version과 함께 보존해야 선택 과정을 재현할 수 있다.
        </p>
      </div>
    </section>
  );
}
