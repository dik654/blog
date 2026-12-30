import ExplainedFormula from "@/components/ui/explained-formula";
import RollingViz from "./viz/RollingViz";
import EmaWeightViz from "./viz/EmaWeightViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TF_ROLLING } from "./viz/section-flows.shorts";

export default function Rolling() {
  return (
    <section id="rolling" className="mb-16 scroll-mt-20" data-teach-level="2">
      <h2 className="mb-6 text-2xl font-bold">
        Rolling statistic: window의 양끝과 관측 수까지가 계약
      </h2>

      <div className="not-prose my-8">
        <ShortExplainer spec={TF_ROLLING} />
      </div>

      <div className="not-prose my-8">
        <RollingViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          “최근 7일 평균”이라는 말만 듣고는 같은 구현을 만들 수 없다. Cutoff 자체를
          포함하는지, 정확히 7일 전 record를 넣는지, available time과 event time 중
          어느 clock으로 자르는지, 관측이 몇 개 이상이어야 값을 낼지가 남아 있기
          때문이다. 일반적인 forecasting feature는 target 시점의 값이 빠지도록
          오른쪽이 열린 과거 window를 쓴다.
        </p>
        <p>
          Row-count window는 최근 N개 사건의 상태를 묻고, duration window는 최근
          Δ시간의 활동량을 묻는다. Event가 불규칙하면 둘의 표본 수가 달라진다.
          mean과 함께 count·coverage·time-since-last-event를 기록해 두면 “평균
          10”이 한 번의 관측인지 백 번의 관측인지 가릴 수 있다.
        </p>
      </div>

      <ExplainedFormula
        question="Cutoff c 직전 W시간 동안 확정된 값의 평균을 어떻게 정의할까?"
        idea={
          <>
            Entity i의 record 가운데 event time이 왼쪽 경계 c−W 이상이고 오른쪽 경계
            c보다 작으며 available time도 c 이하인 것만 고른다. 그 집합의 합을
            count로 나눈다.
          </>
        }
        formula={String.raw`\mathcal W_{i,c}=\{r_i:c-W\le t^{\mathrm{event}}_r<c,\ t^{\mathrm{avail}}_r\le c\},\qquad \mu_{i,c,W}=\frac{1}{|\mathcal W_{i,c}|}\sum_{r\in\mathcal W_{i,c}}v_r`}
        annotatedFormula={String.raw`\begin{gathered}\mathcal W_{i,c}=\{r_i:\underbrace{c-W\le t^{\mathrm{event}}_r<c}_{\text{발생 시각이 최근 W 안}},\ \underbrace{t^{\mathrm{avail}}_r\le c}_{\text{c까지 도착}}\},\\[8pt] \mu_{i,c,W}=\underbrace{\frac{1}{|\mathcal W_{i,c}|}}_{\text{유효 record 수로 나눔}}\underbrace{\sum_{r\in\mathcal W_{i,c}}v_r}_{\text{창 안 값의 합}}\end{gathered}`} mobileFormula={String.raw`\begin{gathered}\mathcal W_{i,c}=\{r_i:\\[8pt]\underbrace{c-W\le t^{\mathrm{event}}_r<c}_{\text{발생 시각이 최근 W 안}},\\[8pt]\underbrace{t^{\mathrm{avail}}_r\le c}_{\text{c까지 도착}}\},\\[8pt]\mu_{i,c,W}\\[8pt]=\underbrace{\frac{1}{|\mathcal W_{i,c}|}}_{\text{유효 record 수로 나눔}}\underbrace{\sum_{r\in\mathcal W_{i,c}}v_r}_{\text{창 안 값의 합}}\end{gathered}`}
        operations={[
          {
            expression: String.raw`c-W\le t^{\mathrm{event}}_r<c`,
            annotation: [
              "발생 시각이 [c−W, c) 안인 record만",
              "W=7일이면 정확히 7일 전은 포함하고",
              "cutoff 시각 자체는 제외한다",
            ],
          },
          {
            expression: String.raw`t^{\mathrm{avail}}_r\le c`,
            annotation: [
              "발생이 창 안이어도 cutoff 뒤에",
              "도착한 record는 그날 쓸 수 없다",
            ],
          },
          {
            expression: String.raw`\frac{1}{|\mathcal W_{i,c}|}`,
            annotation: [
              "창 안 값의 합을 유효 record 수로 나눔",
              "평균 10이 1건인지 100건인지는",
              "이 count를 함께 저장해야 구분된다",
            ],
          },
        ]}
        terms={[
          {
            symbol: "[c−W,c)",
            name: "half-open window",
            description:
              "정확히 왼쪽 경계는 포함하고 현재 cutoff는 제외하는 시간 구간이다.",
          },
          {
            symbol: "t_event",
            name: "event time",
            description:
              "현상이 실제로 발생한 시각이며, duration 범위를 정한다.",
          },
          {
            symbol: "t_avail",
            name: "available time",
            description:
              "Feature system이 record를 사용할 수 있게 된 시각이며 반드시 cutoff 이하여야 한다.",
          },
          {
            symbol: "|W_i,c|",
            name: "window count",
            description:
              "선택된 유효 record 수이며 0이면 mean을 정의할 별도 fallback이 필요하다.",
          },
        ]}
        assumptions={[
          "Timezone·daylight-saving·boundary equality 처리가 정해져 있다.",
          "Late update와 duplicate record의 version selection이 deterministic하다.",
          "min_periods와 empty-window fallback을 training·serving에 똑같이 적용한다.",
        ]}
        interpretation="Rolling mean 값만 저장하지 말고 window count와 freshness를 함께 두면 sparse history와 실제로 낮은 level을 구분하기 쉽다."
      />

      <div className="not-prose my-8">
        <EmaWeightViz />
      </div>

      <ExplainedFormula
        question="EMA는 과거를 모두 쓰면서 최근 값에 더 큰 비중을 어떻게 줄까?"
        idea={
          <>
            cutoff 이전에 확정된 새 값이 들어오면 이전 상태를 (1−α)만큼 남기고 새
            값을 α만큼 섞는다. α가 크면 빠르게 반응하고 작으면 오래 기억한다.
          </>
        }
        formula={String.raw`s_n=\alpha y_{n-1}+(1-\alpha)s_{n-1},\qquad 0<\alpha\le1`}
        annotatedFormula={String.raw`s_n=\underbrace{\alpha y_{n-1}}_{\text{직전 확정값 몫}}+\underbrace{(1-\alpha)s_{n-1}}_{\text{이전 기억 몫}},\qquad \underbrace{0<\alpha\le1}_{\text{반응 속도 범위}}`} mobileFormula={String.raw`\begin{gathered}s_n=\underbrace{\alpha y_{n-1}}_{\substack{\text{직전}\\[2pt]\text{확정값 몫}}}+\underbrace{(1-\alpha)s_{n-1}}_{\substack{\text{이전}\\[2pt]\text{기억 몫}}},\\[8pt]\underbrace{0<\alpha\le1}_{\text{반응 속도 범위}}\end{gathered}`}
        operations={[
          {
            expression: String.raw`\alpha y_{n-1}`,
            annotation: [
              "cutoff 전에 확정된 최신 값을",
              "α만큼 섞는다",
              "현재 row의 target은 쓰지 않는다",
            ],
          },
          {
            expression: String.raw`(1-\alpha)s_{n-1}`,
            annotation: [
              "이전 EMA 상태를 1−α만큼 남긴다",
              "먼 과거 weight는 매번 1−α배로 줄어듦",
            ],
          },
          {
            expression: String.raw`0<\alpha\le1`,
            annotation: [
              "α가 크면 새 값에 빠르게 반응하고",
              "작으면 과거를 오래 기억한다",
            ],
          },
        ]}
        terms={[
          {
            symbol: "s_n",
            name: "EMA state",
            description:
              "n번째 prediction row에서 사용할 cutoff 이전의 exponentially weighted summary다.",
          },
          {
            symbol: "y_(n−1)",
            name: "latest available value",
            description:
              "현재 target이 아니라 직전에 확정돼 사용할 수 있는 관측값이다.",
          },
          {
            symbol: "α",
            name: "smoothing factor",
            description:
              "새 관측에 줄 weight이며 반응 속도와 noise suppression을 함께 바꾼다.",
          },
        ]}
        assumptions={[
          "Observation 간격이 일정하거나 irregular interval을 반영한 time-decay version을 쓴다.",
          "Initial state와 warm-up policy를 기록한다.",
          "α는 validation horizon과 regime 변화에 맞춰 고른다.",
        ]}
        interpretation="EMA는 고정 길이 window가 아니라 먼 과거의 weight가 지수적으로 작아지는 stateful summary다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          짧은 window는 변화에 빠르게 반응하지만 noise가 크고, 긴 window는 안정적인
          대신 regime change를 늦게 반영한다. 그러니 여러 window를 늘어놓기 전에
          각 window가 나타내는 업무 시간 척도부터 적고, seeded ablation으로
          품질·latency·feature freshness를 비교한다.
        </p>
      </div>
    </section>
  );
}
