import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ExplainedFormula from "@/components/ui/explained-formula";
import OverviewViz from "./viz/OverviewViz";
import TwoClockCutoffViz from "./viz/TwoClockCutoffViz";
import SplitBoundaryViz from "./viz/SplitBoundaryViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        피처 엔지니어링은 예측 순간의 현실을 한 행에 담는 일이다
      </h2>
      <div className="not-prose my-8"><TwoClockCutoffViz /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="text-lg leading-8">
          8월 1일 09:00에 고객 C-1042의 연체를 예측한다고 하자. 7월 24일에 도착한 신용등급 B와 cutoff 전 거래 12건은 쓸 수 있지만, 같은 날 14:20에 생긴 연체 처리 결과는 빼야 한다. 그러면 row에는
          <code>tx_count_30d=12</code>와 <code>credit_grade=B</code>가 남는다.
        </p>
        <h3>세 가지를 먼저 짐작해 보기</h3>
        <ol>
          <li>Event가 cutoff 전에 일어났어도 system 도착 시각이 cutoff 뒤라면 그 record를 쓸 수 있을까?</li>
          <li>8월 1일 14:20의 연체 처리 결과를 09:00 prediction row에 넣어도 될까?</li>
          <li>같은 고객이 train과 validation에 섞여 있어도 random split이면 leakage가 저절로 사라질까?</li>
        </ol>
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          세 답은 모두 <strong>아니요</strong>다. Event time과 available time이 모두 cutoff 이하여야 하고, 반복 고객은 배포 단위에 맞는 group·time split으로 갈라야 한다.
        </p>
      </div>

      <div className="not-prose my-8"><OverviewViz /></div>
      <ContentBoundary article="feature-engineering" />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          원본 record를 그대로 넣기 어려운 까닭도 여기에 있다. 거래 log는 여러 행인데 model은 보통 prediction entity 하나를 고정 길이 vector로 받는다. 그래서 event를 집계해 최근 30일 거래 횟수를 만들거나 매출과 거래 수에서 객단가를 구하고, category는 model이 처리할 숫자로 바꾼다. 이 변환에는 언제나 entity, cutoff time, source, 단위, 결측·새 category 처리 규칙이 따라붙어야 한다.
        </p>
        <p>
          이 글은 <Link to="/cs/ai/supervised-learning-loop#parts">입력 특성과 목표값</Link>,{" "}
          <Link to="/cs/ai/train-validation-test#overview">학습·검증·시험 데이터의 구분</Link>,{" "}
          <Link to="/cs/ai/math-variance-sampling#variance">평균과 분산</Link>을 그대로 이어 쓴다. 예측 행의 시간 경계를 먼저 고정한 다음 수치형 변환, category 인코딩, interaction과 집계로 넓혀 가고, 마지막에 selection과 training-serving parity를 확인한다.
        </p>
      </div>

      <ExplainedFormula
        question="한 피처가 미래 정보를 보지 않았다는 조건을 수식으로 어떻게 적을까?"
        idea={<>예측 대상 entity e와 cutoff time t₀를 먼저 고정한다. 피처 함수 g<sub>j</sub>에는 event가 일어난 시각뿐 아니라 system에 실제로 도착한 시각까지 t₀ 이하인 record만 넣는다. 뒤늦게 입력된 정보를 과거 event라는 이유로 쓰면 당시에는 알 수 없던 값을 보게 된다.</>}
        formula={String.raw`\begin{aligned}
\mathcal R(e,t_0)=\{r:\;&\operatorname{entity}(r)=e,\\
&t_{\mathrm{event}}(r)\le t_0,\\
&t_{\mathrm{available}}(r)\le t_0\},\\
x_j(e,t_0)&=g_j\!\left(\mathcal R(e,t_0)\right).
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
\mathcal R(e,t_0)=\{r:\;&\operatorname{entity}(r)=e,\\
&\underbrace{t_{\mathrm{event}}(r)\le t_0}_{\text{cutoff 전에 발생}},\\
&\underbrace{t_{\mathrm{available}}(r)\le t_0}_{\text{cutoff 전에 system에 도착}}\},\\
x_j(e,t_0)&=\underbrace{g_j\!\left(\mathcal R(e,t_0)\right)}_{\text{허용된 record만 feature로 변환}}.
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\mathcal R(e,t_0)=\{r:\\[8pt]\operatorname{entity}(r)=e,\\[2pt]\underbrace{t_{\mathrm{event}}(r)\le t_0}_{\text{cutoff 전에 발생}},\\[2pt]\underbrace{t_{\mathrm{available}}(r)\le t_0}_{\text{cutoff 전에 system에 도착}}\},\\[9pt]x_j(e,t_0)=\underbrace{g_j\!\left(\mathcal R(e,t_0)\right)}_{\substack{\text{허용된 record만}\\[2pt]\text{feature로 변환}}}.\end{gathered}`}
        operations={[
          { expression: String.raw`t_{\mathrm{event}}(r)\le t_0`, annotation: ["현실의 사건이 prediction cutoff 뒤라면 뺀다."] },
          { expression: String.raw`t_{\mathrm{available}}(r)\le t_0`, annotation: ["과거 사건이라도 system 도착이 cutoff 뒤라면 뺀다."] },
          { expression: String.raw`g_j\!\left(\mathcal R(e,t_0)\right)`, annotation: ["두 시간 조건을 통과한 같은 entity의 record만 j번째 feature로 바꾼다."] },
        ]}
        terms={[
          { symbol: "e", name: "prediction entity", description: "고객·설비·주문처럼 예측 한 건의 기준이 되는 대상이다." },
          { symbol: "t₀", name: "cutoff time", description: "Prediction을 내린다고 가정한 시각이다. 이 뒤의 정보는 피처 계산에서 뺀다." },
          { symbol: "t_event", name: "event time", description: "거래나 측정이 현실에서 일어난 시각이다." },
          { symbol: "t_available", name: "available time", description: "그 record를 실제 feature pipeline이 읽을 수 있게 된 시각이다." },
          { symbol: "g_j", name: "feature transform", description: "허용된 record를 j번째 숫자나 category로 바꾸는 versioned 함수다." },
          { symbol: "R(e,t₀)", name: "eligible records", description: "Entity와 두 시간 조건을 모두 만족해 cutoff에서 실제로 쓸 수 있는 record 집합이다." },
        ]}
        assumptions={["모든 row에 entity와 cutoff time이 정의돼 있다.", "Backfill·지연 도착을 가려낼 available time을 기록하거나 보수적으로 근사한다.", "Target이 확정되는 시각과 prediction cutoff는 따로 관리한다."]}
        interpretation="Point-in-time correctness는 timestamp column 하나를 걸러 내는 요령이 아니라, 당시 시스템이 알고 있던 세계를 재현하겠다는 계약이다. 이 계약이 깨졌다면 미래를 본 것은 model이 아니라 dataset이다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>누출은 target column을 베꼈을 때만 생기지 않는다</h3>
        <p>
          Target leakage는 prediction 시점에 정당하게 쓸 수 없는 정보가 feature를 만드는 과정에 들어간 경우를 말한다. 전체 dataset 평균으로 결측값을 채우거나 validation label을 target encoding에 넣으면
          <em> split leakage</em>가 생긴다.
        </p>
      </div>
      <SplitBoundaryViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          예측 뒤의 event를 집계하면 <em>temporal leakage</em>, 결과 처리 column을 원인처럼 쓰면 <em>target proxy leakage</em>다. 사용자나 시간이 반복되는 문제라면 무작위 split이 이 관계를 저절로 끊어 주지 않는다.
        </p>

        <div id="paper-leakage" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
          <p className="text-xs font-bold text-primary">논문 읽기 · 사용할 자격이 있는 정보인가</p>
          <p className="mt-2 text-sm font-semibold">Leakage in Data Mining: Formulation, Detection, and Avoidance</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Kaufman 등은 leakage를 target을 추론하는 데 정당하게 쓸 수 없는 정보가 학습에 들어간 문제로 정식화하고, observation별 legitimacy와 learn–predict separation을 제안했다. 시간 필터 하나로 모든 누출을 막는다는 주장은 아니며, 실제 의사결정 시점과 데이터 생성 과정을 먼저 정의해야 한다는 근거다.
          </p>
          <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://doi.org/10.1145/2382577.2382579" target="_blank" rel="noreferrer">원 논문의 leakage 정의와 회피 절차 보기</a>
        </div>

        <h3>좋은 피처는 네 가지 질문을 통과한다</h3>
        <p>
          피처는 cutoff 시점에 계산할 수 있어야 하고 통계나 mapping은 train fold에서만 배워야 한다. Batch training과 online serving은 같은 source, 단위, version, fallback을 써야 한다.
        </p>
        <p>
          그리고 같은 split과 seed에서 피처를 뺀 baseline보다 품질이나 운영 비용이 실제로 나아져야 한다. 이 조건들을 코드, data lineage, parity test, ablation 결과로 남긴 것이 피처 계약이다.
        </p>
      </div>
    </section>
  );
}
