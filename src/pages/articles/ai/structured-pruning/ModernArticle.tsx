import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import { StructuredPruningViz } from "../pruning/viz/ModernPruningViz";
import PruningPathLocator, { PruningMapReturn } from "../pruning/PruningPathLocator";
import CompressionTaxonomy from "./CompressionTaxonomy";
import PruningGranularity from "./PruningGranularity";
import SparseKernelExecution from "./SparseKernelExecution";
import RetentionAreaViz from "./viz/RetentionAreaViz";
import { NM_FLOW } from "./viz/section-flows.shorts";

export default function StructuredPruningArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Structured pruning: 계산 graph의 dimension을 실제로 줄인다
        </h2>
        <StructuredPruningViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            channel 하나를 지우면 지금 layer의 output과 다음 layer의 input이 함께 줄어 더 작은 dense matrix가 남는다. N:M이 거는 계약은 이것과 별개인데, shape는 그대로 두고 local group의 pattern만 hardware가 읽을 수 있는 꼴로 제한한다.
          </p>
        </div>
        <p className="font-semibold">이어지는 절을 읽기 전에 세 가지를 먼저 예측해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Input과 output width를 각각 75% 남기면 주된 dense arithmetic은 56.25%가 남을까?</li>
          <li>전체 mask가 50% sparse라면 네 자리 group이 모두 저절로 2:4를 만족할까?</li>
          <li>Channel을 지우면 다음 layer에서 짝이 되는 input 축도 함께 줄여야 할까?</li>
        </ol>
        <p>답은 <strong>예, 아니요, 예</strong>다. Graph shape를 실제로 줄이는 구조와, shape를 둔 채 local pattern만 제한하는 구조는 나눠 봐야 한다.</p>
        <ContentBoundary article="structured-pruning" />
        <TermBreakdown
          title="서로 다른 두 구조"
          items={[
            {
              term: "Channel pruning",
              description: "Output dimension 하나를 통째로 지운다.",
              example: "W1의 열과, 짝이 되는 W2의 행을 함께 줄인다.",
              boundary: "Residual, norm, projection의 dependency도 함께 고쳐야 한다.",
            },
            {
              term: "Head pruning",
              description: "Attention head 단위로 지운다.",
              example: "Head output과 output projection의 해당 slice를 함께 줄인다.",
              boundary:
                "원래 hidden width로 다시 채워 넣으면 dense shape가 줄지 않을 수 있다.",
            },
            {
              term: "N:M sparsity",
              description:
                "Reduction axis를 M개씩 끊은 group마다 N개만 남긴다.",
              example: "2:4는 weight 네 개마다 두 개를 남긴다.",
              boundary: "전체의 50%를 아무 데서나 지운 mask와는 다르다.",
            },
          ]}
        />
        <PruningPathLocator current="structured" />
      </section>
      <CompressionTaxonomy />
      <section id="shape-propagation" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          앞 layer의 output과 뒤 layer의 input은 함께 준다
        </h2>
        <RetentionAreaViz />
        <ExplainedFormula
          question="Input·output width를 각각 75% 남기면 주된 dense 계산은 얼마나 남을까?"
          idea={
            <p>
              두 retention ratio를 곱하는 까닭은 linear layer가 token row마다 input과 output의 모든 조합을 계산하기 때문이다.
            </p>
          }
          formula={String.raw`C\approx2Td_{in}d_{out},\quad C'/C\approx\alpha\beta`}
          annotatedFormula={String.raw`\begin{aligned}C&=\underbrace{2T d_{in}d_{out}}_{\text{모든 token·input·output 곱과 합}}\\d'_{in}&=\underbrace{\alpha d_{in}}_{\text{남긴 input width}}\\d'_{out}&=\underbrace{\beta d_{out}}_{\text{남긴 output width}}\\\frac{C'}{C}&=\underbrace{\alpha\beta}_{\text{두 축 축소 효과를 곱함}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}C=\underbrace{2T d_{in}d_{out}}_{\substack{\text{모든 token·input·output}\\[2pt]\text{곱과 합}}}\\[9pt]d'_{in}=\underbrace{\alpha d_{in}}_{\text{남긴 input width}}\\[9pt]d'_{out}=\underbrace{\beta d_{out}}_{\text{남긴 output width}}\\[9pt]\frac{C'}{C}=\underbrace{\alpha\beta}_{\text{두 축 축소 효과를 곱함}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`2Td_{in}d_{out}`,
              annotation: [
                "token·input·output 조합을 곱해",
                "dense arithmetic 기준량 계산",
              ],
            },
            {
              expression: String.raw`\alpha d_{in}`,
              annotation: ["input retention을 곱해", "새 입력 dimension 계산"],
            },
            {
              expression: String.raw`\alpha\beta`,
              annotation: [
                "두 dimension 감소를 결합해",
                "남은 arithmetic 비율 계산",
              ],
            },
          ]}
          terms={[
            {
              symbol: "T",
              name: "Token rows",
              description: "Batch×sequence의 row 수다.",
            },
            {
              symbol: String.raw`d_{in},d_{out}`,
              name: "Input·output widths",
              description: "Weight matrix의 두 dimension이다.",
            },
            {
              symbol: String.raw`\alpha,\beta`,
              name: "Retention ratios",
              description: "축마다 남긴 비율이다.",
            },
          ]}
          assumptions={[
            "Graph dependency를 실제로 걷어 냈다고 둔다.",
            "Bias, memory, launch를 뺀 arithmetic 근사다.",
            "Alignment와 occupancy 때문에 latency 비율은 이와 다를 수 있다.",
          ]}
          interpretation=".75×.75=.5625라 주된 arithmetic은 56.25%가 남는다. 그렇다고 latency가 정확히 43.75% 줄었다는 뜻은 아니다."
        />
      </section>
      <section id="nm-pattern" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          N:M은 전체 비율이 아닌 local group마다의 규칙이다
        </h2>
        <div className="not-prose my-8"><ShortExplainer spec={NM_FLOW} /></div>
        <ExplainedFormula
          question="[1110|1000]은 전체 50%인데 왜 2:4가 아닐까?"
          idea={
            <p>
              전체 mask의 1을 한꺼번에 세지 않고, reduction axis의 네 자리 묶음을 하나씩 따로 검사한다.
            </p>
          }
          formula={String.raw`\forall g\in\mathcal G_M:\ \sum_{i\in g}M_i=N`}
          annotatedFormula={String.raw`\begin{aligned}\mathcal G_M&=\underbrace{\operatorname{groups}(M,\text{axis},M)}_{\text{kernel 축에서 local 묶음 생성}}\\k_g&=\underbrace{\sum_{i\in g}M_i}_{\text{각 묶음의 남은 weight 수}}\\\text{eligible}&=\underbrace{\bigwedge_{g\in\mathcal G_M}[k_g=N]}_{\text{모든 묶음이 규칙을 만족해야 승인}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\mathcal G_M=\underbrace{\operatorname{groups}(M,\text{axis},M)}_{\text{kernel 축에서 local 묶음 생성}}\\[9pt]k_g=\underbrace{\sum_{i\in g}M_i}_{\text{각 묶음의 남은 weight 수}}\\[9pt]\text{eligible}=\underbrace{\bigwedge_{g\in\mathcal G_M}[k_g=N]}_{\substack{\text{모든 묶음이 규칙을}\\[2pt]\text{만족해야 승인}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\operatorname{groups}(M,\text{axis},M)`,
              annotation: [
                "mask를 kernel reduction 축에서 나눠",
                "검사할 local groups 생성",
              ],
            },
            {
              expression: String.raw`\sum_{i\in g}M_i`,
              annotation: ["각 group의 1을 더해", "남은 수 계산"],
            },
            {
              expression: String.raw`\bigwedge_g[k_g=N]`,
              annotation: [
                "모든 group 판정을 AND로 묶어",
                "전체 eligibility 결정",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\mathcal G_M`,
              name: "Local groups",
              description: "정해 둔 축에서 weight M개씩 묶은 것이다.",
            },
            {
              symbol: "N:M",
              name: "Pattern",
              description: "group마다 N개를 남긴다는 규칙이다.",
            },
            {
              symbol: String.raw`k_g`,
              name: "Group kept count",
              description: "group 하나에 있는 mask 1의 개수다.",
            },
          ]}
          assumptions={[
            "N은 남긴 수를 뜻한다고 정한 convention이다.",
            "Axis, layout, dtype, operator를 고정한다.",
            "Eligibility와 별개로 chosen tactic과 latency를 확인한다.",
          ]}
          interpretation="[1100|1010]은 group마다 2개를 남겨 적격이다. [1110|1000]은 3개와 1개라, 전체 density가 .5여도 부적격이다."
        />
      </section>
      <PruningGranularity />
      <SparseKernelExecution />
      <section id="paper-structured-sparsity" className="scroll-mt-20">
        <CitationBlock
          source="NVIDIA TensorRT · Structured Sparsity"
          citeKey={5}
          href="https://docs.nvidia.com/deeplearning/tensorrt/latest/inference-library/advanced.html#structured-sparsity"
        >
          <strong>문제:</strong> 2:4 weight를 지원 tactic으로 실행함.{" "}
          <strong>기여:</strong> 대상 layer·axis·precision·builder 조건을
          문서화. <strong>전제:</strong> 해당 TensorRT와 GPU.{" "}
          <strong>근거 범위:</strong> eligibility와 tactic selection.{" "}
          <strong>과장 금지:</strong> 적격 layer가 언제나 sparse tactic을 선택한다는 뜻은 아니다.
        </CitationBlock>
      </section>
      <PruningMapReturn current="structured" />
    </div>
  );
}
