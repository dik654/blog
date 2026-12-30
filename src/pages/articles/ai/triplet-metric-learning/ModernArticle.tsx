import ShortExplainer from "@/components/viz/ShortExplainer";
import { TRIPLET_RETURN } from "./viz/section-flows.shorts";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import ContrastivePathLocator, {
  ContrastiveMapReturn,
} from "../contrastive-learning/ContrastivePathLocator";
import {
  MiningFunnelViz,
  TripletMarginViz,
  TripletRoleViz,
  UnitGeometryViz,
} from "./TripletMetricLearningViz";
import {
  UNIT_GEOMETRY_FIXTURE,
} from "./calculations";

const SEMI_HARD_MINING_PSEUDOCODE = `function chooseSemiHard(
  anchor,
  positive,
  candidates,
  margin,
) {
  // 같은 상품이거나 관계를 확인할 수 없는 후보부터 뺀다.
  const legalNegatives = candidates.filter(
    (candidate) => candidate.relation === "negative",
  );

  // 이 글에서 정한 squared Euclidean distance를 계산한다.
  const positiveDistance = squaredL2(anchor, positive);

  // positive보다 멀면서 margin 안인 후보만 남긴다.
  const semiHard = legalNegatives.filter((candidate) => {
    const negativeDistance = squaredL2(anchor, candidate.embedding);
    return positiveDistance < negativeDistance
      && negativeDistance < positiveDistance + margin;
  });

  // 조건에 맞는 후보 중 가장 가까운 것 하나를 고른다.
  return minBy(semiHard, (candidate) =>
    squaredL2(anchor, candidate.embedding),
  );
}`;

const PYTORCH_DISTANCE_EXAMPLE = `from torch.nn import TripletMarginWithDistanceLoss

# FaceNet 식과 같은 squared Euclidean distance를 돌려준다.
def squared_l2(x, y):
    return ((x - y) ** 2).sum(dim=-1)

# 기본 TripletMarginLoss 대신 거리 함수를 직접 지정한다.
loss_fn = TripletMarginWithDistanceLoss(
    distance_function=squared_l2,
    margin=0.2,
    reduction="none",
)`;

