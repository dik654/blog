import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import PruningPathLocator, { PruningMapReturn } from "../pruning/PruningPathLocator";
import { OneShotLlmPruningViz } from "../pruning/viz/ModernPruningViz";
import OutputErrorViz from "./viz/OutputErrorViz";
import WandaRowMaskViz from "./viz/WandaRowMaskViz";

export default function OneShotLlmPruningArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          One-shot LLM pruning: 작은 prompt 표본으로 중요도를 잰다
        </h2>
        <OneShotLlmPruningViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            모든 원본 training data도, 긴 retraining도 없이 calibration prompt에서 layer input을 모아 mask를 정한다. 그러니 algorithm 이름보다 먼저 확인할 것은 표본이다. 이 표본이 배포될 언어·길이·domain을 대표하는가?
          </p>
        </div>
        <p className="font-semibold">이어지는 계산을 읽기 전에 세 가지를 먼저 예측해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>크기가 같은 weight라도 자주 크게 활성화되는 입력 채널에 연결돼 있으면 중요도가 달라질까?</li>
          <li>Calibration prompt가 배포 언어·길이·도메인과 다르면 mask 품질도 달라질 수 있을까?</li>
          <li>정한 sparsity를 맞췄다는 사실만으로 실제 GPU 지연 감소까지 보장될까?</li>
        </ol>
        <p>답은 <strong>예, 예, 아니요</strong>다. One-shot pruning은 작은 표본에서 중요도를 추정하는 만큼, 표본이 대표성을 갖는지와 실제 kernel이 희소 패턴을 지원하는지를 따로 검증해야 한다.</p>
        <ContentBoundary article="one-shot-llm-pruning" />
        <TermBreakdown
          title="표본에서 mask까지 필요한 물체"
          items={[
            {
              term: "Calibration prompts",
              description: "Importance를 계산하는 데 쓰는 작은 input 집합이다.",
              example: "한국어·영어·code·long prompt slice를 둔다.",
              boundary: "최종 test와는 분리하고 tokenizer·packing을 기록한다.",
            },
            {
              term: "Layer input X",
              description:
                "Prompt가 어떤 linear layer에 도달했을 때의 activation이다.",
              example:
                "X의 column norm은 input channel이 얼마나 세게 쓰였는지를 요약한다.",
              boundary: "Traffic이 다르면 X의 분포도 달라질 수 있다.",
            },
            {
              term: "One-shot mask",
              description:
                "긴 retraining 없이 calibration pass 한 번으로 만든 mask다.",
              example: "Output row마다 score가 낮은 weight를 지운다.",
              boundary: "Quality 승인과 runtime release는 따로다.",
            },
          ]}
        />
        <PruningPathLocator current="one-shot" />
      </section>
      <section id="calibration" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          작은 weight도 입력이 세면 크게 쓰인다
        </h2>
        <WandaRowMaskViz />
        <ExplainedFormula
          question="Wanda는 왜 |w|에 input norm을 곱할까?"
          idea={
            <p>
              Weight가 같아도 값이 크게, 자주 들어오는 input channel에 연결돼 있으면 layer output에 미치는 영향이 커지기 때문이다.
            </p>
          }
          formula={String.raw`S_{ij}=|W_{ij}|\,\lVert X_{:,j}\rVert_2`}
          annotatedFormula={String.raw`\begin{aligned}a_j&=\underbrace{\sqrt{\sum_t X_{t,j}^2}}_{\text{calibration에서 input channel 세기 요약}}\\m_{ij}&=\underbrace{|W_{ij}|}_{\text{연결 자체의 크기}}\\S_{ij}&=\underbrace{m_{ij}a_j}_{\text{크기와 실제 사용 강도를 결합}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}a_j=\underbrace{\sqrt{\sum_t X_{t,j}^2}}_{\substack{\text{calibration에서}\\[2pt]\text{input channel 세기 요약}}}\\[9pt]m_{ij}=\underbrace{|W_{ij}|}_{\text{연결 자체의 크기}}\\[9pt]S_{ij}=\underbrace{m_{ij}a_j}_{\text{크기와 실제 사용 강도를 결합}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\sum_t X_{t,j}^2`,
              annotation: [
                "token별 activation 제곱을 더해",
                "channel 사용량 누적",
              ],
            },
            {
              expression: String.raw`\sqrt{\sum_t X_{t,j}^2}`,
              annotation: ["제곱합의 제곱근으로", "L2 scale 복원"],
            },
            {
              expression: String.raw`|W_{ij}|a_j`,
              annotation: [
                "weight 크기와 input 세기를 곱해",
                "output 영향 proxy 생성",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`W_{ij}`,
              name: "Weight",
              description: "Output i와 input channel j를 잇는 연결이다.",
            },
            {
              symbol: String.raw`X_{:,j}`,
              name: "Input column",
              description: "Calibration token들에서 본 channel j의 activation이다.",
            },
            {
              symbol: String.raw`S_{ij}`,
              name: "Wanda score",
              description: "Output마다 고를 때 쓰는 중요도다.",
            },
          ]}
          assumptions={[
            "Activation을 모으는 recipe를 고정한다.",
            "Score는 second-order compensation을 하지 않는다.",
            "Sparse format이나 runtime speedup이 저절로 따라오지는 않는다.",
          ]}
          interpretation="|w|=.2인 두 연결의 input norm이 1과 10이면 score는 .2와 2다. Magnitude로는 동률이지만 Wanda는 두 번째를 지킨다."
        />
      </section>
      <section id="reconstruction" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          SparseGPT: 지운 뒤 남은 weight를 고쳐 출력을 맞춘다
        </h2>
        <OutputErrorViz />
        <ExplainedFormula
          question="왜 weight 차이 E에서 멈추지 않고 X를 곱한 output error를 볼까?"
          idea={
            <p>
              Layer가 실제로 내놓는 답은 XW다. 그래서 calibration input이 거의 쓰지 않는 방향의 weight error와 자주 쓰는 방향의 error는 다르게 매겨진다.
            </p>
          }
          formula={String.raw`E=W-\widetilde W,\quad R=XW-X\widetilde W=XE,\quad \min\lVert R\rVert_F^2`}
          annotatedFormula={String.raw`\begin{aligned}E&=\underbrace{W-\widetilde W}_{\text{pruning·보정 뒤 weight 차이}}\\R&=\underbrace{XW-X\widetilde W}_{\text{같은 input에서 두 layer output 비교}}\\R&=\underbrace{XE}_{\text{weight error를 실제 input 방향으로 투영}}\\\mathcal J&=\underbrace{\lVert R\rVert_F^2}_{\text{모든 calibration output 오차 합}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}E=\underbrace{W-\widetilde W}_{\text{pruning·보정 뒤 weight 차이}}\\[9pt]R=\underbrace{XW-X\widetilde W}_{\substack{\text{같은 input에서}\\[2pt]\text{두 layer output 비교}}}\\[9pt]R=\underbrace{XE}_{\substack{\text{weight error를 실제}\\[2pt]\text{input 방향으로 투영}}}\\[9pt]\mathcal J=\underbrace{\lVert R\rVert_F^2}_{\substack{\text{모든 calibration}\\[2pt]\text{output 오차 합}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`W-\widetilde W`,
              annotation: ["원래 weight에서 후보를 빼", "weight error 생성"],
            },
            {
              expression: String.raw`XE`,
              annotation: [
                "weight error에 실제 layer input을 곱해",
                "output에 보이는 오차로 변환",
              ],
            },
            {
              expression: String.raw`\lVert R\rVert_F^2`,
              annotation: [
                "모든 output error를 제곱해 더해",
                "보정 objective 생성",
              ],
            },
          ]}
          terms={[
            {
              symbol: "X",
              name: "Calibration layer input",
              description: "Prompt에서 모은 activation matrix다.",
            },
            {
              symbol: String.raw`\widetilde W`,
              name: "Pruned·compensated weight",
              description: "Mask와 보정을 적용한 후보다.",
            },
            {
              symbol: "R",
              name: "Output residual",
              description: "원래 layer output과 후보 layer output의 차이다.",
            },
          ]}
          assumptions={[
            "Layer 하나 안에서만 보는 reconstruction proxy다.",
            "이 식 하나가 approximate second-order update의 세부까지 대신하지는 않는다.",
            "Generation quality와 runtime은 held-out에서 확인한다.",
          ]}
          interpretation="Weight error norm이 같아도 X가 크게 투영하는 channel의 error가 R을 더 키운다. 그래서 calibration coverage에 따라 method의 결과가 달라진다."
        />
      </section>
      <section id="papers" className="scroll-mt-20 space-y-6">
        <div id="paper-sparsegpt">
          <CitationBlock
            source="SparseGPT"
            citeKey={1}
            href="https://arxiv.org/abs/2301.00774"
          >
            <strong>문제:</strong> 대형 GPT를 retraining 없이 pruning.{" "}
            <strong>기여:</strong> layer-wise approximate second-order
            reconstruction. <strong>전제:</strong> 논문의
            checkpoints·calibration·patterns. <strong>근거 범위:</strong> 해당
            perplexity·task·time. <strong>과장 금지:</strong> 모든 LLM과 runtime에서 무손실이나 속도를 보장하는 것은 아니다.
          </CitationBlock>
        </div>
        <div id="paper-wanda">
          <CitationBlock
            source="Wanda"
            citeKey={2}
            href="https://arxiv.org/abs/2306.11695"
          >
            <strong>문제:</strong> 가벼운 LLM importance score.{" "}
            <strong>기여:</strong> magnitude×activation norm의 per-output
            pruning. <strong>전제:</strong> 논문의 model·sample·grouping.{" "}
            <strong>근거 범위:</strong> 해당 quality 비교.{" "}
            <strong>과장 금지:</strong> SparseGPT 같은 보정을 한다거나 모든 traffic에서 앞선다는 뜻이 아니다.
          </CitationBlock>
        </div>
      </section>
      <PruningMapReturn current="one-shot" />
    </div>
  );
}
