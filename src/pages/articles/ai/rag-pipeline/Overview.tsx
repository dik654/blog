import ContentBoundary from "@/components/articles/content-boundary";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { RagPipelineLocator } from "./RagPipelineLocator";
import OverviewViz from "./viz/OverviewViz";
import RagOwnershipViz from "./viz/RagOwnershipViz";
import RagPipelineFlowViz from "./viz/RagPipelineFlowViz";

export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">답에서 원문까지</h2>
      <RagPipelineFlowViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
            사용자가 “지난달에 바뀐 환불 규정은 무엇인가?”라고 물을 때 모델 파라미터만으로 답하면 최신성·출처·접근 권한을 확인하기 어렵다. Retrieval-Augmented Generation(RAG)은 질문에 필요한 외부 문서를 먼저 찾아, 고른 근거를 모델 입력에 넣은 뒤 답의 주장 하나하나를 원문 위치에 다시 잇는다.
          </p>
        <p>
          RAG를 쓴다고 원문을 저절로 올바르게 찾아내는 것은 아니다. 원문을 가져오지 못하거나, 가져온 문맥에서 정답 부분을 잘라내거나, 모델이 근거와 다른 말을 하면 여전히 실패한다.
        </p>
        <p>
          그래서 문서 수집, 분할, 색인, 검색은 요청 하나의 기록으로 이어져야 하고, 모델에 넘긴 문맥과 생성한 답, 인용한 원문도 같은 기록에서 이어져야 한다.
        </p>
        <p>문서가 적고 잘 바뀌지 않으며 한 번에 읽을 수 있다면 long-context prompting이 더 단순할 수 있다. 반대로 사실을 바꾸려는 것이 아니라 출력 형식이나 말투를 익히게 하려면 <a href="/cs/ai/domain-finetuning">fine-tuning</a>이 맞다. RAG는 자주 갱신되는 문서, source-level ACL, citation, 삭제 반영이 중요한 곳에서 특히 쓸모 있다.</p>
      </div>
      <ContentBoundary article="rag-pipeline" />
      <ExplainedFormula
        question="최종 답이 틀렸다면 어느 단계부터 뒤져야 할까?"
        idea={<>성공에 필요한 네 조건을 indicator로 둔다. 곱이 0이면 앞 단계부터 확인해 처음 실패한 지점을 찾는다. 독립 확률을 곱하는 식이 아니라, 필수 조건이 모두 참인지를 적은 진단 계약이다.</>}
        formula={String.raw`\begin{aligned}
S(q)&=I_{\mathrm{source}}(q)I_{\mathrm{retrieve}}(q)\\
&\quad I_{\mathrm{context}}(q)I_{\mathrm{support}}(q)
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
S(q)&=I_{\mathrm{source}}(q)\\
&\quad\times I_{\mathrm{retrieve}}(q)\\
&\quad\times I_{\mathrm{context}}(q)\\
&\quad\times I_{\mathrm{support}}(q)
\end{aligned}`}
        operations={[
          { expression: String.raw`I_{\mathrm{source}}(q)I_{\mathrm{retrieve}}(q)`, annotation: ["최신 허가 문서가 corpus에 있고", "candidate set에 들어와야 1·1", "규정이 없으면 첫 항부터 0"] },
          { expression: String.raw`I_{\mathrm{context}}(q)I_{\mathrm{support}}(q)`, annotation: ["검색됐어도 예산 때문에 빠지면 0", "→ generator 말고 context assembly 수정", "답이 근거·citation과 맞아야 마지막 1"] },
        ]}
        terms={[
          { symbol: "q", name: "query", description: "사용자의 질문에 요청 시점과 권한까지 담은 평가 단위다." },
          { symbol: "I_source", name: "source available", description: "정답을 뒷받침하는 최신의 허가된 문서가 corpus에 있으면 1이다." },
          { symbol: "I_retrieve", name: "retrieved", description: "그 문서가 candidate set 안에 들어오면 1이다." },
          { symbol: "I_context", name: "context retained", description: "정답 span이 최종 prompt에 실제로 남으면 1이다." },
          { symbol: "I_support", name: "answer supported", description: "최종 주장이 건네준 근거에서 확인되고 citation도 맞으면 1이다." },
        ]}
        assumptions={["indicator마다의 판정 기준과 평가 label은 미리 고정한다.", "ACL을 어긴 문서는 관련성이 높아도 source available로 세지 않는다.", "S=1은 사실 근거의 최소 조건일 뿐 문체·유용성·안전성 전부를 보장하지 않는다."]}
        interpretation="최신 규정이 corpus에 없으면 첫 항부터 0이어서 generator를 바꿀 이유가 없다. 문서를 찾긴 했는데 prompt 예산 때문에 빠졌다면 context assembly를 고쳐야 한다."
      />
      <div className="not-prose my-8"><OverviewViz /></div>
      <RagOwnershipViz />
      <AlgorithmBlock
        title="한 요청을 역추적하는 순서 — 설명용 의사코드"
        input={[
          "request=q-731, user=u-42, role=employee, requested_at=09:30",
          "answer claim c2와 citation chunk c-8f31",
        ]}
        steps={[
          {
            code: "claim c2 → citation c-8f31",
            note: "답의 주장이 실제 citation ID에 연결됐는지부터 확인한다.",
          },
          {
            code: "c-8f31 → policy-v17 §4.2 offset 1180:1540",
            note: "chunk manifest에서 원문의 revision과 위치를 되살린다.",
          },
          {
            code: "authorize(u-42, employee, policy-v17, requested_at)",
            note: "검색 시점만이 아니라 검증 시점에도 문서 권한과 유효 시점을 확인한다.",
          },
          {
            code: "assert active_alias → index-v42 → corpus policy-v17",
            note: "query encoder와 색인 manifest가 같은 좌표계와 corpus snapshot을 가리키는지 확인한다.",
          },
          {
            code: "record first_failed_stage or support_receipt",
            note: "처음 깨진 단계의 소유자에게 수정을 맡기고, 모두 통과하면 지원 근거를 남긴다.",
          },
        ]}
        output="claim c2가 policy-v17의 허가된 원문으로 확인되거나, 처음 실패한 단계와 소유자가 기록된다."
      />
      <div id="reading-rag" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">핵심 논문 · Retrieval-Augmented Generation</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Lewis 등은 seq2seq의 parametric memory와 Wikipedia dense index라는 non-parametric memory를 결합하고, passage 하나를 sequence 전체에 쓰는 방식과 token마다 passage를 달리하는 방식을 견줬다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          생성 모델 바깥의 명시적 memory를 검색해 provenance와 지식 갱신 경로를 만든 것이 핵심이다. 다만 논문의 결과가 모든 사내 corpus와 최신 RAG 구현의 성능을 보장하지는 않는다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://arxiv.org/abs/2005.11401" target="_blank" rel="noreferrer">문제 정의와 두 RAG formulation 보기</a>
      </div>
      <RagPipelineLocator />
    </section>
  );
}
