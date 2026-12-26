import ExplainedFormula from "@/components/ui/explained-formula";
import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import { codeRefs } from "./codeRefs";
import FusedGateSplitViz from "./viz/FusedGateSplitViz";
import ForgetBiasDecayViz from "./viz/ForgetBiasDecayViz";

export default function Gates({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="gates" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">2. 세 게이트가 각 자리의 비율을 정한다</h2>
      <FusedGateSplitViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          앞에서 쓴 0.5와 0.75는 어디서 나왔을까?
          세 게이트가 읽는 값은 현재 입력 xₜ와 직전 은닉 상태 hₜ₋₁이다. 점수를 계산할 때는 게이트마다 다른 가중치와 편향을 쓴다.
          점수를 0과 1 사이의 비율로 바꾸는 함수가 <strong>시그모이드(σ)</strong>다.
        </p>
        <p>
          망각 게이트 하나만 봐도 자리마다 남길 비율을 따로 정한다.
          이 비율이 0에 가까운 자리에서는 이전 값을 거의 지우고, 1에 가까운 자리에서는 거의 그대로 둔다.
          점수가 양쪽 끝으로 치우쳐 시그모이드가 포화되면 점수를 바꿔도 비율이 거의 변하지 않는다. 게이트 자체를 학습하는 기울기도 그만큼 작아진다.
        </p>
      </div>

      <ExplainedFormula
        question="세 게이트와 후보 값을 한꺼번에 계산하면 왜 네 묶음이 나올까?"
        idea={<>네 계산에 쓰는 입력은 같으니 가중치를 한 행렬로 묶어 한 번에 곱할 수 있다. 결과를 넷으로 나눠 세 묶음은 비율로, 나머지 하나는 셀에 쓸 값으로 바꾼다.</>}
        formula={String.raw`\begin{aligned}u_t&=[x_t;h_{t-1}]\\a_t&=Wu_t+b\\a_t&=\begin{bmatrix}a_f\\a_i\\a_g\\a_o\end{bmatrix}\\[3pt]f_t&=\sigma(a_f),\quad i_t=\sigma(a_i)\\g_t&=\tanh(a_g),\quad o_t=\sigma(a_o)\end{aligned}`}
        mobileFormula={String.raw`\begin{aligned}u_t&=[x_t;h_{t-1}]\\a_t&=Wu_t+b\\&=[a_f;a_i;a_g;a_o]\\f_t&=\sigma(a_f)\\i_t&=\sigma(a_i)\\g_t&=\tanh(a_g)\\o_t&=\sigma(a_o)\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
u_t&=\underbrace{[x_t;h_{t-1}]}_{\text{두 입력 연결}}\\
a_t&=\underbrace{Wu_t+b}_{\text{네 묶음을 한 번에 계산}}\\
(a_f,a_i,a_g,a_o)&=\underbrace{\operatorname{split}_{4}(a_t)}_{\text{길이 }H\text{씩 분리}}\\
(f_t,i_t,o_t)&=\underbrace{\sigma(a_f,a_i,a_o)}_{\text{비율 세 개}}\\
g_t&=\underbrace{\tanh(a_g)}_{\text{부호가 있는 후보}}
\end{aligned}`}
        operations={[
          { expression: String.raw`[x_t;h_{t-1}]`, annotation: "현재 입력 뒤에 직전 은닉 상태를 붙인다." },
          { expression: String.raw`Wu_t+b`, annotation: "한 번의 행렬 곱에 편향을 더해 네 묶음의 점수를 구한다." },
          { expression: String.raw`\operatorname{split}_{4}(a_t)`, annotation: "길이 4H를 H씩 나눠 망각, 입력, 후보, 출력 순서로 읽는다." },
          { expression: String.raw`\sigma(a_f,a_i,a_o)`, annotation: "세 구간의 각 점수에 시그모이드를 적용해 0과 1 사이의 비율을 구한다." },
          { expression: String.raw`\tanh(a_g)`, annotation: "후보 구간에는 tanh를 써서 −1과 1 사이의 값을 만든다." },
        ]}
        terms={[
          { symbol: "W,b", name: "가중치와 편향", description: "세 게이트와 후보에 쓰는 가중치를 한 행렬에, 편향을 한 벡터에 모았다." },
          { symbol: "a_f,a_i,a_o", name: "게이트 점수", description: "시그모이드를 적용하기 전의 값이라 0보다 작거나 1보다 클 수도 있다." },
          { symbol: "a_g", name: "후보 점수", description: "셀에 기록할 후보 값을 만들기 전에 구한 점수다." },
          { symbol: "u_t", name: "공통 입력", description: "현재 관측값과 직전 은닉 상태를 이은 벡터다." },
          { symbol: "H", name: "은닉 상태의 크기", description: "기본 LSTM에서 은닉 상태와 각 게이트에 들어가는 수의 개수다." },
        ]}
        assumptions={[
          "여기서는 f, i, g, o 순으로 적었다. 저장 순서는 i, f, g, o 또는 i, f, o, g처럼 라이브러리마다 다를 수 있다.",
          "은닉 상태의 크기가 H이면 네 묶음의 길이는 4H다. 편향을 저장하는 방식이나 별도의 투영층을 쓰는지에 따라 매개변수 수가 달라진다.",
        ]}
        interpretation="가중치를 한꺼번에 곱해도 각 구간의 역할은 다르다. 셋째와 넷째 구간을 바꿔 읽어도 크기는 같다. 하지만 시그모이드와 tanh를 엉뚱한 점수에 적용해 결과가 달라진다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>입력 3개와 은닉 상태 2개를 쓰면 매개변수는 몇 개일까?</h3>
        <p>
          입력 크기 D=3, 은닉 상태 크기 H=2로 두고 출력 한 자리마다 편향을 하나씩 쓴다고 하자(가정).
          한 자리에는 현재 입력에 곱할 가중치 3개와 직전 은닉 상태에 곱할 가중치 2개, 편향 1개가 필요하다.
        </p>
      </div>
      <ExplainedFormula
        question="가중치와 편향을 더하면 왜 48개가 될까?"
        idea={<>길이 2인 묶음이 넷이므로 모두 8자리다. 한 자리에 필요한 6개를 곱하면 된다.</>}
        formula={String.raw`N=4H(D+H+1)=4\times2\times6=48`}
        mobileFormula={String.raw`\begin{aligned}N&=4H(D+H+1)\\&=4\times2\times6\\&=48\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}N&=\underbrace{4H}_{\text{전체 자리 수}}\times\underbrace{(D+H+1)}_{\text{한 자리의 매개변수}}\\&=4\times2\times6=48\end{aligned}`}
        operations={[
          { expression: String.raw`4H`, annotation: "세 게이트와 후보에 각 2자리씩 총 8자리가 필요하다." },
          { expression: String.raw`(D+H+1)`, annotation: "입력과 은닉 상태의 가중치 5개에 편향 1개를 더해 6개를 센다." },
        ]}
        terms={[
          { symbol: "N", name: "매개변수 수", description: "셀 하나가 여러 시점에 걸쳐 함께 쓰는 가중치와 편향의 개수다." },
          { symbol: "D,H", name: "두 입력의 크기", description: "현재 입력은 3자리이고 직전 은닉 상태는 2자리다." },
        ]}
        assumptions={["피프홀과 별도의 투영층이 없다. 한 자리의 편향은 하나로 합쳐 센다."]}
        interpretation="이 조건에서 48개다. 입력 쪽과 은닉 상태 쪽의 편향을 따로 저장하는 구현은 두 편향을 각각 세야 한다."
      />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          아래 PyTorch의 <code>LSTMCell</code> 예제는 입력과 은닉 상태에 곱할 행렬을 따로 둔다.
          각 행렬은 네 묶음에 해당하는 4H행을 갖는다. <code>num_chunks=4</code>는 묶음 수를 뜻한다.
          가중치를 옮길 때는 구간 순서와 편향의 배치부터 살핀다. 같은 입력에서 두 구현의 출력이 일치하는지도 확인해야 한다.
        </p>
      </div>
      <CodeViewButton onClick={() => onCodeRef("gate-formula", codeRefs["gate-formula"])} />

      <div id="paper-forget-gate" className="not-prose mt-8 scroll-mt-24 border-l border-border/80 pl-4">
        <p className="text-xs font-bold text-primary">논문 해설 · Learning to Forget</p>
        <h3 className="mt-2 text-base font-bold">입력이 계속 이어지면 언제 지난 값을 지워야 할까?</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          연속 예측에서는 한 사건이 끝나고 다음 사건이 시작되는 시점을 밖에서 알려 주지 않을 수 있다.
          <a href="https://doi.org/10.1162/089976600300015015">Gers와 Schmidhuber, Cummins</a>는 오래된 셀 값을 지우려고 망각 게이트를 도입했다.
          이 연구는 오늘날 흔히 쓰는 망각 게이트가 1997년 원형에 더해진 배경을 보여 준다.
          모든 자리에서 오래 기억할수록 좋다거나 편향을 언제나 1로 둬야 한다는 뜻으로 읽어서는 안 된다.
        </p>
      </div>

      <div id="paper-lstm-odyssey" className="not-prose mt-6 scroll-mt-24 border-l border-border/80 pl-4">
        <p className="text-xs font-bold text-primary">논문 해설 · LSTM: A Search Space Odyssey</p>
        <h3 className="mt-2 text-base font-bold">어떤 부분을 바꿨을 때 성능 차이가 컸을까?</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          <a href="https://arxiv.org/abs/1503.04069">Greff 등</a>은 게이트, 활성화 함수, 피프홀 등을 바꾼 LSTM 변형 여덟 가지를 비교했다.
          세 과제에서 실험을 5,400번 실행한 결과 망각 게이트와 출력 활성화 함수의 영향이 가장 컸다.
          이 결과는 논문에서 다룬 과제와 탐색 범위, 실험 예산에 한정된다.
          다른 과제나 하드웨어에서도 순위가 같거나 특정 라이브러리의 기본 설정이 늘 좋다고 볼 수는 없다.
        </p>
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>망각 게이트의 편향을 1로 두면 얼마나 오래 남을까?</h3>
        <p>
          다른 항이 같다면 편향을 높일수록 이전 셀 값이 더 많이 남는다.
          다른 항이 0이라면 초기 비율이 0.5보다 커져 직접 이어지는 신호가 너무 빨리 줄어드는 일을 늦출 수 있다.
          여러 구조를 비교한 Jozefowicz 등의 대규모 실험이 한 예다. 이 실험에서 망각 게이트의 초기 편향을 1로 두자 기준 모델의 성능이 좋아졌다.
        </p>
      </div>

      <ForgetBiasDecayViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          다른 항의 합이 0일 때 편향 1을 넣으면 f = σ(1) ≈ 0.731이다.
          같은 비율을 20번 곱하면 직접 경로에는 0.731²⁰ ≈ 0.0019만 남는다.
          편향을 1로 두어도 원하는 기간만큼 기억이 유지된다는 보장은 없다.
        </p>
        <p>
          이후의 비율은 학습에 따라 달라진다. 라이브러리의 기본값과 정규화 방식, 입력이 바뀔 때 상태를 초기화하는 기준도 함께 살펴야 한다.
        </p>
      </div>
    </section>
  );
}
