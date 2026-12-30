import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import { ResamplingGeometryViz } from "../imbalanced-data/viz/ModernImbalanceViz";
import SplitOrderLeakageViz from "./viz/SplitOrderLeakageViz";
import {
  ImbalancedClassificationLocator,
  ImbalancedClassificationMapReturn,
} from "../shared/ImbalancedClassificationLocator";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RS_SMOTE, RS_RELEASE } from "./viz/section-flows.shorts";

export default function ImbalanceResamplingArticle() {
  return (
    <div className="space-y-16">
      <ImbalancedClassificationLocator current="resampling" />
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">두 minority 점 (2,4)와 (6,8) 사이에 놓는 (3,5)</h2>
        <ResamplingGeometryViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">Training fold의 minority 두 점을 <strong>xᵢ=(2,4)</strong>, <strong>xⱼ=(6,8)</strong>로 고정하자. λ=0.25라면 두 점의 차이 (4,4)를 1/4만큼 옮겨 synthetic point <strong>(3,5)</strong>를 만든다.</p>
          <p>이 계산에 쓰는 두 점과 neighbor index는 split 뒤의 training subset에서만 골라야 한다. Validation·test는 원래의 prevalence와 좌표를 그대로 둔다.</p>
          <p className="font-semibold">그림을 넘기기 전에 세 가지를 예측해 보자.</p>
          <ol>
            <li>Minority row 하나를 세 번 노출하면 서로 다른 관측 세 개가 생길까?</li>
            <li>전체 dataset에 SMOTE를 먼저 하고 train·validation으로 나눠도 될까?</li>
            <li>λ=0.25로 만든 점은 (3,5)일까?</li>
          </ol>
          <p>답은 차례로 <strong>아니요, 아니요, 예</strong>다. 노출 횟수는 정보량과 다르고, validation point가 neighbor 계산에 들어가면 leakage다.</p>
        </div>
        <ContentBoundary article="imbalance-resampling" />
        <TermBreakdown
          title="Sampling을 바꾸기 전 구분할 네 대상"
          items={[
            {
              term: "Original row",
              description: "Source dataset에서 실제로 관찰한 record다.",
              example: "환자의 visit ID와 label·timestamp를 함께 보존한다.",
              boundary:
                "같은 환자의 여러 visit은 group split 없이는 독립 row가 아닐 수 있다.",
            },
            {
              term: "Exposure",
              description:
                "training epoch 한 번에 row가 loss에 참여하는 횟수다.",
              example:
                "Minority row를 세 번 sampling하면 관측은 하나인데 exposure는 3이다.",
              boundary: "새 정보가 세 배 생긴 것은 아니다.",
            },
            {
              term: "Synthetic row",
              description:
                "Training originals와 정해 둔 generator로 만든 추가 feature vector다.",
              example: "두 minority points 사이의 λ=.25 위치를 만든다.",
              boundary:
                "Source IDs·generator revision·seed가 없는 synthetic row는 lineage가 끊긴다.",
            },
            {
              term: "Held-out population",
              description:
                "Sampler가 보지 못하며 원래 prevalence를 유지하는 validation·test다.",
              example: "group fold마다 20%를 먼저 봉인한다.",
              boundary:
                "Neighbor index나 scaler fit에 들어가도 leakage다.",
            },
          ]}
        />
      </section>
      <section id="fold-local" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">Split이 먼저, sampler는 fold마다 train subset에서 fit</h2>
        <SplitOrderLeakageViz />
        <ExplainedFormula
          question="Cross-validation에서 sampling leakage가 없다는 조건은 어떻게 표현할까?"
          idea={
            <p>Sampler가 읽는 source index 집합과 validation index 집합의 교집합이 비어 있어야 한다.</p>
          }
          formula={String.raw`I_{\rm source}\subseteq I_{\rm train},\quad I_{\rm source}\cap I_{\rm val}=\varnothing`}
          annotatedFormula={String.raw`\begin{aligned}q_s&=\underbrace{\mathbf1[I_{\rm source}\subseteq I_{\rm train}]}_{\text{sampler source를 train 안으로 제한}}\\q_v&=\underbrace{\mathbf1[I_{\rm source}\cap I_{\rm val}=\varnothing]}_{\text{validation row와 겹침이 없는지 검사}}\\Q&=\underbrace{q_s\land q_v}_{\text{두 split 조건을 함께 통과}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}q_s=\underbrace{\mathbf1[I_{\rm source}\subseteq I_{\rm train}]}_{\substack{\text{sampler source를}\\[2pt]\text{train 안으로 제한}}}\\[9pt]q_v=\underbrace{\mathbf1[I_{\rm source}\cap I_{\rm val}=\varnothing]}_{\substack{\text{validation row와}\\[2pt]\text{겹침이 없는지 검사}}}\\[9pt]Q=\underbrace{q_s\land q_v}_{\text{두 split 조건을 함께 통과}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`I_{\rm source}\subseteq I_{\rm train}`,
              annotation: [
                "sampler가 읽은 IDs를 train IDs와 비교해",
                "모든 source가 train 내부인지 검사",
              ],
            },
            {
              expression: String.raw`I_{\rm source}\cap I_{\rm val}`,
              annotation: [
                "source와 validation IDs의 교집합을 구해",
                "held-out 정보가 neighbor·generator에 들어갔는지 탐지",
              ],
            },
            {
              expression: String.raw`q_s\land q_v`,
              annotation: [
                "포함 조건과 zero-overlap을 AND해",
                "fold-local sampling admission 판정",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`I_{\rm source}`,
              name: "Sampler source IDs",
              description:
                "복제·neighbor search·generator fit에 쓴 원본 IDs다.",
            },
            {
              symbol: String.raw`I_{\rm train}`,
              name: "Training IDs",
              description: "지금 fold에서 model fitting에 쓰도록 허용된 IDs다.",
            },
            {
              symbol: String.raw`I_{\rm val}`,
              name: "Validation IDs",
              description:
                "Sampler와 model fitting 어느 쪽에도 내주지 않고 봉인한 held-out IDs다.",
            },
          ]}
          assumptions={[
            "Group·time boundary를 반영한 split이다.",
            "Scaler·encoder·neighbor index도 train에만 fit한다.",
            "Synthetic descendants가 source IDs를 보존한다.",
          ]}
          interpretation="Dataset 전체에 SMOTE를 한 뒤 split하면 synthetic row가 validation point의 geometry를 이미 써 버린 상태가 된다. 교집합이 0이어야 한다고 요구하는 것은 이 정보 경로를 끊기 위해서다."
        />
      </section>
      <section
        id="smote-geometry"
        data-teach-level="1"
        className="scroll-mt-20"
      >
        <h2 className="mb-5 text-2xl font-bold">같은 class 두 점을 잇는 방향 위의 새 point, SMOTE</h2>
        <ShortExplainer spec={RS_SMOTE} />
        <ExplainedFormula
          question="xi=(2,4), xj=(6,8), λ=.25이면 synthetic point는 어디일까?"
          idea={
            <p>Neighbor에서 seed를 빼 방향을 구하고, λ만큼 줄인 다음 seed에 더한다.</p>
          }
          formula={String.raw`\tilde x=x_i+\lambda(x_j-x_i)`}
          annotatedFormula={String.raw`\begin{aligned}d&=\underbrace{x_j-x_i}_{\text{seed에서 neighbor로 가는 방향}}\\m&=\underbrace{\lambda d}_{\text{선분 안의 이동량으로 축소}}\\\tilde x&=\underbrace{x_i+m}_{\text{seed에 이동량을 더해 새 point 생성}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}d=\underbrace{x_j-x_i}_{\text{seed에서 neighbor로 가는 방향}}\\[9pt]m=\underbrace{\lambda d}_{\text{선분 안의 이동량으로 축소}}\\[9pt]\tilde x=\underbrace{x_i+m}_{\substack{\text{seed에 이동량을 더해}\\[2pt]\text{새 point 생성}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`x_j-x_i`,
              annotation: [
                "neighbor에서 seed를 빼",
                "두 minority point를 잇는 방향 vector 계산",
              ],
            },
            {
              expression: String.raw`\lambda d`,
              annotation: [
                "방향에 0~1 coefficient를 곱해",
                "선분 밖으로 나가지 않는 이동량 생성",
              ],
            },
            {
              expression: String.raw`x_i+m`,
              annotation: [
                "이동량을 원 seed에 더해",
                "synthetic feature vector 생성",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`x_i`,
              name: "Minority seed",
              description:
                "Training fold에 있는 원래 minority feature vector다.",
            },
            {
              symbol: String.raw`x_j`,
              name: "Minority neighbor",
              description: "같은 class, 같은 train fold에서 고른 이웃이다.",
            },
            {
              symbol: String.raw`\lambda`,
              name: "Interpolation position",
              description: "0과 1 사이에서 정하는 선분 위의 위치다.",
            },
            {
              symbol: String.raw`\tilde x`,
              name: "Synthetic point",
              description: "Training에만 추가하는 새 vector다.",
            },
          ]}
          assumptions={[
            "Distance metric이 feature의 의미와 맞는다.",
            "두 point 사이의 선형 중간값이 유효한 record다.",
            "Category·time·entity constraints는 따로 검사한다.",
          ]}
          interpretation="(6,8)−(2,4)=(4,4)에 .25를 곱하면 (1,1)이고, seed에 더하면 (3,5)다. 뺄셈이 방향을, 곱셈이 이동 비율을, 덧셈이 새 위치를 만든다."
        />
        <div id="paper-smote" className="scroll-mt-24">
          <CitationBlock
            source="SMOTE: Synthetic Minority Over-sampling Technique"
            citeKey={1}
            href="https://www.jair.org/index.php/jair/article/view/10302"
          ><strong>문제:</strong> Minority recognition을 높이면서 단순 복제 oversampling의 한계를 줄임. <strong>기여:</strong> Minority nearest-neighbor 선분의 synthetic example과 sampling 조합 제안. <strong>전제:</strong> Feature metric·minority neighborhood·논문 dataset와 classifier. <strong>근거 범위:</strong> 논문의 algorithm과 ROC-space 실험. <strong>과장 금지:</strong> Category·sparse·temporal feature의 중간값이 현실적이라는 보장은 아니다.</CitationBlock>
        </div>
      </section>
      <section
        id="release-boundary"
        data-teach-level="2"
        className="scroll-mt-20"
      >
        <h2 className="mb-4 text-2xl font-bold">Release할 때 함께 검사하는 geometry와 lineage</h2>
        <ShortExplainer spec={RS_RELEASE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>Receipt에는 split digest, source IDs, sampling ratio, neighbor metric·k, feature encoder, seed, synthetic constraint failures를 남긴다. Validation의 original prevalence에서 ranking·calibration·threshold cost를 비교해, 단순 duplication·class weight baseline보다 낫지 않으면 되돌린다.</p>
        </div>
      </section>
      <ImbalancedClassificationMapReturn current="resampling" />
    </div>
  );
}
