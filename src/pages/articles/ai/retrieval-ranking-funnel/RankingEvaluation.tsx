import ExplainedFormula from "@/components/ui/explained-formula";
import MrrViz from "./viz/MrrViz";
import PrecisionRecallViz from "./viz/PrecisionRecallViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RANKING_SHORT } from "./viz/ranking.shorts";

export default function RankingEvaluation() {
  return (
    <section id="ranking-evaluation" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        Precision@k와 MRR은 후보 재현율과 다른 질문에 답한다
      </h2>
      <ShortExplainer spec={RANKING_SHORT} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          후보 재현율과 재정렬 NDCG만으로는 사용자가 보는 상위 결과의 품질을 다 설명하지 못한다. Precision@k는 상위 k개 가운데 실제 정답의 비율을, MRR은 첫 정답이 얼마나 앞에 나왔는지를 본다.
        </p>
        <p>
          순위 정확도(ranking precision)는 상위 결과 창 안의 정확도를 재는 일반적인 이름이고, 그 창을 k개로 고정해 계산한 값이 Precision@k다. Recall@k가 전체 정답 가운데 얼마나 찾았는지를 본다면, Precision@k는 사용자가 실제로 보는 범위에 잡음이 얼마나 섞였는지를 본다.
        </p>
      </div>
      <PrecisionRecallViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          예를 들어 reranker의 top-5 output에서 1·2·4번째 문서가 relevant이고 3·5번째는 아니라면 Precision@5는 3/5=0.6이다. 같은 top-5가 전체 relevant set 4개 중 3개를 담았다면 Recall@5는 3/4=0.75다. 같은 결과를 두고 두 지표가 다른 값을 낸다.
        </p>
        <p>
          MRR은 query 여러 개에 걸쳐 시스템이 정답을 얼마나 빨리 찾는지를 숫자 하나로 요약한다. query마다 상위 결과에서 처음 나온 relevant 문서의 순위를 뒤집어 모은 뒤 query 수로 나눈 평균이다.
        </p>
      </div>
      <MrrViz />
      <ExplainedFormula
        question="여러 query에 걸쳐 정답을 얼마나 빨리 찾는지는 어떻게 숫자 하나로 요약할까?"
        idea="query마다 상위 결과에서 처음 나온 relevant 문서의 순위를 뒤집어 더하고 query 수로 나눈다. 정답이 앞에 있을수록 1에 가깝고, 상위 결과에서 못 찾으면 그 query의 기여는 0이다."
        formula={String.raw`\operatorname{MRR}=\frac{1}{|Q|}\sum_{q\in Q}\frac{1}{\operatorname{rank}_q^{first}}`}
        annotatedFormula={String.raw`\operatorname{MRR}=\frac{1}{|Q|}\sum_{q\in Q}\underbrace{\frac{1}{\operatorname{rank}_q^{first}}}_{\text{query }q\text{의 첫 정답 순위를 뒤집음}}`} mobileFormula={String.raw`\begin{gathered}\operatorname{MRR}\\[8pt]=\frac{1}{|Q|}\sum_{q\in Q}\underbrace{\frac{1}{\operatorname{rank}_q^{first}}}_{\substack{\text{query }q\text{의 첫 정답}\\[2pt]\text{순위를 뒤집음}}}\end{gathered}`}
        operations={[
          { expression: String.raw`\frac{1}{\operatorname{rank}_q^{first}}`, annotation: ["query q의 상위 결과에서 처음 나온 relevant 문서 순위를 찾아", "그 역수를 그 query의 기여로 둔다."] },
          { expression: String.raw`\frac{1}{|Q|}\sum_{q\in Q}`, annotation: ["모든 query의 기여를 더한 뒤", "query 수로 나눠 평균을 낸다."] },
        ]}
        terms={[
          { symbol: "Q", name: "query set", description: "평가에 넣은 query 전체다." },
          { symbol: "rank_q^{first}", name: "첫 정답 순위", description: "query q의 상위 결과에서 처음 나온 relevant 문서의 순위로 1부터 세며, 못 찾으면 무한대로 두어 기여가 0이 된다." },
        ]}
        assumptions={["평가 창(top-k) 밖의 정답은 찾지 못한 것으로 친다.", "relevant 문서가 여럿이어도 첫 번째만 보고 나머지 위치는 반영하지 않는다.", "query 집합과 relevant label은 candidate recall·NDCG 평가와 같은 corpus revision을 쓴다."]}
        interpretation="query 3개에서 첫 정답의 순위가 각각 2, 1, top-k 안에 없음이면 기여는 1/2, 1, 0이고 MRR은 (0.5+1+0)/3=0.5다."
      />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          이름이 비슷해 헷갈리기 쉬운 짝이 있다. Reciprocal Rank Fusion(RRF)과 Mean Reciprocal Rank(MRR)는 둘 다 순위의 역수를 쓰지만 하는 일이 다르다. RRF는 query 하나 안에서 여러 검색기의 목록을 합치고, MRR은 이미 완성된 순위를 여러 query에 걸쳐 평가하는 지표다.
        </p>
        <p>
          앞의 것은 이 funnel의 fusion 단계에서 쓰고 뒤의 것은 결과가 나온 뒤 평가에 쓴다. 두 이름을 바꿔 쓰면 합치는 방법과 평가하는 방법을 뒤섞게 된다.
        </p>
      </div>
    </section>
  );
}
