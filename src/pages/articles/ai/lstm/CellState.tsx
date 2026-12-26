import ExplainedFormula from "@/components/ui/explained-formula";
import CellPathsViz from "./viz/CellPathsViz";
import TruncationHorizonViz from "./viz/TruncationHorizonViz";

export default function CellState() {
  return (
    <section id="cell-state" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">3. 100번을 지나도 남는 신호</h2>
      <CellPathsViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          망각 게이트가 매번 0.99라면 100번 뒤에도 거의 다 남을까?
          셀과 셀을 직접 잇는 경로만 따라가면 처음 값의 약 36.6%가 남는다. 매번 줄어든 값에 다시 0.99를 곱하기 때문이다.
        </p>
        <p>
          이전 셀 값 Cₜ₋₁을 아주 조금 바꿨을 때 다음 값 Cₜ가 얼마나 달라지는지 보자.
          다른 계산 결과를 고정하면 이전 값에 망각 게이트 fₜ를 곱한 항만 달라진다.
          이때 변화량의 비율을 나타내는 미분값은 fₜ다. 기울기를 거꾸로 전달할 때도 이 비율을 곱한다.
        </p>
        <p>
          실제 계산에는 다른 경로도 있다. Cₜ₋₁이 바뀌면 그 값을 읽은 은닉 상태 hₜ₋₁도 바뀔 수 있다.
          이전 은닉 상태와 현재 입력으로 게이트와 후보를 계산하므로 이들을 거쳐 Cₜ에 이르는 영향도 생긴다.
        </p>
      </div>

      <ExplainedFormula
        question="시점 k의 셀 값이 조금 달라지면 그 변화가 직접 경로로 시점 t까지 얼마나 전해질까?"
        idea={<>한 시점마다 망각 게이트가 정한 비율만큼 변화가 전해진다. 연쇄 법칙에 따라 중간에 만난 비율을 모두 곱한다. 로그를 취하면 긴 곱셈을 덧셈으로 바꿀 수 있다.</>}
        formula={String.raw`\begin{aligned}\left.\frac{\partial C_t}{\partial C_{t-1}}\right|_{\rm direct}&=f_t\\[3pt]R_{k\to t}&=\left.\frac{\partial C_t}{\partial C_k}\right|_{\rm direct}=\prod_{j=k+1}^{t}f_j\\[3pt]\log R_{k\to t}&=\sum_{j=k+1}^{t}\log f_j\end{aligned}`}
        mobileFormula={String.raw`\begin{aligned}\left.\frac{\partial C_t}{\partial C_{t-1}}\right|_{\rm direct}&=f_t\\[3pt]R_{k\to t}&=\left.\frac{\partial C_t}{\partial C_k}\right|_{\rm direct}\\&=\prod_{j=k+1}^{t}f_j\\[3pt]\log R_{k\to t}&=\sum_{j=k+1}^{t}\log f_j\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
\left.\frac{\partial C_t}{\partial C_{t-1}}\right|_{\rm direct}
 &=\underbrace{f_t}_{\text{한 번에 남는 비율}}\\[3pt]
R_{k\to t}
 &=\left.\frac{\partial C_t}{\partial C_k}\right|_{\rm direct}
 =\underbrace{\prod_{j=k+1}^{t}f_j}_{\text{시점별 비율의 곱}}\\[3pt]
\log R_{k\to t}
 &=\underbrace{\sum_{j=k+1}^{t}\log f_j}_{\text{로그를 취한 뒤의 합}}
\end{aligned}`}
        operations={[
          { expression: String.raw`f_t`, annotation: "셀을 직접 잇는 항을 이전 셀 값으로 미분하면 망각 게이트가 남는다." },
          { expression: String.raw`\prod_{j=k+1}^{t}f_j`, annotation: "시점 k 다음부터 t까지 각 비율을 곱해 처음 변화가 얼마나 남는지 구한다." },
          { expression: String.raw`\sum_{j=k+1}^{t}\log f_j`, annotation: "긴 곱이 너무 작아지면 각 비율의 로그를 더해 감소 속도를 더 안정적으로 계산한다." },
        ]}
        terms={[
          { symbol: "R_{k\\to t}", name: "직접 경로에 남은 비율", description: "시점 k의 변화 중에서 셀만 거쳐 t까지 전달된 몫이다." },
          { symbol: "f_j", name: "망각 게이트", description: "시점 j에 해당 자리에서 이전 셀 값을 남기는 비율이다." },
          { symbol: "\\prod_j", name: "시간에 따른 곱", description: "직접 연결을 따라 각 시점의 미분값을 차례대로 곱한다." },
          { symbol: "\\sum_j\\log f_j", name: "로그 합", description: "시점마다 구한 로그를 평균한 값에 시점 수를 곱한 결과다. 평균이 0에 가까울수록 신호가 천천히 줄어든다." },
        ]}
        assumptions={[
          "셀 한 자리에서 직접 이어지는 경로만 계산했다. 은닉 상태와 게이트를 거치는 간접 경로는 제외한다.",
          "셀 상태가 벡터면 이 식을 자리마다 적용한다. 전체 미분을 모은 야코비 행렬에는 다른 자리끼리 주고받은 영향도 들어간다.",
        ]}
        interpretation="f=0.99가 100번 이어지면 0.99¹⁰⁰ ≈ 0.366이다. 한 번에 1에 가까운 비율을 남겨도 전체 구간의 곱은 작아진다. 전체 미분을 알려면 다른 경로에서 전해진 변화까지 더해야 한다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>셀을 잇는 덧셈과 잔차 연결은 어디가 닮았을까?</h3>
        <p>
          망각 게이트가 1에 가까우면 이전 셀 값을 거의 그대로 두고 새 값을 더한다.
          이때는 매번 비선형 함수를 거치는 기본 순환 신경망보다 기울기가 오래 남을 수 있다.
          신경망의 층을 건너 입력을 변환 결과에 더하는 잔차 연결도 비슷한 이유로 학습을 돕는다.
        </p>
        <p>
          잔차 연결은 한 층의 입력을 더하는 지름길이다. LSTM은 시간에 따라 바뀌는 입력을 보고 게이트가 이전 상태에서 얼마나 남기고 무엇을 고칠지 정한다.
          덧셈을 쓴다는 공통점만으로 두 구조에서 상태가 맡은 역할까지 같다고 볼 수는 없다.
        </p>
        <h3>기울기가 너무 커지거나 중간에서 끊길 때</h3>
        <p>
          게이트와 순환 가중치를 거치는 다른 경로에서는 야코비 행렬을 곱하는 동안 기울기가 폭발할 수 있다.
          이를 막으려고 기울기의 크기가 정한 한도를 넘으면 줄이는 기울기 클리핑을 함께 쓰기도 한다.
        </p>
      </div>

      <TruncationHorizonViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          입력 8개를 읽는 동안 4개마다 역전파를 끊는다고 하자(가정).
          4번째 셀과 은닉 상태의 값은 5번째 계산에 넘기되, 기울기가 돌아가는 연결은 그 자리에서 끊는다.
          이렇게 계산을 일정한 구간으로 나눠 학습하는 방법을 절단 역전파(truncated BPTT)라고 한다.
        </p>
        <p>
          1번째 입력은 8번째 출력에 영향을 줄 수 있다. 하지만 8번째 손실에서 출발한 기울기는 5번째까지만 돌아간다.
          1~4번째 계산으로 이 손실의 기울기가 직접 전달되지는 않는다.
        </p>
        <p>
          토큰 1024개에 걸쳐 상태를 넘기면서 128개마다 연결을 끊는다면 어떨까? 마지막 손실의 기울기는 마지막 128개 구간만 거슬러 간다.
          추론에서 과거 입력이 미치는 범위와 학습에서 기울기가 닿는 범위는 따로 확인해야 한다.
        </p>
        <h3>구현을 바꾸기 전에 확인할 값</h3>
        <p>
          게이트 순서와 저장 형식의 버전을 기록하고 첫 예시에서 C=1.375, h≈0.44가 나오는지 비교한다.
          세 게이트가 각각 0과 1에 가까울 때도 시험해 보자. 상태를 초기화하거나 그대로 이어 갈 때도 기준 구현과 결과가 맞아야 한다.
        </p>
        <p>
          학습에서는 직접 경로에 남은 비율과 기울기의 크기를 재고, 정한 경계에서 역전파가 멈추는지 확인한다.
          배포 뒤 이 조건을 벗어나면 이전 구현으로 되돌릴 수 있도록 기준과 절차를 정해 둔다.
        </p>
        <p>
          문장을 번역할 때도 어디까지 상태를 넘길지 정해야 한다.
          <a href="/cs/ai/seq2seq">다음 글</a>에서는 원문을 읽어 얻은 마지막 상태로 번역을 시작하는 과정을 살펴본다.
        </p>
      </div>
    </section>
  );
}
