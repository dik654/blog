import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import { TabularSynthesisViz } from "../data-augmentation/viz/ModernAugmentationViz";
import ConstraintScopeViz from "./viz/ConstraintScopeViz";
import SplitLocalInterpolationViz from "./viz/SplitLocalInterpolationViz";
import {
  DataAugmentationPracticeLocator,
  DataAugmentationPracticeMapReturn,
} from "../shared/DataAugmentationPracticeLocator";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TAB_AUDIT } from "./viz/section-flows.shorts";

export default function TabularDataSynthesisArticle() {
  return (
    <div className="space-y-16">
      <DataAugmentationPracticeLocator current="tabular" />
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">값이 정상인 모음과 가능한 row의 차이</h2>
        <TabularSynthesisViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">나이와 금액이 각각 정상 범위여도, 계약 종료일이 시작일보다 빠르거나 부분합이 총액과 다르면 현실에 있을 수 없는 row다. Tabular synthesis는 column histogram만이 아니라 <strong>row 관계·entity 상태·시간 순서</strong>까지 함께 지켜야 한다.</p>
        </div>
        <p className="font-semibold">새로 만든 행이 학습에 쓸 만한지 세 가지 질문으로 확인해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>column마다 범위가 정상이어도 종료일이 시작일보다 빠르면 row를 거부해야 할까?</li>
          <li>Neighbor를 split 전에 찾으면 validation geometry가 training data에 들어갈 수 있을까?</li>
          <li>실제 row와 거의 같은 synthetic row가 많으면 membership·duplicate privacy 위험이 커질 수 있을까?</li>
        </ol>
        <p>답은 <strong>예, 예, 예</strong>다. Split-local fitting, 실행 가능한 제약, utility와 privacy 검사를 같은 release gate로 묶는다.</p>
        <ContentBoundary article="tabular-data-synthesis" />
        <TermBreakdown
          title="Synthetic row가 통과할 네 경계"
          items={[
            {
              term: "Schema",
              description:
                "Column의 type·unit·range·category vocabulary를 고정한다.",
            },
            {
              term: "Constraint ledger",
              description:
                "여러 column과 row를 묶는 식·순서·entity 규칙을 실행 가능한 목록으로 둔다.",
              example: "start_date≤end_date, subtotal sum=total.",
            },
            {
              term: "Split-local synthesis",
              description:
                "Neighbor·generator·statistics는 split한 뒤 training fold에만 fit한다.",
            },
            {
              term: "Utility–privacy audit",
              description:
                "Downstream usefulness와 duplicate·membership leakage를 같은 release 표에서 평가한다.",
            },
          ]}
        />
      </section>

      <section id="constraints" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">Invalid row를 눈으로 찾는 대신 실행 규칙으로, constraint ledger</h2>
        <ConstraintScopeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>rule마다 식, 적용 entity, 허용 오차, failure action을 둔다. range rule은 column 하나를, relational rule은 여러 column을, temporal rule은 같은 entity의 row sequence를 본다. generator score가 아무리 높아도 hard constraint를 어긴 row는 training input으로 release하지 않는다.</p>
        </div>
      </section>

      <section id="split-local" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">Split이 먼저, fit과 sample은 training fold의 정보만으로</h2>
        <SplitLocalInterpolationViz />
        <ExplainedFormula
          question="SMOTE형 interpolation을 하더라도 왜 neighbor와 λ가 training fold 안에 갇혀야 할까?"
          idea={
            <p>같은 training index set 안에서 anchor와 neighbor를 고르고 그 사이를 보간한다. 그다음 constraint indicator가 1인 row만 후보로 남긴다.</p>
          }
          formula={String.raw`i,j\in I_{\rm train},\quad \tilde x=x_i+\lambda(x_j-x_i),\quad a(\tilde x)=\prod_{r=1}^{R}\mathbf1[c_r(\tilde x)=1]`}
          annotatedFormula={String.raw`\begin{aligned}i,j&\in\underbrace{I_{\rm train}}_{\text{training fold source만 선택}}\\d&=\underbrace{x_j-x_i}_{\text{neighbor 방향 계산}}\\\widetilde x&=\underbrace{x_i+\lambda d}_{\text{anchor에서 }\lambda\text{ 만큼 이동}}\\a(\widetilde x)&=\underbrace{\prod_{r=1}^{R}\mathbf1[c_r(\widetilde x)=1]}_{\text{모든 constraint pass 시 승인}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`i,j\in I_{\rm train}`,
              annotation: [
                "source와 neighbor를 train set으로 제한해",
                "validation 위치 정보 유입을 차단",
              ],
            },
            {
              expression: String.raw`x_j-x_i`,
              annotation: [
                "neighbor와 anchor의 차이를 구해",
                "interpolation 방향 생성",
              ],
            },
            {
              expression: String.raw`x_i+\lambda d`,
              annotation: [
                "anchor에서 방향의 lambda 비율만큼 이동해",
                "synthetic candidate row 생성",
              ],
            },
            {
              expression: String.raw`\prod_r\mathbf1[c_r=1]`,
              annotation: [
                "각 constraint pass 값을 곱해",
                "하나라도 실패하면 최종 admission을 0으로 설정",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`I_{\rm train}`,
              name: "Training index set",
              description:
                "Split이 끝난 뒤 model fitting에 쓰도록 허용된 row ID 집합이다.",
            },
            {
              symbol: String.raw`\lambda`,
              name: "Interpolation position",
              description:
                "anchor와 neighbor 사이 어디에 놓을지를 0과 1 사이 값으로 정한다.",
            },
            {
              symbol: String.raw`c_r`,
              name: "Constraint rule",
              description:
                "Range·relation·entity·time 조건 가운데 r번째 검사다.",
            },
            {
              symbol: String.raw`a(\widetilde x)`,
              name: "Admission result",
              description:
                "모든 hard constraint를 통과할 때 1이 되는 release 판정이다.",
            },
          ]}
          assumptions={[
            "두 source row는 같은 semantic feature space에 있다.",
            "Categorical·date·ID column은 단순 Euclidean 보간의 대상으로 두지 않는다.",
            "Constraint ledger와 split digest는 versioned artifact다.",
          ]}
          interpretation="column마다 범위를 통과해도 relational constraint가 실패하면 row를 거부한다. Split 전에 neighbor를 찾으면 validation geometry가 training data로 새어 나간다."
        />
      </section>

      <section id="audit" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">유용하다고 곧 안전하지는 않은 synthetic data</h2>
        <ShortExplainer spec={TAB_AUDIT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>평가는 schema pass rate, relational pass rate, subgroup distribution, downstream metric만 보지 않는다. nearest-real distance, exact duplicate, rare-category memorization, membership attack slice도 따로 떼어 본다.</p><p>Utility가 높다는 이유로 privacy failure를 평균에 묻어 버리지 않는다.</p>
          <p>SMOTE는 minority neighbor 사이를 보간하는 한 가지 방법이다. Class imbalance에서 resampling과 threshold를 평가하는 일은 따로 다룰 문제지만, 어떤 generator를 쓰든 split-local fit과 row admission을 거쳐야 한다는 경계는 똑같다.</p>
        </div>
        <div id="paper-smote" className="not-prose mt-8 scroll-mt-24">
          <CitationBlock
            type="paper"
            citeKey={1}
            source="Chawla et al. — SMOTE"
            href="https://www.jair.org/index.php/jair/article/view/10302"
          >Minority example과 그 이웃 사이를 보간하는 oversampling 방법이다. Mixed feature·temporal constraint·privacy까지 저절로 해결한다는 뜻은 아니다.</CitationBlock>
        </div>
        <div id="paper-ctgan" className="not-prose mt-5 scroll-mt-24">
          <CitationBlock
            type="paper"
            citeKey={2}
            source="Xu et al. — Modeling Tabular data using Conditional GAN"
            href="https://arxiv.org/abs/1907.00503"
          >연속형과 이산형이 섞인 tabular distribution을 conditional generation으로 다룬다. 논문 benchmark의 utility가 지금 schema의 business constraint나 privacy를 보장하지는 않는다.</CitationBlock>
        </div>
      </section>
      <DataAugmentationPracticeMapReturn current="tabular" />
    </div>
  );
}
