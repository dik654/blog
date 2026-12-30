import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ExplainedFormula from "@/components/ui/explained-formula";
import OverviewViz from "./viz/OverviewViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20" data-teach-level="1">
      <h2 className="mb-6 text-2xl font-bold">
        이벤트 시퀀스: 한 entity의 유효한 과거를 순서째 담은 sample
      </h2>

      <div className="not-prose my-8">
        <OverviewViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="text-lg leading-8">
          <em>상품 보기 → 장바구니 → 결제</em>와{" "}
          <em>결제 → 장바구니 → 상품 보기</em>는 event count가 같아도 뜻이 다르다.
          클릭·거래·의료 기록처럼 순서와 간격이 target에 영향을 주면, 독립 row나
          단순 count로는 이 차이를 담지 못한다. 그래서 같은 entity에서 cutoff 당시
          available한 event를 정렬해 하나의 variable-length input으로 묶는다.
        </p>
        <p>
          그렇다고 sequence model부터 고르지는 않는다. Count, recency, lag처럼 어떤
          순서를 버리는지 분명한 flat baseline을 먼저 만들고, 순서나 먼 event
          관계가 실제 validation gain을 낼 때 RNN, CNN, Transformer를 더한다. 길어진
          input은 더 많은 정보를 주는 동시에 padding과 attention 비용도 키우므로
          그 점까지 함께 잰다.
        </p>
        <p>
          Entity, origin, horizon, available time의 정의는{" "}
          <Link to="/cs/ai/time-features">시계열 feature 글</Link>에 있다. Attention의
          Q·K·V 계산은{" "}
          <Link to="/cs/ai/attention-theory">attention 글</Link>, Transformer
          block은{" "}
          <Link to="/cs/ai/transformer-architecture">architecture 글</Link>의 것을
          가져다 쓰고, 여기서는 event sequence input과 prediction mask만 넓힌다.
        </p>
      </div>

      <ContentBoundary article="sequence-modeling-tabular" />

      <ExplainedFormula
        question="Forecast origin c에서 model에 들어갈 event sequence를 어떻게 정의할까?"
        idea={
          <>
            같은 entity i의 record 가운데 available time이 cutoff 이하인 것만 고른 뒤
            event time과 tie-break key로 안정적으로 정렬한다. 그 결과의 길이 Lᵢ,𝚌는
            entity마다 다를 수 있다.
          </>
        }
        formula={String.raw`\begin{aligned}\mathcal H_{i,c}&=\{e:e.\mathrm{entity}=i,\ t^{\mathrm{avail}}_e\le c\},\\S_{i,c}&=\operatorname{sort}_{(t^{\mathrm{event}},k_{\mathrm{tie}})}(\mathcal H_{i,c}),\\S_{i,c}&=(e_1,\ldots,e_{L_{i,c}}).\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}\mathcal H_{i,c}&=\{e:\underbrace{e.\mathrm{entity}=i}_{\text{같은 entity}},\ \underbrace{t^{\mathrm{avail}}_e\le c}_{\text{예측 시점에 알던 것}}\},\\S_{i,c}&=\underbrace{\operatorname{sort}_{(t^{\mathrm{event}},k_{\mathrm{tie}})}}_{\text{시간순, 동률은 tie key}}(\mathcal H_{i,c}),\\S_{i,c}&=(e_1,\ldots,\underbrace{e_{L_{i,c}}}_{\text{길이는 행마다 다름}}).\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\mathcal H_{i,c}=\{e:\underbrace{e.\mathrm{entity}=i}_{\text{같은 entity}},\\[8pt]\underbrace{t^{\mathrm{avail}}_e\le c}_{\text{예측 시점에 알던 것}}\},\\[9pt]S_{i,c}=\underbrace{\operatorname{sort}_{(t^{\mathrm{event}},k_{\mathrm{tie}})}}_{\substack{\text{시간순, 동률은}\\[2pt]\text{tie key}}}(\mathcal H_{i,c}),\\[9pt]S_{i,c}=(e_1,\ldots,\underbrace{e_{L_{i,c}}}_{\substack{\text{길이는 행마다}\\[2pt]\text{다름}}}).\end{gathered}`}
        operations={[
          {
            expression: String.raw`t^{\mathrm{avail}}_e\le c`,
            annotation: [
              "event time이 아니라 available time으로",
              "cutoff 뒤에 알게 된 record를 빼야",
              "serving과 같은 정보만 본다",
            ],
          },
          {
            expression: String.raw`\operatorname{sort}_{(t^{\mathrm{event}},k_{\mathrm{tie}})}(\mathcal H_{i,c})`,
            annotation: [
              "event time으로 정렬하고 같은 timestamp는",
              "ingestion sequence·event ID로 고정",
              "그래야 재실행해도 순서가 같다",
            ],
          },
          {
            expression: String.raw`(e_1,\ldots,e_{L_{i,c}})`,
            annotation: [
              "padding 전 실제 event 수 L_{i,c}는",
              "entity와 cutoff마다 다르다",
            ],
          },
        ]}
        terms={[
          {
            symbol: "S_i,c",
            name: "event-sequence sample",
            description: "Entity i와 cutoff c에 조건부인 ordered input이다.",
          },
          {
            symbol: "t_avail≤c",
            name: "availability filter",
            description:
              "Prediction 당시 실제로 알 수 있던 record만 허용한다.",
          },
          {
            symbol: "k_tie",
            name: "tie-break key",
            description:
              "같은 event timestamp의 순서를 재현하는 ingestion sequence·event ID 같은 보조 key다.",
          },
          {
            symbol: "L_i,c",
            name: "valid length",
            description: "Padding 전 실제 event 수이며 row마다 다르다.",
          },
        ]}
        assumptions={[
          "Entity key와 source deduplication rule이 고정돼 있다.",
          "Event time·available time·timezone이 training과 serving에서 같다.",
          "Truncation은 이 집합을 만든 뒤 별도 policy로 적용한다.",
        ]}
        interpretation="Event sequence는 원본 log 전체가 아니라 특정 prediction question에서 볼 수 있었던 ordered view다."
      />
    </section>
  );
}
