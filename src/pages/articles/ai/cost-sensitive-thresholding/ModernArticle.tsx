import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import { ThresholdPolicyViz } from "../imbalanced-data/viz/ModernImbalanceViz";
import FeasibleThresholdViz from "./viz/FeasibleThresholdViz";
import {
  ImbalancedClassificationLocator,
  ImbalancedClassificationMapReturn,
} from "../shared/ImbalancedClassificationLocator";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TH_COST, TH_RELEASE } from "./viz/section-flows.shorts";

export default function CostSensitiveThresholdingArticle() {
  return (
    <div className="space-y-16">
      <ImbalancedClassificationLocator current="threshold" />
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">Score를 실제 행동으로 바꾸는 versioned policy, threshold</h2>
        <ThresholdPolicyViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">Calibrated probability를 내는 fraud 후보 1,000건이 있다고 하자. False positive 비용이 1, false negative 비용이 9라면 두 action의 기대비용은 p=.1에서 같아진다. 그런데 analyst가 하루 200건까지만 처리하고 recall .90 이상도 지켜야 한다면, .1은 운영할 수 있는 최종 threshold가 아닐 수 있다.</p>
          <h3>알림 기준을 바꾸면 어떤 결과가 나올까</h3>
          <ol>
            <li>Probability model이니 관습대로 .5를 threshold로 쓰면 될까?</li>
            <li>Threshold를 계속 낮추면 전체 expected cost도 언제나 줄어들까?</li>
            <li>Model이 같으면 prevalence나 calibration이 바뀐 뒤에도 승인한 threshold를 그대로 써도 될까?</li>
          </ol>
          <p>세 답은 모두 <strong>아니요</strong>다. .5는 기본값이 아니고, .1 아래로 내리면 false positive 쪽 기대비용이 더 커진다. Cost 교차점도 capacity·minimum recall을 통과해야 하며, 분포나 calibration이 바뀌면 validation sweep을 다시 해야 한다.</p>
        </div>
        <ContentBoundary article="cost-sensitive-thresholding" />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p><strong>Cost-sensitive threshold</strong>는 false positive와 false negative의 비용, 필요한 recall, 하루 처리 capacity를 보고 어느 probability부터 positive action을 할지 정하는 versioned policy다.</p>
        </div>
        <TermBreakdown
          title="Threshold policy의 네 입력"
          items={[
            {
              term: "Calibrated probability",
              description:
                "p라고 말한 집단에서 실제 positive frequency가 p에 가까운 예측이다.",
              example: "0.1 bin의 1,000건 가운데 약 100건이 positive다.",
              boundary:
                "Raw margin·logit·ranking score를 probability처럼 비용식에 넣지 않는다.",
            },
            {
              term: "False-positive cost",
              description:
                "실제 negative에 positive action을 했을 때 드는 비용이다.",
              example: "Manual review 8분, 사용자 마찰, 조사 비용이 그 예다.",
              boundary:
                "모든 sample에서 상수인지 segment마다 다른지 명시한다.",
            },
            {
              term: "False-negative cost",
              description:
                "실제 positive를 negative로 놓쳤을 때 드는 비용이다.",
              example: "Fraud loss·안전 사고·missed diagnosis가 여기에 든다.",
              boundary: "관찰 지연과 censored label을 고려해야 한다.",
            },
            {
              term: "Capacity",
              description: "정해진 기간(이 글에서는 하루) 안에 처리할 수 있는 positive action의 상한이다.",
              example:
                "이 사례에서는 analyst가 하루에 200 alerts를 검토할 수 있다.",
              boundary:
                "비용 최적 threshold라도 capacity를 넘으면 feasible policy가 아니다.",
            },
          ]}
        />
      </section>
      <section id="expected-cost" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">두 action의 expected cost가 같아지는 곳, Bayes threshold</h2>
        <ShortExplainer spec={TH_COST} />
        <ExplainedFormula
          question="CFP=1, CFN=9이면 왜 threshold가 .1일까?"
          idea={
            <p>Positive action의 비용은 실제 negative일 확률 1−p에 FP 비용을 곱한 값이고, negative action의 비용은 positive일 확률 p에 FN 비용을 곱한 값이다. 앞쪽이 더 작으면 alert한다.</p>
          }
          formula={String.raw`\tau^*=\frac{C_{\rm FP}}{C_{\rm FP}+C_{\rm FN}}`}
          annotatedFormula={String.raw`\begin{aligned}R_+(p)&=\underbrace{(1-p)C_{\rm FP}}_{\text{positive action의 FP expected cost}}\\R_-(p)&=\underbrace{pC_{\rm FN}}_{\text{negative action의 FN expected cost}}\\\tau^*&=\underbrace{C_{\rm FP}/(C_{\rm FP}+C_{\rm FN})}_{\text{두 비용이 같은 probability 경계}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}R_+(p)=\underbrace{(1-p)C_{\rm FP}}_{\substack{\text{positive action의}\\[2pt]\text{FP expected cost}}}\\[9pt]R_-(p)=\underbrace{pC_{\rm FN}}_{\substack{\text{negative action의}\\[2pt]\text{FN expected cost}}}\\[9pt]\tau^*=\underbrace{C_{\rm FP}/(C_{\rm FP}+C_{\rm FN})}_{\substack{\text{두 비용이 같은}\\[2pt]\text{probability 경계}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`(1-p)C_{\rm FP}`,
              annotation: [
                "negative일 확률에 FP 비용을 곱해",
                "positive action의 평균 손실 계산",
              ],
            },
            {
              expression: String.raw`pC_{\rm FN}`,
              annotation: [
                "positive일 확률에 FN 비용을 곱해",
                "negative action의 평균 손실 계산",
              ],
            },
            {
              expression: String.raw`C_{\rm FP}/(C_{\rm FP}+C_{\rm FN})`,
              annotation: [
                "FP 비용을 두 오류 비용 합으로 나눠",
                "expected costs가 교차하는 threshold 계산",
              ],
            },
          ]}
          terms={[
            {
              symbol: "p",
              name: "Positive probability",
              description:
                "지금 sample이 실제 positive일 calibrated posterior다.",
            },
            {
              symbol: String.raw`C_{\rm FP}`,
              name: "False-positive cost",
              description: "잘못한 positive action의 비용이다.",
            },
            {
              symbol: String.raw`C_{\rm FN}`,
              name: "False-negative cost",
              description: "놓친 positive의 비용이다.",
            },
            {
              symbol: String.raw`\tau^*`,
              name: "Cost threshold",
              description:
                "두 action의 expected costs가 같아지는 probability다.",
            },
          ]}
          assumptions={[
            "옳게 한 action의 추가 비용은 0으로 두었다.",
            "Probability는 deployment prevalence에서 calibrated되어 있다.",
            "두 오류 비용은 지금 policy window 안에서 고정되어 있다.",
          ]}
          interpretation="1/(1+9)=.1이다. FN 비용이 커지면 분모가 커져 threshold가 낮아지고, 더 많은 sample을 positive로 처리하게 된다."
        />
      </section>
      <section
        id="capacity-policy"
        data-teach-level="1"
        className="scroll-mt-20"
      >
        <h2 className="mb-5 text-2xl font-bold">Capacity 안에서 비용이 가장 낮은 threshold</h2>
        <FeasibleThresholdViz />
        <ExplainedFormula
          question="하루 alert K개와 minimum recall rmin을 동시에 지키는 threshold는 어떻게 고를까?"
          idea={
            <p>candidate threshold마다 alert count와 recall을 indicator로 검사하고, 둘 다 통과한 집합에서 expected cost가 가장 작은 값을 고른다.</p>
          }
          formula={String.raw`\tau^*=\arg\min_{\tau:\,A(\tau)\le K,\,R(\tau)\ge r_{\min}}\widehat C(\tau)`}
          annotatedFormula={String.raw`\begin{aligned}q_A(\tau)&=\underbrace{\mathbf1[A(\tau)\le K]}_{\text{alert count가 capacity 안인지 검사}}\\q_R(\tau)&=\underbrace{\mathbf1[R(\tau)\ge r_{\min}]}_{\text{minimum recall을 지키는지 검사}}\\\tau^*&=\underbrace{\arg\min_{\tau:q_A\land q_R}\widehat C(\tau)}_{\text{feasible 후보 중 validation cost 최소 선택}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}q_A(\tau)=\underbrace{\mathbf1[A(\tau)\le K]}_{\substack{\text{alert count가}\\[2pt]\text{capacity 안인지 검사}}}\\[9pt]q_R(\tau)=\underbrace{\mathbf1[R(\tau)\ge r_{\min}]}_{\substack{\text{minimum recall을}\\[2pt]\text{지키는지 검사}}}\\[9pt]\tau^*=\underbrace{\arg\min_{\tau:q_A\land q_R}\widehat C(\tau)}_{\substack{\text{feasible 후보 중}\\[2pt]\text{validation cost 최소 선택}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\mathbf1[A(\tau)\le K]`,
              annotation: [
                "threshold별 alert 수를 capacity와 비교해",
                "운영 가능한 후보만 남김",
              ],
            },
            {
              expression: String.raw`\mathbf1[R(\tau)\ge r_{\min}]`,
              annotation: [
                "threshold별 recall을 minimum과 비교해",
                "critical miss가 많은 후보를 제거",
              ],
            },
            {
              expression: String.raw`\arg\min_{\tau:q_A\land q_R}`,
              annotation: [
                "두 gate를 AND한 후보에서 cost argmin을 구해",
                "제약을 평균으로 상쇄하지 않는 policy 선택",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`A(\tau)`,
              name: "Alert count",
              description:
                "Threshold τ에서 positive action이 되는 validation 수다.",
            },
            {
              symbol: "K",
              name: "Capacity",
              description: "같은 window 안에서 처리할 수 있는 최대 alert 수다.",
            },
            {
              symbol: String.raw`R(\tau)`,
              name: "Recall",
              description: "Threshold τ가 찾아내는 actual positive의 비율이다.",
            },
            {
              symbol: String.raw`\widehat C(\tau)`,
              name: "Validation cost",
              description: "관측한 FP·FN count에 비용을 적용해 추정한 값이다.",
            },
          ]}
          assumptions={[
            "Threshold candidates와 constraints는 test를 보기 전에 고정한다.",
            "Validation population이 deployment mix를 대표한다.",
            "Capacity와 cost unit이 같은 time window를 쓴다.",
          ]}
          interpretation="제약을 penalty 평균에 섞지 않고 먼저 AND한다. Recall을 크게 어긴 싼 policy나 capacity를 넘긴 좋은 policy가 뽑히지 않게 하려는 것이다."
        />
      </section>
      <section
        id="release-receipt"
        data-teach-level="2"
        className="scroll-mt-20"
      >
        <h2 className="mb-4 text-2xl font-bold">Model 변경과 따로 관리하는 release event, threshold 변경</h2>
        <ShortExplainer spec={TH_RELEASE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>Receipt에는 model과 calibrator digest를 남긴다. 어느 validation window와 prevalence에서 승인했는지도 함께 적는다.</p>
          <p>의사결정 기록에는 cost matrix, capacity, 선택한 threshold가 들어간다. 관측한 confusion counts와 slice intervals, 문제가 생기면 돌아갈 threshold도 보존한다.</p>
          <p>Production의 prevalence, calibration, alert volume 가운데 하나라도 drift하면 model이 그대로여도 policy를 다시 검증한다.</p>
        </div>
        <div id="paper-cost-sensitive" className="scroll-mt-24">
          <CitationBlock
            source="The Foundations of Cost-Sensitive Learning"
            citeKey={1}
            href="https://cseweb.ucsd.edu/~elkan/rescale.pdf"
          ><strong>문제:</strong> Classification error마다 비용이 다를 때 learning과 decision을 다루는 원칙이 필요함. <strong>기여:</strong> Cost matrix와 probability·decision threshold 관계를 구조화. <strong>전제:</strong> 논문이 두는 cost·probability·classification setting. <strong>근거 범위:</strong> Cost-sensitive classification의 이론적 변환과 논의. <strong>과장 금지:</strong> 현실의 지연 label·capacity·nonstationary cost까지 자동 해결한다는 뜻은 아니다.</CitationBlock>
        </div>
      </section>
      <ImbalancedClassificationMapReturn current="threshold" />
    </div>
  );
}
