import ShortExplainer from "@/components/viz/ShortExplainer";
import { GB_COMPARISON, GB_DIRECTION } from "./viz/section-flows.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ConceptLadderViz from "@/components/viz/ConceptLadderViz";
import { EvidenceGrid, LessonHeader, TermLesson } from "../kimi-k3-shared";
import { BoostingFunctionViz } from "../gbm-viz";
import LeafStepViz from "./viz/LeafStepViz";
import ShrinkageRoundsViz from "./viz/ShrinkageRoundsViz";
import {
  TabularModelFamilyLocator,
  TabularModelFamilyMapReturn,
} from "../shared/TabularModelFamilyLocator";

export default function GradientBoostingArticle() {
  return (
    <article className="space-y-16">
      <TabularModelFamilyLocator current="boosting" />
      <section id="overview" data-teach-level="0" className="space-y-6">
        <LessonHeader
          number="00"
          eyebrow="55㎡ 집 한 채부터"
          title="새 tree가 현재 4억인 예측을 4.48억으로 고친다"
          figure={<BoostingFunctionViz />}
        >
          55㎡ 집의 목표값은 7억인데 지금 score는 4억이다. Squared loss에서 고칠 방향은 3이고, 새 tree는 이 방향을 2.4로 근사했다. Learning rate가 0.2라면 이번 round가 더하는 값은 0.48이라 새 score는 4.48이 된다.
        </LessonHeader>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="font-semibold">
            그림을 넘기기 전에 세 가지를 먼저 예측해 보자.
          </p>
          <ol>
            <li>55㎡ 집은 tree의 모든 leaf 값을 더해서 예측할까?</li>
            <li>현재 score 4와 목표 7 사이의 pseudo-residual은 3일까?</li>
            <li>새 tree 2.4를 그대로 더하면 다음 score가 6.4일까?</li>
          </ol>
          <p>
            답은 차례로 <strong>아니요, 예, 아니요</strong>. 한 sample은 leaf 하나만 고르고 새 tree에는 0.2가 곱해지므로 4+0.2×2.4=4.48이 나온다.
          </p>
        </div>
        <ContentBoundary article="gradient-boosting" />
        <TermLesson
          name="Decision tree as a piecewise-constant function"
          oneLine="Feature split로 input 공간을 겹치지 않는 terminal region들로 나눈 뒤, sample이 도착한 leaf의 상수 값을 내놓는 함수다."
          shape="x → split path → exactly one leaf Rⱼ → value wⱼ"
          example="앞에서 2.4를 낸 tree와는 별개의 예를 들면, 면적 60㎡ 이하에 3억, 초과에 6억을 출력하는 함수가 두 구간짜리 regression tree다."
          boundary="Leaf value는 probability가 아니라 additive logit일 수도 있고, missing·category를 어느 쪽으로 보내는지는 구현마다 다르다."
        />
        <LeafStepViz />
        <ExplainedFormula
          question="왜 모든 leaf 값을 더하지 않고 sample이 속한 leaf 하나만 남을까?"
          idea="Leaf region들은 input 공간을 서로 겹치지 않게 나눈다. Indicator는 x가 속한 region에서만 1이라서 output에는 정확히 상수 하나만 남는다."
          formula={String.raw`h(x)=\sum_{j=1}^{J}w_j\mathbf1[x\in R_j]`}
          annotatedFormula={String.raw`\begin{aligned}I_j(x)&=\underbrace{\mathbf1[x\in R_j]}_{\substack{\text{x가 leaf j에 있으면 1}\text{아니면 0}}}\\c_j(x)&=\underbrace{w_jI_j(x)}_{\text{선택 leaf의 값만 남김}}\\h(x)&=\underbrace{\sum_{j=1}^{J}c_j(x)}_{\substack{\text{모든 leaf 항을 더하되}\text{활성 항 하나만 output}}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}I_j(x)=\underbrace{\mathbf1[x\in R_j]}_{\substack{\text{x가 leaf j에 있으면 1}\\[2pt]\text{아니면 0}}}\\[9pt]c_j(x)=\underbrace{w_jI_j(x)}_{\text{선택 leaf의 값만 남김}}\\[9pt]h(x)=\underbrace{\sum_{j=1}^{J}c_j(x)}_{\substack{\text{모든 leaf 항을 더하되}\\[2pt]\text{활성 항 하나만 output}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\mathbf1[x\in R_j]`,
              annotation: [
                "split path로 leaf membership을 판정해",
                "활성 region만 1로 표시",
              ],
            },
            {
              expression: String.raw`w_j\mathbf1[x\in R_j]`,
              annotation: [
                "leaf 상수에 membership을 곱해",
                "선택된 leaf value만 유지",
              ],
            },
            {
              expression: String.raw`\sum_j w_j\mathbf1[x\in R_j]`,
              annotation: [
                "region별 항을 합쳐",
                "input 전체에서 정의된 tree 함수 생성",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`R_j`,
              name: "Leaf region",
              description: "Split 조건이 만든 terminal input subset.",
            },
            {
              symbol: String.raw`w_j`,
              name: "Leaf value",
              description: "Region j에 도착한 sample이 받는 상수 update.",
            },
          ]}
          assumptions={[
            "Leaf regions가 input domain을 겹치지 않게 partition한다.",
            "Regression tree의 scalar output을 다룬다.",
          ]}
          interpretation="55㎡ sample은 첫 indicator만 1이어서 3억을 받고, 75㎡ sample은 둘째 indicator만 1이어서 6억을 받는다."
        />
      </section>
      <section
        id="functional-gradient"
        data-teach-level="1"
        className="space-y-6"
      >
        <LessonHeader
          number="01"
          eyebrow="현재 함수를 고치는 방향"
          title="Gradient boosting은 parameter가 아니라 prediction function의 negative gradient를 tree로 근사한다"
          figure={<ShortExplainer spec={GB_DIRECTION} />}
        >
          Round마다 현재 score에서 loss가 가장 빨리 줄어드는 방향을 sample별로 계산한 뒤, 새 tree에게 그 target을 근사하게 한다.
        </LessonHeader>
        <TermLesson
          name="Functional gradient boosting"
          oneLine="현재 prediction score에서 loss의 negative derivative를 pseudo-target으로 만들고, weak tree를 stagewise additive function에 차례로 더해 가는 방법이다."
          shape="Fₘ₋₁ → rᵢₘ=−∂ℓ/∂F → fit hₘ → Fₘ=Fₘ₋₁+ηhₘ"
          example="Squared loss에서 y=7,F=4라면 residual은 3이고, h=2.4,η=.2일 때 새 score는 4.48이다."
          boundary="Squared loss가 아니면 residual은 y−F와 같지 않으며, tree가 gradient를 완벽히 표현한다는 보장도 없다."
        />
        <ExplainedFormula
          question="왜 loss derivative에 minus를 붙이고 새 tree에 learning rate를 곱할까?"
          idea="Gradient는 loss가 커지는 방향이니 부호를 뒤집어야 줄어드는 방향이 된다. 여기에 learning rate를 곱해 update를 줄이는 것은 tree 하나의 근사 오차가 ensemble을 크게 흔들지 않게 하기 위해서다."
          formula={String.raw`r_{im}=-\left.\frac{\partial\ell(y_i,F)}{\partial F}\right|_{F_{m-1}(x_i)},\quad F_m=F_{m-1}+\eta h_m`}
          annotatedFormula={String.raw`\begin{aligned}g_{im}&=\underbrace{\left.\frac{\partial\ell(y_i,F)}{\partial F}\right|_{F_{m-1}(x_i)}}_{\text{현재 score의 loss 증가율}}\\r_{im}&=\underbrace{-g_{im}}_{\text{부호를 뒤집어 감소 방향 생성}}\\h_m&\approx\underbrace{r_{\cdot m}}_{\text{tree가 sample별 방향을 근사}}\\F_m&=\underbrace{F_{m-1}+\eta h_m}_{\substack{\text{기존 함수에 축소한}\text{새 tree update를 더함}}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}g_{im}=\underbrace{\left.\frac{\partial\ell(y_i,F)}{\partial F}\right|_{F_{m-1}(x_i)}}_{\text{현재 score의 loss 증가율}}\\[9pt]r_{im}=\underbrace{-g_{im}}_{\substack{\text{부호를 뒤집어}\\[2pt]\text{감소 방향 생성}}}\\[9pt]h_m\approx\underbrace{r_{\cdot m}}_{\substack{\text{tree가 sample별}\\[2pt]\text{방향을 근사}}}\\[9pt]F_m=\underbrace{F_{m-1}+\eta h_m}_{\substack{\text{기존 함수에 축소한}\\[2pt]\text{새 tree update를 더함}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`-\partial\ell/\partial F`,
              annotation: [
                "loss 증가율의 부호를 뒤집어",
                "loss가 줄어드는 pseudo-target 생성",
              ],
            },
            {
              expression: String.raw`\eta h_m`,
              annotation: [
                "tree output에 step size를 곱해",
                "한 round의 update 크기 축소",
              ],
            },
            {
              expression: String.raw`F_{m-1}+\eta h_m`,
              annotation: [
                "기존 ensemble에 새 weak learner를 더해",
                "다음 prediction 함수 생성",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`r_{im}`,
              name: "Pseudo-residual",
              description:
                "Round m에서 sample i가 원하는 score의 수정 방향.",
            },
            {
              symbol: String.raw`h_m`,
              name: "Weak tree",
              description:
                "Pseudo-residual을 leaf 상수로 근사하는 새 tree.",
            },
            {
              symbol: String.raw`\eta`,
              name: "Shrinkage rate",
              description: "새 tree contribution을 줄이는 learning rate.",
            },
          ]}
          assumptions={[
            "Loss는 current score에서 미분할 수 있다.",
            "Tree는 pseudo-residual에 같은 training rows로 fit한다.",
          ]}
          interpretation="Squared loss의 residual은 y−F지만, logistic loss에서는 score link까지 넣은 derivative가 target이 된다."
        />
      </section>
      <section id="shrinkage" data-teach-level="2" className="space-y-6">
        <LessonHeader
          number="02"
          eyebrow="Step 크기와 ensemble 길이"
          title="Learning rate와 early stopping은 따로 고를 수 없는 한 쌍이다"
          figure={<ShrinkageRoundsViz />}
        >
          η가 작으면 tree 하나의 목소리가 낮아지니 보통 round가 더 필요하다. 그 조합에서 ensemble을 몇 개까지 쌓을지는 validation curve가 고른다.
        </LessonHeader>
        <TermLesson
          name="Boosting shrinkage · early stopping"
          oneLine="새 tree update의 step size와 independent validation에서 고른 best round를 함께 관리하는 ensemble-length 계약이다."
          shape="small η ↔ more candidate rounds · validation metric → best_iteration"
          example="η=.05의 update는 η=.2의 1/4이어서, 같은 방향을 따라가려면 대체로 tree가 더 많이 필요하다."
          boundary="η를 작게 잡는다고 overfit이 저절로 막히거나 solution이 늘 더 좋아지는 것은 아니며, search budget도 함께 맞춰야 한다."
        />
      </section>
      <section id="comparison" data-teach-level="3" className="space-y-6">
        <LessonHeader
          number="03"
          eyebrow="세 구현은 마지막에 비교"
          title="같은 parameter 이름보다 같은 data·search·hardware 예산을 맞춘다"
          figure={<ShortExplainer spec={GB_COMPARISON} />}
        >
          XGBoost·LightGBM·CatBoost는 tree growth와 defaults가 서로 달라, depth와 round 숫자만 같게 두면 capacity는 여전히 다르다.
        </LessonHeader>
        <TermLesson
          name="Comparable GBM experiment contract"
          oneLine="같은 split·feature artifact·metric·search budget·hardware 위에서, library마다 다른 parameter를 공통의 capacity·sampling·regularization 제약으로 맞춰 견주는 비교 원칙이다."
          shape="same data + same search budget + same system budget → quality·latency·memory"
          example="Time split, 50 trials, early-stop rule, CPU thread 수를 고정하고, 선택을 마친 뒤에 test를 한 번만 연다."
          boundary="Library default와 depth를 그대로 맞춰도 function capacity까지 공정하게 맞았다고 할 수는 없다."
        />
        <div id="paper-gradient-boosting" className="scroll-mt-24">
          <CitationBlock
            source="Greedy Function Approximation"
            citeKey={1}
            href="https://doi.org/10.1214/aos/1013203451"
          >
            <EvidenceGrid
              problem="일반 differentiable loss의 stagewise additive 방향"
              contribution="Function-space negative-gradient base-learner fitting"
              assumptions="Differentiable loss·base learner family·stagewise optimization"
              scope="논문의 algorithm formulation과 regression·classification 실험"
              notClaim="Finite ensemble의 global optimum·calibration·모든 dataset 우위"
            />
          </CitationBlock>
        </div>
        <ConceptLadderViz note="한 상자의 내용을 이해한 뒤 다음 상자로 넘어간다."
          title="Gradient boosting 조립 순서"
          description="Tree shape를 먼저 본 뒤 loss direction과 ensemble control을 붙인다."
          steps={[
            { label: "Leaf", detail: "Input을 상수 region으로 나눈다." },
            {
              label: "Direction",
              detail: "Negative loss derivative를 계산한다.",
            },
            { label: "Add", detail: "Tree가 방향을 근사해 함수에 더한다." },
            {
              label: "Select",
              detail: "Validation과 공정한 예산으로 model을 고른다.",
            },
          ]}
        />
      </section>
      <TabularModelFamilyMapReturn current="boosting" />
    </article>
  );
}
