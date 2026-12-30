import ExplainedFormula from "@/components/ui/explained-formula";
import EncoderCompareViz from "./viz/EncoderCompareViz";
import MaxSimViz from "./viz/MaxSimViz";

export default function LateInteraction() {
  return (
    <section id="late-interaction" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        ColBERT는 문서 토큰 벡터를 미리 저장해 두 방식의 비용을 절충한다
      </h2>
      <EncoderCompareViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          지연 상호작용(late interaction)은 이중 인코더처럼 문서 벡터를 미리 계산해 두면서도 교차 인코더처럼 질의와 문서를 토큰 단위로 견주는 절충안이다. ColBERT가 이 방식을 대표한다.
        </p>
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          이중 인코더는 질의와 문서를 각각 벡터 하나로 모은 뒤 두 벡터의 내적을 구한다. 문서 벡터를 미리 계산할 수 있어 빠르지만, 여러 토큰의 의미를 하나로 뭉치면서 세부 신호가 흐려질 수 있다.
        </p>
        <p>
          교차 인코더는 질의와 문서를 Transformer 하나에 함께 넣어 처음부터 다시 인코딩한다. 토큰 사이의 상호작용을 그대로 보지만, 문서 표현이 질의에 따라 달라지니 미리 계산할 수 없다. 후보마다 전체 순전파를 다시 돌려야 한다.
        </p>
        <p>
          지연 상호작용은 문서 토큰 벡터를 미리 계산해 cache에 두되 하나로 뭉치지 않는다. 질의가 들어오면 질의 토큰마다 모든 문서 토큰과의 유사도를 견줘 가장 높은 값만 더한다. 이 최댓값의 합을 MaxSim이라고 부른다.
        </p>
      </div>
      <MaxSimViz />
      <ExplainedFormula
        question="query와 문서를 각각 여러 벡터로 나타내면 relevance는 어떻게 점수 하나로 모을까?"
        idea={<>query token마다 문서 token 가운데 가장 비슷한 것을 찾고, 그 최댓값을 모두 더한다. 문서 쪽은 bi-encoder처럼 미리 계산해 둘 수 있고, 비교 자체는 cross-encoder보다 가볍다.</>}
        formula={String.raw`\operatorname{MaxSim}(q,d)=\sum_{i=1}^{|q|}\max_{j=1}^{|d|}\langle E_q^i, E_d^j\rangle`}
        annotatedFormula={String.raw`\operatorname{MaxSim}(q,d)=\sum_{i=1}^{|q|}\underbrace{\max_{j=1}^{|d|}\langle E_q^i, E_d^j\rangle}_{\text{query token }i\text{와 가장 가까운 문서 token}}`} mobileFormula={String.raw`\begin{gathered}\operatorname{MaxSim}(q,d)\\[8pt]=\sum_{i=1}^{|q|}\underbrace{\max_{j=1}^{|d|}\langle E_q^i, E_d^j\rangle}_{\substack{\text{query token }i\text{와}\\[2pt]\text{가장 가까운 문서 token}}}\end{gathered}`}
        operations={[
          { expression: String.raw`\max_{j=1}^{|d|}\langle E_q^i, E_d^j\rangle`, annotation: ["Query token i 하나를 문서 token |d|개 전체와 비교해", "가장 큰 유사도만 남긴다."] },
          { expression: String.raw`\sum_{i=1}^{|q|}`, annotation: ["이 최댓값을 query token마다 구해", "|q|개를 모두 더한다."] },
        ]}
        terms={[
          { symbol: "E_q^i", name: "query token embedding", description: "query의 i번째 token이 가진 벡터다." },
          { symbol: "E_d^j", name: "document token embedding", description: "문서의 j번째 token이 가진 벡터로, query와 상관없이 미리 계산해 둘 수 있다." },
          { symbol: "|q|, |d|", name: "token 수", description: "각각 query와 문서가 가진 token의 개수다." },
        ]}
        assumptions={["token embedding은 차원이 고정돼 있고 내적(또는 cosine)으로 견준다.", "문서 token embedding은 corpus를 색인할 때 한 번 계산해 다시 쓴다.", "비교 비용은 O(|q|×|d|)로, bi-encoder의 O(1)보다 크고 cross-encoder의 전체 forward보다는 작다."]}
        interpretation="예를 들어 query token “세션·조기·만료” 3개와 문서 token “로그인·유지·시간·짧·다” 5개 사이의 유사도가 0.82(세션–유지), 0.75(조기–짧), 0.72(만료–다)에서 각각 최댓값이 된다면 MaxSim 합은 0.82+0.75+0.72=2.29다. query token 셋이 서로 다른 문서 token과 짝지어졌는데, pooled 벡터 하나였다면 이 대응 일부가 평균에 묻혀 사라질 수 있다."
      />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          세 방법의 비용 순서는 어떻게 갈릴까? bi-encoder는 후보당 벡터 내적 한 번, late interaction은 query token 수 곱하기 문서 token 수만큼의 내적, cross-encoder는 후보마다 전체 transformer forward pass가 든다. late interaction은 그 사이 어딘가에 있는데, 대신 문서 token 벡터를 저장하느라 bi-encoder보다 훨씬 큰 색인 공간을 쓴다.
        </p>
      </div>
      <div id="reading-colbert" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">핵심 논문 · ColBERT</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Khattab과 Zaharia는 ColBERT를 제안했다. query와 문서의 token embedding을 각각 둔 채 MaxSim으로 late interaction을 계산하는 방식이다. 문서 encoding을 query와 상관없이 미리 해 둘 수 있어 cross-encoder보다 검색할 때의 비용이 낮다고 보고했다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          이 결과는 논문의 MS MARCO passage ranking 실험 범위에서 나온 것이다. 모든 corpus와 색인 구현에서 저장 공간 증가가 상쇄되는지는 이 실험만으로 알 수 없다.
        </p>
        <a
          className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          href="https://arxiv.org/abs/2004.12832"
          target="_blank"
          rel="noreferrer"
        >
          ColBERT MaxSim 정의 보기
        </a>
      </div>
    </section>
  );
}
