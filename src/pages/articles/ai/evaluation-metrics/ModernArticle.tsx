import ShortExplainer from "@/components/viz/ShortExplainer";
import { EV_ACTION, EV_MAP } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import { MetricContractViz } from "./viz/ModernEvaluationViz";
import ReducerVoteViz from "./viz/ReducerVoteViz";

export default function EvaluationMetricsArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          이름을 고르기 전에 내릴 결정부터
        </h2><MetricContractViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            연체 후보 한 건의 model score가 <code>0.73</code>이고, 점수가
            <code>0.70</code> 이상이면 수동 심사로 보내는 policy가 있다고 하자. False negative 비용은 20, false positive 비용은 1이며, 같은 고객의 record가 여러 개면 고객 한 명의 decision으로 먼저 묶는다.
          </p>
          <h3>답을 읽기 전에 결과부터 예상해 보자</h3>
          <ol>
            <li><code>0.73</code>이라는 prediction 자체가 최종 업무 metric일까?</li>
            <li>False negative와 false positive의 비용이 20 대 1이어도 accuracy 하나면 충분할까?</li>
            <li>같은 고객의 record 1,000개를 서로 독립인 decision 1,000건으로 세도 될까?</li>
          </ol>
          <p>
            세 답은 모두 <strong>아니요</strong>. Prediction에 policy를 적용해 action을 만들고 실제 outcome과 견준 비용을 decision unit별로 줄여야, 비로소 배포 판단에 쓸 metric이 된다.
          </p>
        </div>
        
        <ContentBoundary article="evaluation-metrics" />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <strong>평가 지표</strong>는 model을 칭찬하려고 매기는 점수가 아니다. 배포에서 내릴 decision을 작은 evaluation data로 미리 시험해 보는 측정 규칙이다. Accuracy, MAE, NDCG 가운데 어떤 이름을 고를지보다 누구에게 어떤 action을 내리고, 틀린 action이 어떤 결과를 낳는지를 먼저 정한다.
          </p>
        </div>
        <TermBreakdown
          title="평가 계약을 이루는 네 용어"
          items={[
            {
              term: "Decision unit",
              description:
                "독립적인 업무 판단이 한 번 내려지는 대상이다. 환자·query·고객·주문처럼 정의한다.",
              example:
                "환자 한 명에게 영상이 1,000장 있어도 decision unit은 환자 한 명일 수 있다.",
              boundary:
                "Dataset row 수와 decision unit 수는 다를 수 있다.",
            },
            {
              term: "Prediction",
              description:
                "Model이 내놓는 score·probability·수치·ranked list다. 아직 업무 행동은 아니다.",
              example:
                "연체 probability 0.73, 혹은 검색 결과 문서 10개의 순서 같은 것이다.",
              boundary:
                "Probability가 뜻하는 수치와 score의 정렬 능력도 구분한다.",
            },
            {
              term: "Decision policy",
              description:
                "Prediction을 threshold·top-k·예약량 같은 실제 action으로 바꾸는 규칙이다.",
              example: "p≥.70이면 review queue로, 아니면 자동 승인으로 보낸다.",
              boundary:
                "Policy parameter를 test에서 다시 고르면 test는 더 이상 최종 평가가 아니다.",
            },
            {
              term: "Error cost",
              description:
                "Action이 실제 outcome과 만날 때 생기는 금전·안전·기회·처리량 손실이다.",
              example:
                "False negative의 비용을 20, false positive의 비용을 1로 둘 수 있다.",
              boundary:
                "모르는 비용을 임의의 숫자로 채우면 metric이 business outcome을 보장해 주지 않는다.",
            },
          ]}
        />
      </section>

      <section id="action-cost" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Prediction을 action으로 바꾼 다음 결과별 비용 평균내기
        </h2><ShortExplainer spec={EV_ACTION} />
        <ExplainedFormula
          question="Offline metric은 배포에서 생길 어떤 값을 근사해야 할까?"
          idea={
            <p>
              배포 사례를 하나 뽑아 model prediction에 policy를 적용하면 action이 나온다. 이 action과 실제 outcome의 비용을 계산한 뒤 평균낸다.
            </p>
          }
          formula={String.raw`R(f,a)=\mathbb E_{Z\sim P_{\rm deploy}}[c(a(f(X)),Y,Z)]`}
          annotatedFormula={String.raw`\begin{aligned}\widehat y&=\underbrace{f(X)}_{\text{입력에서 prediction 생성}}\\u&=\underbrace{a(\widehat y)}_{\text{prediction을 action으로 변환}}\\\ell&=\underbrace{c(u,Y,Z)}_{\substack{\text{action과 실제 outcome을 비교해}\\\text{업무 비용 계산}}}\\R(f,a)&=\underbrace{\mathbb E_{Z\sim P_{\rm deploy}}[\ell]}_{\text{배포 population에서 평균 비용}}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\widehat y=\underbrace{f(X)}_{\text{입력에서 prediction 생성}}\\[9pt]u=\underbrace{a(\widehat y)}_{\substack{\text{prediction을}\\[2pt]\text{action으로 변환}}}\\[9pt]\ell=\underbrace{c(u,Y,Z)}_{\substack{\text{action과 실제}\\[2pt]\text{outcome을 비교해}\\[2pt]\text{업무 비용 계산}}}\\[9pt]R(f,a)=\underbrace{\mathbb E_{Z\sim P_{\rm deploy}}[\ell]}_{\substack{\text{배포 population에서}\\[2pt]\text{평균 비용}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`f(X)`,
              annotation: [
                "입력 X를 model에 통과시켜",
                "score·probability·수치·순서를 생성",
              ],
            },
            {
              expression: String.raw`a(\widehat y)`,
              annotation: [
                "prediction에 threshold·top-k 정책을 적용해",
                "실제 action을 결정",
              ],
            },
            {
              expression: String.raw`c(u,Y,Z)`,
              annotation: [
                "action과 outcome을 비교하고 context Z를 반영해",
                "한 decision의 비용을 계산",
              ],
            },
            {
              expression: String.raw`\mathbb E_{P_{\rm deploy}}[\ell]`,
              annotation: [
                "배포에서 만날 사례들의 비용을 평균해",
                "model과 policy의 population risk를 정의",
              ],
            },
          ]}
          terms={[
            {
              symbol: "f",
              name: "Prediction function",
              description: "입력에서 model output을 만드는 함수다.",
            },
            {
              symbol: "a",
              name: "Action policy",
              description: "Prediction을 업무 action으로 바꾸는 규칙이다.",
            },
            {
              symbol: "c",
              name: "Outcome cost",
              description: "Action·실제 outcome·context가 만든 손실이다.",
            },
            {
              symbol: String.raw`P_{\rm deploy}`,
              name: "Deployment population",
              description: "운영에서 실제로 만나게 될 사례의 분포다.",
            },
          ]}
          assumptions={[
            "Evaluation unit은 배포 decision unit과 일치한다.",
            "Cost의 방향과 상대 크기는 candidate 결과를 보기 전에 정한다.",
            "Evaluation distribution이 배포 분포와 다르면 slice를 따로 두거나 weighting을 해야 한다.",
          ]}
          interpretation="False negative 비용이 20, false positive 비용이 1이면, accuracy가 조금 높은 model보다 놓치는 positive를 줄이는 model이 expected cost는 더 낮을 수 있다."
        />
      </section>

      <section id="reducer" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          행을 바로 평균하지 않고 unit에서 slice로
        </h2><ReducerVoteViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <strong>Reducer</strong>는 여러 loss를 report 하나로 줄여 가는 순서다. 환자 A에게 영상이 100개, B와 C에게 1개씩 있을 때 행을 그냥 평균하면 A가 표를 거의 다 가져간다. 환자별 결정을 평가하려면 각 환자 안에서 먼저 줄인 다음 환자 세 명을 평균해야 한다.
          </p>
        </div>
        
        <ExplainedFormula
          question="반복 관측이 많은 unit이 전체 점수를 독차지하지 않게 하려면 어떻게 집계할까?"
          idea={
            <p>
              관측 loss를 unit별로 먼저 줄이고, slice 안에서 unit을 평균한 다음, 미리 정해 둔 slice weight로 global 값을 만든다.
            </p>
          }
          formula={String.raw`m_u=\operatorname{reduce}_{i\in I_u}\ell_i,\quad M_s=|U_s|^{-1}\sum_{u\in U_s}m_u,\quad M=\sum_s\omega_sM_s`}
          annotatedFormula={String.raw`\begin{aligned}m_u&=\underbrace{\operatorname{reduce}_{i\in I_u}\ell_i}_{\text{같은 decision unit 안의 관측을 먼저 결합}}\\M_s&=\underbrace{\frac1{|U_s|}\sum_{u\in U_s}m_u}_{\text{slice 안의 units에 한 표씩 부여}}\\M&=\underbrace{\sum_s\omega_sM_s}_{\substack{\text{사전 slice weights로 결합해}\\\text{global report 생성}}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}m_u=\underbrace{\operatorname{reduce}_{i\in I_u}\ell_i}_{\substack{\text{같은 decision unit 안의}\\[2pt]\text{관측을 먼저 결합}}}\\[9pt]M_s=\underbrace{\frac1{|U_s|}\sum_{u\in U_s}m_u}_{\substack{\text{slice 안의 units에}\\[2pt]\text{한 표씩 부여}}}\\[9pt]M=\underbrace{\sum_s\omega_sM_s}_{\substack{\text{사전 slice weights로 결합해}\\[2pt]\text{global report 생성}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\operatorname{reduce}_{i\in I_u}\ell_i`,
              annotation: [
                "같은 환자·query에 속한 losses를 묶어",
                "한 decision unit의 metric을 생성",
              ],
            },
            {
              expression: String.raw`|U_s|^{-1}\sum_um_u`,
              annotation: [
                "slice의 unit metrics를 더하고 unit 수로 나눠",
                "unit-macro slice score를 계산",
              ],
            },
            {
              expression: String.raw`\sum_s\omega_sM_s`,
              annotation: [
                "각 slice score에 목표 population weight를 곱해 더해",
                "global report를 생성",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`I_u`,
              name: "Observations in unit",
              description: "Unit u에 속한 반복 관측 index다.",
            },
            {
              symbol: String.raw`m_u`,
              name: "Unit metric",
              description: "한 decision unit 안에서 먼저 만든 값이다.",
            },
            {
              symbol: String.raw`U_s`,
              name: "Units in slice",
              description: "언어·지역·시간대 slice에 속한 units다.",
            },
            {
              symbol: String.raw`\omega_s`,
              name: "Slice weight",
              description:
                "배포 비중이나 안전 정책에 따라 미리 정한 가중치다.",
            },
          ]}
          assumptions={[
            "Unit identity와 deduplication 규칙을 고정해 둔다.",
            "Macro와 traffic-weighted 평균 가운데 어느 population이 목표인지 밝힌다.",
            "Worst-slice minimum은 global 평균과 별도의 guardrail로 남긴다.",
          ]}
          interpretation="A의 loss 100개가 모두 1이고 B와 C의 loss 한 개씩이 0이면, row 평균은 100/102≈.98인데 patient macro는 (1+0+0)/3=.33이다."
        />
      </section>

      <section id="map" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          출력 품질 재기와 출시 정책 고르기는 다른 일
        </h2><ShortExplainer spec={EV_MAP} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            회귀·분류·검색·추천 평가는 출력 형태에 맞춰 오차와 순서를 묻는다. 출시 선택은 그 측정값을 받아 여러 정책 후보 가운데 하나를 고정하고 별도 자료로 승인하는 절차라서, 네 항목을 같은 종류의 지표처럼 늘어놓지 않는다.
          </p>
        </div>
        <div id="output-evaluation" className="scroll-mt-24">
          <TermBreakdown
            title="출력별 평가"
            items={[
              {
                term: <Link to="/cs/ai/regression-metrics">회귀 평가</Link>,
                description:
                  "숫자 residual에 선형·제곱 비용을 붙이고 point와 interval을 평가한다.",
              },
              {
                term: (
                  <Link to="/cs/ai/classification-metrics">
                    분류 평가
                  </Link>
                ),
                description:
                  "Score ordering, probability의 의미, threshold action을 따로 본다.",
              },
              {
                term: <Link to="/cs/ai/ranking-metrics">검색·추천 평가</Link>,
                description:
                  "Query별 relevance·rank position·judgment coverage와 query population을 평가한다.",
              },
            ]}
          />
        </div>
        <div id="release-decision" className="mt-8 scroll-mt-24">
          <TermBreakdown
            title="출시 결정"
            items={[
              {
                term: (
                  <Link to="/cs/ai/metric-selection-protocol">
                    출시 선택
                  </Link>
                ),
                description:
                  "학습 손실, 검증 자료로 하는 정책 선택, 필수 기준, 독립 최종 자료 사이의 정보 경계를 고정한다.",
              },
            ]}
          />
        </div>
        <div
          id="standard-sklearn-metrics"
          className="not-prose mt-8 scroll-mt-24"
        >
          <CitationBlock
            type="paper"
            citeKey={1}
            source="scikit-learn — Metrics and scoring"
            href="https://scikit-learn.org/stable/modules/model_evaluation.html"
          >
            <div className="space-y-2 text-sm leading-6">
              <p>
                <strong>문제.</strong> Estimator score·metric 함수·cross-validation scorer의 방향과 parameter를 일관되게 다뤄야 한다.
              </p>
              <p>
                <strong>기여.</strong> Classification·regression·ranking metric API와 scorer의 greater-is-better convention을 문서로 정리한다.
              </p>
              <p>
                <strong>가정.</strong> 설치한 stable version과 label·sample-weight·shape semantics가 전제다.
              </p>
              <p>
                <strong>증거 범위.</strong> 공식 문서가 명시한 metric 정의와 현재 API behavior다.
              </p>
              <p>
                <strong>말하지 않는 것.</strong> Default scorer가 조직의 오류 비용·unit reducer·slice guardrail까지 저절로 정해 주지는 않는다.
              </p>
            </div>
          </CitationBlock>
        </div>
      </section>
    </div>
  );
}
