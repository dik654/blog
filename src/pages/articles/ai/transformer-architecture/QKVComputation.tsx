import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import { codeRefs } from "./codeRefs";
import AttentionContractViz from "./viz/AttentionContractViz";
import CausalMaskRowViz from "./viz/CausalMaskRowViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ATTENTION_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function QKVComputation({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="attention-boundary" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        마스크는 각 질의(Q)가 어느 위치의 키(K)와 값(V)을 읽을지 정한다
      </h2>

      <ShortExplainer spec={ATTENTION_HEAD_SHORT} />

      <AttentionContractViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          Q·K·V라는 이름보다 먼저 source와 visibility를 확인해야 한다. Encoder
          self-attention은 보통 같은 입력의 모든 유효 위치를 읽고, decoder
          causal self-attention은 미래 key를 가린다.
        </p>
        <p className="leading-8">
          Cross-attention에서는 Q가 decoder에서 오지만 K·V는 encoder output에서
          온다. 어텐션 점수를 구하는 과정과 여러 헤드로 나누는 방법은
          <Link to="/cs/ai/attention-theory"> 어텐션 이론 글</Link>에서
          자세히 다룬다.
        </p>
      </div>

      <ExplainedFormula
        question="Attention mask는 허용하지 않은 key가 softmax 확률을 받지 못하게 어떻게 막는가?"
        idea={
          <>
            QKᵀ score에 additive mask를 더한 뒤 row별 softmax를 적용한다.
            허용된 pair는 0을 더하고, 미래나 padding key처럼 금지된 pair는 −∞를
            더해 확률을 0으로 만든다.
          </>
        }
        formula={String.raw`\begin{aligned}A&=\operatorname{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}+M\right)\\Y&=AV\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}A&=\underbrace{\operatorname{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}+M\right)}_{\text{가린 key는 확률 0}}\\Y&=\underbrace{AV}_{\text{허용 value 가중합}}\end{aligned}`}
        operations={[
          { expression: String.raw`\frac{QK^\top}{\sqrt{d_k}}+M`, annotation: ["query·key 유사도를 √d_k로 줄인 logit에","미래 key 자리만 −∞를 더한다","예: [1, 2, 3] → [1, 2, −∞]"] },
          { expression: String.raw`\operatorname{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}+M\right)`, annotation: ["row마다 합이 1인 확률표로 바꾼다","−∞ 자리는 e^−∞=0이라 확률을 못 받음","예: ≈ [0.269, 0.731, 0]"] },
          { expression: String.raw`AV`, annotation: ["그 확률로 허용된 value만 섞는다","확률 0인 미래 token value는","출력에 조금도 섞이지 않는다"] },
        ]}
        terms={[
          {
            symbol: "Q,K,V",
            name: "query·key·value tensors",
            description:
              "한 head에서 각각 [n_q,d_k], [n_k,d_k], [n_k,d_v] shape를 갖는다.",
          },
          {
            symbol: "M",
            name: "additive visibility mask",
            description:
              "읽을 수 있는 pair는 0, 가릴 pair는 매우 작은 값 또는 −∞이다.",
          },
          {
            symbol: "A",
            name: "attention weights",
            description: "각 query row가 읽을 key 위치에 만든 확률 분포이다.",
          },
          {
            symbol: "Y",
            name: "mixed values",
            description: "Query마다 허용된 value vector를 가중합한 출력이다.",
          },
        ]}
        assumptions={[
          "한 head를 표기했으며 multi-head는 head별 결과를 concat하고 output projection을 적용한다.",
          "Softmax 구현은 all-masked row와 낮은 precision에서 NaN이 나지 않도록 별도 처리가 필요하다.",
        ]}
        interpretation="Mask는 attention 뒤에 결과를 지우는 장치가 아니라 softmax 정규화에 들어가기 전에 visibility를 정의한다. Causal mask와 padding mask를 결합할 때 query·key 축 방향을 잘못 잡으면 leakage가 생긴다."
      />
      <CodeViewButton
        onClick={() => onCodeRef("sdpa-formula", codeRefs["sdpa-formula"])}
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3 id="attention-logit-matrix" className="scroll-mt-20">
          소프트맥스는 어텐션 점수를 확률로 바꾼다
        </h3>
        <p className="leading-8">
          Softmax에 들어가기 전의 scaled dot-product 원값을 attention logit이라 부른다. 거기에 mask를 더한 뒤 row마다 softmax를 적용해 합이
          1인 확률표로 만든 것이 attention matrix이다. 이름은 둘이지만 같은 [n,n] tensor의 값이 계산 도중 바뀐 것뿐이다.
        </p>
      </div>

      <CausalMaskRowViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          Query가 두 번째 token(&quot;사람을&quot;) 위치이고 세 key와의 scaled score(logit)가 각각 1.0, 2.0, 3.0이라고 해 보자. 이
          query는 causal mask 때문에 세 번째(미래) key를 볼 수 없으므로, mask가 그 자리에 −∞를 더해 logit을 [1.0, 2.0, −∞]로 만든다.
        </p>
        <p className="leading-8">
          이 값에 softmax를 적용하면 attention matrix의 해당 row는{" "}
          <code>[e¹/(e¹+e²), e²/(e¹+e²), 0]</code> ≈ [0.269, 0.731, 0]이
          된다. 세 번째 확률이 정확히 0이라 아직 오지 않은 token의 value는
          출력에 조금도 섞이지 않는다. Causal mask는 logit 단계에서
          개입해 matrix 단계의 확률을 원천적으로 막는 방식으로 작동한다.
        </p>

        <h3 id="attention-head-dimension" className="scroll-mt-20">
          헤드 하나의 차원은 d_model을 헤드 수로 나눈 값이다
        </h3>
        <p className="leading-8">
          Multi-head attention은 d_model을 head 수만큼 나눠 각 head가 그
          가운데 head dimension(d_k)만큼만 담당하게 한다. d_model=4096,
          head 수=32라면 head dimension은 4096/32=128이다.
        </p>
        <p className="leading-8">
          Head 수를 늘리면 병렬로 비교할 수 있는 관계의 수는 늘지만 head
          하나가 쓰는 폭은 오히려 줄어든다. head dimension이 커질수록
          QKᵀ dot product의 분산도 함께 커지는데, 위 mask 식의{" "}
          <code>1/√d_k</code> scaling factor가 이 분산 증가를 상쇄해 softmax
          입력이 head dimension에 관계없이 비슷한 크기를 유지하게 만든다.
        </p>
      </div>

      <ExplainedFormula
        question="Standard full attention의 긴 context 병목은 어느 tensor에서 생기는가?"
        idea={
          <>
            Query n개가 key n개를 모두 비교하면 QKᵀ와 attention probability가
            n×n이다. Projection과 FFN은 대체로 n에 선형이지만
            score·probability materialization은 n²로 증가한다.
          </>
        }
        formula={String.raw`\begin{aligned}\operatorname{cost}_{\mathrm{attn}}&=O(n^2d)\\\operatorname{memory}_{\mathrm{scores}}&=O(n^2)\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}\operatorname{cost}_{\mathrm{attn}}&=\underbrace{O(n^2d)}_{\text{모든 쌍의 dot product}}\\\operatorname{memory}_{\mathrm{scores}}&=\underbrace{O(n^2)}_{\text{n×n 확률표}}\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}
          \operatorname{cost}_{\mathrm{attn}}=\underbrace{O(n^2d)}_{\substack{\text{모든 쌍의}\\[2pt]\text{dot product}}}\\[9pt]
          \operatorname{memory}_{\mathrm{scores}}=\underbrace{O(n^2)}_{\text{n×n 확률표}}
        \end{gathered}`}
        operations={[
          { expression: String.raw`O(n^2d)`, annotation: ["query n개 × key n개 쌍마다","폭 d짜리 dot product를 계산한다","n이 2배면 계산은 4배"] },
          { expression: String.raw`O(n^2)`, annotation: ["QKᵀ score와 attention probability가","n×n tensor로 materialize된다","projection·FFN과 달리 n²로 증가"] },
        ]}
        terms={[
          {
            symbol: "n",
            name: "sequence length",
            description:
              "Attention에서 동시에 비교하는 query와 key position 수이다.",
          },
          {
            symbol: "d",
            name: "hidden/head dimension",
            description:
              "Dot product와 value aggregation에 들어가는 feature 폭이다.",
          },
          {
            symbol: "n^2",
            name: "pair count",
            description:
              "모든 query–key 조합 수이며 full visibility일 때의 핵심 병목이다.",
          },
        ]}
        assumptions={[
          "Standard dense full attention의 asymptotic cost이다.",
          "FlashAttention은 IO와 materialization을 줄이지만 모든 pair를 계산하는 exact attention의 n² arithmetic 자체를 선형으로 바꾸지는 않는다.",
        ]}
        interpretation="긴 context 구조를 비교할 때는 kernel 최적화와 attention pattern 변경을 구분한다. Sliding-window·linear/recurrent attention은 계산 graph를 바꾸고, FlashAttention은 같은 exact 결과를 더 효율적으로 계산한다."
      />
    </section>
  );
}
