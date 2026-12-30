import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ExplainedFormula from "@/components/ui/explained-formula";
import OverviewViz from "./viz/OverviewViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20" data-teach-level="1">
      <h2 className="mb-6 text-2xl font-bold">
        시계열 feature는 “현재 row에서 알 수 있던 과거”를 고정하는 일이다
      </h2>

      <div className="not-prose my-8">
        <OverviewViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="text-lg leading-8">
          8월 1일 자정에 매장 A의 다음 7일 매출을 예측한다고 해 보자. 이때 row
          하나는 날짜 하나가 아니라{" "}
          <em>매장 A, cutoff 8월 1일, horizon 7일</em>이라는 질문이다. Lag와
          rolling statistic은 이 질문보다 먼저 이용할 수 있었던 event history를
          고정 길이의 표로 요약한다.
        </p>
        <p>
          여기에는 서로 다른 네 시간이 있다. 현상이 일어난 시점이 event time,
          시스템이 값을 알게 된 시점이 available time, model이 결정을 내리는
          시점이 cutoff다. 마지막으로 label horizon은 정답을 측정할 미래
          구간이다. Calendar상 과거라도 available time이 cutoff보다 늦으면
          feature로 쓰지 못한다.
        </p>
        <p>
          <Link to="/cs/ai/feature-engineering#aggregation">
            point-in-time aggregation과 feature availability
          </Link>
          ,{" "}
          <Link to="/cs/ai/math-complex-numbers-oscillations">
            radian·sin·cos의 수학
          </Link>
          은 앞선 글의 것을 그대로 가져다 쓴다. 여기서 새로 다루는 것은 lag와
          window의 인덱스 의미, rolling-origin 평가, cyclic basis가 forecasting
          row에 연결되는 방법까지다.
        </p>
      </div>

      <ContentBoundary article="time-features" />

      <ExplainedFormula
        question="Forecasting용 table의 한 row는 어떤 질문을 하나의 target으로 고정할까?"
        idea={
          <>
            Entity i에서 forecast origin c까지 알 수 있는 history로, c 뒤의
            horizon h 동안 정의된 target을 예측한다. 그래서 input과 label 양쪽에
            시간 경계가 들어간다.
          </>
        }
        formula={String.raw`\hat y_{i,c,h}=f_{\theta}\!\left(\Phi\!\left(\{r: r.\mathrm{entity}=i,\ r.\mathrm{available\_time}\le c\}\right),\,h\right)`}
        annotatedFormula={String.raw`\begin{gathered}\underbrace{\hat y_{i,c,h}}_{\text{entity·cutoff·horizon 질문}}=f_{\theta}\!\Bigl(\underbrace{\Phi}_{\text{lag·window 변환}}\!\bigl(\\[8pt]\underbrace{\{r: r.\mathrm{entity}=i,\ r.\mathrm{available\_time}\le c\}}_{\text{c까지 도착한 기록}}\bigr),\,\underbrace{h}_{\text{예측할 미래 구간}}\Bigr)\end{gathered}`} mobileFormula={String.raw`\begin{gathered}\underbrace{\hat y_{i,c,h}}_{\text{entity·cutoff·horizon 질문}}\\[8pt]=f_{\theta}\!\Bigl(\underbrace{\Phi}_{\text{lag·window 변환}}\!\bigl(\\[8pt]\underbrace{\begin{gathered}\{r: r.\mathrm{entity}=i,\\[8pt]r.\mathrm{available\_time}\le c\}\end{gathered}}_{\text{c까지 도착한 기록}}\\[8pt]\bigr),\,\underbrace{h}_{\text{예측할 미래 구간}}\Bigr)\end{gathered}`}
        operations={[
          {
            expression: String.raw`\hat y_{i,c,h}`,
            annotation: [
              "한 row = 매장 A, cutoff 8월 1일,",
              "horizon 7일이라는 하나의 질문",
              "label은 cutoff 뒤 7일 매출이다",
            ],
          },
          {
            expression: String.raw`\Phi`,
            annotation: [
              "고른 과거 기록을 lag·window·calendar",
              "좌표로 바꾸는 feature map",
            ],
          },
          {
            expression: String.raw`\begin{gathered}\{r: r.\mathrm{entity}=i,\\[8pt]r.\mathrm{available\_time}\le c\}\end{gathered}`,
            annotation: [
              "매장 A의 기록 중 8월 1일 자정까지",
              "실제로 도착한 것만 고른다",
              "다른 매장 history는 섞지 않는다",
            ],
          },
          {
            expression: String.raw`,\,h`,
            annotation: [
              "같은 history라도 7일 뒤와 1일 뒤는",
              "다른 target이라 horizon h도 질문에 넣는다",
            ],
          },
        ]}
        terms={[
          {
            symbol: "i",
            name: "entity",
            description:
              "서로 history가 섞이면 안 되는 매장·사용자·센서 같은 예측 단위다.",
          },
          {
            symbol: "c",
            name: "cutoff · forecast origin",
            description: "Prediction을 실제로 만들어야 하는 기준 시점이다.",
          },
          {
            symbol: "h",
            name: "forecast horizon",
            description:
              "Cutoff 뒤 얼마 동안 또는 몇 step 뒤의 target을 맞힐지 정한다.",
          },
          {
            symbol: "Φ",
            name: "time-feature map",
            description:
              "유효한 과거 record를 lag·window·calendar coordinates로 바꾼다.",
          },
        ]}
        assumptions={[
          "Entity key·timezone·event/available timestamp의 clock 기준이 고정돼 있다.",
          "Target interval은 input history와 겹치지 않도록 문제마다 적어 둔다.",
          "Training과 serving은 같은 cutoff rule과 late-arrival policy를 쓴다.",
          "Feature Φ는 cutoff c까지의 history만 요약하고 h에 의존하지 않는다. Horizon마다 model을 따로 두는 direct 방식이면 h를 입력 대신 f의 첨자로 읽는다.",
        ]}
        interpretation="좋은 시계열 feature는 미래를 잘 요약한 값이 아니라 prediction 당시 재현할 수 있는 과거를 잘 요약한 값이다."
      />
    </section>
  );
}
