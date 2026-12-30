import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ContextMatrixViz from "./viz/ContextMatrixViz";
import { DISTRIBUTIONAL_CONTEXT_SHORT } from "./viz/distributional.shorts";
import WeightingViz from "./viz/WeightingViz";
import WindowCountViz from "./viz/WindowCountViz";

export default function Distributional() {
  return (
    <section id="distributional" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        어떤 문맥을 셀지 정하면 벡터에 담길 정보도 달라진다
      </h2>

      <ShortExplainer spec={DISTRIBUTIONAL_CONTEXT_SHORT} />

      <ContextMatrixViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          Word–context matrix에서 row는 target 단어, column은 context feature다. symmetric window는 좌우 주변 token을 모두 세고,
          directional window는 left와 right를 서로 다른 feature로 나눌 수 있다. dependency context는 “목적어-of-먹다”처럼 문법 관계를
          그대로 남기고, term–document matrix는 같은 문서에 등장한다는 주제적 관계를 앞세운다.
        </p>
        <p className="leading-8">
          이 글의 교육용 장부에서 고양이·강아지 row 합은 각각 7이고 행성 row 합은 5이다. 반려·먹이 column 합이 각각 7, 공전이 5라서 전체 사건 수는
          19다. 이 숫자를 얻기 전에 window를 넓히거나 방향을 나누면 열과 count가 함께 달라진다. 어느 쪽이 현재 task에 필요한 문법 관계이고 어느 쪽이 단순히 같은
          문서에 있다는 주제 관계인지는 따로 검증해야 한다.
        </p>
      </div>

      <WindowCountViz />

      <ExplainedFormula
        question="Corpus token sequence에서 word–context matrix의 한 cell은 어떻게 누적되는가?"
        idea={
          <>
            target position t마다 주변 offset δ를 돌면서 target이 w이고 이웃이
            c이면 그 cell을 올린다. 거리 weight를 두면 가까운 context가 더
            크게 기여한다.
          </>
        }
        formula={String.raw`\begin{aligned}X_{wc}&=\sum_t\sum_{\delta\in\mathcal W}\omega(\delta)I_{t,\delta}\\I_{t,\delta}&=\mathbf 1[x_t=w,\ x_{t+\delta}=c]\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}X_{wc}&=\underbrace{\sum_t\sum_{\delta\in\mathcal W}\omega(\delta)I_{t,\delta}}_{\text{window 안 가중 누적}}\\I_{t,\delta}&=\underbrace{\mathbf 1[x_t=w,\ x_{t+\delta}=c]}_{\text{pair 관측 indicator}}\end{aligned}`}
        operations={[
          { expression: String.raw`\sum_t\sum_{\delta\in\mathcal W}\omega(\delta)I_{t,\delta}`, annotation: ["corpus의 모든 위치 t와 offset δ를 돌며","(w,c) pair가 보일 때마다 ω(δ)만큼 누적","ω≡1이면 단순 count, 가까울수록 크면 가중"] },
          { expression: String.raw`\mathbf 1[x_t=w,\ x_{t+\delta}=c]`, annotation: ["위치 t가 w이고 t+δ가 c이면 1, 아니면 0","같은 규칙으로 고양이–반려 사건을 네 번 관측","X(고양이,반려)=4로 누적"] },
        ]}
        terms={[
          {
            symbol: "X_{wc}",
            name: "weighted co-occurrence",
            description:
              "target w와 context c가 설계한 window 안에서 함께 관측된 weight의 합이다.",
          },
          {
            symbol: "\\mathcal W",
            name: "context offsets",
            description:
              "{−2,−1,1,2}처럼 target 주변에서 셀 위치를 정한다.",
          },
          {
            symbol: "\\omega(\\delta)",
            name: "distance weight",
            description:
              "균일 count면 1이고, 가까운 단어를 강조하면 거리에 따라 줄어든다.",
          },
          {
            symbol: "I_{t,\\delta}",
            name: "indicator",
            description:
              "두 token 조건이 참일 때만 해당 pair count를 더한다.",
          },
        ]}
        assumptions={[
          "linear token window를 예로 들었다. dependency·document context는 feature 정의가 다르다.",
          "sentence boundary·subsampling·minimum count·dynamic window 정책도 실제 X를 바꾼다.",
        ]}
        interpretation="window size는 단순한 hyperparameter가 아니라 무엇을 ‘같은 문맥’으로 볼지 정하는 측정 정의다. 좁은 window가 늘 syntax를, 넓은 window가 늘 semantics를 보장하는 것은 아니므로 downstream task에서 검증한다."
      />

      <WeightingViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>두 단어가 함께 나온 횟수만 세면 흔한 단어가 유리하다</h3>
        <p className="leading-8">
          “the”처럼 어디에나 나오는 context는 많은 row에서 count가 크다. PMI는 실제 joint probability를 w와 c가 독립일 때의 기대값과 견주어, 단순
          빈도 대신 pair가 얼마나 뜻밖인지를 잰다. PPMI는 믿기 어려운 negative association을 0으로 자르는데, rare pair의 noisy high PMI와
          zero cell 문제까지 풀어 주지는 않는다.
        </p>
      </div>

      <ExplainedFormula
        question="두 단어가 우연한 독립 기대보다 더 자주 함께 나타났는지 어떻게 측정하는가?"
        idea={
          <>
            joint probability를 두 marginal의 곱으로 나눈다. ratio가 1이면
            독립 기대와 같고, 1보다 크면 더 자주, 작으면 덜 자주 관측됐다는
            뜻이다. log는 곱셈 ratio를 덧셈 score로 바꿔 준다.
          </>
        }
        formula={String.raw`\begin{aligned}\operatorname{PMI}(w,c)&=\log\frac{P(w,c)}{P(w)P(c)}\\\operatorname{PPMI}(w,c)&=\max(0,\operatorname{PMI}(w,c))\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}\operatorname{PMI}(w,c)&=\underbrace{\log\frac{P(w,c)}{P(w)P(c)}}_{\text{독립 기대 대비 log 비율}}\\\operatorname{PPMI}(w,c)&=\underbrace{\max(0,\operatorname{PMI}(w,c))}_{\text{음수 association 절단}}\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}
          \operatorname{PMI}(w,c)\\[2pt]
          =\underbrace{\log\frac{P(w,c)}{P(w)P(c)}}_{\text{독립 기대 대비 log 비율}}\\[11pt]
          \operatorname{PPMI}(w,c)\\[2pt]
          =\underbrace{\max(0,\operatorname{PMI}(w,c))}_{\text{음수 association 절단}}
        \end{gathered}`}
        operations={[
          { expression: String.raw`\log\frac{P(w,c)}{P(w)P(c)}`, annotation: ["실제 joint를 독립 기대 P(w)P(c)로 나눔","(4/19)÷((7/19)²)=76/49","log(76/49)≈0.439"] },
          { expression: String.raw`\max(0,\operatorname{PMI}(w,c))`, annotation: ["기대보다 드문 pair의 음수 PMI는 0으로","신뢰하기 어려운 negative association 제거","0.439는 양수라 PPMI도 0.439"] },
        ]}
        terms={[
          {
            symbol: "P(w,c)",
            name: "joint probability",
            description:
              "sampling한 word–context event가 pair (w,c)일 확률이다.",
          },
          {
            symbol: "P(w)P(c)",
            name: "independence baseline",
            description:
              "두 event가 독립이라고 가정했을 때 기대되는 pair 확률이다.",
          },
          {
            symbol: "PMI",
            name: "association log-ratio",
            description:
              "양수는 기대보다 많고, 0은 기대와 같고, 음수는 기대보다 적다는 뜻이다.",
          },
          {
            symbol: "PPMI",
            name: "positive PMI",
            description:
              "negative PMI를 0으로 만든 sparse nonnegative weighting이다.",
          },
        ]}
        assumptions={[
          "probability는 같은 word–context event sampling scheme에서 추정해야 한다.",
          "unseen pair의 PMI는 정의되지 않으므로 smoothing·shift·zero 처리 정책이 필요하다.",
        ]}
        interpretation="PPMI는 corpus frequency를 association으로 바꾸는 weighting 하나일 뿐이다. corpus가 작으면 희귀 pair가 과대평가될 수 있으니 context distribution smoothing, shifted PPMI, frequency threshold를 함께 비교한다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          고양이–반려 pair는 19개 사건 중 4개이므로 P(w,c)=4/19다. 고양이 row와 반려 column은 각각 7개라 P(w)=P(c)=7/19이고 독립 기대는
          (7/19)²이다. 실제 joint를 이 값으로 나누면 76/49≈1.551이고 자연로그 PMI는 약 0.439다. 반대로 count가 0이면 log(0)을 계산할 수
          없으니 smoothing·최소 count·0 처리 가운데 어느 정책을 썼는지부터 정해 두어야 한다.
        </p>
      </div>
    </section>
  );
}
