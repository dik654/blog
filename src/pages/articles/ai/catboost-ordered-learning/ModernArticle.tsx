import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ConceptLadderViz from "@/components/viz/ConceptLadderViz";
import { EvidenceGrid, LessonHeader, TermLesson } from "../kimi-k3-shared";
import { CatBoostOrderingViz } from "../gbm-viz";
import {
  TabularModelFamilyLocator,
  TabularModelFamilyMapReturn,
} from "../shared/TabularModelFamilyLocator";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CBO_PREFIX } from "./viz/section-flows.shorts";
import LeakagePathsViz from "./viz/LeakagePathsViz";
import ObliviousTreeViz from "./viz/ObliviousTreeViz";
export default function CatBoostOrderedLearningArticle() {
  return (
    <article className="space-y-16">
      <TabularModelFamilyLocator current="catboost" />
      <section id="overview" data-teach-level="0" className="scroll-mt-20 space-y-6">
        <LessonHeader
          number="00"
          eyebrow="예측에 섞이는 정답"
          title="A와 C로 학습해 B를 예측한다"
          figure={<CatBoostOrderingViz />}
        >
          순서 부스팅(ordered boosting)은 학습할 행의 순서를 먼저 정한다.
          각 행을 예측할 때는 그 앞에 놓인 행만 학습한 모델(prefix model)을 쓴다.
        </LessonHeader>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            네 행을 <code>A, C, B, D</code> 순서로 놓는다. B의 정답은 1이다.
            네 행을 모두 학습한 모델에는 B의 정답이 이미 반영돼 있다.
            이 모델로 B를 예측하면 오차가 실제보다 작아 보일 수 있다.
          </p>
          <p>
            학습에 쓴 행과 처음 보는 행에서 예측값의 분포가 달라질 수 있다.
            이를 예측 분포의 변화(prediction shift)라고 한다.
          </p>
          <p>
            순서 부스팅으로 B를 예측해 보자. A와 C로만 모델을 학습한다.
            이 모델에 B의 입력값을 넣어 예측값을 얻는다.
            이제 B의 정답 1을 써서 손실의 기울기를 구한다.
            이 기울기의 부호를 바꾼 값이 의사 잔차(pseudo-residual)다.
          </p>
          <p>다음 세 질문에 답해 보자.</p>
          <ol>
            <li>B의 정답은 B를 예측할 모델을 학습할 때 쓸까, 손실 기울기를 구할 때 쓸까?</li>
            <li>범주 통계에서 B의 정답을 빼면 순서 부스팅도 끝날까?</li>
            <li>행의 순서를 정하면 외부 검증이나 시간에 따른 자료 분할도 대신할 수 있을까?</li>
          </ol>
        </div>
        <TermLesson
          name="CatBoost의 순서 부스팅"
          oneLine="현재 행을 학습하기 전에 그 행의 예측값을 구한다. 이 값으로 손실 기울기를 계산해 학습 자료와 새 자료 사이의 예측 분포 차이를 줄인다."
          shape="순서 π · 앞선 행 π₁…πₜ₋₁ → F^{<t}(xπₜ) → 행 πₜ의 손실 기울기"
          example="순서가 A, C, B, D일 때 B를 예측할 모델은 A와 C로만 학습한다. B와 D는 학습에서 뺀다."
          boundary="외부 검증과 시간별·집단별 자료 분할은 따로 한다. 범주 통계와 손실 기울기도 따로 계산한다."
        />
      </section>
      <section id="prefix-gradient" data-teach-level="1" className="space-y-6">
        <LessonHeader
          number="01"
          eyebrow="손실의 기울기"
          title="예측값에서 손실 기울기를 구한다"
          figure={<div className="not-prose my-8"><ShortExplainer spec={CBO_PREFIX} /></div>}
        >
          앞선 행만 학습한 모델로 B를 예측한다. B의 정답은 1로 고정한다.
          예측값에 따라 손실이 얼마나 빠르게 늘거나 줄어드는지 나타내는 값이 기울기다.
        </LessonHeader>
        <ExplainedFormula
          question="행 πₜ의 손실 기울기를 왜 앞선 행만 학습한 모델 F^{<t}에서 구할까?"
          idea="모든 행으로 학습한 모델 F에는 현재 행의 정답도 반영돼 있다. 오차가 작아 보일 수 있는 이유다. 앞선 행만 학습하면 이런 영향을 피할 수 있다."
          formula={String.raw`r_{\pi_t}=-\left.\frac{\partial\ell(y_{\pi_t},F(x_{\pi_t}))}{\partial F}\right|_{F=F^{(<t)}}`}
          annotatedFormula={String.raw`\begin{aligned}D_{<t}&=\underbrace{\{\pi_s:s<t\}}_{\text{현재 row 앞의 prefix}}\\F^{(<t)}&=\underbrace{\operatorname{fit}(D_{<t})}_{\text{현재 row 없이 model fit}}\\p_{\pi_t}&=\underbrace{F^{(<t)}(x_{\pi_t})}_{\text{prefix model의 현재 row prediction}}\\g_{\pi_t}&=\underbrace{\frac{\partial\ell(y_{\pi_t},p_{\pi_t})}{\partial p_{\pi_t}}}_{\text{그 prediction에서 loss slope 계산}}\\r_{\pi_t}&=\underbrace{-g_{\pi_t}}_{\text{loss 감소 방향으로 반전}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}D_{<t}=\underbrace{\{\pi_s:s<t\}}_{\text{현재 row 앞의 prefix}}\\[9pt]F^{(<t)}=\underbrace{\operatorname{fit}(D_{<t})}_{\text{현재 row 없이 model fit}}\\[9pt]p_{\pi_t}=\underbrace{F^{(<t)}(x_{\pi_t})}_{\substack{\text{prefix model의}\\[2pt]\text{현재 row prediction}}}\\[9pt]g_{\pi_t}=\underbrace{\frac{\partial\ell(y_{\pi_t},p_{\pi_t})}{\partial p_{\pi_t}}}_{\substack{\text{그 prediction에서}\\[2pt]\text{loss slope 계산}}}\\[9pt]r_{\pi_t}=\underbrace{-g_{\pi_t}}_{\text{loss 감소 방향으로 반전}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\{\pi_1,\ldots,\pi_{t-1}\}`,
              annotation: [
                "정해 둔 순서에서 t번째 행 앞까지만 고른다.",
                "현재 행과 그 뒤의 행은 뺀다.",
              ],
            },
            {
              expression: String.raw`\operatorname{fit}(D_{<t})`,
              annotation: [
                "앞에서 고른 행으로만 모델을 학습한다.",
                "이 모델에 현재 행의 입력값을 넣어 예측한다.",
              ],
            },
            {
              expression: String.raw`-\partial\ell/\partial F`,
              annotation: [
                "현재 행의 정답을 써서 예측값에서 손실의 기울기를 구한다.",
                "기울기의 부호를 바꾸면 의사 잔차가 된다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\pi_t`,
              name: "현재 행",
              description:
                "정해 둔 순서에서 t번째에 놓인 행이다. 이 행의 손실 기울기를 구한다.",
            },
            {
              symbol: String.raw`F^{(<t)}`,
              name: "앞선 행만 학습한 모델",
              description:
                "순서에서 현재 행 앞에 놓인 행만 학습한 예측 함수다.",
            },
            {
              symbol: String.raw`p_{\pi_t}`,
              name: "현재 행의 예측값",
              description:
                "현재 행의 정답을 학습하기 전에 그 행의 입력값으로 얻은 예측값이다.",
            },
          ]}
          assumptions={[
            "행의 순서와 각 위치에서 쓴 모델을 버전별로 기록한다.",
            "외부 검증 자료를 따로 둔다. 시간에 따라 자료를 나누는 기준도 지킨다.",
          ]}
          interpretation="A, C, B, D에서 B 앞에는 A와 C가 있다. 두 행으로 모델을 학습하고 B를 예측한다. B의 정답 y는 그 예측값에서 손실 기울기를 구할 때 쓴다."
        />
      </section>
      <section id="symmetric-tree" data-teach-level="2" className="space-y-6">
        <LessonHeader
          number="02"
          eyebrow="대칭 트리"
          title="깊이가 같으면 같은 질문을 한다"
          figure={<ObliviousTreeViz />}
        >
          순서 부스팅은 어느 행으로 모델을 학습해 예측할지 정한다.
          대칭 트리는 같은 깊이의 노드에 하나의 분할 규칙을 적용한다.
        </LessonHeader>
        <TermLesson
          name="대칭 결정 트리(oblivious tree, symmetric tree)"
          oneLine="깊이가 같은 노드는 모두 같은 특성과 기준값을 쓴다. 처음부터 잎까지 답을 차례로 적으면 경로를 비트로 나타낼 수 있다."
          shape="깊이 d의 대칭 트리 → 깊이마다 질문 하나 → 잎 2^d개"
          example="나이는 age, 소득은 income으로 쓴다. 깊이 0의 질문은 age<30이다. 깊이 1의 두 노드에서는 모두 income<5천을 묻는다."
          boundary="예측 절차가 규칙적이고 모델이 지나치게 복잡해지는 것을 막을 수 있다. 같은 자원으로 비대칭 관계까지 가장 잘 표현한다고 볼 수는 없다."
        />
      </section>
      <section id="evidence" data-teach-level="3" className="space-y-6">
        <LessonHeader
          number="03"
          eyebrow="정답이 섞이는 두 경로"
          title="범주 통계와 예측값을 따로 살핀다"
          figure={<LeakagePathsViz />}
        >
          <p>
            순서에 따른 범주 통계(ordered target statistic)는 범주를 숫자로 바꾼다.
            B보다 앞선 A와 C 중에서 B와 범주가 같은 행만 고른다.
            그 행들의 정답으로 B의 범주를 나타낼 숫자를 구한다.
          </p>
          <p className="mt-3">
            순서 부스팅에서는 A와 C를 모두 학습한 모델로 B를 예측한다.
            이 예측값으로 B의 손실 기울기를 구한다.
          </p>
          <p className="mt-3">
            범주 통계에서 B의 정답을 빼도 모델이 이미 B를 학습했다면
            그 정답이 예측값에 섞일 수 있다. 두 계산을 따로 검사하는 이유다.
          </p>
        </LessonHeader>
        <div id="paper-catboost" className="scroll-mt-24">
          <CitationBlock
            source="CatBoost"
            citeKey={1}
            href="https://proceedings.neurips.cc/paper/2018/hash/14491b756b3a51daac41c24863285549-Abstract.html"
          >
            <EvidenceGrid
              problem="현재 행의 정답이 범주 통계나 부스팅의 예측값에 섞이면 예측 분포가 어떻게 달라질까?"
              contribution="행 순서를 이용한 범주 통계와 순서 부스팅을 제안하고 대칭 트리를 구현했다."
              assumptions="논문에서 정한 행 순서, 자료, 구현 방식과 비교 기준을 따른다."
              scope="NeurIPS 2018 논문의 분석과 논문에 공개된 예측 품질·실행 시간 비교가 근거다."
              notClaim="범주형 자료나 시간 분할 방식을 바꿔도 항상 더 낫다고 볼 수는 없다. 현재 버전도 따로 비교해야 한다."
            />
          </CitationBlock>
        </div>
        <ConceptLadderViz
          title="B를 예측하고 다음 트리를 학습하는 순서"
          description="B의 정답이 범주 통계나 예측값에 미리 섞이지 않았는지 각각 확인한다."
          note="대칭 트리를 쓸지는 행의 순서와 따로 정한다."
          steps={[
            { label: "행 순서", detail: "A, C, B, D로 정한다." },
            { label: "예측", detail: "A와 C로만 학습한 모델로 B를 예측한다." },
            {
              label: "의사 잔차",
              detail: "정답 1로 손실 기울기를 구하고 부호를 바꾼다.",
            },
            {
              label: "대칭 트리",
              detail: "같은 깊이에서는 같은 질문으로 자료를 나눈다.",
            },
          ]}
        />
        <ContentBoundary article="catboost-ordered-learning" />
      </section>
      <TabularModelFamilyMapReturn current="catboost" />
    </article>
  );
}
