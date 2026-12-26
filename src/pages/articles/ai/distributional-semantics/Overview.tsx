import ContentBoundary from "@/components/articles/content-boundary";
import ExplainedFormula from "@/components/ui/explained-formula";
import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import RepresentationContractViz from "./viz/RepresentationContractViz";
import { DISTRIBUTIONAL_OVERVIEW_SHORT } from "./viz/overview.shorts";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        분포 의미론이 vector로 만드는 것은 단어의 의미 전체가 아니라 corpus에서
        관측한 사용 패턴이다
      </h2>

      <ShortExplainer spec={DISTRIBUTIONAL_OVERVIEW_SHORT} />

      <RepresentationContractViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          Distributional hypothesis는 비슷한 문맥에 나타나는 언어 표현은 비슷한
          성질을 띤다는 관찰에서 출발한다. 계산 모델은 이 가정을
          <strong> target 단어×context feature</strong> 행렬로 바꿔 놓는데,
          context를 주변 단어로 잡느냐 dependency relation이나 문서로 잡느냐에
          따라 같은 corpus에서도 전혀 다른 vector space가 나온다.
        </p>
        <p className="leading-8">
          <strong>corpus</strong>는 분석하려고 모은 문장 집합이고,
          <strong> context</strong>는 target 주변에서 실제로 세는 특징이다. 이
          글은 고양이, 강아지, 행성을 target으로, 반려, 먹이, 공전을 context로
          정해 19개의 관측쌍을 쓴다. 고양이 row가 [4,3,0]이라면 세 context가
          각각 4회·3회·0회 관측됐다는 뜻이다. context는 단어의 뜻 자체가 아니라
          연구자가 정한 관측 규칙이 내놓은 결과다.
        </p>
        <p className="leading-8">
          그래서 embedding은 단어의 사전적 의미를 그대로 담은 좌표가 아니라, corpus·tokenization·window·weighting·compression을 차례로 지나며 얻은
          측정 결과다. One-hot ID가 symbol을 구분할 뿐 단어 사이의 관계는 정하지 않는 것과 달리, distributional vector는 관측한 context를 얼마나
          공유하는지로 관계를 만든다.
        </p>
      </div>

      <ContentBoundary article="distributional-semantics" />

      <ExplainedFormula
        question="서로 다른 두 one-hot 단어가 의미적으로 가까운지 dot product로 알 수 없는 이유는 무엇인가?"
        idea={
          <>
            Vocabulary의 단어마다 서로 다른 basis vector를 하나씩 주면 같은 단어끼리만
            내적이 1이고 나머지는 모두 0이다. ID를 구분하는 데는 정확하지만
            corpus에서 관측한 유사성이 들어갈 자리는 없다.
          </>
        }
        formula={String.raw`e_i^\top e_j=\begin{cases}1,&i=j\\0,&i\ne j\end{cases}`}
        annotatedFormula={String.raw`\underbrace{e_i^\top e_j}_{\text{같은 ID인지만 검사}}=\begin{cases}1,&i=j\\0,&i\ne j\end{cases}`}
        operations={[
          { expression: String.raw`e_i^\top e_j`, annotation: ["i, j 자리에만 1인 V차원 vector끼리 내적","같은 단어면 1, 다른 단어면 전부 0","고양이–강아지도 고양이–행성도 똑같이 0"] },
        ]}
        terms={[
          {
            symbol: "e_i,e_j",
            name: "one-hot basis vectors",
            description:
              "Vocabulary index i와 j에만 1이 있는 V차원 vector이다.",
          },
          {
            symbol: String.raw`e_i^\top e_j`,
            name: "dot product",
            description:
              "두 vector가 같은 active coordinate를 공유하는지 확인한다.",
          },
          {
            symbol: "V",
            name: "vocabulary size",
            description:
              "One-hot vector의 차원이자 embedding table의 row 수다.",
          },
        ]}
        assumptions={[
          "단어마다 고유 ID를 하나씩 준 one-hot encoding을 가정한다.",
          "Subword tokenization과 multi-hot feature는 다루지 않는다.",
        ]}
        interpretation="One-hot이 나쁜 표현은 아니다. lookup key로는 알맞다. 다만 고양이–강아지와 고양이–행성의 차이를 모두 0으로 만들어 버리므로 semantic comparison은 학습된 context representation의 몫이다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>같은 말이 아닌 similarity와 meaning</h3>
        <p className="leading-8">
          같은 문맥에 자주 나오는 단어에는 synonym만 있는 것이 아니라 antonym도
          섞여 있다. “온도가 높다”와 “온도가 낮다”는 많은 context를 공유하지만
          뜻은 반대다. text corpus만으로는 지시 대상, 진위, 화자의 의도, 사회적
          맥락도 충분히 복원하기 어렵다. 그래서 cosine similarity는 distributional
          proximity라고만 부르고, 의미 동일성으로 부풀리지 않는다.
        </p>
        <p>
          text가 vocabulary item과 ID로 바뀌는 과정이 낯설면 먼저
          <Link to="/cs/ai/tokenizer"> tokenizer 정본</Link>을, vector의 dot product와
          norm이 낯설면 <Link to="/cs/ai/math-vectors-inner-products">벡터 정본</Link>을
          보면 된다. 여기서는 그 위에서 “어떤 context를 관측했는가”를 중심 질문으로
          삼는다.
        </p>
      </div>

      <div id="paper-distributional-structure" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">논문 읽기 · 출발 가정</p>
        <p className="mt-2 text-sm font-semibold">Distributional Structure</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Harris는 문장 속 환경에 나타나는 언어 요소의 분포를 구조적으로 분석했다. 현대 embedding의 특정 window·cosine 알고리즘을 제안한 논문이 아니라, 관측
          가능한 분포와 언어 구조를 이은 역사적 출발점으로 읽어야 한다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://doi.org/10.1080/00437956.1954.11659520" target="_blank" rel="noreferrer">원 논문의 문제와 범위 보기</a>
      </div>

      <div id="paper-firth-harris-review" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">비판적 읽기 · 인용의 경계</p>
        <p className="mt-2 text-sm font-semibold">What company do words keep? Revisiting Firth &amp; Harris</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          현대 NLP가 Firth와 Harris를 하나의 간단한 slogan으로 묶어 인용하는 관행을
          원문과 견주어 본다. distributional hypothesis가 단일한 수학 정리라거나
          context window 하나로 완전히 정의된다는 식의 소급 해석을 피하게 해 주는
          근거다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://aclanthology.org/2022.naacl-main.327/" target="_blank" rel="noreferrer">비판적 재검토 읽기</a>
      </div>
    </section>
  );
}
