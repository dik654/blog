import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import InputContractViz from "./viz/InputContractViz";
import { INPUT_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function DataPrep() {
  return (
    <section id="input-contract" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        토큰 번호와 위치, 패딩 마스크를 서로 다른 텐서에 담는다
      </h2>

      <ShortExplainer spec={INPUT_HEAD_SHORT} />

      <InputContractViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          Transformer가 직접 받는 것은 문자열이나 one-hot vector가 아니라
          tokenizer가 만든 정수 ID이다. Embedding layer는 각 ID에 대응하는
          row를 조회해 dense vector로 바꾼다. 문자열 정규화와 하위 단어
          분할, 특수 토큰 번호는
          <Link to="/cs/ai/tokenizer"> 토크나이저를 설명한 글</Link>에서 다룬다. 여기서는
          그 결과가 모델에 넣을 텐서로 바뀌는 과정부터 살핀다.
        </p>
      </div>

      <ExplainedFormula
        question="Token ID 하나가 첫 Transformer block의 hidden state가 되려면 무엇을 합하는가?"
        idea={
          <>
            Token embedding table에서 ID에 해당하는 row를 고르고, 같은 d_model
            차원의 position signal을 더한다. 일부 encoder model은 segment
            embedding도 더하지만 모든 Transformer의 필수 항은 아니다.
          </>
        }
        formula={String.raw`X^{(0)}_{b,t,:}=E_{\mathrm{tok}[b,t],:}+P_{t,:}`}
        annotatedFormula={String.raw`\underbrace{X^{(0)}_{b,t,:}}_{\text{첫 block 입력}}=\underbrace{E_{\mathrm{tok}[b,t],:}}_{\text{token ID의 row}}+\underbrace{P_{t,:}}_{\text{위치 t의 signal}}`}
        mobileFormula={String.raw`\begin{gathered}
          \underbrace{X^{(0)}_{b,t,:}}_{\text{첫 block 입력}}\\[9pt]
          =\underbrace{E_{\mathrm{tok}[b,t],:}}_{\text{token ID의 row}}+\underbrace{P_{t,:}}_{\text{위치 t의 signal}}
        \end{gathered}`}
        operations={[
          { expression: String.raw`E_{\mathrm{tok}[b,t],:}`, annotation: ["sample b, 위치 t의 token ID로", "embedding table의 row 하나를 고름", "one-hot×E와 같지만 materialize 안 함"] },
          { expression: String.raw`P_{t,:}`, annotation: ["같은 d_model 차원의 absolute position", "signal을 더한다", "RoPE·ALiBi라면 이 합은 생략"] },
        ]}
        terms={[
          {
            symbol: "b,t",
            name: "batch·position index",
            description: "Batch 안의 sample과 그 안의 token 위치를 가리킨다.",
          },
          {
            symbol: "E",
            name: "token embedding table",
            description:
              "Vocabulary size×d_model shape의 학습 가능한 lookup table이다.",
          },
          {
            symbol: "P",
            name: "position signal",
            description:
              "Absolute embedding일 수도 있고 다른 위치 방식에서는 이 합이 생략될 수도 있다.",
          },
          {
            symbol: "X^{(0)}",
            name: "initial hidden states",
            description:
              "Shape [batch, sequence, d_model]로 block에 들어가는 tensor이다.",
          },
        ]}
        assumptions={[
          "설명을 위해 absolute position signal을 더하는 구조로 썼다. RoPE·ALiBi는 다른 위치에 적용된다.",
          "Padding token도 embedding row는 갖지만 attention mask와 loss mask로 영향 범위를 제한해야 한다.",
        ]}
        interpretation="Embedding lookup은 one-hot×E와 수학적으로 같지만 one-hot을 materialize하지 않는다. Model·tokenizer checkpoint가 어긋나면 같은 ID가 다른 row를 가리키므로 shape가 맞아도 의미는 깨진다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>패딩 마스크와 손실 마스크는 각각 무엇을 가릴까?</h3>
        <p className="leading-8">
          Attention mask는 어떤 key position을 읽을 수 있는지 정하고 loss mask는 어떤 target token을 objective에 포함할지 정한다.
          Padding을 attention에서 가렸다고 loss에서도 자동으로 빠지는 것은 아니다. Batch padding side와 position ID, causal mask와
          label shift를 따로 검사해야 silent training bug를 막을 수 있다.
        </p>
      </div>
    </section>
  );
}
