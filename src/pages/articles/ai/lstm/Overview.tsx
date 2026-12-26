import ExplainedFormula from "@/components/ui/explained-formula";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import LSTMFlowViz from "./viz/LSTMFlowViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">1. 남겨 둘 값과 내보낼 값은 왜 다를까?</h2>
      <LSTMFlowViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="text-lg leading-8">
          이전에 기억해 둔 값이 2다. 그중 절반을 남기고 새로 들어온 값 0.5의 75%를 더하면 얼마가 될까?
          1에 0.375를 더한 1.375다. 그런데 이때 LSTM이 다음 층에 내보내는 값은 약 0.44일 수 있다.
        </p>
        <p>
          기본 순환 신경망은 입력을 하나씩 읽으며 은닉 상태를 갱신한다.
          계산을 거듭하면 과거의 입력이 지금의 결과에 얼마나 영향을 줬는지 알려 주는 신호가 약해질 수 있다.
          LSTM(Long Short-Term Memory)은 값을 이어 갈 <strong>셀 상태 C</strong>를 따로 둔다.
        </p>
        <p>
          셀에 남길 몫과 새로 더할 몫을 정하는 데 각각 비율 하나가 필요하다.
          두 몫을 합친 뒤에는 값을 −1과 1 사이로 바꾸는 함수 tanh를 거쳐 밖으로 보낼 비율을 곱한다.
          이렇게 읽은 값이 <strong>은닉 상태 h</strong>다. 세 비율을 각각 조절하는 장치를 게이트라고 한다.
        </p>
      </div>

      <TermBreakdown
        title="두 상태와 세 게이트"
        description="실제로는 여러 수를 한 줄로 묶은 벡터를 쓴다. 벡터에서 수가 들어가는 자리 하나를 채널이라고 부른다."
        items={[
          {
            term: "셀 상태 Cₜ",
            description: "이전 값에서 남긴 몫과 새로 쓸 몫을 더해 다음 시점으로 넘기는 벡터다.",
            boundary: "각 자리에 어떤 정보를 얼마나 오래 남길지는 학습에 달렸다. 모든 자리가 장기 기억을 맡는다고 볼 수는 없다.",
          },
          {
            term: "은닉 상태 hₜ",
            description: "셀 상태에 tanh를 적용한 뒤 출력 게이트를 곱한 벡터다. 다른 층과 다음 시점의 게이트가 이 값을 입력으로 쓴다.",
            boundary: "셀 값과 다를 수 있고 입력 원문을 따로 저장하지도 않는다.",
          },
          {
            term: "망각 게이트 fₜ",
            description: "이전 셀의 각 값을 얼마나 남길지 정한다. 이름과 달리 f가 클수록 많이 남는다.",
            example: "f=0.9라면 한 시점 뒤에 직접 이어지는 몫은 이전 값의 90%다.",
          },
          { term: "입력 게이트 iₜ", description: "새로 쓸 후보 값 gₜ 중 얼마나 셀에 더할지 정한다." },
          { term: "출력 게이트 oₜ", description: "tanh로 읽은 셀 값에서 얼마를 은닉 상태로 내보낼지 정한다." },
        ]}
      />
      <ContentBoundary article="lstm" />

      <div id="paper-lstm-original" className="not-prose mt-8 scroll-mt-24 border-l border-border/80 pl-4">
        <p className="text-xs font-bold text-primary">논문 해설 · Long Short-Term Memory</p>
        <h3 className="mt-2 text-base font-bold">1997년의 LSTM에는 망각 게이트가 없었다</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          <a href="https://doi.org/10.1162/neco.1997.9.8.1735">1997년 논문</a>은 시간을 거슬러 전달하는 오차 신호가 급격히 사라지는 문제를 다뤘다.
          저자들의 해법은 자기 자신과 연결된 기억 셀과 입력·출력 게이트로 신호를 일정하게 유지하는 것이다.
          지금 쓰는 식에는 나중에 도입한 망각 게이트도 들어간다. 구현마다 다른 세부 규칙까지 원 논문에서 모두 정하지는 않았다.
        </p>
      </div>

      <ExplainedFormula
        question="이전 값과 새 후보를 합쳐 셀 상태를 만들고 은닉 상태를 어떻게 읽을까?"
        idea={<>현재 입력과 직전 은닉 상태로 후보 값을 구한다. 이전 셀 값과 후보 값에 각각 다른 비율을 곱해 더한 뒤, 그 결과를 읽을 때 출력 게이트를 쓴다.</>}
        formula={String.raw`\begin{aligned}g_t&=\tanh(W_g[x_t;h_{t-1}]+b_g)\\C_t&=f_t\odot C_{t-1}+i_t\odot g_t\\h_t&=o_t\odot\tanh(C_t)\end{aligned}`}
        mobileFormula={String.raw`\begin{aligned}u_t&=[x_t;h_{t-1}]\\g_t&=\tanh(W_g u_t+b_g)\\C_t&=f_t\odot C_{t-1}\\&\quad+i_t\odot g_t\\h_t&=o_t\odot\tanh(C_t)\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
g_t&=\underbrace{\tanh(W_g[x_t;h_{t-1}]+b_g)}_{\text{새 후보 만들기}}\\
C_t&=\underbrace{f_t\odot C_{t-1}}_{\text{이전 값에서 남긴 몫}}
    +\underbrace{i_t\odot g_t}_{\text{새로 더할 몫}}\\
h_t&=\underbrace{o_t\odot\tanh(C_t)}_{\text{밖으로 내보낼 값}}
\end{aligned}`}
        operations={[
          { expression: String.raw`\tanh(W_g[x_t;h_{t-1}]+b_g)`, annotation: "현재 입력과 직전 은닉 상태를 이어 붙여 가중치를 곱하고 편향을 더한다. tanh를 거친 후보는 음수도 될 수 있다." },
          { expression: String.raw`f_t\odot C_{t-1}`, annotation: "망각 게이트가 이전 값 2의 절반인 1을 남긴다." },
          { expression: String.raw`i_t\odot g_t`, annotation: "입력 게이트가 후보 0.5의 75%인 0.375를 더한다." },
          { expression: String.raw`o_t\odot\tanh(C_t)`, annotation: "완성된 셀을 tanh로 읽고 출력 게이트를 곱해 은닉 상태를 얻는다." },
        ]}
        terms={[
          { symbol: "C_t", name: "셀 상태", description: "이전 값에서 남긴 몫에 새로 쓴 몫을 더한 결과다." },
          { symbol: "h_t", name: "은닉 상태", description: "현재 시점의 출력이다. 다음 시점의 게이트도 이 값을 읽는다." },
          { symbol: "u_t=[x_t;h_{t-1}]", name: "입력 벡터", description: "시점 t의 입력과 바로 전 시점의 은닉 상태를 순서대로 붙였다." },
          { symbol: "W_g,b_g", name: "가중치와 편향", description: "후보를 만들 때 쓰는 행렬과 벡터다. 둘 다 학습으로 정한다." },
          { symbol: "g_t", name: "후보 값", description: "양수면 셀 값을 늘리고 음수면 줄일 수 있다." },
          { symbol: "f_t,i_t,o_t", name: "게이트", description: "각 자리에서 남길 비율, 더할 비율, 내보낼 비율을 정한다." },
        ]}
        assumptions={[
          "여기서는 셀 상태를 게이트의 입력에 직접 연결하는 피프홀(peephole)이 없는 현대 LSTM을 쓴다.",
          "게이트와 상태는 모두 벡터다. ⊙는 두 벡터에서 같은 자리에 있는 수끼리 곱하라는 뜻이다.",
          "상태를 부르는 이름과 게이트를 저장하는 순서는 라이브러리마다 다를 수 있다.",
        ]}
        interpretation="C는 더한 값을 다음 시점으로 넘기고 h는 다른 층과 다음 게이트에 값을 내보낸다. 계산에서 맡은 역할이 다르다고 C에 장기 기억만, h에 단기 기억만 들어간다고 단정할 수는 없다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>한 자리의 값을 직접 계산해 보자</h3>
        <p>
          이전 셀 값 Cₜ₋₁=2, 후보 gₜ=0.5로 두자(가정). 망각 게이트 fₜ=0.5, 입력 게이트 iₜ=0.75, 출력 게이트 oₜ=0.5다.
          어디까지가 셀에 남고 어디서부터 은닉 상태가 달라질까?
        </p>
        <ol>
          <li>이전 값에서 1이 남을까? 그렇다. 0.5 × 2 = 1이다.</li>
          <li>새로 더하는 몫이 0.375일까? 그렇다. 0.75 × 0.5 = 0.375다.</li>
          <li>은닉 상태도 셀 값 1.375와 같을까? 출력 게이트는 tanh(1.375)의 절반만 내보내므로 hₜ ≈ 0.44다.</li>
        </ol>
        <p>
          망각 게이트와 입력 게이트가 셀 값 1.375를 만들었다. 출력 게이트만 바꾼다면 이 시점의 셀 값은 그대로이고 밖으로 내보낼 값이 달라진다.
        </p>
        <h3>이전 입력의 영향은 어디까지 이어질까?</h3>
        <p>
          같은 매개변수로 매 시점의 계산을 반복하는 모습은 <a href="/cs/ai/rnn">기본 순환 신경망</a>에서 볼 수 있다.
          <a href="/cs/ai/bptt">시간을 거슬러 기울기를 구하는 방법</a>에서는 그 계산을 어디서 끊는지도 다룬다.
          이제 LSTM의 게이트를 계산한 뒤 셀을 직접 잇는 경로에 신호가 얼마나 남는지 따져 보자.
        </p>
        <p>
          시계열을 일정한 길이로 잘라 입력으로 만들 때는 미래 정보가 학습에 섞이지 않게 주의해야 한다.
          이 문제는 <a href="/cs/ai/lstm-timeseries">LSTM으로 시계열을 예측하는 과정</a>에서 다룬다.
        </p>
      </div>
    </section>
  );
}
