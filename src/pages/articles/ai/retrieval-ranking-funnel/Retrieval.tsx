import ExplainedFormula from "@/components/ui/explained-formula";
import CandidateCeilingViz from "./viz/CandidateCeilingViz";
import FilterOrderViz from "./viz/FilterOrderViz";
import HnswLayerViz from "./viz/HnswLayerViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FUNNEL_SHORT } from "./viz/funnel.shorts";

export default function Retrieval() {
  return (
    <section id="retrieval" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        검색은 넓게 찾고, 비싼 판단은 뒤에서 한다
      </h2>
      <ShortExplainer spec={FUNNEL_SHORT} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          검색 단계의 첫 목표는 정답 하나를 확정하는 것이 아니라, 정답일 수 있는 문서를 놓치지 않도록 후보를 넓게 모으는 것이다. 이때 정확한 단어 일치와 의미 유사성이 서로 다른 실패를 메워 준다.
        </p>
        <p>
          예를 들어 제품 코드 <code>XR-17B</code>를 찾을 때는 철자가 그대로 맞는 희소 검색(sparse retrieval)이 유리하다. 반면 “로그인이 계속 풀린다”와 “세션이 조기에 만료된다”처럼 표현이 다른 문의는 밀집 벡터 검색(dense retrieval)이 더 잘 이어 줄 수 있다. 어느 하나만 쓰면 다른 종류의 정답을 놓칠 수 있다.
        </p>
        <p>
          그래서 실용적인 검색은 보통 네 단계로 흐른다. BM25와 밀집 벡터 색인이 각자 후보를 만들어 두 순위를 합친 뒤, 비용이 더 큰 재정렬기가 작은 후보 집합을 자세히 읽는다. 아래 네 구역은 단계마다의 역할과 넘지 못하는 경계를 요약한 것이다.
        </p>
      </div>
      <div className="not-prose my-8 grid gap-3 md:grid-cols-2">
        {[
          ["BM25 · 단어 일치", "단어 빈도 포화·역문서 빈도(IDF)·문서 길이를 써서 정확히 일치하는 후보를 빠르게 만든다.", "고유명사와 코드에는 강하지만 표현이 달라지면 놓칠 수 있다."],
          ["HNSW · 의미 검색", "여러 층의 근접 그래프를 내려오며 embedding 이웃을 근사 탐색한다.", "efSearch를 키우면 보통 재현율과 질의 비용이 함께 는다."],
          ["RRF · 순위 융합", "단위가 다른 두 점수 대신, 각 목록에서 받은 순위를 근거로 합친다.", "후보 제한선 밖의 문서는 복구하지 못한다."],
          ["교차 인코더 · 재정렬", "질의와 후보 문서를 함께 읽어, 제한된 목록의 관련성을 다시 계산한다.", "품질의 상한은 후보 재현율이고 비용은 후보 수에 비례한다."],
        ].map(([title, description, boundary]) => (
          <article key={title} className="rounded-2xl border border-border/70 bg-card/60 p-5">
            <h3 className="font-semibold text-foreground">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
            <p className="mt-3 border-t border-border/60 pt-3 text-xs leading-5 text-muted-foreground">경계 · {boundary}</p>
          </article>
        ))}
      </div>
      <ExplainedFormula
        question="밀집 벡터 검색과 단어 일치 검색의 점수 범위가 다를 때, 순위만으로는 어떻게 합칠까?"
        idea={<>검색기마다 문서에 준 순위를 역수 꼴로 바꿔 더한다. 여러 목록에서 꾸준히 상위인 문서가 높은 점수를 얻고, k는 한 검색기의 1위가 지나치게 지배하는 정도를 누그러뜨린다.</>}
        formula={String.raw`\operatorname{RRF}(d)=\sum_{r\in\mathcal R}\frac{1}{k+\operatorname{rank}_r(d)}`}
        annotatedFormula={String.raw`\operatorname{RRF}(d)=\underbrace{\sum_{r\in\mathcal R}\frac{1}{k+\operatorname{rank}_r(d)}}_{\text{검색기별 역순위 기여를 합산}}`} mobileFormula={String.raw`\operatorname{RRF}(d)=\underbrace{\sum_{r\in\mathcal R}\frac{1}{k+\operatorname{rank}_r(d)}}_{\substack{\text{검색기별 역순위}\\[2pt]\text{기여를 합산}}}`}
        operations={[
          { expression: String.raw`\sum_{r\in\mathcal R}\frac{1}{k+\operatorname{rank}_r(d)}`, annotation: ["각 검색기의 순위를 k+rank의 역수로 바꾸고", "같은 문서가 받은 기여를 모두 더한다."] },
        ]}
        terms={[
          { symbol: "d", name: "document", description: "두 검색 결과 가운데 하나 이상에 나온 후보 문서다." },
          { symbol: "R", name: "rankers", description: "BM25·dense retriever처럼 합칠 검색기의 집합이다." },
          { symbol: "rank_r(d)", name: "rank", description: "검색기 r에서 문서 d가 받은 순위로, 1부터 센다." },
          { symbol: "k", name: "rank constant", description: "상위 한두 순위의 영향이 지나치지 않게 누그러뜨리는 검증 parameter다." },
        ]}
        assumptions={["검색기마다의 후보 제한선과 빠진 문서의 처리 규칙을 고정한다.", "RRF는 점수 보정이 필요 없지만, 질의마다 최적의 관련성 순위를 보장하지는 않는다.", "k와 후보 수는 검증 집합에서 정하고, 시험 결과를 본 뒤에 다시 고르지 않는다."]}
        interpretation="k=60일 때 dense 1위·sparse 10위인 문서는 1/61+1/70을 얻는다. 두 목록에서 모두 상위인 문서가 한 목록에서만 우연히 1위인 문서보다 유리해질 수 있다."
      />
      <FilterOrderViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          검색 범위를 정하는 권한 조건은 첫 검색보다 앞에 와야 한다. 접근 제어 목록(ACL)·테넌트·유효 시각 조건을 검색 뒤에 걸면 허가된 문서가 이미 상위 k개 밖으로 밀렸을 수 있고, 금지 문서의 본문이나 점수가 뒤 단계에 드러날 위험도 생긴다.
        </p>
        <p>
          허가된 후보를 넓게 모은 다음에는 교차 인코더나 지연 상호작용 모델이 질의와 문서를 함께 읽어 순서를 다시 정한다. 다만 재정렬기는 받은 후보의 순서를 바꿀 뿐이어서, 첫 검색에서 빠진 문서를 새로 찾아내지는 못한다.
        </p>
        <p>
          GraphRAG도 예외가 아니다. 지식 그래프의 가까운 하위 그래프나 군집 요약을 후보 통로 하나로 더할 뿐, 단어 일치 검색과 벡터 검색 전체를 대신하지는 않는다. 어떤 원문에서 그래프를 만들었는지, 같은 개체를 어떻게 합쳤는지, 몇 단계의 연결까지 탐색했는지를 함께 기록해야 한다. 빠진 연결은 뒤의 재정렬기가 원문만 보고는 복구할 수 없기 때문이다.
        </p>
      </div>
      <CandidateCeilingViz />
      <ExplainedFormula
        question="reranker가 아무리 좋아도 첫 retrieval의 누락을 복구할 수 없는 까닭은 무엇일까?"
        idea={<>reranker의 output은 candidate set의 부분집합이다. 그래서 relevant set과의 교집합 크기는 candidate 단계보다 커질 수 없다.</>}
        formula={String.raw`\begin{aligned}
O_q&\subseteq C_q\\
|O_q\cap R_q|&\le |C_q\cap R_q|
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
O_q&\subseteq C_q\\
|O_q\cap R_q|&\le \underbrace{|C_q\cap R_q|}_{\text{후보에 이미 들어온 정답 수}}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}O_q\subseteq C_q\\[9pt]|O_q\cap R_q|\le \underbrace{|C_q\cap R_q|}_{\substack{\text{후보에 이미}\\[2pt]\text{들어온 정답 수}}}\end{gathered}`}
        operations={[
          { expression: String.raw`|C_q\cap R_q|`, annotation: ["후보 집합 Cq와 정답 문서 Rq의 교집합을 세어", "reranker가 지킬 수 있는 정답 수의 상한을 구한다."] },
        ]}
        terms={[
          { symbol: "R_q", name: "relevant set", description: "질문 q의 답을 뒷받침하는 정답 문서 전체다." },
          { symbol: "C_q", name: "candidate set", description: "dense·sparse·fusion이 reranker에 넘긴 문서다." },
          { symbol: "O_q", name: "reranked output", description: "reranker가 Cq 안에서 골라 순서를 바꾼 최종 top-k다." },
        ]}
        assumptions={["reranker는 바깥 검색을 새로 하지 않고 Cq만 재정렬한다.", "relevant label은 multi-positive를 남기고 corpus revision과 맞는다.", "output cutoff가 더 작으면 coverage는 같거나 줄 수 있다."]}
        interpretation="정답 문서 셋 가운데 candidate가 둘만 담았다면, 뒤 단계가 완벽해도 최대 둘만 남길 수 있다. 그래서 candidate Recall과 reranking NDCG를 따로 본다."
      />
      <div id="reading-dpr" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">핵심 논문 · Dense Passage Retrieval</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
            DPR은 질문과 passage를 encoder 둘로 따로 변환하고, dense vector similarity로 open-domain QA의 후보를 회수했다. 핵심 결과는 dual encoder 쪽이다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          적은 수의 question–passage pair로 학습했는데도 논문의 조건에서 강한 BM25 baseline보다 top-20 passage accuracy를 높였다. 다만 이 수치가 모든 언어, identifier가 많은 corpus, 최신 BM25 설정에서도 그대로 유지된다고까지 논문이 말하지는 않는다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://arxiv.org/abs/2004.04906" target="_blank" rel="noreferrer">Dual encoder와 평가 조건 보기</a>
      </div>
      <HnswLayerViz />
      <div id="reading-hnsw" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">핵심 논문 · HNSW</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Malkov와 Yashunin은 approximate nearest-neighbor index를 제안했다. vector를 확률로 고른 여러 graph layer에 놓고, 위층의 장거리 탐색에서 아래층의 세밀한 이웃 탐색으로 내려오는 구조다. exact scan과 같은 결과를 저절로 보장하는 구조는 아니어서, 대상 corpus에서 exact subset에 견준 recall·latency·memory를 함께 재야 한다.
          </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://arxiv.org/abs/1603.09320" target="_blank" rel="noreferrer">HNSW graph construction과 search 보기</a>
      </div>
      <div id="reading-cross-encoder" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">핵심 논문 · BERT passage reranking</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Nogueira와 Cho는 second-stage reranker를 보였다. query–passage pair를 BERT에 함께 넣어 binary relevance를 계산하는 방식이다. 논문의 MS MARCO·TREC-CAR 결과가 뒷받침하는 것은 그 model과 benchmark까지다. candidate를 늘릴수록 모든 production RAG에서 비용 대비 품질이 좋아진다는 데까지는 미치지 않는다.
          </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://arxiv.org/abs/1901.04085" target="_blank" rel="noreferrer">Passage Re-ranking with BERT 보기</a>
      </div>
      <div id="reading-rrf" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">핵심 연구 · Reciprocal Rank Fusion</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Cormack·Clarke·Büttcher는 서로 다른 IR system의 순위를 1/(k+rank)로 합치는 단순한 fusion을 제안하고, 당시 TREC·LETOR 실험에서 개별 system과 다른 fusion baseline에 견줬다. 핵심 기여는 score scale을 맞추지 않고 rank evidence를 합쳤다는 데 있으며, 특정 k나 모든 corpus에서의 성능 우위를 법칙으로 세운 것은 아니다.
          </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf" target="_blank" rel="noreferrer">RRF 정의와 실험 범위 보기</a>
      </div>
    </section>
  );
}
