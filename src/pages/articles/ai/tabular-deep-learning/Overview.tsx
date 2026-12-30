import ShortExplainer from "@/components/viz/ShortExplainer";
import { TD_ROUTE } from "./viz/section-flows.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ExplainedFormula from "@/components/ui/explained-formula";

const routes = [
  [
    "데이터 계약",
    "한 row가 누구의 어느 시점을 나타내며 어떤 column을 사용할 수 있는가",
  ],
  [
    "강한 출발점",
    "동일 split의 CatBoost·LightGBM과 단순 MLP/ResNet은 어느 정도인가",
  ],
  [
    "표현 기회",
    "embedding·interaction·multimodal·pretraining이 실제 병목을 해결하는가",
  ],
  [
    "운영 판정",
    "여러 seed의 품질·calibration·latency·memory가 추가 복잡성을 정당화하는가",
  ],
];

export default function Overview() {
  return (
    <section id="overview" data-teach-level="0" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        테이블 딥러닝의 출발점은 “row를 어떤 표현으로 바꿀 것인가”다
      </h2>
      <ShortExplainer spec={TD_ROUTE} />
      <figure
        data-viz="tabular-reading-route"
        className="not-prose my-8 min-w-0 border-y border-border bg-background py-5 sm:py-6"
      >
        <figcaption>
          <p className="text-xs font-bold text-primary">읽는 순서</p>
          <p className="mt-2 text-lg font-semibold">
            모델 이름보다 네 질문을 차례로 확인한다
          </p>
        </figcaption>
        <div className="mt-6 border border-border">
          {routes.map(([title, body], index) => (
            <div
              key={title}
              className={`grid min-w-0 grid-cols-1 gap-2 px-4 py-4 wrap-anywhere sm:grid-cols-[2.5rem_9rem_minmax(0,1fr)] ${index ? "border-t border-border" : ""}`}
            >
              <p className="text-xs font-bold text-primary">0{index + 1}</p>
              <p className="font-semibold">{title}</p>
              <p className="text-sm leading-6 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </figure>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="text-lg leading-8">
          은행 고객 표의 한 줄에는 나이 42세, 지역 서울, 최근 30일 결제액 37만 원처럼 뜻과 단위가 다른 column이 나란히 놓인다. 순서 자체가 의미인 문장이나 가까운 pixel끼리 이어지는 이미지와 달리, 표에는 모든 문제에 통하는 이웃 구조가 없다. 그래서 모델은 column의 뜻을 지키면서 row 하나 안의 조건부 관계를 찾아야 한다.
        </p>
        <p>
          수치형과 범주형 feature가 섞인 중소 규모 표에서는 tree boosting이 강한 baseline일 때가 많다. tree는 scale 정규화 없이 threshold를 찾고, 불규칙한 구간 경계도 작은 data에서 직접 만들어 낼 수 있기 때문이다.
        </p>
        <p>
          TabNet은 row마다 여러 번에 걸쳐 feature를 골라 처리하고, FT-Transformer는 column마다 vector token으로 바꿔 상호작용을 학습한다. 그렇다고 어느 구조가 모든 표에서 기본 승자가 되는 것은 아니다.
        </p>
        <p>
          이 글은{" "}
          <Link to="/cs/ai/feature-engineering">
            예측 시점과 누출 없는 feature
          </Link>
          , <Link to="/cs/ai/gradient-boosting">GBDT의 계산과 비교 계약</Link>,{" "}
          <Link to="/cs/ai/attention-theory#self-attention">
            self-attention 설명
          </Link>
          을 바탕으로 삼는다. 전처리와 attention은 새로 정의하지 않고, 이들이 tabular representation에서 맡는 역할과 선택 근거만 넓혀 간다.
        </p>
      </div>

      <ContentBoundary article="tabular-deep-learning" />

      <ExplainedFormula
        question="서로 뜻이 다른 column을 neural model은 어떤 공통 경로로 prediction까지 보낼까?"
        idea={
          <>
            먼저 schema가 raw row를 단위와 category가 분명한 feature vector로 바꾸면, encoder가 task에 쓸 representation을 학습한다. Prediction head는 그 representation만 받아 target 형식의 output을 낸다.
          </>
        }
        formula={String.raw`\hat y_i=h_{\phi}\!\left(\operatorname{Enc}_{\theta}\!\left(T_{\text{schema}}(x_i)\right)\right)`}
        annotatedFormula={String.raw`\hat y_i=\underbrace{h_{\phi}}_{\text{prediction head}}\!\left(\underbrace{\operatorname{Enc}_{\theta}}_{\text{학습하는 encoder}}\!\left(\underbrace{T_{\text{schema}}(x_i)}_{\text{schema 변환}}\right)\right)`}
        mobileFormula={String.raw`\begin{gathered}
          \hat y_i=\underbrace{h_{\phi}}_{\text{prediction head}}\!\left(\right.\\[10pt]
          \underbrace{\operatorname{Enc}_{\theta}}_{\text{학습하는 encoder}}\!\left(\right.\\[10pt]
          \underbrace{T_{\text{schema}}(x_i)}_{\text{schema 변환}}\left.\right)\left.\right)
        \end{gathered}`}
        operations={[
          {
            expression: String.raw`T_{\text{schema}}(x_i)`,
            annotation: [
              "raw row를 단위·category가 명확한",
              "feature vector로 바꾸는 규칙",
              "train fold에서만 fit해 serving에 고정",
            ],
          },
          {
            expression: String.raw`\operatorname{Enc}_{\theta}`,
            annotation: [
              "task에 유용한 representation을 학습",
              "baseline보다 나은지가 딥러닝의 가치",
            ],
          },
          {
            expression: String.raw`h_{\phi}`,
            annotation: ["representation만 받아", "target 형식의 output을 냄"],
          },
        ]}
        terms={[
          {
            symbol: "x_i",
            name: "raw row",
            description:
              "entity 하나와 cutoff 하나에 해당하는 수치형·범주형 관측값.",
          },
          {
            symbol: "T_schema",
            name: "schema transform",
            description:
              "단위·결측·category vocabulary·available-time 규칙을 적용하며, training과 serving에서 똑같아야 한다.",
          },
          {
            symbol: "Enc_θ",
            name: "learned encoder",
            description:
              "TabNet step이나 FT-Transformer block으로 row representation을 만드는 학습 함수.",
          },
          {
            symbol: "h_φ",
            name: "prediction head",
            description:
              "Representation을 class logit이나 regression value로 바꾼다.",
          },
        ]}
        assumptions={[
          "row마다 entity·cutoff·target horizon을 먼저 정의해 둔다.",
          "Schema transform은 training fold에서만 fit하고 serving artifact로 고정한다.",
          "Representation이 복잡해진 만큼의 값어치는 같은 split과 tuning budget의 baseline에서 검증한다.",
        ]}
        interpretation="딥러닝이 더하는 값어치는 schema 규칙을 없애는 데서 나오지 않는다. 핵심은 같은 유효 input에서 encoder가 baseline보다 다시 쓸 만한 representation을 학습하느냐다."
      />
    </section>
  );
}