export default function TripletMetricLearningArticle() {
  return (
    <div className="space-y-10 sm:space-y-12">
      <section
        id="overview"
        data-teach-level="1"
        data-assumed-case="sku-42-triplet-mining"
        className="scroll-mt-20"
      >
        <h2 className="mb-5 text-2xl font-bold">
          같은 상품 한 장과 다른 상품 한 장을 anchor에서 비교한다
        </h2>
        <TripletRoleViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            설명용 사례부터 정해 두자. 상품 <code>SKU-42</code>의 정면
            사진을 <code>A₁</code>, 같은 상품의 측면 사진을 <code>A₂</code>라고
            부르고, 다른 상품 사진 <code>D₁</code>도 함께 놓는다. 두 거리를 재는
            기준은 <code>A₁</code>이다.
          </p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            기준이 되는 <code>A₁</code>이 <strong>anchor</strong>이고, 가까워져야
            하는 <code>A₂</code>는 <strong>positive</strong>, 멀어져야 하는
            <code>D₁</code>은 <strong>negative</strong>다. Triplet loss는
            positive와 negative 사이의 거리를 재지 않고, 같은 anchor에서
            출발한 <code>d²(A₁,A₂)</code>와 <code>d²(A₁,D₁)</code>을 견준다.
          </p>
          <p>
            이 글의 수치는 모두 L2 정규화한 embedding의
            <strong> squared Euclidean distance</strong>다. Positive 거리를
            0.4, negative 거리를 0.5, 필요한 margin을 0.2로 두면 negative가
            0.6 이상이어야 조건이 채워지므로, 지금 모자란 0.1이 loss로 남는다.
          </p>
        </div>

        <TermBreakdown
          title="세 자리와 한 조건"
          items={[
            {
              term: "Anchor a",
              description: "Positive 거리와 negative 거리가 함께 출발하는 기준 embedding이다.",
              example: "SKU-42 정면 사진 A₁.",
            },
            {
              term: "Positive p",
              description: "Anchor와 뜻이 같아서 가까워져야 하는 embedding이다.",
              example: "같은 SKU-42의 측면 사진 A₂.",
            },
            {
              term: "Negative n",
              description: "Anchor와 뜻이 달라서 멀어져야 하는 embedding이다.",
              example: "다른 상품 사진 D₁.",
              boundary: "가깝다는 이유만으로 negative라고 정할 수는 없으며, 관계를 먼저 확인해야 한다.",
            },
            {
              term: "Margin α",
              description: "Negative 거리가 positive 거리보다 커야 하는 최소 차이다.",
              example: "이 글에서는 설명용으로 0.2를 쓴다.",
              boundary: "거리 정의나 normalization이 바뀌면 같은 margin 숫자라도 뜻이 달라진다.",
            },
          ]}
        />
        <ContentBoundary article="triplet-metric-learning" />
        <ContrastivePathLocator current="triplet" />
      </section>

      <section id="geometry" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Unit embedding에서는 cosine을 squared distance로 바꿀 수 있다
        </h2>
        <UnitGeometryViz />
        <p className="text-sm leading-7 text-muted-foreground">
          위 그림에서는 원점에서 시작한 두 화살표를 보자. 화살표 길이를 1로
          고정하면 방향의 내적과 끝점 사이의 거리가 식 하나로 이어진다.
        </p>

        <ExplainedFormula
          question="Cosine 0.8인 두 unit embedding의 squared distance는 왜 0.4일까?"
          idea={(
            <p>
              두 vector의 차이를 제곱해 펼치면 norm 두 개와 내적이 나온다. 두
              norm이 모두 1이라 <code>1+1</code>이 되고, unit vector의 내적은 곧
              cosine similarity다.
            </p>
          )}
          formula={String.raw`\lVert a-p\rVert_2^2=2-2a^\top p`}
          annotatedFormula={String.raw`\begin{aligned}d_p^2&=\underbrace{\lVert a-p\rVert_2^2}_{\text{anchor와 positive의 squared distance}}\\&=\underbrace{\lVert a\rVert_2^2+\lVert p\rVert_2^2}_{\text{unit norm 두 개}}-\underbrace{2a^\top p}_{\text{방향 일치 정도의 두 배}}\\&=\underbrace{2-2\operatorname{cos}(a,p)}_{\text{unit vector에서의 변환}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}d_p^2=\underbrace{\lVert a-p\rVert_2^2}_{\substack{\text{anchor와 positive의}\\[2pt]\text{squared distance}}}\\[9pt]=\underbrace{\lVert a\rVert_2^2+\lVert p\rVert_2^2}_{\text{unit norm 두 개}}\\[8pt]{}-\underbrace{2a^\top p}_{\text{방향 일치 정도의 두 배}}\\[9pt]=\underbrace{2-2\operatorname{cos}(a,p)}_{\text{unit vector에서의 변환}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\lVert a-p\rVert_2^2`,
              annotation: ["두 embedding의 성분 차이를 만들고", "각 차이를 제곱해 더한다."],
            },
            {
              expression: String.raw`\lVert a\rVert_2^2+\lVert p\rVert_2^2-2a^\top p`,
              annotation: ["차이의 제곱을 전개해", "길이 항과 방향 항으로 나눈다."],
            },
            {
              expression: String.raw`2-2\operatorname{cos}(a,p)`,
              annotation: ["두 길이에 1을 넣고", "내적을 cosine으로 읽는다."],
            },
          ]}
          terms={[
            {
              symbol: String.raw`d_p^2`,
              name: "Positive squared distance",
              description: "Anchor와 positive 사이 Euclidean distance의 제곱이다.",
            },
            {
              symbol: String.raw`a^\top p`,
              name: "Unit-vector inner product",
              description: "두 vector를 L2 정규화하면 cosine similarity와 같아진다.",
            },
          ]}
          assumptions={[
            "Anchor와 positive의 L2 norm이 모두 1이다.",
            "이 글의 margin 계산도 같은 squared Euclidean distance를 쓴다.",
          ]}
          interpretation={`cos(a,p)=${UNIT_GEOMETRY_FIXTURE.cosine}이면 d²p=2−2×${UNIT_GEOMETRY_FIXTURE.cosine}=${UNIT_GEOMETRY_FIXTURE.squaredDistance}다. 하지만 정규화하지 않은 (1,0)과 (2,0)은 cosine이 1인데도 squared distance가 1이라 같은 축약을 쓸 수 없다.`}
        />
      </section>

      <section id="margin" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Hinge는 margin이 모자란 거리만 loss로 남긴다
        </h2>
        <TripletMarginViz />
        <p className="text-sm leading-7 text-muted-foreground">
          위 눈금에서 positive 경계 0.4와 통과 경계 0.6부터 찾아보자. 그다음
          C₁·D₁·E₁의 막대 끝이 어느 구간에 놓이는지 견준다.
        </p>

        <ExplainedFormula
          question="Positive squared distance 0.4, negative squared distance 0.5, margin 0.2이면 loss는 왜 0.1일까?"
          idea={(
            <p>
              Positive 거리에서 negative 거리를 빼고 필요한 margin을 더한다.
              이 값이 양수면 그만큼 순서가 모자란 것이고, 0 이하라면 조건을 이미
              채웠으므로 hinge가 0으로 자른다.
            </p>
          )}
          formula={String.raw`\mathcal L_{tri}=\left[d_p^2-d_n^2+\alpha\right]_+`}
          annotatedFormula={String.raw`\begin{aligned}u&=\underbrace{d_p^2}_{\text{positive squared distance}}-\underbrace{d_n^2}_{\text{negative squared distance}}+\underbrace{\alpha}_{\text{필요한 거리 차이}}\\\mathcal L_{tri}&=\underbrace{\max(0,u)}_{\text{부족한 양수 위반량만 남김}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}u=\underbrace{d_p^2}_{\text{positive squared distance}}\\[8pt]{}-\underbrace{d_n^2}_{\text{negative squared distance}}\\[8pt]{}+\underbrace{\alpha}_{\text{필요한 거리 차이}}\\[9pt]\mathcal L_{tri}=\underbrace{\max(0,u)}_{\text{부족한 양수 위반량만 남김}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`d_p^2-d_n^2`,
              annotation: ["같은 anchor에서 잰 두 거리를 빼", "지금의 상대 순서를 계산한다."],
            },
            {
              expression: String.raw`+\alpha`,
              annotation: ["Negative가 더 멀어야 하는", "최소 차이를 요구한다."],
            },
            {
              expression: String.raw`\max(0,u)`,
              annotation: ["조건을 채운 음수 값은 0으로 자르고", "모자란 거리만 gradient로 남긴다."],
            },
          ]}
          terms={[
            {
              symbol: String.raw`d_p^2`,
              name: "Positive squared distance",
              description: "Anchor와 positive 사이의 squared Euclidean distance다.",
            },
            {
              symbol: String.raw`d_n^2`,
              name: "Negative squared distance",
              description: "같은 anchor와 negative 사이의 squared Euclidean distance다.",
            },
            {
              symbol: String.raw`\alpha`,
              name: "Margin",
              description: "Negative가 positive보다 더 멀어야 하는 최소 차이다.",
            },
          ]}
          assumptions={[
            "Positive와 negative 관계가 정확하다.",
            "모든 항이 같은 squared Euclidean distance를 쓴다.",
            "Embedding은 L2 정규화되어 있다.",
          ]}
          interpretation="C₁은 hard, D₁은 semi-hard, E₁은 easy다. 셋 다 관계상 negative인데도 margin 식에서 남기는 loss와 고르는 전략은 서로 다르다."
        />

        <CalculationWalkthrough
          title="D₁이 남기는 위반량"
          question="d²p=0.4, d²n=0.5, α=0.2를 같은 식에 넣으면 무엇이 남을까?"
          scope="SKU-42 설명용 triplet 한 개의 수치다. FaceNet 논문의 측정 결과나 권장 margin이 아니다."
          steps={[
            {
              label: "현재 거리 차이",
              expression: "0.4 − 0.5",
              result: "−0.1",
              reason: "Negative가 positive보다 0.1 더 멀다는 뜻이다.",
            },
            {
              label: "Margin 요구",
              expression: "−0.1 + 0.2",
              result: "0.1",
              reason: "요구한 차이가 0.2이니 아직 0.1이 모자란다.",
            },
            {
              label: "Hinge",
              expression: "max(0, 0.1)",
              result: "loss = 0.1",
              reason: "양수인 위반량만 loss로 남는다.",
            },
          ]}
          conclusion="D₁은 positive보다 멀면서도 margin 안에 있으므로 semi-hard negative이며, loss 0.1을 남긴다."
          caveats={[
            "E₁의 0.9를 넣으면 0.4−0.9+0.2=−0.3이어서 loss는 0이다.",
            "비제곱 Euclidean distance를 쓴다면 숫자와 margin을 다시 정해야 한다.",
          ]}
        />

        <div className="not-prose my-8 border-y border-border py-5">
          <p className="text-xs font-bold text-muted-foreground">
            PyTorch에서 squared distance 계약을 명시하는 예시 · API 형태만 확인
          </p>
          <pre className="mt-3 overflow-x-auto bg-muted/25 p-4 text-[12px] leading-6"><code>{PYTORCH_DISTANCE_EXAMPLE}</code></pre>
          <p className="mt-3 text-xs leading-6 text-muted-foreground">
            공식 <code>TripletMarginLoss</code>는 Lp distance를 쓴다. FaceNet의
            squared-distance 식을 그대로 재현하려면 거리 함수를 직접 지정하고,
            margin도 그 scale에 맞춰 해석해야 한다.
          </p>
        </div>

        <div className="not-prose mt-7 scroll-mt-24" id="pytorch-distance-contract">
          <CitationBlock
            type="code"
            citeKey={1}
            source="PyTorch — TripletMarginLoss"
            href="https://docs.pytorch.org/docs/stable/generated/torch.nn.TripletMarginLoss.html"
          >
            공식 문서는 기본 loss가 p-norm distance와 margin으로 상대 거리를
            계산한다고 정의한다. 논문 식의 distance convention과 라이브러리
            기본값이 같다고 가정하지 않는다.
          </CitationBlock>
        </div>
      </section>

      <section id="mining" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Mining은 가까운 후보를 찾기 전에 관계 오류부터 걷어낸다
        </h2>
        <MiningFunnelViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            이번에는 같은 anchor <code>A₁</code>에 후보 네 개를 붙인다. <code>B₁</code>은
            catalog ID만 다를 뿐 실제로는 같은 <code>SKU-42</code>이고, 관계상
            negative인 것은 <code>C₁·D₁·E₁</code>뿐이다. 네 후보의 거리는
            설명하기 위해 0.35·0.3·0.5·0.9로 둔다.
          </p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            거리가 가장 가까운 후보를 곧바로 고르면 <code>B₁</code>을 negative로
            잘못 쓸 수 있다. 그래서 후보 생성과 관계 필터를 먼저 나누고, 남은
            후보에만 거리 조건을 적용해 <code>C₁</code>은 hard,
            <code>D₁</code>은 semi-hard, <code>E₁</code>은 easy로 가른다.
          </p>
          <p>
            FaceNet은 가장 어려운 negative를 무조건 고르지 않고, positive보다는
            멀지만 margin 안에 있는 semi-hard negative를 썼다. 이 사례에서는
            <code>0.4 &lt; d²n &lt; 0.6</code>을 만족하는 <code>D₁</code>이 그것이다. 이 선택은
            지금 encoder가 만든 거리와 후보 pool, 관계 filter에 달려 있어서,
            선택 결과만 저장해 두면 같은 triplet을 다시 만들 수 없다.
          </p>
        </div>

        <div className="not-prose my-8 border-y border-border py-5">
          <p className="text-xs font-bold text-muted-foreground">
            관계 필터와 semi-hard 조건을 차례로 적용하는 TypeScript 형태의 의사코드
          </p>
          <pre className="mt-3 overflow-x-auto bg-muted/25 p-4 text-[12px] leading-6"><code>{SEMI_HARD_MINING_PSEUDOCODE}</code></pre>
        </div>

        <div id="paper-facenet" className="not-prose mt-8 scroll-mt-24">
          <CitationBlock
            type="paper"
            citeKey={2}
            source="Schroff et al. — FaceNet"
            href="https://openaccess.thecvf.com/content_cvpr_2015/html/Schroff_FaceNet_A_Unified_2015_CVPR_paper.html"
          >
            논문은 unit hypersphere의 squared Euclidean triplet loss와 online
            semi-hard negative selection을 얼굴 verification·recognition·clustering에
            적용한다. 여기서 쓴 margin과 mining 방식이 모든 retrieval data의
            기본값이라는 뜻은 아니다.
          </CitationBlock>
        </div>
      </section>

      <section id="return-map" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Triplet은 상대 거리 조건과 후보 선택 조건을 함께 봐야 한다
        </h2>
        <div className="not-prose my-8"><ShortExplainer spec={TRIPLET_RETURN} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Triplet loss는 절대 좌표를 따지지 않는다. 같은 anchor에서 positive와
            negative까지의 거리를 비교해 그 차이가 margin 조건을 만족하는지 확인한다. 다만 어떤 negative가 그 식에
            들어갈지는 별도의 mining 과정이 정한다. 관계가 틀린 후보부터 빼고
            같은 distance convention에서 난이도를 분류해야 계산의 뜻이 유지된다.
          </p>
          <p>
            특정 환경에 맞는 margin이나 mining 주기까지 여기서 골라 주지는 않는다. 실제로
            고를 때는 encoder snapshot, candidate pool, 관계 filter와 downstream 평가를
            함께 고정해야 하며, 그 판단은 평가·실험 글에서 이어 간다.
          </p>
          <h3>스스로 확인하기</h3>
          <ol>
            <li>Cosine 0.8이 squared distance 0.4가 되려면 무엇이 전제돼야 할까? <strong>(다시 볼 절: Cosine과 squared distance)</strong></li>
            <li>D₁의 거리가 positive보다 큰데도 loss가 남는 이유는 무엇일까? <strong>(다시 볼 절: Margin 위반량)</strong></li>
            <li>거리 0.35인 B₁을 가장 어려운 negative로 쓰면 안 되는 이유는 무엇일까? <strong>(다시 볼 절: Negative mining funnel)</strong></li>
          </ol>
        </div>
        <ContrastiveMapReturn current="triplet" />
      </section>
    </div>
  );
}
