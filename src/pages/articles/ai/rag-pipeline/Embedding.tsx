import ExplainedFormula from "@/components/ui/explained-formula";
import EmbeddingViz from "./viz/EmbeddingViz";
import AliasSwitchViz from "./viz/AliasSwitchViz";

export default function Embedding() {
  return (
    <section id="embedding" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">검색 공간</h2>
      <div className="not-prose my-8"><EmbeddingViz /></div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>Query와 document는 checkpoint가 학습한 instruction·pooling·normalization 규약으로 encode한다. 이 원리는 <a href="/cs/ai/sentence-embeddings">문장 임베딩</a> 글에서 다루고, 여기서는 corpus snapshot과 index를 함께 배포하는 계약에 집중한다.</p>
        <p>
            차원이 같다고 좌표계까지 같은 것은 아니다. Encoder checkpoint나 query prefix, truncation, normalization을 바꾸면 기존 문서 vector와 새 query vector의 내적을 해석할 근거가 사라진다.
          </p>
      </div>
      <AliasSwitchViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
            지금의 active index는 그대로 두고, 새 version으로 corpus를 다시 encode해 shadow index를 만든다. Exact-search subset의 ANN recall, 같은 query의 검색 품질, latency와 storage를 견준 뒤에 alias를 옮긴다. 문제가 생기면 이전 index와 query encoder tuple로 되돌리면 된다.
          </p>
      </div>
      <ExplainedFormula
        question="어떤 값들이 같아야 query와 index가 같은 검색 공간에 있다고 말할 수 있을까?"
        idea={<>index version은 아무렇게나 붙인 이름이 아니라 입력에서 source snapshot까지를 묶은 tuple로 정의한다. tuple의 한 항만 바뀌어도 새 index를 만들고 비교할 수 있는지 다시 검증한다.</>}
        formula={String.raw`V_{\mathrm{index}}=(h_E,h_T,h_P,d,\nu,\delta,h_C,h_A)`}
        annotatedFormula={String.raw`V_{\mathrm{index}}=(\underbrace{h_E,h_T,h_P}_{\text{encode 규약}},\underbrace{d,\nu,\delta}_{\text{vector contract}},\underbrace{h_C,h_A}_{\text{corpus·ANN}})`} mobileFormula={String.raw`\begin{gathered}V_{\mathrm{index}}=(\underbrace{h_E,h_T,h_P}_{\text{encode 규약}},\\[8pt]\underbrace{d,\nu,\delta}_{\text{vector contract}},\\[8pt]\underbrace{h_C,h_A}_{\text{corpus·ANN}})\end{gathered}`}
        operations={[
          { expression: String.raw`h_E,h_T,h_P`, annotation: ["checkpoint·tokenizer·pooling hash","하나라도 바뀌면 기존 document vector와","새 query vector의 내적을 해석할 수 없음"] },
          { expression: String.raw`d,\nu,\delta`, annotation: ["dimension d·normalization ν·metric δ","같은 d라도 ν가 다르면 다른 좌표계","doc은 normalized, query는 raw면 불일치"] },
          { expression: String.raw`h_C,h_A`, annotation: ["corpus snapshot과 ANN config의 hash","바뀌면 shadow index를 새로 만들고","recall·latency 비교 후 alias 전환"] },
        ]}
        terms={[
          { symbol: "h_E", name: "encoder hash", description: "embedding checkpoint와 revision의 식별자다." },
          { symbol: "h_T,h_P", name: "tokenizer · preprocessing hashes", description: "tokenizer, role instruction, pooling, truncation 규약이다." },
          { symbol: "d,nu,delta", name: "vector contract", description: "차원 d, normalization ν, 거리 척도 δ다." },
          { symbol: "h_C", name: "corpus snapshot", description: "source와 chunk의 revision을 고정하는 식별자다." },
          { symbol: "h_A", name: "ANN config", description: "index type, build·search parameter, library version이다." },
        ]}
        assumptions={["query service는 active index와 같은 tuple의 encoder 경로를 쓴다.", "hash는 실제 artifact와 configuration을 다시 만들 수 있는 registry에 연결된다.", "tuple이 같다는 것은 검색을 재현하는 조건일 뿐 relevance 품질을 보증하지는 않는다."]}
        interpretation="checkpoint가 같아도 document는 normalize하고 query는 raw vector로 두면 다른 계약이다. alias 전환과 rollback도 이 tuple 단위로 한다."
      />
    </section>
  );
}
