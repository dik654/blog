import ExplainedFormula from "@/components/ui/explained-formula";
import AggregationViz from "./viz/AggregationViz";
import PointInTimeWindowViz from "./viz/PointInTimeWindowViz";

export default function Aggregation() {
  return (
    <section id="aggregation" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        집계 피처는 cutoff 이전의 event 여러 건을 상태 한 줄로 압축한다
      </h2>
      <div className="not-prose my-8"><PointInTimeWindowViz /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          사용자 평균 구매액, 최근 로그인 횟수, 설비별 온도 변동 같은 aggregation feature는 길이가 제각각인 event history를 model row 하나의 상태로 바꾼다. Count는 활동량, mean은 중심, standard deviation은 변동성, recency는 마지막 사건과의 거리를 나타내므로, 같은 groupby 문법을 써도 저마다 다른 업무 가설을 재는 셈이다.
        </p>
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          가장 중요한 계약은 cutoff time이다. 예측 시점 뒤의 event까지 groupby하면 미래 누출이 생기므로, row마다 그 시점 이전 기록만 쓰는 point-in-time join을 구성한다. Validation entity의 label이 training aggregation에 섞이지 않으려면 split도 이 계산보다 먼저 확정해야 한다.
        </p>
      </div>

      <ExplainedFormula
        question="최근 W 기간의 event count를 현재 row와 미래 event 없이 어떻게 정의할까?"
        idea={<>같은 entity의 record 가운데 event time과 available time이 모두 cutoff 이하이면서 왼쪽 경계보다 뒤인 것만 1로 센다. 구간을 (t₀−W, t₀]처럼 적어 두면 경계 시각을 겹쳐 세는지까지 재현할 수 있다.</>}
        formula={String.raw`\begin{aligned}
I_r={}&\mathbf 1[e_r=e]\\
&\cdot\mathbf 1[t_0-W<t_{\mathrm{event},r}]\\
&\cdot\mathbf 1[t_{\mathrm{event},r}\le t_0]\\
&\cdot\mathbf 1[t_{\mathrm{available},r}\le t_0],\\
\operatorname{count}_{W}(e,t_0)&=\sum_r I_r.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
I_r={}&\underbrace{\mathbf 1[e_r=e]}_{\text{같은 entity}}\\
&\cdot\underbrace{\mathbf 1[t_0-W<t_{\mathrm{event},r}\le t_0]}_{\text{lookback window 안에서 발생}}\\
&\cdot\underbrace{\mathbf 1[t_{\mathrm{available},r}\le t_0]}_{\text{cutoff 전에 system에 도착}},\\
\operatorname{count}_{W}(e,t_0)&=\underbrace{\sum_r I_r}_{\text{세 조건을 모두 통과한 event 수}}.
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}I_r={}\underbrace{\mathbf 1[e_r=e]}_{\text{같은 entity}}\\[9pt]\cdot\underbrace{\mathbf 1[t_0-W<t_{\mathrm{event},r}\le t_0]}_{\text{lookback window 안에서 발생}}\\[9pt]\cdot\underbrace{\mathbf 1[t_{\mathrm{available},r}\le t_0]}_{\text{cutoff 전에 system에 도착}},\\[9pt]\operatorname{count}_{W}(e,t_0)=\underbrace{\sum_r I_r}_{\substack{\text{세 조건을 모두}\\[2pt]\text{통과한 event 수}}}.\end{gathered}`}
        operations={[
          { expression: String.raw`\mathbf 1[e_r=e]`, annotation: ["지금 prediction entity와 같은 event만 남긴다."] },
          { expression: String.raw`\mathbf 1[t_0-W<t_{\mathrm{event},r}\le t_0]`, annotation: ["Event time이 열린 왼쪽 경계와 닫힌 cutoff 사이에 있는지 본다."] },
          { expression: String.raw`\mathbf 1[t_{\mathrm{available},r}\le t_0]`, annotation: ["그 event가 cutoff 당시 pipeline에 실제로 도착해 있었는지 본다."] },
          { expression: String.raw`\sum_r I_r`, annotation: ["세 indicator의 곱이 1인 record만 더하면 최근 W 기간의 count가 된다."] },
        ]}
        terms={[
          { symbol: "W", name: "lookback window", description: "7일·30일처럼 cutoff에서 과거로 거슬러 올라가는 관측 길이다." },
          { symbol: "r", name: "event record", description: "거래·로그인·센서 측정처럼 집계 후보가 되는 기록 한 건이다." },
          { symbol: "1[·]", name: "indicator", description: "대괄호 안 조건을 만족하면 1, 아니면 0이 되어 허용된 event만 세게 된다." },
          { symbol: "Iᵣ", name: "eligible-event indicator", description: "Entity·window·available-time 조건을 모두 통과한 record만 1이 된다." },
          { symbol: "(t₀−W,t₀]", name: "window boundary", description: "왼쪽 끝은 빼고 cutoff는 넣는 구간이다. 다른 규칙을 쓰면 명시해야 한다." },
        ]}
        assumptions={["Event time과 pipeline available time을 구분한다.", "Entity key를 바꾸거나 병합하는 규칙은 학습과 serving에서 같아야 한다.", "현재 row의 target이나 target 뒤에 처리한 event는 source에 들어가지 않는다."]}
        interpretation="전체 기간을 먼저 groupby한 결과를 row에 붙이면 row마다의 cutoff가 사라진다. Point-in-time join은 row마다 서로 다른 과거 세계를 복원해야 한다."
      />

      <div className="not-prose my-8"><AggregationViz /></div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>Window는 최근성과 안정성 사이에서 고르는 가설이다</h3>
        <p>
          Rolling window는 최근 상태를, expanding statistic은 쌓인 이력을 나타낸다. 1일·7일·30일 count를 함께 두면 속도 변화도 읽히지만 서로 강하게 상관될 수 있다. Event-time 기준인지 ingestion-time 기준인지, timezone과 day boundary는 무엇인지, 늦게 도착한 record를 backfill할지는 schema에 적어 둔다.
        </p>
        <p>
          user×category처럼 key를 잘게 나누면 맥락은 구체적이 되지만 관측이 적은 group의 mean과 variance가 불안정해진다. 그래서 Count를 함께 주고, minimum support를 두거나 상위 group mean 쪽으로 shrinkage하는 방법을 validation에서 비교한다. 이름은 <code>user_30d_mean_amount_v3</code>처럼 group, window, statistic, value와 version이 드러나게 지어야 운영하기 편하다.
        </p>
      </div>
    </section>
  );
}
