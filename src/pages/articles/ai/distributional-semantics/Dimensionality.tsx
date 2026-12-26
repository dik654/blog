import ExplainedFormula from "@/components/ui/explained-formula";
import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FactorizationViz from "./viz/FactorizationViz";
import { DISTRIBUTIONAL_SVD_SHORT } from "./viz/dimensionality.shorts";
import SimilarityBoundaryViz from "./viz/SimilarityBoundaryViz";

export default function Dimensionality() {
  return (
    <section id="dimensionality" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        넓고 희소한 행렬을 SVD로 공유 방향에 압축하면 무엇이 남을까?
      </h2>

      <ShortExplainer spec={DISTRIBUTIONAL_SVD_SHORT} />

      <FactorizationViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          PPMI matrix의 column은 하나하나가 특정 context feature라 읽기 쉽지만
          vocabulary가 커지면 매우 넓고 sparse해진다. truncated SVD는 함께
          변하는 row·column pattern을 상위 singular direction으로 모아 rank-k
          approximation을 만든다. LSA/LSI는 이 아이디어를 term–document
          matrix에 적용한 것이다.
        </p>
        <p>
          matrix·rank·SVD 자체의 계산과 Eckart–Young 정리의 전제가 낯설면
          <Link to="/cs/ai/math-matrices-svd"> 행렬·SVD 정본</Link>에서 2×2 예부터
          확인하면 된다. 여기서는 이미 정의된 factorization을 word–context
          measurement에 적용할 때 생기는 의미와 평가 경계에 집중한다.
        </p>
      </div>

      <ExplainedFormula
        question="큰 word–context matrix를 k차원 dense word vector로 어떻게 근사하는가?"
        idea={
          <>
            SVD의 singular value가 큰 방향 k개만 남긴다. Uₖ의 row는 word가
            latent direction에 놓인 coordinate이고, Σₖ는 방향마다의 scale을
            담고 있다. Σ를 어떤 power로 word vector에 흡수할지는 별도의 design
            choice다.
          </>
        }
        formula={String.raw`M\approx U_k\Sigma_kV_k^\top,\qquad E_{\mathrm{word}}=U_k\Sigma_k^p`}
        annotatedFormula={String.raw`M\approx \underbrace{U_k\Sigma_kV_k^\top}_{\text{상위 k 방향 근사}},\qquad E_{\mathrm{word}}=\underbrace{U_k\Sigma_k^p}_{\text{k차원 word vector}}`}
        mobileFormula={String.raw`\begin{gathered}M\approx \underbrace{U_k\Sigma_kV_k^\top}_{\text{상위 }k\text{개 방향으로 근사}}\\[13pt]E_{\mathrm{word}}=\underbrace{U_k\Sigma_k^p}_{k\text{차원 단어 벡터}}\end{gathered}`}
        operations={[
          { expression: String.raw`U_k\Sigma_kV_k^\top`, annotation: ["singular value 큰 k방향만 남긴 근사","fixture의 1.335·0.590은 유지","0.288 방향을 버리면 error≈0.288²=0.083"] },
          { expression: String.raw`U_k\Sigma_k^p`, annotation: ["U_k의 row: 단어가 latent 방향에 놓인 좌표","Σ_k^p로 방향별 scale을 얼마나 흡수할지 결정","p=0·1/2·1은 별도 design choice"] },
        ]}
        terms={[
          {
            symbol: "M",
            name: "weighted context matrix",
            description:
              "raw count·PPMI·shifted PPMI 등으로 만든 |W|×|C| matrix다.",
          },
          {
            symbol: "U_k,V_k",
            name: "top singular vectors",
            description:
              "word row와 context column의 상위 k latent directions다.",
          },
          {
            symbol: "\\Sigma_k",
            name: "singular values",
            description:
              "latent direction마다 matrix variation을 얼마나 설명하는지 나타내는 scale이다.",
          },
          {
            symbol: "p",
            name: "eigenvalue weighting",
            description:
              "0·1/2·1 등으로 singular scale을 word vector에 얼마나 반영할지 정한다.",
          },
        ]}
        assumptions={[
          "Frobenius norm에서 최적 rank-k approximation을 주는 truncated SVD를 설명한다.",
          "SVD axis의 sign·rotation이나 개별 coordinate에 사람이 읽을 수 있는 단일 의미가 자동으로 붙는 것은 아니다.",
        ]}
        interpretation="k는 압축률일 뿐 아니라 어떤 작은 variation을 버릴지 정하는 값이다. 너무 작으면 rare relation을 잃고 너무 크면 noise와 memory가 남으므로 downstream metric과 stability로 고른다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          이 글의 3×3 PPMI matrix는 singular value가 약 1.335·0.590·0.288이다. k=2는 앞의 두 방향을 남기고 고양이와 강아지의 반려·먹이 비율 차이를
          표현하던 마지막 방향을 버린다. squared Frobenius error는 약 0.288²=0.083으로 최소지만, 이 최소성이 그 방향이 downstream label이나 희귀한
          의미 관계에 쓸모없다는 데까지 보장해 주지는 않는다.
        </p>
      </div>

      <div id="paper-lsa" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">논문 읽기 · Explicit matrix compression</p>
        <p className="mt-2 text-sm font-semibold">Indexing by Latent Semantic Analysis</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          term–document matrix에 truncated SVD를 적용해 lexical matching을 넘어서는 latent association을 검색에 썼다. 결과가
          성립하는 범위는 논문이 쓴 corpus·rank·retrieval 평가까지이고, SVD coordinate를 언어 의미의 고유 축으로 읽을 수는 없다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://doi.org/10.1002/(SICI)1097-4571(199009)41:6%3C391::AID-ASI1%3E3.0.CO;2-9" target="_blank" rel="noreferrer">LSA 원 논문 보기</a>
      </div>

      <SimilarityBoundaryViz />

      <ExplainedFormula
        question="Vector magnitude보다 context pattern의 방향이 비슷한지 어떻게 비교하는가?"
        idea={
          <>
            dot product를 두 vector norm으로 나누면 scale이 빠진 angle
            similarity가 된다. 같은 방향이면 1, orthogonal이면 0인데,
            negative value가 무엇을 뜻하는지는 embedding construction에 따라 다르다.
          </>
        }
        formula={String.raw`\operatorname{cos}(u,v)=\frac{u^\top v}{\lVert u\rVert_2\lVert v\rVert_2}`}
        annotatedFormula={String.raw`\operatorname{cos}(u,v)=\frac{\underbrace{u^\top v}_{\text{좌표 정렬 합}}}{\underbrace{\lVert u\rVert_2\lVert v\rVert_2}_{\text{크기 제거}}}`}
        operations={[
          { expression: String.raw`u^\top v`, annotation: ["(.439,.151,0)·(.151,.439,0)","같은 부호 coordinate 기여를 합하면 약 0.133"] },
          { expression: String.raw`\lVert u\rVert_2\lVert v\rVert_2`, annotation: ["두 row norm의 곱은 약 0.216","0.133÷0.216≈0.616","zero vector면 정의 안 됨, OOV 처리 필요"] },
        ]}
        terms={[
          {
            symbol: "u,v",
            name: "word vectors",
            description:
              "같은 representation pipeline에서 만든 두 dense vector다.",
          },
          {
            symbol: String.raw`u^\top v`,
            name: "alignment",
            description:
              "같은 부호 coordinate의 contribution을 합한 dot product다.",
          },
          {
            symbol: "\\lVert u\\rVert_2",
            name: "L2 norm",
            description:
              "corpus frequency·factor scale과 섞일 수 있는 vector magnitude다.",
          },
        ]}
        assumptions={[
          "zero vector에는 cosine이 정의되지 않으므로 OOV·empty context 처리가 필요하다.",
          "intrinsic similarity가 downstream usefulness·factual correctness·fairness를 보장하지는 않는다.",
        ]}
        interpretation="cosine은 representation 안의 근접도를 잴 뿐이다. synonym과 antonym, domain shift와 사회적 bias를 가르려면 labeled task·neighbor audit·subgroup evaluation을 함께 쓴다."
      />
    </section>
  );
}
