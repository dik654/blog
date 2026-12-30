import ShortExplainer from "@/components/viz/ShortExplainer";
import { LG_CHECKS } from "./viz/section-flows.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ConceptLadderViz from "@/components/viz/ConceptLadderViz";
import { EvidenceGrid, LessonHeader, TermLesson } from "../kimi-k3-shared";
import { LightGBMEfficiencyViz } from "../gbm-viz";
import EfbOffsetBundleViz from "./viz/EfbOffsetBundleViz";
import LeafGrowthViz from "./viz/LeafGrowthViz";
import {
  TabularModelFamilyLocator,
  TabularModelFamilyMapReturn,
} from "../shared/TabularModelFamilyLocator";
export default function LightGBMEfficientTreesArticle() {
  return (
    <article id="overview" className="space-y-16">
      <TabularModelFamilyLocator current="lightgbm" />
      <section
        id="problem"
        data-teach-level="0"
        className="space-y-6 scroll-mt-20"
      >
        <h2 className="text-2xl font-bold">
          10,000개 row 가운데 3,000개만 보고, 여섯 sparse column을 두 묶음으로 줄인다
        </h2>
        <LightGBMEfficiencyViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Split을 찾을 row가 10,000개라고 해 보자. GOSS는 gradient가 큰 상위 20%, 즉 2,000개를 모두 남기고, 나머지 8,000개에서 전체 row 수의 10%인 1,000개를 무작위로 뽑는다. 그래서 이번 통계가 훑는 row는 3,000개다.
          </p>
          <p>
            Sparse feature 여섯 개는 같은 row에서 동시에 켜지지 않으니 EFB로 effective column 두 개에 묶을 수 있다. 지금 terminal leaf 세 개의 예상 gain이 [3, 7, 5]라면 leaf-wise growth는 gain 7인 leaf 하나만 다음에 확장한다.
          </p>
          <p className="font-semibold">
            그림을 넘기기 전에 세 가지를 먼저 예측해 보자.
          </p>
          <ol>
            <li>GOSS는 이번 split 통계를 위해 row 10,000개를 전부 쓸까?</li>
            <li>
              뽑힌 small-gradient row의 통계 weight는 (1−0.2)/0.1=8일까?
            </li>
            <li>
              Gain이 모두 양수면 terminal leaf 세 개를 한꺼번에 확장할까?
            </li>
          </ol>
          <p>
            답은 <strong>아니요, 예, 아니요</strong>. 세 기법은 하나의 절약을 이름만 바꿔 부르는 것이 아니다. 각각 row 수, effective column 수, 다음 split 위치를 바꾼다.
          </p>
        </div>
        <ContentBoundary article="lightgbm-efficient-trees" />
        <TermLesson
          name="Gradient-based One-Side Sampling · GOSS"
          oneLine="큰-gradient rows는 남기고 작은-gradient 집단에서는 전체 row 수의 b만큼만 뽑은 뒤, 보정 weight를 곱해 split statistics를 근사하는 row sampling이다."
          shape="top aN large gradients + bN sampled from the remainder + weight (1−a)/b"
          example="a=.2,b=.1이면 뽑힌 small-gradient row의 통계 weight는 .8/.1=8이다."
          boundary="Hard-example loss와는 다른 것이며, small-gradient subsample의 variance와 실제 boosting mode를 확인해야 한다."
        />
        <ExplainedFormula
          question="작은-gradient sample에는 왜 (1−a)/b를 곱할까?"
          idea="Small-gradient 집단은 전체의 1−a를 차지하는데, 그 안에서 관측하는 것은 전체 row 수의 b만큼뿐이다. 빠진 집단의 통계 규모를 되살리려면 표본의 기여를 (1−a)/b배로 키워야 한다."
          formula={String.raw`w_{\rm small}=\frac{1-a}{b}`}
          annotatedFormula={String.raw`\begin{aligned}p_{\rm large}&=\underbrace{a}_{\text{큰 gradient row 유지 비율}}\\p_{\rm small}&=\underbrace{b}_{\text{전체 row 수 기준 작은-gradient 표본 몫}}\\m_{\rm low}&=\underbrace{1-a}_{\text{작은-gradient 집단의 전체 몫}}\\w_{\rm small}&=\underbrace{m_{\rm low}/p_{\rm small}}_{\substack{\text{표본 기여를 키워}\text{집단 통계 규모를 보정}}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}p_{\rm large}=\underbrace{a}_{\text{큰 gradient row 유지 비율}}\\[9pt]p_{\rm small}=\underbrace{b}_{\substack{\text{전체 row 수 기준}\\[2pt]\text{작은-gradient 표본 몫}}}\\[9pt]m_{\rm low}=\underbrace{1-a}_{\substack{\text{작은-gradient}\\[2pt]\text{집단의 전체 몫}}}\\[9pt]w_{\rm small}=\underbrace{m_{\rm low}/p_{\rm small}}_{\substack{\text{표본 기여를 키워}\\[2pt]\text{집단 통계 규모를 보정}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`1-a`,
              annotation: [
                "전체에서 large-gradient 유지 몫을 빼",
                "small-gradient 모집단 몫 계산",
              ],
            },
            {
              expression: String.raw`(1-a)/b`,
              annotation: [
                "작은-gradient 집단 몫을 전체 기준 표본 몫으로 나눠",
                "sampled row의 통계 weight 계산",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`a`,
              name: "Large-gradient fraction",
              description: "반드시 남기는 큰-gradient row의 비율.",
            },
            {
              symbol: String.raw`b`,
              name: "Small-gradient sample fraction",
              description:
                "작은-gradient 집단에서 뽑는 수를 전체 row 수로 나눈 비율.",
            },
          ]}
          assumptions={[
            "논문의 표기와 sampling 정의를 따른다.",
            "Gain estimator의 variance와 finite-sample bias는 따로 평가한다.",
          ]}
          interpretation="a=.2,b=.1이면 weight=8이다. 이 값은 row의 training loss weight가 아니라 split-statistic 보정이다."
        />
      </section>
      <section id="bundling" data-teach-level="1" className="space-y-6">
        <LessonHeader
          number="01"
          eyebrow="Sparse column 운반"
          title="EFB는 동시에 켜지지 않는 feature를 offset bin 하나에 묶는다"
          figure={<EfbOffsetBundleViz />}
        >
          One-hot처럼 대부분이 0인 columns가 같은 row에서 겹치지 않는다면, 서로 다른 bin range를 주어 bundled coordinate 하나에 실어 나를 수 있다.
        </LessonHeader>
        <TermLesson
          name="Exclusive Feature Bundling · EFB"
          oneLine="동시 non-zero 충돌이 드문 sparse features를 서로 다른 offset 범위에 배치해 effective column 수를 줄이는 방법이다."
          shape="feature A bins [1..p] · feature B bins [p+1..q] → one bundle"
          example="A와 B가 같은 row에서 함께 1이 되지 않으면, bundle value만 보고 어느 원래 feature에서 왔는지 되짚을 수 있다."
          boundary="충돌이 많으면 정보가 섞인다. 최적의 bundling은 어려운 문제라 구현은 근사를 쓴다."
        />
      </section>
      <section id="leaf-growth" data-teach-level="2" className="space-y-6">
        <LessonHeader
          number="02"
          eyebrow="다음 split 위치"
          title="Leaf-wise growth는 현재 gain이 가장 큰 terminal leaf 하나를 확장한다"
          figure={<LeafGrowthViz />}
        >
          Level-wise처럼 같은 depth의 node를 모두 키우지는 않는다. 같은 leaf budget에서 training loss를 빨리 줄일 수 있는 대신, branch 하나가 깊어질 수 있다.
        </LessonHeader>
        <TermLesson
          name="Leaf-wise tree growth"
          oneLine="지금 estimated gain이 가장 큰 terminal leaf에 다음 split budget을 주는 비대칭 성장 규칙이다."
          shape="terminal gains [3,7,5] → expand gain-7 leaf only"
          example="Leaf 세 개의 gain이 3·7·5이면 gain 7인 leaf만 쪼개고 나머지 둘은 그대로 둔다."
          boundary="Data가 적으면 깊고 작은 leaf가 overfit할 수 있어 num_leaves·min_data_in_leaf·max_depth를 함께 제한한다."
        />
      </section>
      <section id="evidence" data-teach-level="3" className="space-y-6">
        <LessonHeader
          number="03"
          eyebrow="세 절약이 실패하는 곳"
          title="Row variance·column collision·deep branch를 따로 측정한다"
          figure={<ShortExplainer spec={LG_CHECKS} />}
        >
          ‘빠르다’는 숫자 하나로 뭉뚱그리지 않고 GOSS estimator, EFB conflict, leaf depth distribution을 따로 재서 남긴다.
        </LessonHeader>
        <div id="paper-lightgbm" className="scroll-mt-24">
          <CitationBlock
            source="LightGBM"
            citeKey={1}
            href="https://proceedings.neurips.cc/paper/2017/hash/6449f44a102fde848669bdd9eb6b76fa-Abstract.html"
          >
            <EvidenceGrid
              problem="Large rows·high-dimensional sparse features의 GBDT scan 비용"
              contribution="GOSS row sampling과 EFB column bundling"
              assumptions="논문 dataset·implementation·hardware·baseline 조건"
              scope="NeurIPS 2017 algorithm과 공개 quality·speed 비교"
              notClaim="모든 modern version·dense dataset·device의 보편 우위"
            />
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              논문 Algorithm 2는 <code>topN=a×len(I)</code>,{" "}
              <code>randN=b×len(I)</code>로 둔다. 그래서 이 글의 a=.2, b=.1, N=10,000 사례는 2,000+1,000 rows와 보정 계수 8을 쓴다.
            </p>
          </CitationBlock>
        </div>
        <ConceptLadderViz note="한 상자의 내용을 이해한 뒤 다음 상자로 넘어간다."
          title="LightGBM 비용 축"
          description="세 기법이 줄이는 대상은 서로 섞지 않는다."
          steps={[
            { label: "Rows", detail: "GOSS가 split 통계에 쓰는 row를 줄인다." },
            { label: "Columns", detail: "EFB가 sparse feature 수를 줄인다." },
            {
              label: "Leaves",
              detail: "Gain이 큰 leaf에 budget을 몰아 준다.",
            },
            {
              label: "Validate",
              detail: "Variance·collision·depth를 따로 본다.",
            },
          ]}
        />
      </section>
      <TabularModelFamilyMapReturn current="lightgbm" />
    </article>
  );
}
