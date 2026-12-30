import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import TermBreakdown from "@/components/articles/term-breakdown";
import RerankDepthViz from "./viz/RerankDepthViz";
import UnionViz from "./viz/UnionViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LANES_SHORT } from "./viz/lanes.shorts";

export default function HybridDepth() {
  return (
    <section id="hybrid-depth" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        단어 일치와 의미 검색은 다르게 실패하므로 후보를 넓게 합친다
      </h2>
      <ShortExplainer spec={LANES_SHORT} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          이 절은 위 과정의 앞 두 단계, 곧 후보가 어떻게 만들어지고 얼마나 넓게 모이는지를 다룬다. 단어 일치 검색과 의미 검색을 함께 쓰는 까닭, 이 앞단의 역할 이름, 첫 검색의 깊이와 재정렬기가 실제로 읽는 깊이가 다른 까닭을 차례로 본다.
        </p>
        <p>
          두 검색 방식은 서로 반대 방향으로 실패한다. 위의 예를 이어 가면, 코드 <code>XR-17B</code>처럼 흔치 않은 정확한 문자열은 BM25가 정확한 단어 일치로 1위에 놓는다. 반면 이 코드가 학습 데이터에 드물게 나왔다면, 밀집 벡터 인코더는 의미 공간에서 문자열을 잘 가려내지 못해 순위가 밀릴 수 있다.
        </p>
        <p>
          반대 경우도 있다. “세션이 조기에 만료된다”라는 질의와 “로그인 유지 시간이 짧다”라는 문서는 겹치는 단어가 없다. 이렇게 뜻은 같은데 표현이 다르면 BM25 점수가 0이 되어 후보 밖으로 빠질 수 있다. 밀집 벡터 인코더는 의미 유사도로 두 문장을 가까이 놓아 1위를 줄 수 있다. 그러니 어느 한쪽만 쓰면 한 종류의 정답을 구조적으로 놓친다.
        </p>
      </div>
      <TermBreakdown
        title="단어 일치와 의미 검색이 서로 보완하는 실패"
        description="같은 질의 두 종류를 두 방법에 각각 넣으면 결과가 이렇게 갈린다."
        items={[
          {
            term: "BM25 · 단어 일치",
            description: "질의와 문서에 겹치는 단어를 바탕으로 순위를 매긴다.",
            example: "식별자·코드·법 조항 번호처럼 철자가 고정된 질의에 강하다.",
            boundary: "겹치는 단어가 없는 바꿔 쓴 문장은 점수가 0이 되어 후보 밖으로 빠질 수 있다.",
          },
          {
            term: "HNSW · 의미 검색",
            description: "학습한 embedding 공간의 거리로 순위를 매긴다.",
            example: "표현이 달라도 뜻이 비슷한 질의를 잘 잇는다.",
            boundary: "학습 데이터에 드물게 나온 식별자와 고유명사는 벡터 공간에서 잘 구분되지 않을 수 있다.",
          },
        ]}
      />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          혼합 검색(hybrid retrieval)은 이 두 실패를 후보 집합 하나로 메우는 전략이다. 두 검색을 각각 상위 k개까지 실행한 뒤 결과를 합친다. 가장 단순한 방법은 문서 ID를 기준으로 중복을 지우는 후보 합집합이다.
        </p>
      </div>
      <UnionViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          예를 들어 sparse top-5가 {"{d1,d2,d3,d4,d5}"}이고 dense top-5가{" "}
          {"{d3,d6,d1,d7,d8}"}이면, 두 목록에 모두 있는 d1과 d3를 한 번만 세어 union은 문서 8개가 된다. 크기는 5+5=10을 넘지 않고 겹친 문서 수만큼 작아지며, 이 단계에는 아직 순서가 없다.
        </p>
        <p>
          이 합집합에는 아직 순서가 없다. 무엇을 후보에 넣을지는 합집합이 정하고, 어떤 순서로 읽을지는 위에서 본 RRF가 정한다.
        </p>

        <h3 id="candidate-generation" className="scroll-mt-20">
          후보 생성은 어떤 검색기를 쓰든 같은 역할을 가리킨다
        </h3>
        <p>
          BM25든 HNSW든 혼합 합집합이든, 재정렬기에 넘길 후보를 만드는 앞단을 1차 검색기(first-stage retriever)라고 부른다. 그 산출물을 만드는 과정이 후보 생성(candidate generation)이다. 이 이름은{" "}
          <Link to="/cs/ai/bi-encoder-retrieval#reranking">
            retrieve-then-rerank 2-stage composition
          </Link>
          의 첫 단계를 가리킬 뿐이고, 단어 일치·의미·혼합 검색 가운데 무엇을 써야 하는지는 정하지 않는다.
        </p>

        <h3 id="top-k-depth" className="scroll-mt-20">
          첫 검색 깊이와 재정렬 범위는 서로 다른 예산이다
        </h3>
        <p>
          First-stage retriever가 후보로 인정하는 깊이를 top-k retrieval이라고 한다. reranker가 그 후보 가운데 실제로 다시 채점하는 깊이는 그와 같거나 더 얕은데, 이쪽이 rerank depth다. 흔한 조합은 top-k retrieval k1=100으로 넓게 모은 뒤 rerank depth k2=10만 cross-encoder에 넣는 것이다.
        </p>
      </div>
      <RerankDepthViz />
      <ExplainedFormula
        question="Rerank depth를 top-k retrieval보다 작게 자르면 candidate recall 상한이 왜 한 번 더 줄어들 수 있을까?"
        idea={<>위에서 본 candidate recall 상한은 candidate set 전체 크기를 기준으로 삼았다. reranker가 실제로 읽는 범위를 그보다 작은 rerank depth로 자르면, 그 창 밖의 정답은 reranker 품질과 상관없이 이미 제외된 상태다.</>}
        formula={String.raw`C_q^{(k_2)}=\operatorname{front}_{k_2}(C_q),\qquad |O_q\cap R_q|\le|C_q^{(k_2)}\cap R_q|\le|C_q\cap R_q|`}
        annotatedFormula={String.raw`\underbrace{C_q^{(k_2)}=\operatorname{front}_{k_2}(C_q)}_{\text{reranker가 실제로 읽는 상위 }k_2\text{개}},\qquad |O_q\cap R_q|\le \underbrace{|C_q^{(k_2)}\cap R_q|}_{\text{그 창 안의 정답 수}}\le|C_q\cap R_q|`} mobileFormula={String.raw`\begin{gathered}\underbrace{C_q^{(k_2)}=\operatorname{front}_{k_2}(C_q)}_{\text{reranker가 실제로 읽는 상위 }k_2\text{개}},\\[8pt]|O_q\cap R_q|\le \underbrace{|C_q^{(k_2)}\cap R_q|}_{\substack{\text{그 창 안의}\\[2pt]\text{정답 수}}}\\[8pt]\le|C_q\cap R_q|\end{gathered}`}
        operations={[
          { expression: String.raw`C_q^{(k_2)}=\operatorname{front}_{k_2}(C_q)`, annotation: ["Fusion이 정한 순서에서 상위 k2개만 잘라", "reranker 입력 창을 만든다."] },
          { expression: String.raw`|C_q^{(k_2)}\cap R_q|\le|C_q\cap R_q|`, annotation: ["더 좁은 창 안의 정답 수는", "candidate 전체에 든 정답 수를 넘을 수 없다."] },
        ]}
        terms={[
          { symbol: "k_1", name: "top-k retrieval", description: "First-stage retriever가 후보로 인정하는 깊이다." },
          { symbol: "k_2", name: "rerank depth", description: "reranker가 실제로 다시 채점하는 깊이로, 첫 검색과 같거나 더 얕다(k2 ≤ k1)." },
          { symbol: "C_q^{(k_2)}", name: "rerank window", description: "fusion 순서의 상위 k2개로 자른 candidate 부분집합이다." },
        ]}
        assumptions={["fusion(RRF 등)이 candidate 안의 순서를 이미 정했다고 가정한다.", "rerank depth를 늘리면 비용이 늘고, 상한은 top-k retrieval의 상한에 가까워진다.", "k2=k1이면 이 식은 위의 candidate recall ceiling과 같아진다."]}
        interpretation="candidate 100개 가운데 정답 문서가 fusion 순위 3·7·45·92에 있다고 하자. rerank depth를 10으로 두면 순위 3과 7만 창 안에 들어와 상한이 4에서 2로 줄어든다. 45와 92의 정답은 reranker가 아무리 정확해도 볼 기회조차 얻지 못한다."
      />
    </section>
  );
}
