import ExplainedFormula from "@/components/ui/explained-formula";
import LagViz from "./viz/LagViz";
import LagWindowViz from "./viz/LagWindowViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TF_LAG } from "./viz/section-flows.shorts";

export default function Lag() {
  return (
    <section id="lag" className="mb-16 scroll-mt-20" data-teach-level="2">
      <h2 className="mb-6 text-2xl font-bold">
        Lag를 만들기 전에: “k step 전”과 “Δ시간 전”은 다르다
      </h2>

      <div className="not-prose my-8">
        <ShortExplainer spec={TF_LAG} />
      </div>

      <div className="not-prose my-8">
        <LagViz />
      </div>

      <div className="not-prose my-8">
        <LagWindowViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          매일 정확히 한 번 측정된 series라면 한 row 전과 하루 전이 같은 말이다.
          그런데 거래처럼 event 간격이 불규칙하면 이전 7개 거래와 최근 7일은
          전혀 다른 질문이 된다. Observation lag는 같은 entity를 정렬해 놓고
          k번째 이전 값을 가져오는 반면, duration lag는 cutoff−Δ 부근에
          존재하거나 as-of join으로 확정된 값을 가져온다.
        </p>
        <p>
          Target 자체가 늦게 확정되는 문제에서는 event time이 빠르다는 것만으로는
          쓸 수 없다. 7월 매출이 8월 5일에 정산된다면, 8월 1일 cutoff에서 lag-1인
          “7월 매출”은 아직 모르는 값이다. Available time 조건을 통과한 record 중
          무엇을 lag로 삼을지, tie·duplicate·late-arrival 규칙까지 정해야 같은
          값이 재현된다.
        </p>
      </div>

      <ExplainedFormula
        question="같은 entity의 k번째 이전 관측값을 현재 forecasting row에 어떻게 붙일까?"
        idea={
          <>
            Entity별로 유효한 record를 시간순으로 정렬한 뒤 현재 index n보다 k칸
            앞의 값을 고른다. Difference는 확정된 두 lag level을 빼서 level보다
            변화를 드러낸다.
          </>
        }
        formula={String.raw`\operatorname{lag}_k(i,n)=y_{i,n-k},\qquad \Delta_k y_{i,n}=y_{i,n}-y_{i,n-k}`}
        annotatedFormula={String.raw`\operatorname{lag}_k(i,n)=\underbrace{y_{i,n-k}}_{\text{같은 entity k칸 앞 값}},\qquad \Delta_k y_{i,n}=\underbrace{y_{i,n}-y_{i,n-k}}_{\text{k step 사이 변화}}`} mobileFormula={String.raw`\begin{gathered}\operatorname{lag}_k(i,n)=\underbrace{y_{i,n-k}}_{\text{같은 entity k칸 앞 값}},\\[8pt]\Delta_k y_{i,n}=\underbrace{y_{i,n}-y_{i,n-k}}_{\text{k step 사이 변화}}\end{gathered}`}
        operations={[
          {
            expression: String.raw`\operatorname{lag}_k(i,n)=y_{i,n-k}`,
            annotation: [
              "entity i의 history 안에서만 정렬해",
              "현재 row n보다 k개 앞 관측을 복사",
              "불규칙 거래면 이전 7개 거래 ≠ 최근 7일",
            ],
          },
          {
            expression: String.raw`y_{i,n}-y_{i,n-k}`,
            annotation: [
              "현재 level에서 k-step 전 level을 빼",
              "level 대신 변화를 y와 같은 단위로 남김",
              "두 값 모두 cutoff에 available해야 함",
            ],
          },
        ]}
        terms={[
          {
            symbol: "i",
            name: "entity",
            description:
              "Lag가 다른 매장·사용자·sensor history로 넘어가지 않게 하는 group key다.",
          },
          {
            symbol: "n",
            name: "ordered observation index",
            description:
              "Event/available-time 정책으로 정렬하고 중복을 처리한 뒤의 entity 내부 순서다.",
          },
          {
            symbol: "k",
            name: "observation lag",
            description:
              "시간 길이가 아니라 몇 개의 관측을 뒤로 갈지 정하는 양의 정수다.",
          },
          {
            symbol: "Δ_k y",
            name: "k-step difference",
            description:
              "현재 level과 k-step 전 level의 차이이며 단위는 y와 같다.",
          },
        ]}
        assumptions={[
          "Series가 entity 내부에서 안정적으로 정렬되고 timestamp tie 규칙이 있다.",
          "선택된 두 값 모두 prediction cutoff에 available하다.",
          "Irregular events에서 k steps를 k hours/days로 해석하지 않는다.",
        ]}
        interpretation="Lag는 model에 기억을 만들어 주는 장치가 아니라 과거 값을 현재 row의 별도 column으로 복사하는 feature map이다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>History 부족과 lag 후보 선택도 정보다</h3>
        <p>
          첫 k개 row에는 lag-k가 없다. 0이 실제 관측값인 domain이라면 빈 자리를
          임의로 0으로 채우지 않고, missing value에 <code>history_length</code>{" "}
          또는
          <code>lag_available</code> indicator를 곁들인다. Duration lag에서 정확한
          timestamp가 없을 때 forward fill을 허용할지, 허용한다면 최대 stale
          time이 얼마인지도 artifact에 남긴다.
        </p>
        <p>
          후보를 좁힐 때는 ACF를 본다. 같은 series의 값이 lag k만큼 떨어졌을 때
          선형적으로 함께 움직이는 정도를 보여 주는 진단이다. 다만 trend·seasonality와
          split 경계를 그대로 둔 채 ACF만 높다고 새 기간의 예측력이 보장되지는
          않는다. 업무 주기에서 제안한 lag set은 horizon별 rolling-origin
          validation으로 비교한다.
        </p>
      </div>
    </section>
  );
}
