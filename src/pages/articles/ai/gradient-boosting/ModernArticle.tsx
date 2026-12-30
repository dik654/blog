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
          eyebrow="55㎡ 집 한 채"
          title="예측값이 4억에서 4.48억으로 바뀐다"
          figure={<BoostingFunctionViz />}
        >
          실제 집값은 7억 원이고 현재 예측값은 4억 원이다. 제곱 오차를 줄이려면 차이인 3억 원을 더해야 한다. 새 트리가 이 차이를 2.4억 원으로 추정했다. 학습률을 0.2로 두면 이 중 0.48억 원만 더하므로 새 예측값은 4.48억 원이 된다.
        </LessonHeader>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="font-semibold">
            그림을 넘기기 전에 세 가지를 먼저 예측해 보자.
          </p>
          <ol>
            <li>트리 하나에서 55㎡ 집의 값을 구할 때 모든 잎의 값을 더할까?</li>
            <li>제곱 오차의 절반을 손실로 쓸 때 목표값 7과 예측값 4의 차이 3이 의사 잔차일까?</li>
            <li>이번에 2.4를 전부 더해서 예측값이 6.4가 될까?</li>
          </ol>
          <p>
            답은 차례로 <strong>아니요, 예, 아니요</strong>. 한 집은 트리의 잎 하나에 도착한다. 그 잎의 값에 학습률을 곱해 더하면 4+0.2×2.4=4.48이다.
          </p>
        </div>
        <ContentBoundary article="gradient-boosting" />
        <TermLesson
          name="구간마다 일정한 값을 내는 결정 트리"
          oneLine="입력 특성에 따라 영역을 겹치지 않게 나누고, 입력이 도착한 잎에 적힌 값을 내놓는다."
          shape="x → 분할 조건을 따라 이동 → 잎 하나의 영역 Rⱼ → 잎의 값 wⱼ"
          example="예를 들어 다른 회귀 트리가 60㎡ 이하는 3억 원, 초과는 6억 원으로 나눈다면 55㎡ 집의 예측값은 3억 원이다."
          boundary="잎에는 확률을 적을 수도 있고, 기존 로짓에 더할 값을 적을 수도 있다. 결측값과 범주형 값을 어느 쪽으로 보내는지는 구현에 따라 다르다."
        />
        <LeafStepViz />
        <ExplainedFormula
          question="모든 잎의 값을 더하는 식에서 왜 한 잎의 값만 남을까?"
          idea="트리는 입력 공간을 서로 겹치지 않는 영역으로 나눈다. 입력 x가 속한 영역에서만 지시 함수의 값이 1이 된다. 나머지 항은 모두 사라진다."
          formula={String.raw`h(x)=\sum_{j=1}^{J}w_j\mathbf1[x\in R_j]`}
          annotatedFormula={String.raw`\begin{aligned}I_j(x)&=\underbrace{\mathbf1[x\in R_j]}_{\substack{\text{x가 leaf j에 있으면 1}\text{아니면 0}}}\\c_j(x)&=\underbrace{w_jI_j(x)}_{\text{선택 leaf의 값만 남김}}\\h(x)&=\underbrace{\sum_{j=1}^{J}c_j(x)}_{\substack{\text{모든 leaf 항을 더하되}\text{활성 항 하나만 output}}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}I_j(x)=\underbrace{\mathbf1[x\in R_j]}_{\substack{\text{x가 leaf j에 있으면 1}\\[2pt]\text{아니면 0}}}\\[9pt]c_j(x)=\underbrace{w_jI_j(x)}_{\text{선택 leaf의 값만 남김}}\\[9pt]h(x)=\underbrace{\sum_{j=1}^{J}c_j(x)}_{\substack{\text{모든 leaf 항을 더하되}\\[2pt]\text{활성 항 하나만 output}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\mathbf1[x\in R_j]`,
              annotation: [
                "분할 조건에 따라",
                "입력값이 속한 영역만 1로 표시한다.",
              ],
            },
            {
              expression: String.raw`w_j\mathbf1[x\in R_j]`,
              annotation: [
                "잎의 값에 지시 함수의 값을 곱해",
                "입력이 도착한 잎의 값만 남긴다.",
              ],
            },
            {
              expression: String.raw`\sum_j w_j\mathbf1[x\in R_j]`,
              annotation: [
                "모든 영역의 항을 더해",
                "전체 입력에 대한 예측 함수를 만든다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`R_j`,
              name: "잎의 영역",
              description: "트리의 분할 조건을 따라 같은 잎에 도착하는 입력들의 집합이다.",
            },
            {
              symbol: String.raw`w_j`,
              name: "잎의 값",
              description: "영역 j에 도착한 모든 입력에 적용하는 일정한 값이다.",
            },
          ]}
          assumptions={[
            "각 입력은 정확히 한 잎의 영역에 속한다.",
            "숫자 하나를 출력하는 회귀 트리를 다룬다.",
          ]}
          interpretation="55㎡ 집은 첫 번째 지시 함수만 1을 내므로 예측값이 3억 원이다. 75㎡ 집은 두 번째 지시 함수만 1을 내므로 예측값이 6억 원이다."
        />
      </section>
      <section
        id="functional-gradient"
        data-teach-level="1"
        className="space-y-6"
      >
        <LessonHeader
          number="01"
          eyebrow="손실을 줄이는 방향"
          title="트리가 예측을 고칠 방향을 배운다"
          figure={<ShortExplainer spec={GB_DIRECTION} />}
        >
          경사 부스팅에서는 미분의 기준을 모델의 매개변수에서 각 사례의 예측값으로 바꾼다. 매 단계에서 현재 예측값을 어느 쪽으로 바꿔야 손실이 가장 빠르게 줄어드는지 구한다. 새 트리는 그 방향을 근사한다.
        </LessonHeader>
        <TermLesson
          name="함수 공간에서의 경사 부스팅"
          oneLine="손실 기울기의 부호를 바꾼 값이 의사 잔차(pseudo-residual)다. 이 값을 목표로 약한 학습기인 트리 하나를 훈련한다. 새 트리의 출력에 학습률을 곱한 뒤 기존 예측값에 더한다."
          shape="Fₘ₋₁ → rᵢₘ=−∂ℓ/∂F → fit hₘ → Fₘ=Fₘ₋₁+ηhₘ"
          example="제곱 오차의 절반을 손실로 쓰면 y=7,F=4일 때 잔차는 3이다. h=2.4,η=.2일 때 새 예측값은 4.48이다."
          boundary="다른 손실을 쓰면 의사 잔차가 y−F와 다를 수 있다. 잎마다 일정한 값을 내는 트리로 모든 사례의 기울기를 정확히 나타낼 수 있다는 보장도 없다."
        />
        <ExplainedFormula
          question="왜 기울기의 부호를 바꾸고 트리의 값에 학습률을 곱할까?"
          idea="기울기는 손실이 커지는 쪽을 가리킨다. 부호를 바꾸면 손실이 줄어드는 쪽을 가리킨다. 트리 하나가 잘못 추정한 값이 전체 예측을 크게 바꾸지 않도록 새 트리의 출력에 학습률을 곱해 일부만 더한다."
          formula={String.raw`r_{im}=-\left.\frac{\partial\ell(y_i,F)}{\partial F}\right|_{F_{m-1}(x_i)},\quad F_m=F_{m-1}+\eta h_m`}
          annotatedFormula={String.raw`\begin{aligned}g_{im}&=\underbrace{\left.\frac{\partial\ell(y_i,F)}{\partial F}\right|_{F_{m-1}(x_i)}}_{\text{현재 score의 loss 증가율}}\\r_{im}&=\underbrace{-g_{im}}_{\text{부호를 뒤집어 감소 방향 생성}}\\h_m&\approx\underbrace{r_{\cdot m}}_{\text{tree가 sample별 방향을 근사}}\\F_m&=\underbrace{F_{m-1}+\eta h_m}_{\substack{\text{기존 함수에 축소한}\text{새 tree update를 더함}}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}g_{im}=\underbrace{\left.\frac{\partial\ell(y_i,F)}{\partial F}\right|_{F_{m-1}(x_i)}}_{\text{현재 score의 loss 증가율}}\\[9pt]r_{im}=\underbrace{-g_{im}}_{\substack{\text{부호를 뒤집어}\\[2pt]\text{감소 방향 생성}}}\\[9pt]h_m\approx\underbrace{r_{\cdot m}}_{\substack{\text{tree가 sample별}\\[2pt]\text{방향을 근사}}}\\[9pt]F_m=\underbrace{F_{m-1}+\eta h_m}_{\substack{\text{기존 함수에 축소한}\\[2pt]\text{새 tree update를 더함}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`-\partial\ell/\partial F`,
              annotation: [
                "손실 기울기의 부호를 바꿔",
                "새 트리가 배울 목표값을 구한다.",
              ],
            },
            {
              expression: String.raw`\eta h_m`,
              annotation: [
                "트리의 출력에 학습률을 곱해",
                "한 번에 더할 값을 줄인다.",
              ],
            },
            {
              expression: String.raw`F_{m-1}+\eta h_m`,
              annotation: [
                "새 트리의 출력에 학습률을 곱해",
                "기존 예측 함수에 더한다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`r_{im}`,
              name: "의사 잔차",
              description:
                "학습 단계 m에서 사례 i의 예측값을 어느 쪽으로 얼마나 고칠지 나타낸다.",
            },
            {
              symbol: String.raw`h_m`,
              name: "약한 학습기",
              description:
                "각 잎에 일정한 값을 두어 의사 잔차를 근사하는 새 트리다.",
            },
            {
              symbol: String.raw`\eta`,
              name: "학습률",
              description: "새 트리가 낸 값 중 얼마를 기존 예측값에 더할지 정한다.",
            },
          ]}
          assumptions={[
            "현재 예측값에서 손실 함수를 미분할 수 있다.",
            "각 학습 행에서 구한 의사 잔차를 그 행의 목표값으로 삼아 새 트리를 훈련한다.",
          ]}
          interpretation="제곱 오차의 절반을 손실로 쓰면 의사 잔차는 y−F다. 로지스틱 손실에서는 예측 점수를 확률로 바꾸는 함수까지 고려해 미분한 뒤 부호를 바꾼다."
        />
      </section>
      <section id="shrinkage" data-teach-level="2" className="space-y-6">
        <LessonHeader
          number="02"
          eyebrow="학습률과 조기 종료"
          title="학습률과 트리 수를 함께 정한다"
          figure={<ShrinkageRoundsViz />}
        >
          학습률 η가 작으면 트리 하나를 더할 때 예측값이 조금만 달라진다. 그래서 대개 트리가 더 필요하다. 트리를 더할 때마다 검증 성능이 어떻게 달라지는지 보고 멈출 때를 정한다.
        </LessonHeader>
        <TermLesson
          name="부스팅의 축소와 조기 종료"
          oneLine="새 트리가 낸 값의 일부만 더하는 방법을 축소(shrinkage)라고 한다. 학습 자료와 별도로 둔 검증 자료에서 성능이 가장 좋은 단계를 찾는다. 검증 성능이 더 나아지지 않을 때 학습을 멈추는 방법이 조기 종료(early stopping)다."
          shape="작은 η ↔ 더 많은 반복을 시도 · 검증 지표 → best_iteration"
          example="같은 트리가 낸 값에 η=.05를 곱하면 η=.2일 때의 1/4만 더한다. 비슷한 만큼 예측값을 고치려면 대개 트리를 더 많이 써야 한다."
          boundary="학습률 η를 낮춘다고 과적합을 막거나 성능을 높인다는 보장은 없다. 비교할 때는 설정 탐색에 쓸 예산도 맞춘다."
        />
      </section>
      <section id="comparison" data-teach-level="3" className="space-y-6">
        <LessonHeader
          number="03"
          eyebrow="세 구현을 비교하는 조건"
          title="같은 데이터와 예산으로 비교한다"
          figure={<ShortExplainer spec={GB_COMPARISON} />}
        >
          XGBoost·LightGBM·CatBoost는 트리를 키우는 방식과 기본 설정이 다르다. 트리 깊이와 반복 횟수를 같게 맞춰도 각 모델이 표현하는 함수의 범위는 다르다.
        </LessonHeader>
        <TermLesson
          name="경사 부스팅 모델(GBM)의 비교 기준"
          oneLine="데이터를 같은 기준으로 나누고 같은 특성 파일과 평가 지표를 쓴다. 설정 탐색과 장비에 쓸 예산도 맞춘다. 구현마다 매개변수가 달라도 모델의 표현력, 표본 추출 방식, 규제 강도에는 공통 기준을 적용한다."
          shape="같은 데이터 + 같은 탐색 예산 + 같은 장비 예산 → 예측 성능·지연 시간·메모리 사용량"
          example="데이터를 시간순으로 나누고 각 구현에서 설정을 50회씩 시험한다. 조기 종료 기준과 CPU 스레드 수를 같게 둔다. 모델을 고른 뒤 따로 남겨 둔 자료로 최종 성능을 한 번만 잰다."
          boundary="각 라이브러리의 기본 설정과 트리 깊이를 맞춰도 모델의 표현력까지 같아진다고 볼 수 없다."
        />
        <div id="paper-gradient-boosting" className="scroll-mt-24">
          <CitationBlock
            source="Greedy Function Approximation"
            citeKey={1}
            href="https://doi.org/10.1214/aos/1013203451"
          >
            <EvidenceGrid
              problem="미분 가능한 손실을 줄이려면 단계마다 기존 함수에 어떤 함수를 더해야 할까?"
              contribution="함수 공간에서 손실 기울기의 부호를 바꾸고, 그 값을 기본 학습기가 근사하도록 훈련한다."
              assumptions="미분 가능한 손실 함수와 사용할 기본 학습기의 종류를 정하고 단계마다 최적화한다."
              scope="논문에서 제시한 알고리즘과 회귀·분류 실험에 근거한다."
              notClaim="학습기를 유한한 횟수만큼 더해서 전역 최적해를 찾거나 예측 확률을 정확히 보정한다는 보장은 없다. 모든 데이터에서 앞선다는 결론도 낼 수 없다."
            />
          </CitationBlock>
        </div>
        <ConceptLadderViz note="한 상자의 내용을 이해한 뒤 다음 상자로 넘어간다."
          title="경사 부스팅으로 예측을 고치는 순서"
          description="잎에서 값을 읽고 손실을 줄이는 방향을 구한다. 트리를 몇 개까지 더할지는 검증 결과로 정한다."
          steps={[
            { label: "잎", detail: "같은 잎에 도착한 입력에는 같은 값을 준다." },
            {
              label: "방향",
              detail: "예측값을 기준으로 손실을 미분한 뒤 부호를 바꾼다.",
            },
            { label: "더하기", detail: "새 트리가 근사한 값에 학습률을 곱해 기존 예측값에 더한다." },
            {
              label: "선택",
              detail: "같은 예산으로 설정을 탐색한 뒤 검증 성능에 따라 모델을 고른다.",
            },
          ]}
        />
      </section>
      <TabularModelFamilyMapReturn current="boosting" />
    </article>
  );
}
