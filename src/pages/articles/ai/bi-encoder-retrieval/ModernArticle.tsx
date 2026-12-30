import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import EmbeddingPathLocator, { EmbeddingMapReturn } from "../sentence-embeddings/EmbeddingPathLocator";
import { BiEncoderFlowViz } from "../sentence-embeddings/viz/ModernSentenceEmbeddingViz";
import ForwardCountViz from "./viz/ForwardCountViz";
import CandidateCeilingViz from "./viz/CandidateCeilingViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RERANK_SHORT } from "./viz/rerank.shorts";

export default function BiEncoderRetrievalArticle() {
  return <div className="space-y-16">
    <section id="overview" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Bi-encoder의 핵심은 작은 BERT가 아니라 document 계산의 재사용</h2>
      <BiEncoderFlowViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="text-lg leading-8">
            검색할 문서가 백만 개라면 새 질문 하나에 pair 백만 개를 Transformer에 넣을 수는 없다. 그래서 bi-encoder는 document를 query 없이도 표현하도록 학습하고, 그 결과를 미리 저장해 이 반복을 걷어 낸다.
          </p></div>
      <TermBreakdown title="먼저 분리할 세 계산 단위" items={[
        { term: "Cross-encoder", description: "Query와 document의 token을 한 입력에 넣고, 두 text 사이의 token interaction으로 점수를 만든다.", boundary: "정교한 대신 새 query가 올 때마다 document pair를 하나하나 다시 읽는다." },
        { term: "Bi-encoder", description: "Query와 document를 따로 vector로 만든 뒤 similarity로 견준다.", example: "Document vector는 밤에 만들어 두고 query vector는 요청이 왔을 때 만든다." },
        { term: "ANN index", description: "저장한 vector를 전부 exact scan하지 않고 가까운 후보를 빠르게 찾아내는 검색 artifact다.", boundary: "Approximation과 설정에 따라 candidate recall이 달라진다." },
      ]} />
      <ContentBoundary article="bi-encoder-retrieval" />
      <EmbeddingPathLocator current="retrieval" />
    </section>

    <section id="offline-index" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">Offline index, 공짜가 아니라 미리 치른 계산</h2>
      <ForwardCountViz />
      <ExplainedFormula question="Corpus M개를 검색할 때 cross-encoder와 bi-encoder는 online에서 무엇을 계산할까?" idea={<p>Cross-encoder는 query가 바뀔 때마다 M개 pair를 모두 forward한다. Bi-encoder는 document forward를 corpus generation 때 끝내 두어, online에는 query forward와 ANN search만 남는다.</p>} formula={String.raw`C_{\rm cross}(q)=\sum_{j=1}^{M}C_{\rm pair}(q,d_j),\quad C_{\rm bi}(q)=C_q+C_{\rm ANN}`} annotatedFormula={String.raw`\begin{aligned}C_{\rm cross}(q)&=\underbrace{\sum_{j=1}^{M}C_{\rm pair}(q,d_j)}_{\substack{\text{query마다}\\\text{M pair 반복}}}\\C_{\rm offline}(g)&=\underbrace{\sum_{j=1}^{M}C_d(d_j)}_{\substack{\text{generation마다}\\\text{문서 계산 선불}}}\\C_{\rm bi}(q)&=\underbrace{C_q}_{\text{query 1회}}+\underbrace{C_{\rm ANN}(q,g)}_{\text{index 탐색}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}C_{\rm cross}(q)=\underbrace{\sum_{j=1}^{M}C_{\rm pair}(q,d_j)}_{\substack{\text{query마다}\\[2pt]\text{M pair 반복}}}\\[9pt]C_{\rm offline}(g)=\underbrace{\sum_{j=1}^{M}C_d(d_j)}_{\substack{\text{generation마다}\\[2pt]\text{문서 계산 선불}}}\\[9pt]C_{\rm bi}(q)=\underbrace{C_q}_{\text{query 1회}}\\[8pt]{}+\underbrace{C_{\rm ANN}(q,g)}_{\text{index 탐색}}\end{gathered}`} operations={[
        { expression: String.raw`\sum_{j=1}^{M}C_{\rm pair}(q,d_j)`, annotation: ["query를 각 document와 결합하고", "M번의 pair-forward 비용을 누적"] },
        { expression: String.raw`\sum_{j=1}^{M}C_d(d_j)`, annotation: ["query와 무관한 document 계산을", "corpus generation마다 한 번 선불"] },
        { expression: String.raw`C_q+C_{\rm ANN}`, annotation: ["요청 때 query encode와 index search만 더해", "online critical path를 구성"] },
      ]} terms={[
        { symbol: "M", name: "Corpus size", description: "Index에 들어간 document나 chunk의 수다." },
        { symbol: String.raw`C_{\rm pair}`, name: "Pair-forward cost", description: "Cross-encoder가 query와 document 하나를 함께 읽는 비용이다." },
        { symbol: String.raw`C_{\rm ANN}`, name: "ANN search cost", description: "Index generation g에서 candidate를 찾는 데 드는 비용이다." },
        { symbol: "g", name: "Index generation", description: "Corpus·encoder·pooling·dtype를 함께 고정한 배포 세대다." },
      ]} assumptions={["Offline build와 update 비용은 장부를 따로 둔다.", "ANN의 cost와 recall은 index type·settings·hardware에 따라 달라진다.", "Cross-encoder와 bi-encoder의 ranking 품질이 같다고 가정하지 않는다."]} interpretation="문서가 10,000개면 cross-encoder는 query마다 pair forward를 10,000번 해야 한다. Bi-encoder는 document 계산을 다시 쓰는 대신 index build·memory와 후보를 놓칠 가능성을 새로 떠안는다." />
    </section>

    <section id="candidate" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">reranker가 보는 세계는 candidate set까지</h2>
      <CandidateCeilingViz />
      <TermBreakdown title="두 단계 검색에서 섞지 말아야 할 용어" items={[
        { term: "Relevant set", description: "Label snapshot이 그 query의 정답으로 인정한 document 전체다." },
        { term: "Candidate set", description: "첫 retriever가 corpus에서 가져와 다음 단계에 넘긴 document k개다." },
        { term: "Reranker", description: "Candidate 안의 pair를 더 정교하게 읽고 순서만 다시 매기는 두 번째 model이다.", boundary: "retrieval을 따로 하지 않는 한 candidate 밖의 문서를 더할 수는 없다." },
      ]} />
      <ExplainedFormula question="첫 단계가 정답을 하나도 가져오지 못했다면 reranker가 복구할 수 있을까?" idea={<p>Reranker의 출력은 candidate set 안의 문서로만 채워진다. 그러니 candidate와 relevant set의 교집합이 비어 있으면 순서를 아무리 바꿔도 relevant 문서가 생기지 않는다.</p>} formula={String.raw`\mathcal R_q\cap C_k(q)=\varnothing\Rightarrow\mathcal R_q\cap\operatorname{Rerank}(C_k(q))=\varnothing`} annotatedFormula={String.raw`\begin{aligned}\underbrace{\operatorname{Docs}(\operatorname{Rerank}(C_k(q)))\subseteq C_k(q)}_{\text{reranker는 받은 candidate 안에서만 순서를 변경}}\\\underbrace{\mathcal R_q\cap C_k(q)=\varnothing}_{\text{첫 단계가 relevant document를 하나도 전달하지 않음}}\\\Longrightarrow\quad\underbrace{\mathcal R_q\cap\operatorname{Rerank}(C_k(q))=\varnothing}_{\text{순서 변경만으로 새 정답을 만들 수 없음}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\underbrace{\begin{gathered}\operatorname{Docs}(\operatorname{Rerank}(C_k(q)))\\[8pt]\subseteq C_k(q)\end{gathered}}_{\substack{\text{reranker는 받은 candidate}\\[2pt]\text{안에서만 순서를 변경}}}\\[9pt]\underbrace{\mathcal R_q\cap C_k(q)=\varnothing}_{\substack{\text{첫 단계가 relevant document를}\\[2pt]\text{하나도 전달하지 않음}}}\\[9pt]\Longrightarrow\\[8pt]\underbrace{\mathcal R_q\cap\operatorname{Rerank}(C_k(q))=\varnothing}_{\substack{\text{순서 변경만으로}\\[2pt]\text{새 정답을 만들 수 없음}}}\end{gathered}`} operations={[
        { expression: String.raw`\operatorname{Rerank}(C_k)\subseteq C_k`, annotation: ["출력 문서 집합을 candidate의 subset으로 제한해", "두 번째 단계의 권한을 고정"] },
        { expression: String.raw`\mathcal R_q\cap C_k(q)`, annotation: ["정답 집합과 후보 집합을 교차해", "첫 단계가 전달한 정답 수를 계산"] },
        { expression: String.raw`\varnothing\Rightarrow\varnothing`, annotation: ["입력 교집합이 비었다는 전제에서", "rerank 뒤 교집합도 비었음을 도출"] },
      ]} terms={[
        { symbol: String.raw`\mathcal R_q`, name: "Relevant set", description: "Query q의 정답 문서 전체다." },
        { symbol: String.raw`C_k(q)`, name: "Candidate set", description: "첫 retriever가 돌려준 문서 k개다." },
        { symbol: "Rerank", name: "Reranking operator", description: "Candidate의 pair score와 순서를 다시 계산한다." },
      ]} assumptions={["Reranker는 corpus를 새로 뒤지지 않는다.", "Relevant set은 같은 corpus snapshot을 기준으로 삼는다.", "Sparse·dense union처럼 후보를 더하는 stage에는 집합이 하나라는 이 전제를 그대로 쓰지 않는다."]} interpretation="Relevant가 {A,B,C}, candidate가 {A,D,E,F,G}라면 reranker가 얻을 수 있는 relevant coverage의 상한은 1/3이다. k에 따른 recall–latency를 먼저 정하고 나서 reranking 품질을 본다." />
    </section>

    <section id="reranking" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">recall은 앞에서, precision은 뒤에서</h2>
      <ShortExplainer spec={RERANK_SHORT} />
      <div className="prose prose-neutral max-w-none dark:prose-invert"><p>첫 단계가 할 일은 모든 문서를 완벽하게 줄 세우는 것이 아니라 제한된 k 안에 정답을 담는 것이다. 두 번째 단계는 그 작은 집합에서 query–document token interaction을 써서 위쪽 순서를 정교하게 고친다. k를 키우면 candidate recall은 오를 수 있지만, reranking latency와 다음 model에 넘길 context 비용도 함께 늘어난다.</p></div>
      <div id="paper-sbert-retrieval" className="not-prose mt-8 scroll-mt-24"><CitationBlock type="paper" citeKey={1} source="Reimers & Gurevych — Sentence-BERT" href="https://aclanthology.org/D19-1410/">독립 sentence embedding을 써서 pairwise BERT 계산의 조합 비용을 바꾼 기준 연구다. 논문의 비교 시간은 당시 task·hardware 조건에서 잰 것이어서, 지금 ANN의 고정된 speedup 숫자로 읽을 수 없다.</CitationBlock></div>
    </section>
    <EmbeddingMapReturn current="retrieval" />
  </div>;
}
