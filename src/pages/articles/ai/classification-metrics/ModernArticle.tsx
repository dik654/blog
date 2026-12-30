import ShortExplainer from "@/components/viz/ShortExplainer";
import { CL_THRESHOLD, CL_REPORT } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import { ClassificationMetricViz } from "../evaluation-metrics/viz/ModernEvaluationViz";
import ModelAThresholdViz from "./viz/ModelAThresholdViz";
import BrierRegretViz from "./viz/BrierRegretViz";

export default function ClassificationMetricsArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          분류 output은 score·probability·action 셋으로
        </h2><ClassificationMetricViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>Score</strong>는 사례의 순서를 세우는 실수이고,
            <strong>probability</strong>는 같은 숫자를 보고한 집단의 장기 빈도를 두고 하는 주장이다. <strong>Action</strong>은 threshold를 적용해 alert, reject, review 같은 결정을 내린 결과다. model output 하나에서 나오지만 서로 다른 질문에 답한다.
          </p>
          <p>
            모든 positive의 score가 negative보다 높은 model은 ranking이 완벽할 수 있다. 그렇지만 score가 .51과 .49에 몰려 있다면 .51을 실제 51% probability로 믿어도 되는지는 따로 따져야 하고, 업무 비용과 처리량은 threshold까지 정해야 비로소 평가할 수 있다.
          </p>
          <p>
            대출 신청 1,000건 가운데 실제 부도가 100건이라고 하자. Model A는 부도 100건에 모두 .51을, 정상 900건에 모두 .49를 준다. 양성의 순서는 완벽한데, .51을 실제 부도 확률 51%로 읽을 근거는 아직 없다.
          </p>
          <p>답을 읽기 전에 세 가지를 예측해 보자.</p>
          <ol>
            <li>Model A는 ROC-AUC가 높아도 Brier score가 나쁠 수 있을까?</li>
            <li>Threshold를 .50에서 .52로 올리면 ranking도 바뀔까, action만 바뀔까?</li>
            <li>False negative 비용이 20배라면 accuracy가 가장 높은 threshold가 최선일까?</li>
          </ol>
        </div>
        <ModelAThresholdViz />
        
        <TermBreakdown
          title="model 하나를 평가하는 세 층"
          items={[
            {
              term: "Ranking layer",
              description:
                "Positive가 negative보다 높은 score를 받는지 본다.",
              example: "ROC-AUC·PR-AUC",
              boundary: "Score 간격이 probability로 맞는지는 답하지 않는다.",
            },
            {
              term: "Probability layer",
              description:
                "0.8이라고 보고한 사례가 반복될 때 약 80%가 positive인지 본다.",
              example: "Log loss·Brier score·reliability",
              boundary:
                "좋은 probability가 업무 threshold까지 저절로 정해 주지는 않는다.",
            },
            {
              term: "Decision layer",
              description:
                "고정한 threshold에서 실제 hard actions와 오류를 센다.",
              example: "Precision·recall·specificity·expected cost",
              boundary:
                "Threshold를 움직이면 confusion counts와 처리량도 함께 바뀐다.",
            },
          ]}
        />
        <ContentBoundary article="classification-metrics" />
      </section>

      <section id="proper-score" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Proper score: probability를 정직하게 보고하게 만들기
        </h2><BrierRegretViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <strong>Strictly proper scoring rule</strong>은 실제 positive probability가 <code>p</code>일 때 다른 값 <code>q</code>를 보고해서는 기대 loss를 더 낮출 수 없고 오직 <code>q=p</code>에서만 최솟값이 되는 채점 규칙이다. Accuracy처럼 threshold 뒤의 0/1만 보면 이 성질이 사라진다.
          </p>
        </div>
        
        <ExplainedFormula
          question="Brier loss는 왜 실제 probability p를 그대로 보고하도록 이끌까?"
          idea={
            <p>
              Bernoulli outcome의 두 경우를 probability로 평균한 다음 q=p일 때의 loss를 빼면, 남는 값은 정확히 두 probability 차이의 제곱이다.
            </p>
          }
          formula={String.raw`\mathbb E[(Y-q)^2|X=x]-\mathbb E[(Y-p)^2|X=x]=(q-p)^2\ge0`}
          annotatedFormula={String.raw`\begin{aligned}A_+&=\underbrace{p(1-q)^2}_{\substack{\text{positive 확률}\times\text{positive일 때 오류}}}\\A_-&=\underbrace{(1-p)q^2}_{\substack{\text{negative 확률}\times\text{negative일 때 오류}}}\\R(q)&=\underbrace{A_++A_-}_{\text{두 outcome branch 합산}}\\\Delta R&=\underbrace{R(q)-R(p)}_{\substack{\text{정직한 report보다}\\\text{늘어난 expected loss}}}\\&=\underbrace{(q-p)^2}_{\substack{\text{misreport 제곱이므로}\\\text{0보다 작을 수 없음}}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}A_+=\underbrace{p(1-q)^2}_{\substack{\text{positive 확률}\\[2pt]{}\times\text{positive일 때 오류}}}\\[9pt]A_-=\underbrace{(1-p)q^2}_{\substack{\text{negative 확률}\\[2pt]{}\times\text{negative일 때 오류}}}\\[9pt]R(q)=\underbrace{A_++A_-}_{\text{두 outcome branch 합산}}\\[9pt]\Delta R=\underbrace{R(q)-R(p)}_{\substack{\text{정직한 report보다}\\[2pt]\text{늘어난 expected loss}}}\\[9pt]=\underbrace{(q-p)^2}_{\substack{\text{misreport 제곱이므로}\\[2pt]\text{0보다 작을 수 없음}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`p(1-q)^2`,
              annotation: [
                "Y=1이 될 probability에 positive일 때 오류를 곱해",
                "positive branch의 expected cost를 계산",
              ],
            },
            {
              expression: String.raw`(1-p)q^2`,
              annotation: [
                "Y=0이 될 probability에 negative일 때 오류를 곱해",
                "negative branch의 expected cost를 계산",
              ],
            },
            {
              expression: String.raw`R(q)-R(p)`,
              annotation: [
                "임의 report의 risk에서 truthful risk를 빼",
                "과장·축소로 생긴 regret만 분리",
              ],
            },
            {
              expression: String.raw`(q-p)^2`,
              annotation: [
                "두 probabilities의 차이를 제곱해",
                "q=p에서만 0인 penalty를 확인",
              ],
            },
          ]}
          terms={[
            {
              symbol: "Y",
              name: "Binary outcome",
              description: "실제 결과이며 positive면 1, negative면 0이다.",
            },
            {
              symbol: "p",
              name: "True conditional probability",
              description: "입력 x에서 실제로 positive가 될 probability다.",
            },
            {
              symbol: "q",
              name: "Reported probability",
              description: "Model이 positive probability라고 내놓은 값이다.",
            },
            {
              symbol: String.raw`\Delta R`,
              name: "Expected regret",
              description:
                "Truthful report보다 더 물게 되는 expected Brier loss다.",
            },
          ]}
          assumptions={[
            "Y는 같은 evaluation population의 binary outcome이다.",
            "Model이 p를 표현할 수 있다고 보장하는 것이 아니라, scoring rule이 population에서 갖는 성질이다.",
            "Finite sample과 distribution shift에서는 uncertainty와 recalibration을 따로 본다.",
          ]}
          interpretation="실제 p=.7인데 q=.9라고 보고하면 expected regret는 (.9−.7)²=.04다. 추가 loss가 0이 되는 것은 q=.7일 때뿐이다."
        />
      </section>

      <section id="threshold" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Threshold: probability를 비용이 있는 action으로
        </h2><ShortExplainer spec={CL_THRESHOLD} />
        <ExplainedFormula
          question="False negative와 false positive의 비용이 다를 때 threshold는 어떻게 견줄까?"
          idea={
            <p>
              각 probability를 threshold와 견줘 hard action을 만든다. 실제 outcome과 만나 생긴 confusion branch마다 정해 둔 비용을 합산한다.
            </p>
          }
          formula={String.raw`\hat y_i(\tau)=\mathbf1[p_i\ge\tau],\quad \widehat C(\tau)=n^{-1}\sum_i(c_{FN}\mathbf1[y_i=1,\hat y_i=0]+c_{FP}\mathbf1[y_i=0,\hat y_i=1])`}
          annotatedFormula={String.raw`\begin{aligned}\widehat y_i(\tau)&=\underbrace{\mathbf1[p_i\ge\tau]}_{\substack{\text{probability와 threshold를 비교해}\\\text{action 생성}}}\\e_i^{FN}&=\underbrace{\mathbf1[y_i=1,\widehat y_i=0]}_{\text{놓친 positive 표시}}\\e_i^{FP}&=\underbrace{\mathbf1[y_i=0,\widehat y_i=1]}_{\text{잘못 울린 negative 표시}}\\c_i&=\underbrace{c_{FN}e_i^{FN}+c_{FP}e_i^{FP}}_{\text{발생한 오류 비용 합산}}\\\widehat C(\tau)&=\underbrace{\frac1n\sum_i c_i}_{\text{unit당 평균 비용 계산}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\widehat y_i(\tau)=\underbrace{\mathbf1[p_i\ge\tau]}_{\substack{\text{probability와 threshold를}\\[2pt]\text{비교해}\\[2pt]\text{action 생성}}}\\[9pt]e_i^{FN}=\underbrace{\mathbf1[y_i=1,\widehat y_i=0]}_{\text{놓친 positive 표시}}\\[9pt]e_i^{FP}=\underbrace{\mathbf1[y_i=0,\widehat y_i=1]}_{\substack{\text{잘못 울린 negative}\\[2pt]\text{표시}}}\\[9pt]c_i=\underbrace{c_{FN}e_i^{FN}+c_{FP}e_i^{FP}}_{\text{발생한 오류 비용 합산}}\\[9pt]\widehat C(\tau)=\underbrace{\frac1n\sum_i c_i}_{\text{unit당 평균 비용 계산}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\mathbf1[p_i\ge\tau]`,
              annotation: [
                "probability를 operating threshold와 비교해",
                "positive 또는 negative action을 생성",
              ],
            },
            {
              expression: String.raw`c_{FN}e_i^{FN}+c_{FP}e_i^{FP}`,
              annotation: [
                "실제로 발생한 오류 indicator에 종류별 비용을 곱해",
                "한 사례의 action cost를 계산",
              ],
            },
            {
              expression: String.raw`n^{-1}\sum_i`,
              annotation: [
                "모든 decision unit의 costs를 더해",
                "unit당 empirical expected cost를 계산",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`p_i`,
              name: "Predicted probability",
              description: "i번째 사례의 positive probability다.",
            },
            {
              symbol: String.raw`\tau`,
              name: "Operating threshold",
              description: "Positive action을 시작하는 probability 경계다.",
            },
            {
              symbol: String.raw`c_{FN},c_{FP}`,
              name: "Error costs",
              description: "False negative와 false positive에 붙인 비용이다.",
            },
            {
              symbol: String.raw`\widehat C`,
              name: "Empirical decision cost",
              description: "평가 units에서 관측한 평균 action cost다.",
            },
          ]}
          assumptions={[
            "Threshold와 비용은 validation/OOF에서 고르고 test에서는 고정한다.",
            "Class prevalence와 처리 용량이 배포 환경과 맞는다.",
            "전체 cost와 subgroup confusion counts를 함께 보고한다.",
          ]}
          interpretation="False negative 비용이 20배라면 threshold를 낮춰 alert를 늘리는 편이 총비용을 줄일 수 있다. 다만 review capacity를 넘어선다면 guardrail이 따로 필요하다."
        />
      </section>

      <section id="report" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          세 층은 report 하나에 두되 서로 바꿔 쓰지 않는다
        </h2><ShortExplainer spec={CL_REPORT} />
        <TermBreakdown
          title="Release report의 독립 열"
          items={[
            {
              term: "Ordering",
              description: "ROC-AUC·PR-AUC와 prevalence를 기록한다.",
            },
            {
              term: "Probability",
              description:
                "Log loss·Brier·reliability와 calibration split revision을 기록한다.",
            },
            {
              term: "Operating point",
              description:
                "Threshold, confusion counts, expected cost, alert volume을 기록한다.",
            },
            {
              term: "Slices",
              description:
                "Class·지역·장비·시간별 sample count와 guardrail을 기록한다.",
            },
          ]}
        />
        <div
          id="paper-proper-scoring-rules"
          className="not-prose mt-8 scroll-mt-24"
        >
          <CitationBlock
            type="paper"
            citeKey={1}
            source="Gneiting & Raftery — Strictly Proper Scoring Rules, Prediction, and Estimation"
            href="https://doi.org/10.1198/016214506000001437"
          >
            <div className="space-y-2 text-sm leading-6">
              <p>
                <strong>문제.</strong> Probabilistic forecast가 실제 belief distribution을 정직하게 보고하도록 평가한다.
              </p>
              <p>
                <strong>기여.</strong> Proper scoring rules의 일반 이론을 정리하고 convex function·entropy·Bregman divergence와의 관계를 다룬다.
              </p>
              <p>
                <strong>가정.</strong> 논문의 probability-space·regularity·orientation convention이 전제다.
              </p>
              <p>
                <strong>증거 범위.</strong> 논문이 제시한 theorem·representation·examples다.
              </p>
              <p>
                <strong>말하지 않는 것.</strong> Proper score 하나가 finite sample의 calibration·ranking·subgroup·decision cost를 모두 보장해 주지는 않는다.
              </p>
            </div>
          </CitationBlock>
        </div>
        <p className="prose prose-neutral max-w-none dark:prose-invert">
          Class prevalence와 sampling·focal loss는{" "}
          <Link to="/cs/ai/imbalanced-data">불균형 데이터 글</Link>, logit
          calibration과 serving order는{" "}
          <Link to="/cs/ai/image-probability-decisions">
            이미지 probability decision 글
          </Link>
          에서 이어진다.
        </p>
      </section>
    </div>
  );
}
