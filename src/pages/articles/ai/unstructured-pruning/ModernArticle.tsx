import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import PruningPathLocator, { PruningMapReturn } from "../pruning/PruningPathLocator";
import { UnstructuredPruningViz } from "../pruning/viz/ModernPruningViz";
import MovementDirectionViz from "./viz/MovementDirectionViz";
import StorageBreakEvenViz from "./viz/StorageBreakEvenViz";

export default function UnstructuredPruningArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Unstructured pruning: weight를 좌표 하나씩 고른다
        </h2>
        <UnstructuredPruningViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            행렬의 shape는 그대로 두고 아무 자리의 weight나 지울 수 있으니, 같은 sparsity라면 고를 수 있는 폭이 가장 넓다. 대신 남은 값이 어디 있었는지 알려 주는 index와 불규칙한 접근 비용을 새로 치른다.
          </p>
        </div>
        <p className="font-semibold">이어지는 계산을 읽기 전에 세 가지를 먼저 예측해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>FP16 값 2 byte에 32-bit index 4 byte를 붙여 저장한다면, metadata가 없을 때 density가 1/3 아래로 내려가야 dense보다 작을까?</li>
          <li>Weight가 0.1이고 gradient가 −2라면 movement 신호 −gw는 0.2, 곧 0에서 멀어지는 쪽일까?</li>
          <li>Weight 절반을 0으로 만들면 일반 dense kernel도 저절로 두 배 빨라질까?</li>
        </ol>
        <p>답은 <strong>예, 예, 아니요</strong>다. 지운 비율, 실제 저장량, kernel 실행 시간은 저마다 따로 확인해야 하는 값이다.</p>
        <ContentBoundary article="unstructured-pruning" />
        <TermBreakdown
          title="선택과 저장을 섞지 않고 한 줄씩"
          items={[
            {
              term: "Magnitude score",
              description: "지금의 |w|가 작은 연결부터 지운다.",
              example: "|.01|은 |.8|보다 먼저 제거 후보에 오른다.",
              boundary: "Layer마다 다른 scale도, task에 적응하는 과정도 보지 않는다.",
            },
            {
              term: "Movement score",
              description:
                "Fine-tuning하는 동안 task gradient가 weight를 어느 쪽으로 미는지 본다.",
              example:
                "값이 작아도 0에서 멀어지는 연결이면 지킬 수 있다.",
              boundary:
                "한 step에서 얻는 직관과 실제 mask-training schedule은 다른 것이다.",
            },
            {
              term: "Sparse payload",
              description:
                "남은 value에 위치 index와 구조 metadata를 묶은 것이다.",
              example: "CSR은 value, column index, row pointer를 둔다.",
              boundary: "손익분기는 format마다 다르다.",
            },
          ]}
        />
        <PruningPathLocator current="unstructured" />
      </section>
      <section id="storage-break-even" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          0을 빼는 값으로 주소표를 얼마나 내나
        </h2>
        <StorageBreakEvenViz />
        <ExplainedFormula
          question="Sparse payload가 dense보다 작아지는 density는 어떻게 구할까?"
          idea={
            <p>
              남은 원소 수에 value byte와 index byte를 곱하고 metadata를 더한 다음, dense의 value byte와 견준다.
            </p>
          }
          formula={String.raw`\begin{aligned}B_d&=Nb_v\\B_s&=\rho N(b_v+b_i)+B_m\\B_s&<B_d\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}B_d&=\underbrace{N b_v}_{\text{모든 자리의 value 저장}}\\K&=\underbrace{\rho N}_{\text{density로 남은 수 계산}}\\B_p&=\underbrace{K(b_v+b_i)}_{\text{value와 index 저장}}\\B_s&=\underbrace{B_p+B_m}_{\text{구조 metadata까지 합산}}\\\rho&<\underbrace{\frac{b_v-B_m/N}{b_v+b_i}}_{\text{저장 임계 density}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`Nb_v`,
              annotation: [
                "전체 원소 수에 value byte를 곱해", "dense 기준량 계산",
              ],
            },
            {
              expression: String.raw`\rho N`,
              annotation: ["density와 전체 수를 곱해", "남은 value 개수 계산"],
            },
            {
              expression: String.raw`K(b_v+b_i)+B_m`,
              annotation: [
                "value와 주소 비용을 반복하고",
                "공통 metadata를 추가",
              ],
            },
            {
              expression: String.raw`B_s<B_d`,
              annotation: [
                "두 payload를 같은 byte로 비교해",
                "실제 저장 이득 판정",
              ],
            },
          ]}
          terms={[
            {
              symbol: "N",
              name: "Dense 원소 수",
              description: "원래 tensor의 자리 수다.",
            },
            {
              symbol: String.raw`\rho`,
              name: "Density",
              description: "남긴 weight의 비율이다.",
            },
            {
              symbol: String.raw`b_v,b_i`,
              name: "Value·index bytes",
              description: "남은 값 하나와 위치 하나가 차지하는 byte 수다.",
            },
            {
              symbol: String.raw`B_m`,
              name: "Metadata bytes",
              description: "Pointer, block descriptor, alignment에 드는 비용이다.",
            },
          ]}
          assumptions={[
            "Value마다 index 하나를 두는 단순 근사다.",
            "Allocator·compression·workspace는 따로 잰다.",
            "Payload가 작다고 latency가 낮아진다는 보장은 없다.",
          ]}
          interpretation="FP16 value 2 byte, 32-bit index 4 byte, metadata 0이라면 ρ<1/3, 곧 sparsity>66.7%일 때만 value+index가 dense보다 작다."
        />
      </section>
      <section id="movement-score" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          지금 크기 말고, task를 배우며 어디로 가는지 본다
        </h2>
        <MovementDirectionViz />
        <ExplainedFormula
          question="Gradient에 weight를 곱하는 까닭은?"
          idea={
            <p>
              Weight를 mask로 약하게 만들 때 task loss가 어느 쪽으로 변하는지 1차로 알아내려고, 지금 값에 local gradient를 결합한다.
            </p>
          }
          formula={String.raw`g_i^{(t)}=\partial\mathcal L^{(t)}/\partial w_i^{(t)},\quad S_i\propto-\sum_t g_i^{(t)}w_i^{(t)}`}
          annotatedFormula={String.raw`\begin{aligned}g_i^{(t)}&=\underbrace{\frac{\partial\mathcal L^{(t)}}{\partial w_i^{(t)}}}_{\text{weight 변화에 대한 task-loss 방향}}\\m_i^{(t)}&=\underbrace{-g_i^{(t)}w_i^{(t)}}_{\text{0에서 멀어지는지 1차로 판정}}\\S_i&=\underbrace{\sum_t m_i^{(t)}}_{\text{여러 fine-tuning step의 신호 누적}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}g_i^{(t)}=\underbrace{\frac{\partial\mathcal L^{(t)}}{\partial w_i^{(t)}}}_{\substack{\text{weight 변화에 대한}\\[2pt]\text{task-loss 방향}}}\\[9pt]m_i^{(t)}=\underbrace{-g_i^{(t)}w_i^{(t)}}_{\substack{\text{0에서 멀어지는지}\\[2pt]\text{1차로 판정}}}\\[9pt]S_i=\underbrace{\sum_t m_i^{(t)}}_{\substack{\text{여러 fine-tuning step의}\\[2pt]\text{신호 누적}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\partial\mathcal L/\partial w`,
              annotation: ["weight를 조금 바꿔", "task loss의 local 방향 측정"],
            },
            {
              expression: String.raw`-gw`,
              annotation: [
                "gradient와 현재 weight를 결합해",
                "0에서의 movement 방향 판정",
              ],
            },
            {
              expression: String.raw`\sum_t m_i^{(t)}`,
              annotation: [
                "한 step 신호를 시간에 따라 더해",
                "fine-tuning trajectory 요약",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\mathcal L`,
              name: "Task loss",
              description: "Downstream fine-tuning의 objective다.",
            },
            {
              symbol: "g",
              name: "Weight gradient",
              description: "지금 step에서 loss가 변하는 local 방향이다.",
            },
            {
              symbol: "S",
              name: "Movement score",
              description: "Mask를 고를 때 쓰는 누적 신호다.",
            },
          ]}
          assumptions={[
            "실제 방법에는 mask parameter와 threshold schedule도 들어간다.",
            "Data와 optimizer 경로가 바뀌면 score도 바뀐다.",
            "Score로 sparse runtime 성능을 예측할 수는 없다.",
          ]}
          interpretation="w=.1, g=-2라면 -gw=.2로 0에서 멀어지는 신호고, g=2라면 -.2로 0 쪽 신호다."
        />
      </section>
      <section id="paper-movement-pruning" className="scroll-mt-20">
        <CitationBlock
          source="Movement Pruning"
          citeKey={1}
          href="https://arxiv.org/abs/2005.07683"
        >
          <strong>문제:</strong> magnitude가 downstream adaptation을 놓침.{" "}
          <strong>기여:</strong> task loss와 mask score를 함께 학습.{" "}
          <strong>전제:</strong> 논문의 BERT·task·schedule.{" "}
          <strong>근거 범위:</strong> 해당 sparsity와 평가.{" "}
          <strong>과장 금지:</strong> 모든 model과 runtime의 보편 비율이 아니다.
        </CitationBlock>
      </section>
      <PruningMapReturn current="unstructured" />
    </div>
  );
}
