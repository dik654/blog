import ShortExplainer from "@/components/viz/ShortExplainer";
import { XG_GAIN, XG_OPTIONS } from "./viz/section-flows.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ConceptLadderViz from "@/components/viz/ConceptLadderViz";
import { EvidenceGrid, LessonHeader, TermLesson } from "../kimi-k3-shared";
import { XGBoostGainViz } from "../gbm-viz";
import HistogramGainScanViz from "./viz/HistogramGainScanViz";
import LeafWeightCurveViz from "./viz/LeafWeightCurveViz";
import {
  TabularModelFamilyLocator,
  TabularModelFamilyMapReturn,
} from "../shared/TabularModelFamilyLocator";
export default function XGBoostTreeObjectiveArticle() {
  return (
    <article id="overview" className="space-y-16">
      <TabularModelFamilyLocator current="xgboost" />
      <section id="leaf-objective" data-teach-level="0" className="space-y-6">
        <LessonHeader
          number="00"
          eyebrow="한 leaf의 local objective"
          title="XGBoost는 gradient 합 G와 curvature 합 H로 leaf update를 계산한다"
          figure={<XGBoostGainViz />}
        >
          Row를 하나씩 보지 않고 leaf 안의 first·second derivative를 합친다. Regularization λ는 H가 작을 때 leaf weight가 지나치게 커지는 것을 눌러 준다.
        </LessonHeader>
        <p className="font-semibold">
          그림을 보기 전에 세 가지를 먼저 예측해 보자.
        </p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>G=−6, H=2, λ=1이면 최적 leaf update는 −G/(H+λ)=2일까?</li>
          <li>같은 G와 H에서 λ를 키우면 update의 절댓값은 작아질까?</li>
          <li>
            Split의 local training gain이 양수면 validation 성능도 반드시 좋아질까?
          </li>
        </ol>
        <p>
          답은 <strong>예, 예, 아니요</strong>. 현재 score 주변의 2차 근사와 아직 보지 않은 자료에서의 성능은 다른 문제다.
        </p>
        <ContentBoundary article="xgboost-tree-objective" />
        <TermLesson
          name="XGBoost second-order leaf objective"
          oneLine="이번 round의 loss를 현재 score 주변에서 2차로 근사한 다음, leaf마다 G·H 합과 L2 penalty로 가장 좋은 constant update를 구한다."
          shape="G=Σgᵢ · H=Σhᵢ · w*=−G/(H+λ)"
          example="G=−6,H=2,λ=1이면 leaf update는 2다."
          boundary="현재 score 주변의 local quadratic approximation일 뿐이라 validation improvement까지 저절로 보장되지는 않는다."
        />
        <LeafWeightCurveViz />
        <ExplainedFormula
          question="Leaf weight는 왜 −G를 H+λ로 나눌까?"
          idea="G의 반대 부호가 loss를 줄이는 방향이고, 그 방향으로 얼마나 멀리 갈지는 curvature H와 penalty λ가 제한한다."
          formula={String.raw`w^*=-\frac{G}{H+\lambda}`}
          annotatedFormula={String.raw`\begin{aligned}G&=\underbrace{\sum_{i\in I}g_i}_{\text{leaf의 1차 방향을 합산}}\\H&=\underbrace{\sum_{i\in I}h_i}_{\text{leaf의 curvature를 합산}}\\D&=\underbrace{H+\lambda}_{\text{curvature에 penalty를 더함}}\\w^*&=\underbrace{-G/D}_{\substack{\text{감소 방향을 안정화한 크기로}\text{leaf update 결정}}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}G=\underbrace{\sum_{i\in I}g_i}_{\text{leaf의 1차 방향을 합산}}\\[9pt]H=\underbrace{\sum_{i\in I}h_i}_{\text{leaf의 curvature를 합산}}\\[9pt]D=\underbrace{H+\lambda}_{\text{curvature에 penalty를 더함}}\\[9pt]w^*=\underbrace{-G/D}_{\substack{\text{감소 방향을 안정화한 크기로}\\[2pt]\text{leaf update 결정}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\sum_{i\in I}g_i`,
              annotation: [
                "leaf rows의 loss slope를 더해",
                "공통 update 방향 계산",
              ],
            },
            {
              expression: String.raw`H+\lambda`,
              annotation: [
                "curvature에 L2 penalty를 더해",
                "작은 denominator의 큰 update 억제",
              ],
            },
            {
              expression: String.raw`-G/(H+\lambda)`,
              annotation: [
                "합산 gradient의 반대 방향을 curvature로 나눠",
                "leaf constant update 선택",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`G,H`,
              name: "Gradient·Hessian sums",
              description: "현재 leaf rows의 first·second derivative 합.",
            },
            {
              symbol: String.raw`\lambda`,
              name: "Leaf L2 penalty",
              description: "Leaf weight의 크기를 제한하는 regularization.",
            },
          ]}
          assumptions={[
            "Second derivative가 정의되며 local quadratic approximation을 쓴다.",
            "출력이 scalar 하나인 leaf를 다룬다.",
          ]}
          interpretation="G=−6,H=2,λ=1이면 −(−6)/3=2다. λ가 커지면 G가 같아도 update는 작아진다."
        />
      </section>
      <section id="split-gain" data-teach-level="1" className="space-y-6">
        <LessonHeader
          number="01"
          eyebrow="Parent와 두 child 비교"
          title="Split gain은 child score 합에서 parent score와 split cost를 뺀 값이다"
          figure={<ShortExplainer spec={XG_GAIN} />}
        >
          Candidate threshold가 rows를 두 집합으로 나누면, 집합마다 최적 leaf score를 계산해 split 전 장부와 견준다.
        </LessonHeader>
        <TermLesson
          name="XGBoost second-order split gain"
          oneLine="Left·right child의 regularized local score를 더한 값이 parent 하나의 score보다 얼마나 나은지 재는 split criterion이다."
          shape="½[GL²/(HL+λ)+GR²/(HR+λ)−G²/(H+λ)]−γ"
          example="Gain이 0보다 커야 local objective에서 split cost γ를 갚고도 남는다."
          boundary="Training gain이 양수라고 unseen data에서도 이득인 것은 아니어서 min-child·depth·sampling으로 함께 제한한다."
        />
        <ExplainedFormula
          question="Child 두 항은 더하면서 parent 항과 γ는 왜 뺄까?"
          idea="Split 뒤에 얻을 수 있는 두 leaf의 최적 score에서 split 전 leaf 하나의 score를 빼야 순수한 개선분만 남는다. γ는 leaf를 하나 더 만드는 데 드는 구조 비용이다."
          formula={String.raw`\operatorname{Gain}=\frac12\left[\frac{G_L^2}{H_L+\lambda}+\frac{G_R^2}{H_R+\lambda}-\frac{(G_L+G_R)^2}{H_L+H_R+\lambda}\right]-\gamma`}
          annotatedFormula={String.raw`\begin{aligned}S_L&=\underbrace{G_L^2/(H_L+\lambda)}_{\text{left child 최적 score}}\\S_R&=\underbrace{G_R^2/(H_R+\lambda)}_{\text{right child 최적 score}}\\S_P&=\underbrace{(G_L+G_R)^2/(H_L+H_R+\lambda)}_{\text{split 전 parent score}}\\\operatorname{Gain}&=\underbrace{\tfrac12(S_L+S_R-S_P)-\gamma}_{\substack{\text{child 개선에서 parent와}\text{split cost를 제거}}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}S_L=\underbrace{G_L^2/(H_L+\lambda)}_{\text{left child 최적 score}}\\[9pt]S_R=\underbrace{G_R^2/(H_R+\lambda)}_{\text{right child 최적 score}}\\[9pt]S_P\\[8pt]=\underbrace{\begin{gathered}(G_L+G_R)^2\\[8pt]/(H_L+H_R+\lambda)\end{gathered}}_{\text{split 전 parent score}}\\[9pt]\operatorname{Gain}\\[8pt]=\underbrace{\tfrac12(S_L+S_R-S_P)-\gamma}_{\substack{\text{child 개선에서 parent와}\\[2pt]\text{split cost를 제거}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`S_L+S_R`,
              annotation: [
                "두 child가 각각 얻는 score를 더해",
                "split 뒤 총 local score 계산",
              ],
            },
            {
              expression: String.raw`S_L+S_R-S_P`,
              annotation: [
                "split 전 parent score를 빼",
                "순수 objective improvement 계산",
              ],
            },
            {
              expression: String.raw`\tfrac12(\cdot)-\gamma`,
              annotation: [
                "quadratic 계수와 구조 비용을 반영해",
                "candidate split 채택 여부 판정",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\gamma`,
              name: "Split penalty",
              description: "Leaf 수가 하나 늘 때 치르는 구조 복잡도 비용.",
            },
            {
              symbol: String.raw`G_L,H_L,G_R,H_R`,
              name: "Child statistics",
              description:
                "Candidate threshold 양쪽 row의 derivative 합.",
            },
          ]}
          assumptions={[
            "Parent G·H는 두 child의 합과 같다.",
            "Missing direction과 sampling은 builder가 따로 정하는 계약이다.",
          ]}
          interpretation="Gain≤0이면 local training objective에서도 split cost를 갚지 못하니 그 후보는 버린다."
        />
      </section>
      <section id="histogram" data-teach-level="2" className="space-y-6">
        <LessonHeader
          number="02"
          eyebrow="Threshold 후보 줄이기"
          title="Histogram builder는 raw value를 bin별 G·H 장부로 접는다"
          figure={<HistogramGainScanViz />}
        >
          고유값마다 threshold를 시험하는 대신, 가까운 값을 같은 bin에 모아 누적 통계를 prefix scan한다.
        </LessonHeader>
        <TermLesson
          name="Histogram split approximation"
          oneLine="연속 feature 값을 유한한 bin으로 묶고 bin별 derivative statistics를 누적해 threshold 수와 row scan 비용을 줄이는 builder다."
          shape="raw values → quantile bins → per-bin (Σg,Σh) → prefix gain scan"
          example="고유한 나이 10만 개를 256 bins로 줄이면 candidate와 statistics storage가 크게 줄어든다."
          boundary="Bin이 적으면 threshold 해상도가 떨어지고, builder와 determinism은 version·device마다 다를 수 있다."
        />
      </section>
      <section id="evidence" data-teach-level="3" className="space-y-6">
        <LessonHeader
          number="03"
          eyebrow="Objective와 system 경계"
          title="max_depth는 capacity, max_bin은 후보 해상도, device는 실행 경로다"
          figure={<ShortExplainer spec={XG_OPTIONS} />}
        >
          같은 숫자형 option처럼 보여도 model function, search approximation, hardware path는 섞지 않는다.
        </LessonHeader>
        <div id="paper-xgboost" className="scroll-mt-24">
          <CitationBlock
            source="XGBoost"
            citeKey={1}
            href="https://arxiv.org/abs/1603.02754"
          >
            <EvidenceGrid
              problem="Regularized tree boosting의 sparse·large-data 확장"
              contribution="Second-order objective·sparsity-aware split·weighted sketch와 system optimization"
              assumptions="논문 builder·hardware·dataset·당시 baseline"
              scope="KDD 2016의 objective와 공개 scale benchmark"
              notClaim="모든 current version·device·dataset에서 가장 빠르거나 정확함"
            />
          </CitationBlock>
        </div>
        <ConceptLadderViz note="한 상자의 내용을 이해한 뒤 다음 상자로 넘어간다."
          title="XGBoost split 장부"
          description="Leaf score를 만든 다음 parent와 child를 비교하고, histogram으로 후보를 줄인다."
          steps={[
            { label: "Derivatives", detail: "Row마다 g·h를 계산한다." },
            { label: "Leaf", detail: "G·H 합으로 constant update를 구한다." },
            { label: "Gain", detail: "Children−parent−penalty를 계산한다." },
            {
              label: "Bins",
              detail: "Threshold 후보를 histogram으로 줄인다.",
            },
          ]}
        />
      </section>
      <TabularModelFamilyMapReturn current="xgboost" />
    </article>
  );
}
