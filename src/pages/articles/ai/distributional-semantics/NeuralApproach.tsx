import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import MethodBridgeViz from "./viz/MethodBridgeViz";
import { DISTRIBUTIONAL_SGNS_SHORT } from "./viz/neural.shorts";
import EvaluationBoundaryViz from "./viz/EvaluationBoundaryViz";
import ShiftedPmiViz from "./viz/ShiftedPmiViz";

export default function NeuralApproach() {
  return (
    <section id="neural-approach" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        SGNS는 관측한 단어 쌍을 구별하는 법을 배운다
      </h2>

      <ShortExplainer spec={DISTRIBUTIONAL_SGNS_SHORT} />

      <MethodBridgeViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          Word2Vec은 global matrix를 먼저 만들지 않고, 표본으로 뽑은 local
          context를 분류하면서 embedding을 학습한다. Skip-gram with negative
          sampling(SGNS)의 최적 dot product는 shifted PMI와 이어진다.
        </p>
        <p className="leading-8">
          이 분석은 count-based와 prediction-based 계열이 완전히 따로 놀지
          않는다는 것을 보여 준다. GloVe는 0이 아닌 global co-occurrence count의
          log를 bilinear score로 맞춰서 두 관점을 더 직접적으로 잇는다.
        </p>
      </div>

      <ExplainedFormula
        question="SGNS의 word–context dot product는 어떤 count statistic에 가까워지는가?"
        idea={
          <>
            positive pair는 corpus에서, negative context는 noise
            distribution에서 k개 sampling해 이진 분류를 시킨다. 단순한 가정에서
            optimum dot product는 PMI에서 negative sample 수의 log를 뺀 shifted
            PMI를 factorize하는 꼴이 된다.
          </>
        }
        formula={String.raw`u_w^\top v_c\approx \operatorname{PMI}(w,c)-\log k`}
        annotatedFormula={String.raw`\underbrace{u_w^\top v_c}_{\text{학습된 pair score}}\approx \underbrace{\operatorname{PMI}(w,c)}_{\text{실제 동시출현 연관}}\;\underbrace{-\log k}_{\text{negative 수만큼 이동}}`}
        mobileFormula={String.raw`\begin{gathered}\underbrace{u_w^\top v_c}_{\text{두 벡터의 내적}}\\[10pt]\approx\underbrace{\operatorname{PMI}(w,c)}_{\text{동시 출현 연관도}}\;\underbrace{-\log k}_{\text{점수 이동}}\end{gathered}`}
        operations={[
          { expression: String.raw`u_w^\top v_c`, annotation: ["target row와 context row의 내적이","SGNS optimum에서 가까워지는 값"] },
          { expression: String.raw`\operatorname{PMI}(w,c)`, annotation: ["pair가 독립 baseline보다","얼마나 자주 함께 나오는지"] },
          { expression: String.raw`-\log k`, annotation: ["negative를 k개 뽑을수록 아래로 이동","고양이–반려 PMI=.439, k=5이면 .439−log 5≈−1.171"] },
        ]}
        terms={[
          {
            symbol: "u_w,v_c",
            name: "word·context embeddings",
            description:
              "SGNS가 따로 학습하는 target table과 context table의 row다.",
          },
          {
            symbol: "\\operatorname{PMI}(w,c)",
            name: "co-occurrence association",
            description:
              "observed pair가 independence baseline보다 얼마나 많은지 나타낸다.",
          },
          {
            symbol: "k",
            name: "negative samples",
            description:
              "positive pair 하나당 sampling하는 negative context 수다.",
          },
          {
            symbol: String.raw`-\log k`,
            name: "shift",
            description:
              "negative class prior가 optimum decision score를 아래로 이동시키는 항이다.",
          },
        ]}
        assumptions={[
          "Levy와 Goldberg의 SGNS objective 분석에서 cell마다 독립적인 optimum을 보는 근사다.",
          "실제 finite-dimensional SGD, negative distribution smoothing, subsampling, shared parameters는 결과를 바꾼다.",
        ]}
        interpretation="prediction-based 방법이 corpus 통계를 버리는 것이 아니라 sampling objective를 거쳐 암묵적으로 압축한다고 볼 수 있다. 그래서 algorithm 이름보다 context·weighting·dimension·training choices를 맞춘 비교가 필요하다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          word–context pair 하나의 logistic objective를 score로 미분해 0으로
          놓으면 positive data 확률과 k배 noise 확률의 log-odds가 나온다.
          noise가 context marginal일 때 이 값은 PMI−log k로 정리된다.
        </p>
      </div>

      <ShiftedPmiViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          고양이–반려 PMI≈0.439에 k=5를 대입하면 0.439−log 5≈−1.171이다.
          PMI가 양수인 pair도 negative class prior를 반영한 최적 score에서는
          음수가 될 수 있다.
        </p>
        <p className="leading-8">
          실제 embedding에서는 모든 pair가 낮은 차원의 parameter를 공유하므로
          한 cell을 맞추는 update가 다른 cell과 충돌할 수 있다. smoothed noise,
          subsampling, 유한한 SGD도 결과를 바꾼다. 그래서 이 등식은 해석의 기준일
          뿐 각 cell의 보증이 아니다.
        </p>
        <p className="leading-8">
          방법을 고를 때는 이름보다 측정 계약에서 출발한다. 해석 가능한 전역 count와
          작은 corpus가 중요하면 PPMI+SVD를 먼저 비교하고, streaming pair와 큰
          corpus의 sparse update가 중요하면 SGNS를 비교한다.
        </p>
        <p className="leading-8">
          문장마다 같은 표면형의 뜻을 나눠야 한다면 static table만으로는
          부족하다. contextual model을 쓸 때는 tokenization, layer, pooling,
          평가 split을 함께 기록해야 공정하게 비교할 수 있다.
        </p>
      </div>

      <EvaluationBoundaryViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>
          단어마다 벡터 하나를 쓸 때와 문맥에 따라 바꿀 때의 차이
        </h3>
        <p className="leading-8">
          static embedding은 “bank”에 vector 하나를 주므로 금융기관과 강둑
          의미가 한데 섞인다. “bank approved the loan”과 “sat on the river bank”도
          static table에서는 같은 vector를 조회한다.
        </p>
        <p className="leading-8">
          contextual model은 문장 안의 다른 token을 읽어 두 bank instance의 hidden
          state를 각각 다시 계산한다. 그렇다고 분포 가정이 사라지는 것은
          아니다. 더 넓은 context와 더 복잡한 objective에서 사용 패턴을 학습할 뿐이다.
        </p>
      </div>

      <div className="not-prose mt-6 border-l border-primary/40 pl-4">
        <p className="text-sm font-semibold">
          CBOW·Skip-gram·negative sampling의 상세 계산
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          여기까지는 함께 나온 횟수와 예측 목표가 어떻게 이어지는지 살펴봤다. 실제로 단어 쌍을 만들고 기울기로 가중치를 갱신하며 임베딩 표를 읽는 과정은
          Word2Vec을 설명한 글에서 이어진다.
        </p>
        <Link
          to="/cs/ai/word2vec"
          className="mt-3 inline-flex text-sm font-semibold text-primary hover:underline"
        >
          Word2Vec 학습 과정 보기 →
        </Link>
      </div>

      <div id="paper-sgns-factorization" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">논문 읽기 · Implicit factorization</p>
        <p className="mt-2 text-sm font-semibold">Neural Word Embedding as Implicit Matrix Factorization</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          SGNS objective의 독립 cell optimum을 풀어 dot product와 shifted PMI의 관계를 보인 분석이다. 실제 finite
          dimension·shared parameter·SGD 결과가 모든 cell에서 정확한 등식까지 만족하는 것은 아니다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://proceedings.neurips.cc/paper_files/paper/2014/hash/b78666971ceae55a8e87efb7cbfd9ad4-Abstract.html" target="_blank" rel="noreferrer">분석의 가정과 유도 보기</a>
      </div>

      <div id="paper-glove" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">논문 읽기 · Global count objective</p>
        <p className="mt-2 text-sm font-semibold">GloVe: Global Vectors for Word Representation</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          global nonzero co-occurrence count의 log를 bilinear prediction으로 맞추고
          frequency에 따라 weighting하는 objective를 제안했다. Word2Vec과 같은
          loss라거나 모든 corpus에서 더 낫다는 결론으로 일반화할 수는 없다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://aclanthology.org/D14-1162/" target="_blank" rel="noreferrer">GloVe objective와 실험 보기</a>
      </div>

      <div id="paper-distributional-lessons" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">후속 분석 · 공정한 비교</p>
        <p className="mt-2 text-sm font-semibold">Improving Distributional Similarity with Lessons Learned from Word Embeddings</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          count-based와 prediction-based 방법의 차이보다 context·weighting·dimension·hyperparameter가 결과에 큰 영향을 줄 수 있음을
          같은 evaluation에서 견주어 보인다. 특정 benchmark 순위가 의미 표현의 보편적인 우열을 정해 주지는 않는다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://aclanthology.org/Q15-1016/" target="_blank" rel="noreferrer">비교 조건과 결과 보기</a>
      </div>
    </section>
  );
}
