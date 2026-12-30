import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import { LossSignalViz } from "../imbalanced-data/viz/ModernImbalanceViz";
import FocalChainViz from "./viz/FocalChainViz";
import WeightedRiskViz from "./viz/WeightedRiskViz";
import {
  ImbalancedClassificationLocator,
  ImbalancedClassificationMapReturn,
} from "../shared/ImbalancedClassificationLocator";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LW_NOISE } from "./viz/section-flows.shorts";

export default function ImbalanceLossWeightingArticle() {
  return (
    <div className="space-y-16">
      <ImbalancedClassificationLocator current="loss" />
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">어떤 example이 gradient를 얼마나 움직이는가, loss weighting</h2>
        <LossSignalViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">같은 batch에 loss가 1인 positive 한 행과 여러 negative가 있다. Positive class weight를 <strong>9</strong>로 두면 그 한 행의 contribution은 1×9=<strong>9</strong>가 된다. Row를 아홉 번 복제한 것이 아니라 같은 loss의 배점만 바꾼 것이다.</p>
          <p>Focal factor는 class가 아니라 지금의 난이도를 본다. γ=2일 때 target probability가 0.9인 easy example은 (1−0.9)²=<strong>0.01</strong>을, 0.2인 hard example은 (1−0.2)²=<strong>0.64</strong>를 받는다.</p>
          <p className="font-semibold">그림을 넘기기 전에 세 가지를 예측해 보자.</p>
          <ol>
            <li>Positive weight 9를 주면 training row 수가 아홉 배로 늘까?</li>
            <li>Raw loss가 1인 positive의 weighted contribution은 9가 될까?</li>
            <li>Focal factor 0.64는 그 hard example의 label이 깨끗하다는 뜻일까?</li>
          </ol>
          <p>답은 차례로 <strong>아니요, 예, 아니요</strong>다. Weight는 contribution을 바꿀 뿐이고, focal은 어려운 label과 잘못 붙은 label을 구별하지 못한다.</p>
        </div>
        <ContentBoundary article="imbalance-loss-weighting" />
        <TermBreakdown
          title="Loss signal을 이루는 네 항"
          items={[
            {
              term: "Sample loss",
              description:
                "example 하나의 target probability에서 계산한 NLL이다.",
              example: "positive target에 p=.2라면 −log .2다.",
              boundary: "Batch 평균을 내기 전의 per-example 값으로 비교한다.",
            },
            {
              term: "Class weight",
              description: "Target class만 보고 정하는 고정 multiplier다.",
              example: "positive에는 9, negative에는 1을 곱한다.",
              boundary:
                "Inverse frequency로는 실제 FP·FN cost나 label quality를 알 수 없다.",
            },
            {
              term: "Focal factor",
              description:
                "Target probability pt를 보고 easy example의 몫을 줄이는 multiplier다.",
              example: "γ=2, pt=.9라면 .01이다.",
              boundary: "Hard example이 informative하다는 가정이 필요하다.",
            },
            {
              term: "Gradient contribution",
              description:
                "Weighted sample loss가 parameter update에 주는 방향과 크기다.",
              example:
                "Minority의 gradient norm·sign과 majority의 합을 slice로 기록한다.",
              boundary:
                "Loss 값의 비율이 모든 parameter의 gradient 비율과 늘 같지는 않다.",
            },
          ]}
        />
      </section>
      <section id="class-weight" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">Class별 sample loss 합을 다시 배분하는 class weight</h2>
        <WeightedRiskViz />
        <ExplainedFormula
          question="Positive example에 weight 9를 주면 batch risk는 어떻게 바뀔까?"
          idea={
            <p>sample loss마다 target class의 weight를 곱하고, weight의 합으로 나눠 scale을 안정시킨다.</p>
          }
          formula={String.raw`\hat R_w=\frac{\sum_i w_{y_i}\ell_i}{\sum_i w_{y_i}}`}
          annotatedFormula={String.raw`\begin{aligned}c_i&=\underbrace{w_{y_i}\ell_i}_{\text{class weight로 sample 기여 조정}}\\C&=\underbrace{\sum_i c_i}_{\text{batch의 weighted loss를 합산}}\\\hat R_w&=\underbrace{C/\sum_iw_{y_i}}_{\text{총 weight로 나눠 scale 정규화}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`w_{y_i}\ell_i`,
              annotation: [
                "sample loss에 target-class coefficient를 곱해",
                "minority·majority의 gradient 기여를 재배분",
              ],
            },
            {
              expression: String.raw`\sum_i c_i`,
              annotation: [
                "모든 weighted contributions를 더해",
                "batch가 줄 하나의 objective 생성",
              ],
            },
            {
              expression: String.raw`C/\sum_iw_{y_i}`,
              annotation: [
                "weighted sum을 total weight로 나눠",
                "batch composition 변화에 따른 scale 폭증 완화",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\ell_i`,
              name: "Sample loss",
              description: "i번째 example의 기본 cross-entropy다.",
            },
            {
              symbol: String.raw`w_{y_i}`,
              name: "Class weight",
              description: "Target class에 붙은 고정 multiplier다.",
            },
            {
              symbol: String.raw`\hat R_w`,
              name: "Weighted empirical risk",
              description: "Batch의 normalized weighted objective다.",
            },
          ]}
          assumptions={[
            "Weight convention과 reduction 방식이 명시되어 있다.",
            "Label quality를 class별로 audit했다.",
            "Resampling을 함께 쓰면 exposure와 weight의 곱을 따로 계산한다.",
          ]}
          interpretation="Loss 1인 positive에 weight 9를 곱하면 contribution은 9가 된다. 마지막 나눗셈은 중요도를 없애지 않고, objective 전체의 scale을 비교할 수 있게 유지한다."
        />
      </section>
      <section
        id="focal-modulation"
        data-teach-level="1"
        className="scroll-mt-20"
      >
        <h2 className="mb-5 text-2xl font-bold">Target probability로 easy example의 배점을 줄이는 focal loss</h2>
        <FocalChainViz />
        <ExplainedFormula
          question="γ=2에서 pt=.9와 pt=.2의 focal factor는 왜 .01과 .64일까?"
          idea={
            <p>Target probability의 complement 1−pt를 구해 γ제곱한다. 이미 맞힌 example일수록 complement가 작아 빠르게 줄어든다.</p>
          }
          formula={String.raw`\operatorname{FL}(p_t)=-\alpha_t(1-p_t)^\gamma\log p_t`}
          annotatedFormula={String.raw`\begin{aligned}e_t&=\underbrace{1-p_t}_{\text{정답 확신의 부족분 계산}}\\f_t&=\underbrace{e_t^\gamma}_{\text{부족분을 거듭제곱해 easy loss 억제}}\\\operatorname{FL}&=\underbrace{\alpha_t f_t(-\log p_t)}_{\text{class·난이도·NLL 기여를 결합}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}e_t=\underbrace{1-p_t}_{\text{정답 확신의 부족분 계산}}\\[9pt]f_t=\underbrace{e_t^\gamma}_{\substack{\text{부족분을 거듭제곱해}\\[2pt]\text{easy loss 억제}}}\\[9pt]\operatorname{FL}=\underbrace{\alpha_t f_t(-\log p_t)}_{\substack{\text{class·난이도·NLL}\\[2pt]\text{기여를 결합}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`1-p_t`,
              annotation: [
                "1에서 target probability를 빼",
                "model이 아직 어려워하는 정도 계산",
              ],
            },
            {
              expression: String.raw`e_t^\gamma`,
              annotation: [
                "부족분을 gamma제곱해",
                "easy example의 작은 값은 더 빠르게 축소",
              ],
            },
            {
              expression: String.raw`\alpha_t f_t(-\log p_t)`,
              annotation: [
                "class factor·난이도 factor·NLL을 곱해",
                "최종 per-example focal contribution 생성",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`p_t`,
              name: "Target-class probability",
              description: "정답 class에 model이 준 probability다.",
            },
            {
              symbol: String.raw`\gamma`,
              name: "Focusing parameter",
              description: "Easy example의 몫을 얼마나 줄일지 정하는 강도다.",
            },
            {
              symbol: String.raw`\alpha_t`,
              name: "Class factor",
              description: "필요할 때 target class의 balance를 조정한다.",
            },
            {
              symbol: String.raw`-\log p_t`,
              name: "NLL",
              description:
                "정답 probability가 작을수록 커지는 기본 loss다.",
            },
          ]}
          assumptions={[
            "Probability와 target mapping이 맞는다.",
            "Hard examples가 label noise에 지배되지 않는다.",
            "γ=0 baseline과 calibration 변화를 함께 비교한다.",
          ]}
          interpretation="pt=.9면 1−pt=.1이고 제곱하면 .01이다. pt=.2면 .8²=.64다. complement가 난이도를 만들고, 거듭제곱이 두 난이도의 차이를 벌린다."
        />
        <div id="paper-focal-loss" className="scroll-mt-24">
          <CitationBlock
            source="Focal Loss for Dense Object Detection"
            citeKey={1}
            href="https://openaccess.thecvf.com/content_ICCV_2017/html/Lin_Focal_Loss_for_ICCV_2017_paper.html"
          ><strong>문제:</strong> Dense detector의 수많은 easy background가 training signal을 지배함. <strong>기여:</strong> Well-classified example의 CE를 줄이는 focal factor와 RetinaNet 제안. <strong>전제:</strong> Dense detection·target mapping·α·γ·RetinaNet recipe. <strong>근거 범위:</strong> COCO detection 비교와 ablation. <strong>과장 금지:</strong> 모든 tabular·medical imbalance에서 focal loss가 weighted CE보다 우월하다는 뜻은 아니다.</CitationBlock>
        </div>
      </section>
      <section
        id="noise-boundary"
        data-teach-level="2"
        className="scroll-mt-20"
      >
        <h2 className="mb-4 text-2xl font-bold">잘못 붙은 hard label까지 키우지 않는지 따로 확인할 slice</h2>
        <ShortExplainer spec={LW_NOISE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>잘못 label된 minority example은 pt가 계속 낮게 남아 focal weight가 커질 수 있다. Cleaned subset·high-disagreement slice·per-class gradient norm을 확인하고, ordinary CE·class weight·focal을 한 축씩 비교한다.</p><p>Resampling과 weight를 함께 켰다면 exposure×weight로 보정이 겹치는지도 계산한다.</p>
        </div>
      </section>
      <ImbalancedClassificationMapReturn current="loss" />
    </div>
  );
}
