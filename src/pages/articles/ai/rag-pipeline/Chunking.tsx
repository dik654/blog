import ExplainedFormula from "@/components/ui/explained-formula";
import ChunkingViz from "./viz/ChunkingViz";
import SpanCoverageViz from "./viz/SpanCoverageViz";

export default function Chunking() {
  return (
    <section id="chunking" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">검색 단위</h2>
      <div className="not-prose my-8"><ChunkingViz /></div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
            문서 전체를 vector 하나로 만들면 서로 다른 주제가 섞이기 쉽고, 한 문장씩 자르면 조건과 예외가 흩어질 수 있다. 그래서 parser가 제목·문단·목록·표·code block과 원문 offset부터 보존해야 한다. 그 위에서 고정 token chunk를 baseline으로 두고 structure-aware 방식이나 parent–child 방식을 견준다.
          </p>
        <p>Parent–child 방식은 작은 child로 검색 정밀도를 확보한 뒤, 그 child가 속한 더 큰 parent를 generation context로 되살린다. overlap이 크다고 정답 coverage가 저절로 좋아지지는 않는데, 중복 chunk가 top-k를 차지해 서로 다른 근거를 밀어낼 수 있기 때문이다.</p>
      </div>
      <SpanCoverageViz />
      <ExplainedFormula
        question="chunk 길이가 정답을 실제로 보존하는지는 어떻게 계산할까?"
        idea={<>평가 질문마다 사람이 표시해 둔 정답 근거 span을 놓고, 검색이나 parent 복원을 거쳐 prompt에 남은 문자 구간과의 교집합을 잰다. 여러 구간은 합집합으로 계산해야 overlap을 두 번 세지 않는다.</>}
        formula={String.raw`C_{\mathrm{span}}(q)=\frac{\left|A_q\cap\left(\bigcup_{c\in K_q}\operatorname{span}(c)\right)\right|}{|A_q|}`}
        annotatedFormula={String.raw`C_{\mathrm{span}}(q)=\frac{\left|\underbrace{A_q}_{\text{정답 근거 span}}\cap\underbrace{\left(\bigcup_{c\in K_q}\operatorname{span}(c)\right)}_{\text{prompt에 남은 구간}}\right|}{\underbrace{|A_q|}_{\text{정답 근거 길이}}}`} mobileFormula={String.raw`\begin{gathered}C_{\mathrm{span}}(q)\\[8pt]=\frac{\left|\underbrace{A_q}_{\substack{\text{정답}\\[2pt]\text{근거}\\[2pt]\text{span}}}\cap\underbrace{\Bigl(\bigcup_{c\in K_q}\operatorname{span}(c)\Bigr)}_{\substack{\text{prompt에}\\[2pt]\text{남은 구간}}}\right|}{\underbrace{|A_q|}_{\text{정답 근거 길이}}}\end{gathered}`}
        operations={[
          { expression: String.raw`\bigcup_{c\in K_q}\operatorname{span}(c)`, annotation: ["검색·parent 복원 뒤 남은 chunk 구간을","합집합으로 묶어 overlap을 한 번만 셈"] },
          { expression: String.raw`\left|A_q\cap\left(\bigcup_{c\in K_q}\operatorname{span}(c)\right)\right|`, annotation: ["정답 근거 중 prompt에 실제로 남은 문자 수","예: 100자 중 80자"] },
          { expression: String.raw`|A_q|`, annotation: ["정답 근거 전체 길이로 나눠 0~1로 맞춤","80 / 100 = 0.8"] },
        ]}
        terms={[
          { symbol: "A_q", name: "answer-support span", description: "질문 q의 답을 뒷받침하는 원문 문자 또는 token 위치의 집합이다." },
          { symbol: "K_q", name: "retained chunks", description: "검색·dedup·budgeting을 거쳐 최종 context에 남은 chunk 집합이다." },
          { symbol: "span(c)", name: "source interval", description: "chunk c가 원문에서 차지하는 위치다." },
          { symbol: "C_span", name: "span coverage", description: "필요한 근거 가운데 최종 context가 보존한 비율로, 0과 1 사이의 값이다." },
        ]}
        assumptions={["정답 span label은 source revision과 같은 좌표계를 쓴다.", "겹친 overlap은 합집합으로 한 번만 센다.", "문자 coverage가 1이라고 해서 표 header나 앞 문단의 조건 같은 구조적 문맥까지 충분하다는 보장은 없다."]}
        interpretation="정답 근거가 원문 100자인데 최종 context가 그중 80자를 보존했다면 coverage는 0.8이다. 이 값을 chunk length·overlap·parent 복원 방식별로 견준다."
      />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
            chunk마다 원문을 다시 찾는 데 필요한 source ID, revision, heading path, offset을 남기고, parser version, 유효 시점, ACL도 같은 기록에 묶는다.
          </p>
        <p>
            표를 나눌 때는 header와 row의 관계를 되살릴 수 있어야 한다. 원문이 삭제되면 그 문서에서 만든 chunk와 vector도 함께 찾아낼 수 있어야 한다.
          </p>
      </div>
    </section>
  );
}
