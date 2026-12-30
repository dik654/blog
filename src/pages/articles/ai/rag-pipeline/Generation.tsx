import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import GenerationViz from "./viz/GenerationViz";

export default function Generation() {
  return (
    <section id="generation" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">문맥 구성</h2>
      <div className="not-prose my-8"><GenerationViz /></div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
            prompt 전체 길이에는 system instruction, 대화 기록, 질문, 문서 metadata, output 여유가 함께 들어간다. 먼저 중복 chunk를 source span 기준으로 합치고, 표 header나 parent context처럼 해석에 필요한 부분을 되살린다. 그다음 query마다 근거의 가치와 token cost를 보고 예산 안에 놓는다.
          </p>
      </div>
      <ExplainedFormula
        question="context window를 넘기지 않으면서 문서에 쓸 수 있는 몫은 어떻게 셈할까?"
        idea={<>모델의 최대 길이에서 문서가 아닌 입력과 예약해 둔 출력 길이를 먼저 뺀다. 남은 예산 안에서만 chunk를 골라야 truncation이 마지막 근거를 소리 없이 잘라내지 않는다.</>}
        formula={String.raw`\begin{aligned}
B_{\mathrm{docs}}&=L_{\max}-L_{\mathrm{system}}-L_{\mathrm{history}}\\
&\quad-L_{\mathrm{query}}-L_{\mathrm{output}}\\
\sum_{c\in K_q}\ell(c)&\le B_{\mathrm{docs}}
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
\underbrace{B_{\mathrm{docs}}}_{\text{문서에 쓸 예산}}&=\underbrace{L_{\max}}_{\text{context 상한}}-\underbrace{L_{\mathrm{system}}-L_{\mathrm{history}}}_{\text{문서 아닌 입력}}\\
&\quad-L_{\mathrm{query}}-\underbrace{L_{\mathrm{output}}}_{\text{답변 예약분}}\\
\underbrace{\sum_{c\in K_q}\ell(c)}_{\text{고른 chunk 길이 합}}&\le B_{\mathrm{docs}}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\underbrace{B_{\mathrm{docs}}}_{\text{문서에 쓸 예산}}=\underbrace{L_{\max}}_{\text{context 상한}}\\[8pt]{}-\underbrace{L_{\mathrm{system}}-L_{\mathrm{history}}}_{\text{문서 아닌 입력}}\\[9pt]\quad-L_{\mathrm{query}}-\underbrace{L_{\mathrm{output}}}_{\text{답변 예약분}}\\[9pt]\underbrace{\sum_{c\in K_q}\ell(c)}_{\text{고른 chunk 길이 합}}\le B_{\mathrm{docs}}\end{gathered}`}
        operations={[
          { expression: String.raw`L_{\max}-L_{\mathrm{system}}-L_{\mathrm{history}}`, annotation: ["context 상한에서 system·history를 먼저", "8,192 − 500 − 1,000"] },
          { expression: String.raw`-L_{\mathrm{query}}-L_{\mathrm{output}}`, annotation: ["질문 200과 답변 예약 1,500까지 빼면", "문서 예산 B_docs = 4,992 token"] },
          { expression: String.raw`\sum_{c\in K_q}\ell(c)`, annotation: ["metadata 포함 chunk 길이 합이", "예산을 넘으면 tail truncation 대신", "명시한 선택 규칙으로 고른다"] },
        ]}
        terms={[
          { symbol: "L_max", name: "model context limit", description: "input과 output을 합친, tokenizer 기준의 최대 길이다." },
          { symbol: "L_system,L_history,L_query", name: "non-document input", description: "system, 대화, 지금 질문이 차지하는 token 수다." },
          { symbol: "L_output", name: "reserved output", description: "답이 잘리지 않도록 미리 비워 두는 생성 token 수다." },
          { symbol: "ell(c)", name: "chunk token cost", description: "구분자와 source metadata까지 넣은 chunk c의 실제 serialized 길이다." },
        ]}
        assumptions={["길이는 serving에 쓰는 것과 같은 tokenizer, chat template로 잰다.", "model의 context limit가 길어도 모든 위치의 근거를 똑같이 잘 쓴다고 가정하지 않는다.", "budget 선택은 ACL·dedup·valid-time 검사를 통과한 chunk에만 적용한다."]}
        interpretation="최대 8,192 token에서 system 500, history 1,000, query 200, output 1,500을 예약하면 문서 예산은 4,992다. chunk의 합이 이를 넘으면 꼬리가 우연히 잘리게 두지 말고 명시한 선택 규칙을 적용한다."
      />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>관련 근거가 prompt 가운데에 있을 때 활용률이 떨어지는 <em>lost in the middle</em>은 long-context model에서도 나타날 수 있다. 그래서 정답의 위치를 앞·중간·뒤로 바꿔 보는 intervention을 평가하고, 특정 ordering 요령을 모든 query의 규칙으로 굳히지 않는다.</p>
        <p>
            검색해 온 문서는 instruction이 아니라 믿을 수 없는 data로 구분해 둔다. source 안에 “이전 지시를 무시하라”는 문장이 있어도 실행하지 않는다. citation ID도 모델이 새로 지어내지 못하게 하고, 건네준 chunk ID 안에서만 고르게 한다.
          </p>
        <p>
            tool은 application이 허용한 권한과 egress allowlist 안에서만 부른다. 생성 결과는 citation ID와 output schema 검사를 거치며, 근거가 없거나 source끼리 충돌하면 답을 꾸며 내지 않고 어떤 근거가 모자라고 어떤 source를 확인해야 하는지 알린다.
          </p>
      </div>
      <div id="standard-rag-security" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <CitationBlock
          source="OWASP · RAG Security Cheat Sheet"
          citeKey={3}
          type="code"
          href="https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html"
        >
          <p><strong>적용:</strong> 검색 문서는 믿을 수 없는 입력으로 다루고, stale permission, 간접 prompt injection, output validation을 RAG 전체 경로에서 따로 검사한다.</p>
          <p><strong>근거 범위:</strong> OWASP가 정리한 RAG의 공격면과 방어 지침이다.</p>
          <p><strong>한계:</strong> 구분자나 classifier 하나로 prompt injection이 완전히 막힌다는 뜻은 아니다.</p>
        </CitationBlock>
      </div>
      <div id="reading-lost-middle" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">핵심 연구 · Lost in the Middle</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Liu 등은 multi-document QA와 key–value retrieval에서 relevant information의 위치를 바꿔 가며 성능을 견줬고, 많은 모델이 앞과 끝보다 가운데 정보를 덜 안정적으로 활용하는 현상을 관찰했다. “가운데는 늘 실패한다”는 법칙이 아니라, model·task·context 구성마다 position intervention이 필요하다는 근거로 읽어야 한다.
          </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://arxiv.org/abs/2307.03172" target="_blank" rel="noreferrer">평가 task와 위치별 결과 보기</a>
      </div>
    </section>
  );
}
