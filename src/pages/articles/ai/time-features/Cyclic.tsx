import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import CyclicViz from "./viz/CyclicViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TF_CYCLIC } from "./viz/section-flows.shorts";

export default function Cyclic() {
  return (
    <section id="cyclic" className="mb-16 scroll-mt-20" data-teach-level="2">
      <h2 className="mb-6 text-2xl font-bold">
        Sin·cos encoding: 숫자 경계 대신 원 위의 위상
      </h2>

      <div className="not-prose my-8">
        <ShortExplainer spec={TF_CYCLIC} />
      </div>

      <div className="not-prose my-8">
        <CyclicViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Hour를 0부터 23까지의 scalar로만 넣으면 23시와 0시의 차이는 23인데, 실제
          clock에서는 한 시간 차이다. Period T 안의 위치를 angle로 바꿔 unit
          circle에 놓으면 끝과 시작이 같은 점에서 이어진다. Sin 하나만 쓰면 서로
          다른 두 angle이 같은 값이 될 수 있어서 cos까지 두 좌표를 쓴다.
        </p>
      </div>

      <ExplainedFormula
        question="주기 T의 위치 x를 경계가 끊기지 않는 두 좌표로 어떻게 바꿀까?"
        idea={
          <>
            한 주기 T를 2π radian 한 바퀴에 대응시키고 angle의 가로·세로 좌표를
            쓴다. x=0과 x=T는 같은 point가 되고 T−1과 0도 원 위에서 가까워진다.
          </>
        }
        formula={String.raw`\phi_T(x)=\left(\cos\frac{2\pi x}{T},\ \sin\frac{2\pi x}{T}\right)`}
        annotatedFormula={String.raw`\phi_T(x)=\underbrace{\left(\cos\underbrace{\frac{2\pi x}{T}}_{\text{주기 안 위치의 각도}},\ \sin\frac{2\pi x}{T}\right)}_{\text{단위원 위 좌표 두 개}}`} mobileFormula={String.raw`\begin{gathered}\phi_T(x)\\[8pt]=\underbrace{\left(\cos\underbrace{\frac{2\pi x}{T}}_{\substack{\text{주기 안}\\[2pt]\text{위치의 각도}}},\ \sin\frac{2\pi x}{T}\right)}_{\text{단위원 위 좌표 두 개}}\end{gathered}`}
        operations={[
          {
            expression: String.raw`\frac{2\pi x}{T}`,
            annotation: [
              "한 주기 T를 2π 한 바퀴에 대응",
              "T=24면 1시간이 2π/24",
            ],
          },
          {
            expression: String.raw`\left(\cos\frac{2\pi x}{T},\ \sin\frac{2\pi x}{T}\right)`,
            annotation: [
              "각도의 가로·세로 좌표로 표현",
              "x=0과 x=T가 같은 점이 되어",
              "23시와 0시도 원 위에서 가까움",
            ],
          },
        ]}
        terms={[
          {
            symbol: "x",
            name: "phase position",
            description:
              "Hour·weekday처럼 주기 안에서의 위치를 나타내며 원래 단위는 hour·day 등이다.",
          },
          {
            symbol: "T",
            name: "period",
            description:
              "한 바퀴를 이루는 길이로 hour-of-day는 24, weekday는 7이다.",
          },
          {
            symbol: "2πx/T",
            name: "angle",
            description:
              "원래 위치를 dimensionless radian angle로 변환한 값이다.",
          },
          {
            symbol: "φ_T(x)",
            name: "cyclic coordinates",
            description: "Unit circle 위의 2차원 vector이며 norm은 1이다.",
          },
        ]}
        assumptions={[
          "현상에 실제로 길이 T의 주기가 있다는 가설이 있다.",
          "Timezone과 daylight-saving rule이 feature 정의와 일치한다.",
          "Month length·holiday처럼 불규칙한 calendar effect는 별도 feature로 다룬다.",
        ]}
        interpretation="Encoding은 seasonality를 만들어 내지 않는다. Model이 경계 양쪽을 가까운 좌표로 볼 수 있게 해 줄 뿐이다."
      />

      <ExplainedFormula
        question="원 위에서 두 시점의 거리는 실제 circular separation과 어떻게 연결될까?"
        idea={
          <>
            두 unit-circle vector의 squared Euclidean distance를 전개하면 angle 차이의
            cosine으로 정리된다. 경계를 사이에 둔 두 위치도 angle 차이는 작으므로
            거리가 작다.
          </>
        }
        formula={String.raw`\|\phi_T(x)-\phi_T(x^{\prime})\|_2^2=2-2\cos\!\left(\frac{2\pi(x-x^{\prime})}{T}\right)`}
        annotatedFormula={String.raw`\underbrace{\|\phi_T(x)-\phi_T(x^{\prime})\|_2^2}_{\text{두 encoding 사이 거리}}=2-2\cos\!\left(\underbrace{\frac{2\pi(x-x^{\prime})}{T}}_{\text{두 시점의 각도 차}}\right)`} mobileFormula={String.raw`\begin{gathered}\underbrace{\|\phi_T(x)-\phi_T(x^{\prime})\|_2^2}_{\text{두 encoding 사이 거리}}\\[8pt]=2-2\cos\!\left(\underbrace{\frac{2\pi(x-x^{\prime})}{T}}_{\text{두 시점의 각도 차}}\right)\end{gathered}`}
        operations={[
          {
            expression: String.raw`\frac{2\pi(x-x^{\prime})}{T}`,
            annotation: [
              "두 시점의 위치 차를 각도로 바꿈",
              "T=24에서 23시·0시는 cos에선 2π/24 차",
            ],
          },
          {
            expression: String.raw`2-2\cos\!\left(\frac{2\pi(x-x^{\prime})}{T}\right)`,
            annotation: [
              "unit vector 두 개의 squared 거리 전개",
              "각도 차가 작을수록 0에 가까움",
              "23시·0시: 2−2cos(2π/24) ≈ 0.068",
            ],
          },
        ]}
        terms={[
          {
            symbol: String.raw`x-x^{\prime}`,
            name: "phase difference",
            description:
              "두 위치의 차이며 cosine의 주기성 때문에 T만큼 다른 값은 같은 위상으로 취급된다.",
          },
          {
            symbol: "2−2cos(·)",
            name: "chord distance squared",
            description:
              "Unit circle의 두 point를 잇는 직선 거리의 제곱이다.",
          },
        ]}
        assumptions={[
          "두 encoding이 같은 T와 같은 phase origin을 쓴다.",
          "거리 해석은 learned model이 이 좌표를 유지해 사용할 때의 input geometry다.",
        ]}
        interpretation="T=24에서 23시와 0시는 angle 2π/24만큼만 떨어져 있지만 scalar encoding에서는 23만큼 떨어진다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>여러 harmonic으로 더 복잡한 주기 모양 만들기</h3>
        <p>
          기본 sin·cos pair는 한 주기에 한 번 부드럽게 변하는 basis다. k=2,3,…의
          harmonic pair를 더하면 하루 안의 두 번의 peak나 날카로운 패턴을 표현하기
          쉬워지지만, 그만큼 feature 수와 overfitting 가능성도 는다. 이 생각은{" "}
          <Link to="/cs/ai/fft">Fourier basis</Link>와 이어지며, seasonality가
          알려져 있고 history가 충분할 때 낮은 frequency부터 추가한다.
        </p>
        <p>
          Month는 길이가 제각각이고 holiday·급여일·billing cycle은 규칙이 뚝뚝
          끊긴다. T=12 encoding 하나에 모든 calendar effect를 맡기지 말고 raw
          category, days-to-holiday, business-day index 같은 별도 causal calendar
          feature를 ablation한다.
        </p>
        <div
          id="paper-time2vec"
          className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
        >
          <p className="text-xs font-bold text-primary">
            논문 읽기 · 고정 주기에서 학습 가능한 시간 표현으로
          </p>
          <p className="mt-2 text-sm font-semibold">
            Time2Vec: Learning a Vector Representation of Time
          </p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Kazemi 등은 linear time coordinate 하나와 학습 가능한 periodic coordinates
            여러 개를 결합한 model-agnostic time representation을 제안했다.
            hour-of-day에 T=24를 고정한 sin·cos pair를 확장한 형태다. 다만 어떤
            dataset에서든 실제 period를 자동으로 올바르게 찾아 주거나 calendar
            irregularity를 풀어 주는 데까지는 보장이 미치지 않는다.
          </p>
          <a
            className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
            href="https://arxiv.org/abs/1907.05321"
            target="_blank"
            rel="noreferrer"
          >
            원 논문의 periodic activation과 실험 범위 보기
          </a>
        </div>
      </div>
    </section>
  );
}
