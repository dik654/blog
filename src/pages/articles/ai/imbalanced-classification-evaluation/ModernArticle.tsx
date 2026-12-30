import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import { ImbalanceEvaluationViz } from "../imbalanced-data/viz/ModernImbalanceViz";
import CalibrationGapWeightViz from "./viz/CalibrationGapWeightViz";
import PrevalenceAlertMixViz from "./viz/PrevalenceAlertMixViz";
import {
  ImbalancedClassificationLocator,
  ImbalancedClassificationMapReturn,
} from "../shared/ImbalancedClassificationLocator";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { IE_COUNT, IE_REPORT } from "./viz/section-flows.shorts";

export default function ImbalancedClassificationEvaluationArticle() {
  return (
    <div className="space-y-16">
      <ImbalancedClassificationLocator current="evaluation" />
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1,000건 속 같은 40건, 서로 다른 두 분모</h2>
        <ImbalanceEvaluationViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">threshold를 고정했더니 TP=40, FP=10, FN=10, TN=940이 나왔다. Alert가 50건, 실제 positive도 50건이어서 precision과 recall은 우연히 모두 40/50=.8이다. 전체의 positive prevalence는 5%다.</p>
          <p className="font-semibold">그림을 넘기기 전에 세 가지를 예측해 보자.</p>
          <ol>
            <li>이 threshold가 만든 alert는 50건일까?</li>
            <li>실제 positive 가운데 찾아낸 비율도 .8일까?</li>
            <li>예측 평균이 .75인 bin 100건에서 positive가 55건뿐이어도 잘 보정된 확률일까?</li>
          </ol>
          <p>답은 <strong>예, 예, 아니요</strong>다. 앞의 두 답은 같은 40을 서로 다른 50으로 나눈 결과다. 마지막 bin은 실제 빈도가 .55여서 예측 .75보다 0.20 낮다.</p>
        </div>
        <ContentBoundary article="imbalanced-classification-evaluation" />
        <TermBreakdown
          title="평가 report의 네 대상"
          items={[
            {
              term: "Evaluation unit",
              description:
                "prediction 하나와 outcome 하나를 이어 세는 단위다.",
              example: "Transaction, patient, video 중 하나로 고정한다.",
              boundary:
                "Frame count와 video count를 같은 confusion matrix에 섞지 않는다.",
            },
            {
              term: "Confusion counts",
              description:
                "고른 threshold에서 TP·FP·FN·TN으로 나눠 센 수다.",
              example: "TP=40, FP=10, FN=10, TN=940이다.",
              boundary:
                "Window·deduplication·label delay가 같아야 비교할 수 있다.",
            },
            {
              term: "Precision · recall",
              description:
                "Alert purity와 actual-positive coverage, 분모가 서로 다른 두 비율이다.",
              example: "위의 count에서는 둘 다 .8이다.",
              boundary: "Prevalence와 threshold를 함께 기록한다.",
            },
            {
              term: "Calibration bin",
              description:
                "predicted probability가 비슷한 것끼리 묶어 실제 positive frequency를 보는 집단이다.",
              example:
                "0.7–0.8 bin 100건 중 55건이 positive면 overconfident다.",
              boundary: "Bin 평균은 subgroup calibration을 가릴 수 있다.",
            },
          ]}
        />
      </section>
      <section
        id="confusion-matrix"
        data-teach-level="0"
        className="scroll-mt-20"
      >
        <h2 className="mb-5 text-2xl font-bold">같은 네 count, 서로 다른 분모의 precision과 recall</h2>
        <ShortExplainer spec={IE_COUNT} />
        <ExplainedFormula
          question="TP=40, FP=10, FN=10이면 precision과 recall이 왜 둘 다 .8일까?"
          idea={
            <p>Precision의 분모는 alert 수 TP+FP, recall의 분모는 actual positive 수 TP+FN이다.</p>
          }
          formula={String.raw`\begin{aligned}P&=TP/(TP+FP)\\R&=TP/(TP+FN)\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}N_{\rm alert}&=\underbrace{TP+FP}_{\text{positive action 전체를 합산}}\\N_+&=\underbrace{TP+FN}_{\text{actual positive 전체를 합산}}\\P&=\underbrace{TP/N_{\rm alert}}_{\text{alert 중 맞은 비율}}\\R&=\underbrace{TP/N_+}_{\text{positive 중 찾은 비율}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`TP+FP`,
              annotation: [
                "맞은 alert와 틀린 alert를 더해",
                "precision의 action 분모 생성",
              ],
            },
            {
              expression: String.raw`TP+FN`,
              annotation: [
                "찾은 positive와 놓친 positive를 더해",
                "recall의 target 분모 생성",
              ],
            },
            {
              expression: String.raw`TP/N`,
              annotation: [
                "true positives를 각기 다른 분모로 나눠",
                "purity와 coverage를 별도 계산",
              ],
            },
          ]}
          terms={[
            {
              symbol: "TP",
              name: "True positives",
              description: "Positive를 올바르게 action한 수다.",
            },
            {
              symbol: "FP",
              name: "False positives",
              description: "실제 negative에 positive action을 한 수다.",
            },
            {
              symbol: "FN",
              name: "False negatives",
              description: "놓쳐 버린 실제 positive의 수다.",
            },
            {
              symbol: "P,R",
              name: "Precision · recall",
              description: "Alert purity와 actual-positive coverage다.",
            },
          ]}
          assumptions={[
            "같은 threshold와 time window에서 센 counts다.",
            "Positive label과 evaluation unit이 명확하다.",
            "분모가 0일 때의 처리 방침을 선언해 두었다.",
          ]}
          interpretation="40/(40+10)=.8이 두 번 나오는 것은 우연히 분모가 같아서다. Threshold를 낮추면 보통 alert 분모와 찾은 positive가 함께 바뀌면서 두 지표가 서로 다른 방향으로 움직인다."
        />
      </section>
      <section
        id="prevalence-shift"
        data-teach-level="1"
        className="scroll-mt-20"
      >
        <h2 className="mb-5 text-2xl font-bold">TPR·FPR이 그대로여도 prevalence가 낮아지면 내려가는 precision</h2>
        <PrevalenceAlertMixViz />
        <ExplainedFormula
          question="TPR=.8, FPR=.1일 때 prevalence .5와 .01의 precision이 왜 달라질까?"
          idea={
            <p>Population을 1로 정규화하면 expected TP는 π·TPR, FP는 (1−π)·FPR이다. 이 두 count를 precision 식에 넣는다.</p>
          }
          formula={String.raw`P(\pi)=\frac{\pi\,TPR}{\pi\,TPR+(1-\pi)FPR}`}
          annotatedFormula={String.raw`\begin{aligned}TP(\pi)&=\underbrace{\pi\,TPR}_{\text{positive base rate에 탐지율 적용}}\\FP(\pi)&=\underbrace{(1-\pi)FPR}_{\text{negative base rate에 오탐률 적용}}\\P(\pi)&=\underbrace{TP(\pi)/(TP(\pi)+FP(\pi))}_{\text{예상 alert 중 true 비율 계산}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}TP(\pi)=\underbrace{\pi\,TPR}_{\substack{\text{positive base rate에}\\[2pt]\text{탐지율 적용}}}\\[9pt]FP(\pi)=\underbrace{(1-\pi)FPR}_{\substack{\text{negative base rate에}\\[2pt]\text{오탐률 적용}}}\\[9pt]P(\pi)\\[8pt]=\underbrace{TP(\pi)/(TP(\pi)+FP(\pi))}_{\text{예상 alert 중 true 비율 계산}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\pi\,TPR`,
              annotation: [
                "positive population 비율에 true-positive rate를 곱해",
                "정규화된 expected TP count 계산",
              ],
            },
            {
              expression: String.raw`(1-\pi)FPR`,
              annotation: [
                "negative population 비율에 false-positive rate를 곱해",
                "정규화된 expected FP count 계산",
              ],
            },
            {
              expression: String.raw`TP/(TP+FP)`,
              annotation: [
                "expected TP를 전체 alerts로 나눠",
                "새 prevalence에서 precision 재계산",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\pi`,
              name: "Prevalence",
              description: "Deployment population의 positive 비율이다.",
            },
            {
              symbol: "TPR",
              name: "True-positive rate",
              description: "Actual positive 가운데 positive action을 한 비율이다.",
            },
            {
              symbol: "FPR",
              name: "False-positive rate",
              description: "Actual negative 가운데 positive action을 한 비율이다.",
            },
            {
              symbol: String.raw`P(\pi)`,
              name: "Precision at prevalence",
              description: "주어진 base rate에서 예상되는 alert purity다.",
            },
          ]}
          assumptions={[
            "두 population에서 TPR·FPR이 유지된다고 가정한다.",
            "같은 threshold와 target definition을 쓴다.",
            "Sampling uncertainty와 slice drift는 interval을 따로 붙여 보고한다.",
          ]}
          interpretation="π=.5면 .4/(.4+.05)≈.89, π=.01이면 .008/(.008+.099)≈.075다. Negative가 많아지면 작은 FPR도 큰 FP count가 되기 때문이다."
        />
        <div id="paper-pr-roc" className="scroll-mt-24">
          <CitationBlock
            source="The Relationship Between Precision-Recall and ROC Curves"
            citeKey={1}
            href="https://doi.org/10.1145/1143844.1143874"
          ><strong>문제:</strong> Skewed binary data에서 ROC와 PR curve의 관계·interpolation을 정확히 해석해야 함. <strong>기여:</strong> Fixed dataset의 dominance 관계와 achievable PR curve 분석. <strong>전제:</strong> 같은 positive·negative set과 binary ranking curve. <strong>근거 범위:</strong> ROC/PR 공간의 이론적 관계와 실험. <strong>과장 금지:</strong> 서로 다른 prevalence의 PR-AUC를 그대로 비교하거나 calibration을 대체한다는 뜻은 아니다.</CitationBlock>
        </div>
      </section>
      <section id="calibration" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">probability bin의 예측과 실제 빈도를 맞추는 calibration</h2>
        <CalibrationGapWeightViz />
        <ExplainedFormula
          question="Bin별 calibration error는 어떤 두 값을 비교할까?"
          idea={
            <p>bin마다 평균 predicted probability와 actual positive frequency의 차이에 절댓값을 취하고, bin 비중으로 평균한다.</p>
          }
          formula={String.raw`\begin{aligned}d_b&=|\operatorname{acc}(B_b)-\operatorname{conf}(B_b)|\\w_b&=|B_b|/N\\ECE&=\sum_b w_b d_b\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}d_b&=\underbrace{|\operatorname{freq}_+(B_b)-\operatorname{mean}_{i\in B_b}\hat p_i|}_{\substack{\text{actual frequency와}\\\text{predicted probability 차이}}}\\w_b&=\underbrace{|B_b|/N}_{\text{bin이 population에서 차지하는 비율}}\\ECE&=\underbrace{\sum_bw_bd_b}_{\text{bin gap을 population weight로 평균}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}d_b\\[8pt]=\underbrace{|\operatorname{freq}_+(B_b)-\operatorname{mean}_{i\in B_b}\hat p_i|}_{\substack{\text{actual frequency와}\\[2pt]\text{predicted probability 차이}}}\\[9pt]w_b=\underbrace{|B_b|/N}_{\substack{\text{bin이 population에서}\\[2pt]\text{차지하는 비율}}}\\[9pt]ECE=\underbrace{\sum_bw_bd_b}_{\substack{\text{bin gap을 population}\\[2pt]\text{weight로 평균}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`|\operatorname{freq}_+-\operatorname{mean}\hat p|`,
              annotation: [
                "실제 positive 빈도에서 평균 예측값을 빼고 절댓값을 취해",
                "bin의 over·under confidence 크기 계산",
              ],
            },
            {
              expression: String.raw`|B_b|/N`,
              annotation: [
                "bin sample 수를 전체 수로 나눠",
                "큰 bin이 report에 기여할 비중 계산",
              ],
            },
            {
              expression: String.raw`\sum_bw_bd_b`,
              annotation: [
                "각 bin gap에 비중을 곱해 더해",
                "population 평균 calibration gap 생성",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`B_b`,
              name: "Probability bin",
              description:
                "predicted probability가 비슷한 sample의 집합이다.",
            },
            {
              symbol: String.raw`\operatorname{freq}_+`,
              name: "Positive frequency",
              description: "Bin 안의 actual positive 비율이다.",
            },
            {
              symbol: String.raw`\hat p_i`,
              name: "Predicted probability",
              description: "Sample i의 positive probability다.",
            },
            {
              symbol: "ECE",
              name: "Expected calibration error",
              description: "Bin gap을 비중으로 요약한 값이다.",
            },
          ]}
          assumptions={[
            "Bin boundary와 minimum count를 미리 고정한다.",
            "Confidence interval과 reliability diagram을 함께 본다.",
            "Aggregate ECE가 subgroup calibration까지 보장하지는 않는다.",
          ]}
          interpretation="절댓값은 overconfidence와 underconfidence가 서로 지워지지 않게 한다. bin 비중을 곱하면 작은 bin 하나가 report 전체를 휘두르지 않는다."
        />
        <div id="paper-calibration" className="scroll-mt-24">
          <CitationBlock
            source="On Calibration of Modern Neural Networks"
            citeKey={2}
            href="https://proceedings.mlr.press/v70/guo17a.html"
          ><strong>문제:</strong> Modern neural-network confidence가 empirical accuracy와 일치하지 않음. <strong>기여:</strong> Calibration 측정 비교와 held-out temperature scaling 평가. <strong>전제:</strong> Labeled calibration split·논문 architectures·evaluation distribution. <strong>근거 범위:</strong> Image·document classification 실험. <strong>과장 금지:</strong> Distribution shift 뒤나 모든 subgroup에서 calibration이 유지된다는 뜻은 아니다.</CitationBlock>
        </div>
      </section>
      <section id="report" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-4 text-2xl font-bold">ranking·decision·calibration을 나란히 놓는 최종 report</h2>
        <ShortExplainer spec={IE_REPORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>ROC/PR curve는 ordering을, confusion counts·precision·recall·cost는 고른 action을, reliability diagram·proper score는 probability를 보고한다. 모든 표에 prevalence, threshold, evaluation unit·window와 uncertainty interval을 붙인다.</p>
        </div>
      </section>
      <ImbalancedClassificationMapReturn current="evaluation" />
    </div>
  );
}
