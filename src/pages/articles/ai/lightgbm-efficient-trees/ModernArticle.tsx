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
          만 행에서 3천 행을 골라 분할을 찾는다
        </h2>
        <LightGBMEfficiencyViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            분할 기준을 찾을 데이터가 10,000행이라고 하자. GOSS는 기울기의 절댓값이 큰 상위 20%에 해당하는 2,000행을 모두 남긴다. 나머지 8,000행에서 전체의 10%인 1,000행을 무작위로 뽑는다. 이번에 통계를 구할 때는 3,000행만 읽으면 된다.
          </p>
          <p>
            열도 줄일 수 있다. 희소 특성 여섯 개를 세 개씩 나눴을 때 같은 묶음에서 한 행에 하나씩만 켜진다면 EFB로 두 열에 담을 수 있다. 다음은 어느 잎을 나눌지 고를 차례다. 잎 세 개의 예상 이득이 [3, 7, 5]라면 이득이 7인 두 번째 잎부터 나눈다.
          </p>
          <p className="font-semibold">
            그림을 넘기기 전에 세 가지를 먼저 예측해 보자.
          </p>
          <ol>
            <li>GOSS는 이번 분할 통계를 낼 때 10,000행을 전부 쓸까?</li>
            <li>
              기울기가 작은 쪽에서 뽑힌 행의 가중치는 (1−0.2)/0.1=8일까?
            </li>
            <li>
              예상 이득이 모두 양수면 세 잎을 한꺼번에 나눌까?
            </li>
          </ol>
          <p>
            답은 <strong>아니요, 예, 아니요</strong>. 작은 기울기 쪽에서는 8,000행을 1,000행으로 대표하므로 한 행에 여덟 배의 가중치를 준다. GOSS는 읽는 행 수를, EFB는 저장할 열 수를 줄인다. 잎 중심 성장은 다음에 나눌 잎을 정한다.
          </p>
        </div>
        <ContentBoundary article="lightgbm-efficient-trees" />
        <TermLesson
          name="기울기 크기에 따라 행을 고르는 GOSS"
          oneLine="GOSS(Gradient-based One-Side Sampling)는 기울기의 절댓값이 큰 행을 모두 남긴다. 나머지에서는 전체 행 수에 b를 곱한 만큼 뽑는다. 이 표본에 가중치를 주어 전체의 분할 통계를 추정한다."
          shape="기울기 절댓값 상위 aN행 + 나머지에서 뽑은 bN행 + 표본 가중치 (1−a)/b"
          example="a=.2,b=.1이면 기울기가 작은 쪽에서 뽑은 행의 가중치는 .8/.1=8이다."
          boundary="어려운 사례에 더 큰 손실을 부과하는 방법과 구별한다. 어떤 행을 뽑느냐에 따라 추정값이 얼마나 달라지는지, 실제로 어떤 부스팅 방식을 쓰는지 확인한다."
        />
        <ExplainedFormula
          question="기울기가 작은 쪽에서 뽑은 행의 기여분에 왜 (1−a)/b를 곱할까?"
          idea="기울기가 작은 행의 비율은 전체의 1−a다. 그중에서 뽑은 행이 전체에서 차지하는 비율은 b다. 뽑힌 행이 빠진 행의 몫까지 대표하도록 통계에 더할 값을 (1−a)/b배로 늘린다."
          formula={String.raw`w_{\rm small}=\frac{1-a}{b}`}
          annotatedFormula={String.raw`\begin{aligned}p_{\rm large}&=\underbrace{a}_{\text{큰 gradient row 유지 비율}}\\p_{\rm small}&=\underbrace{b}_{\text{전체 row 수 기준 작은-gradient 표본 몫}}\\m_{\rm low}&=\underbrace{1-a}_{\text{작은-gradient 집단의 전체 몫}}\\w_{\rm small}&=\underbrace{m_{\rm low}/p_{\rm small}}_{\substack{\text{표본 기여를 키워}\text{집단 통계 규모를 보정}}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}p_{\rm large}=\underbrace{a}_{\text{큰 gradient row 유지 비율}}\\[9pt]p_{\rm small}=\underbrace{b}_{\substack{\text{전체 row 수 기준}\\[2pt]\text{작은-gradient 표본 몫}}}\\[9pt]m_{\rm low}=\underbrace{1-a}_{\substack{\text{작은-gradient}\\[2pt]\text{집단의 전체 몫}}}\\[9pt]w_{\rm small}=\underbrace{m_{\rm low}/p_{\rm small}}_{\substack{\text{표본 기여를 키워}\\[2pt]\text{집단 통계 규모를 보정}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`1-a`,
              annotation: [
                "전체에서 기울기가 큰 행의 비율을 빼",
                "기울기가 작은 행의 비율을 구한다.",
              ],
            },
            {
              expression: String.raw`(1-a)/b`,
              annotation: [
                "기울기가 작은 행의 비율을 표본 비율로 나눠",
                "표본 한 행의 가중치를 구한다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`a`,
              name: "모두 남길 행의 비율",
              description: "기울기의 절댓값이 커서 반드시 남기는 행이 전체에서 차지하는 비율이다.",
            },
            {
              symbol: String.raw`b`,
              name: "추가로 뽑을 행의 비율",
              description:
                "기울기가 작은 쪽에서 뽑는 행 수를 전체 행 수로 나눈 값이다.",
            },
          ]}
          assumptions={[
            "표기와 표본을 뽑는 기준은 논문을 따른다.",
            "분할 이득 추정값의 분산과 표본 수가 한정돼 생길 수 있는 편향은 따로 평가한다.",
          ]}
          interpretation="a=.2,b=.1이면 weight=8이다. 이 가중치는 분할 통계를 보정할 때 쓴다. 각 행의 학습 손실에 곱하는 가중치와 쓰임이 다르다."
        />
      </section>
      <section id="bundling" data-teach-level="1" className="space-y-6">
        <LessonHeader
          number="01"
          eyebrow="희소한 열과 구간 번호"
          title="함께 켜지지 않는 열을 묶는다"
          figure={<EfbOffsetBundleViz />}
        >
          그림은 앞에서 본 두 묶음 가운데 하나를 보여 준다. 원핫 인코딩처럼 값이 대부분 0인 열을 보자. 한 행에서 여러 열이 함께 켜지지 않으면 열마다 구간 번호를 다르게 매겨 한 열에 담을 수 있다.
        </LessonHeader>
        <TermLesson
          name="희소한 특성을 묶는 EFB"
          oneLine="EFB(Exclusive Feature Bundling)는 같은 행에서 함께 켜지는 일이 드문 희소 특성을 묶는다. 켜진 특성의 구간 번호에 열마다 다른 값(오프셋)을 더해 번호가 겹치지 않게 한다. 이렇게 바꾼 번호를 한 열에 저장한다."
          shape="특성 A의 구간 [1..p] · 특성 B의 구간 [p+1..q] → 한 묶음"
          example="같은 행에서 A와 B가 함께 1이 되는 일이 없다고 하자. 묶은 열에 기록한 번호가 어느 범위에 속하는지 보면 켜진 특성을 알 수 있다."
          boundary="같은 묶음에서 여러 특성이 한꺼번에 켜지면 값이 섞여 정보를 잃을 수 있다. 가장 좋은 묶음을 찾기는 어려워 실제 구현에서는 근사 방법을 쓴다."
        />
      </section>
      <section id="leaf-growth" data-teach-level="2" className="space-y-6">
        <LessonHeader
          number="02"
          eyebrow="다음에 나눌 잎"
          title="예상 이득이 가장 큰 잎부터 나눈다"
          figure={<LeafGrowthViz />}
        >
          깊이 중심 성장(level-wise)은 깊이가 같은 노드를 한꺼번에 나눈다. 잎 중심 성장(leaf-wise)은 잎 하나를 골라 나눈다. 같은 수의 잎으로 학습 손실을 더 빨리 줄일 수 있지만, 한쪽 가지만 깊어질 수 있다.
        </LessonHeader>
        <TermLesson
          name="잎 중심 성장"
          oneLine="잎을 나눴을 때 예상하는 손실 감소량을 이득(gain)이라고 한다. 이득이 가장 큰 잎 하나만 나누므로 트리가 비대칭으로 자랄 수 있다."
          shape="현재 잎의 예상 이득 [3,7,5] → 이득이 7인 잎만 분할"
          example="세 잎의 예상 이득이 3·7·5라면 이득이 7인 두 번째 잎만 나눈다. 나머지 두 잎은 그대로 둔다."
          boundary="데이터가 적으면 깊은 잎에 표본이 얼마 남지 않아 과적합 위험이 커진다. 잎 수(num_leaves)와 잎당 최소 표본 수(min_data_in_leaf)를 정한다. 최대 깊이(max_depth)도 함께 제한한다."
        />
      </section>
      <section id="evidence" data-teach-level="3" className="space-y-6">
        <LessonHeader
          number="03"
          eyebrow="학습 속도와 함께 볼 지표"
          title="행과 열, 잎을 따로 점검한다"
          figure={<ShortExplainer spec={LG_CHECKS} />}
        >
          학습 시간만 재면 세 방법이 결과에 어떤 영향을 미쳤는지 알기 어렵다. GOSS로 추정한 분할 이득의 분산, EFB로 묶은 열의 충돌 횟수, 잎 깊이의 분포를 따로 기록한다.
        </LessonHeader>
        <div id="paper-lightgbm" className="scroll-mt-24">
          <CitationBlock
            source="LightGBM"
            citeKey={1}
            href="https://proceedings.neurips.cc/paper/2017/hash/6449f44a102fde848669bdd9eb6b76fa-Abstract.html"
          >
            <EvidenceGrid
              problem="행과 희소 특성이 많은 표에서 경사 부스팅 결정 트리(GBDT)가 분할 후보를 찾으려면 많은 값을 읽어야 한다."
              contribution="GOSS로 분할 통계에 쓸 행을 뽑고 EFB로 희소한 열을 묶는다."
              assumptions="논문에서 사용한 데이터와 구현 방식, 장비, 비교 기준을 전제로 한다."
              scope="NeurIPS 2017 논문이 제시한 알고리즘과 예측 성능·학습 속도 비교 결과를 다룬다."
              notClaim="모든 최신 버전과 장비에서 늘 앞선다고 단정하기 어렵다. 값이 빽빽하게 채워진 데이터에서도 마찬가지다."
            />
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              논문 Algorithm 2는 <code>topN=a×len(I)</code>,{" "}
              <code>randN=b×len(I)</code>로 둔다. 이 예에서는 a=.2, b=.1, N=10,000이므로 2,000+1,000행을 읽는다. 무작위로 뽑은 행에만 보정 계수 8을 적용한다.
            </p>
          </CitationBlock>
        </div>
        <ConceptLadderViz note="한 상자의 내용을 이해한 뒤 다음 상자로 넘어간다."
          title="LightGBM에서 행과 열, 잎이 달라지는 과정"
          description="행을 뽑으면 읽는 양이 줄고, 열을 묶으면 저장할 열이 줄어든다. 잎을 고르는 기준은 트리의 모양을 바꾼다."
          steps={[
            { label: "행", detail: "GOSS로 분할 통계를 구할 때 읽는 행을 줄인다." },
            { label: "열", detail: "EFB로 희소 특성을 묶어 저장할 열을 줄인다." },
            {
              label: "잎",
              detail: "손실이 가장 많이 줄어들 것으로 예상하는 잎부터 나눈다.",
            },
            {
              label: "검증",
              detail: "분할 이득 추정값의 분산, 열의 충돌 횟수, 잎 깊이의 분포를 따로 본다.",
            },
          ]}
        />
      </section>
      <TabularModelFamilyMapReturn current="lightgbm" />
    </article>
  );
}
