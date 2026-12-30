import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import AggregationViz from "./viz/AggregationViz";
import TransitionCountViz from "./viz/TransitionCountViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SMT_SUMMARY } from "./viz/section-flows.shorts";

export default function Aggregation() {
  return (
    <section
      id="aggregation"
      className="mb-16 scroll-mt-20"
      data-teach-level="2"
    >
      <h2 className="mb-6 text-2xl font-bold">
        Flat summary: 순서를 버리고 무엇을 남길지 정한 압축
      </h2>

      <div className="not-prose my-8">
        <ShortExplainer spec={SMT_SUMMARY} />
      </div>

      <div className="not-prose my-8">
        <AggregationViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Sequence model이 늘 첫 선택은 아니다. Event별 count, 마지막 발생 후 경과
          시간, 최근 window의 합계처럼 고정 길이 feature를 만들면 강한 GBDT
          baseline을 빨리 세울 수 있다. 이 변환은 정보 일부를 일부러 버리는
          압축이라서, 무엇을 버렸는지 알아야 sequence model의 추가 비용이 필요한지도
          판단한다.
        </p>
        <p>
          Lag·rolling window의 시간 경계는{" "}
          <Link to="/cs/ai/time-features">시계열 feature 글</Link>에서 다룬다.
          여기서 볼 것은 바로 이웃한 event의 순서를 남기는 bigram count와 transition
          probability다. 예를 들어 <code>A→B</code> 횟수는 A·B 전체 count만으로는
          보이지 않는 짧은 순서를 남긴다.
        </p>
      </div>

      <div className="not-prose my-8">
        <TransitionCountViz />
      </div>

      <ExplainedFormula
        question="Event a 다음에 b가 나타나는 경향을 고정 길이 feature로 어떻게 만들까?"
        idea={
          <>
            먼저 인접한 event pair의 횟수를 세고, 같은 시작 event에서 나가는 전체
            횟수로 나눈다. 관측되지 않은 전이를 확률 0으로 단정하지 않도록 작은
            smoothing 값 α를 더할 수 있다.
          </>
        }
        formula={String.raw`\begin{aligned}N_{ab}&=\sum_{j=1}^{L-1}\mathbf 1[a_j=a,\ a_{j+1}=b],\\N_{a\bullet}&=\sum_{b^{\prime}\in\mathcal V}N_{ab^{\prime}},\\\widehat P(b\mid a)&=\frac{N_{ab}+\alpha}{N_{a\bullet}+\alpha|\mathcal V|}.\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}\underbrace{N_{ab}}_{\text{a→b 전이 횟수}}&=\sum_{j=1}^{L-1}\underbrace{\mathbf 1[a_j=a,\ a_{j+1}=b]}_{\text{인접 pair가 a,b면 1}},\\\underbrace{N_{a\bullet}}_{\text{a에서 나간 전이}}&=\sum_{b^{\prime}\in\mathcal V}N_{ab^{\prime}},\\\widehat P(b\mid a)&=\frac{\overbrace{N_{ab}+\alpha}^{\text{a→b 횟수+보정}}}{\underbrace{N_{a\bullet}+\alpha|\mathcal V|}_{\text{a 출발 전체+보정}}}.\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\underbrace{N_{ab}}_{\text{a→b 전이 횟수}}\\[8pt]=\sum_{j=1}^{L-1}\underbrace{\mathbf 1[a_j=a,\ a_{j+1}=b]}_{\text{인접 pair가 a,b면 1}},\\[9pt]\underbrace{N_{a\bullet}}_{\text{a에서 나간 전이}}=\sum_{b^{\prime}\in\mathcal V}N_{ab^{\prime}},\\[9pt]\widehat P(b\mid a)=\frac{\overbrace{N_{ab}+\alpha}^{\text{a→b 횟수+보정}}}{\underbrace{N_{a\bullet}+\alpha|\mathcal V|}_{\text{a 출발 전체+보정}}}.\end{gathered}`}
        operations={[
          {
            expression: String.raw`\sum_{j=1}^{L-1}\mathbf 1[a_j=a,\ a_{j+1}=b]`,
            annotation: [
              "바로 이웃한 event pair를 훑으며 셈",
              "ABACA에서 A→B는 1번",
            ],
          },
          {
            expression: String.raw`\sum_{b^{\prime}\in\mathcal V}N_{ab^{\prime}}`,
            annotation: [
              "a 다음에 온 모든 event를 합친 횟수",
              "ABACA에서 A 출발은 AB·AC로 2번",
            ],
          },
          {
            expression: String.raw`\frac{N_{ab}+\alpha}{N_{a\bullet}+\alpha|\mathcal V|}`,
            annotation: [
              "α=0이면 단순 빈도 1/2",
              "α>0이면 관측 안 된 전이도",
              "확률 0으로 단정하지 않는다",
            ],
          },
        ]}
        terms={[
          {
            symbol: "N_ab",
            name: "transition count",
            description: "Sequence에서 a 바로 다음에 b가 나온 횟수다.",
          },
          {
            symbol: "1[·]",
            name: "indicator",
            description: "조건이 맞으면 1, 아니면 0을 더하는 셈 함수다.",
          },
          {
            symbol: "V",
            name: "event vocabulary",
            description: "Training fold에서 정한 가능한 event type 집합이다.",
          },
          {
            symbol: "α",
            name: "smoothing strength",
            description:
              "관측이 적은 전이의 0 또는 1 확률을 완화하는 값이며 α=0이면 단순 빈도다.",
          },
        ]}
        assumptions={[
          "Event가 stable tie-break rule로 정렬돼 있다.",
          "Vocabulary·rare-event mapping·smoothing 값은 training fold에서만 정한다.",
          "분모가 작은 entity의 추정치는 support count와 함께 쓴다.",
        ]}
        interpretation="이 feature는 바로 이웃한 한 단계의 순서를 지키지만 더 긴 경로와 event 사이의 실제 시간 간격은 남기지 않는다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>같은 bigram, 다른 전체 경로</h3>
        <p>
          <code>ABACA</code>와 <code>ACABA</code>는 event count가 똑같이 A=3, B=1,
          C=1이고, 인접 transition도 AB·BA·AC·CA가 각각 한 번이다. 그러니 unigram과
          bigram feature만 받는 모델에게 두 입력은 같다. 그런데 “B를 거친 뒤 C로
          갔는가”처럼 더 긴 순서를 묻는 target에는 서로 다른 evidence다. 이것이
          summary collision이다.
        </p>
        <p>
          Trigram·최근 event 위치·time gap을 더하면 일부 collision은 줄지만, vocabulary와
          sequence 길이가 커질수록 feature가 빠르게 희소해진다. Minimum support,
          top-k vocabulary, hashing 같은 정책은 training fold에서 정하고 unknown
          bucket까지 serving artifact에 넣는다.
        </p>
        <p>
          최종 비교에서는 같은 cutoff와 split을 쓴 recency/count GBDT, order-aware
          flat model, sequence model을 나란히 둔다. Sequence model의 gain이 긴
          history나 특정 transition slice에서만 생기는지 확인하면, 평균 점수 뒤에
          가려진 representation 이득이 드러난다.
        </p>
      </div>
    </section>
  );
}
