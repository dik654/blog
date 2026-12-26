import ExplainedFormula from "@/components/ui/explained-formula";
import M from "@/components/ui/math";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import { codeRefs } from "./codeRefs";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CARRY } from "./viz/Carry.shorts";
import RecurrentStateFlowViz from "./viz/RecurrentStateFlowViz";

export default function Overview({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <>
    <section id="overview" className="mb-20 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">1. 처음 읽은 1은 어디에 남을까?</h2>
      <RecurrentStateFlowViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          1을 넣고 0을 넣었더니 약 0.354가 나왔다. 처음부터 0을 넣으면 결과도 0이다.
          두 경우에 계산기가 받은 0은 같다. 차이는 <strong>먼저 읽은 1이 남긴 값</strong>에서 생긴다.
          순환 신경망(RNN)은 앞에서 계산한 값과 다음 입력을 함께 받는다.
          이렇게 다음 시점으로 넘기는 값을 <strong>은닉 상태</strong>라고 한다.
        </p>
        <p>
          문장에서 ‘개가 사람을’ 다음에 올 단어를 예측할 때도 앞의 두 단어가 단서다.
          두 단어를 한꺼번에 넣는 방법도 있다. 다만 순방향 신경망의 입력층에 단어 벡터를 이어 붙이면
          한 번에 볼 단어 수를 늘릴 때마다 입력 차원과 가중치 수가 늘어난다.
        </p>
        <p>
          RNN은 단어를 하나씩 읽는다. ‘사람을’을 읽을 때는 ‘개가’를 처리한 뒤의 상태를 가져온다.
          둘을 받아 새 상태를 만드는 계산 단위를 <strong>셀</strong>이라고 한다.
          문장이 아무리 길어져도 이 셀에 넘기는 상태의 크기는 같다.
        </p>
      </div>

      <TermBreakdown
        title="‘사람을’을 읽는 순간에 셀 안에서 무슨 일이 일어날까?"
        description="한 단어를 토큰 하나로 두고, 두 번째 시점에 셀이 받는 두 값과 내보내는 값을 구분해 보자."
        items={[
          {
            term: "현재 입력 xₜ",
            description: "이번에 읽은 토큰을 숫자로 나타낸 벡터(임베딩)다. 센서라면 지금 관측한 값들이 들어간다.",
            example: "두 번째 입력 x₂는 ‘사람을’의 임베딩이다.",
            boundary: "입력 하나에는 이번 시점의 관측값만 담는다.",
          },
          {
            term: "직전 상태 hₜ₋₁",
            description: "직전 시점까지 읽은 내용을 H개 숫자로 요약한 벡터다.",
            example: "h₁에는 ‘개가’를 읽고 계산한 값이 들어 있다.",
            boundary: "키와 값(KV)을 위치별로 저장하는 캐시처럼 앞선 토큰의 값을 골라 읽을 수는 없다.",
          },
          {
            term: "상태 갱신 규칙 fθ",
            description: "현재 입력과 직전 상태로 새 상태를 계산하는 규칙이다.",
            example: "세 토큰을 읽어도 가중치 Wₓₕ, Wₕₕ와 편향 bₕ는 한 벌만 쓴다.",
            boundary: "시점마다 별도의 층을 만들어 세 층을 학습하지 않는다.",
          },
          {
            term: "새 상태 hₜ",
            description: "현재 입력까지 반영한 요약이다. 다음 시점의 셀과 출력을 계산하는 층에 이 값을 넘긴다.",
            example: "앞 그림에서 x₂가 0이어도 h₁의 영향이 남아 h₂는 약 0.354였다.",
            boundary: "어떤 정보가 오래 남을지는 학습 목표와 상태에 담을 수 있는 정보량에 달렸다.",
          },
        ]}
      />

      <ContentBoundary article="rnn" />

    </section>
    <section id="state-step" className="mb-20 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">2. 두 번째 입력이 0인데 왜 상태는 0이 아닐까?</h2>
      <ShortExplainer spec={CARRY} />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          그림에서는 입력과 상태를 각각 숫자 하나로 나타냈다. 매번 현재 입력에 0.5를 곱하고
          직전 상태에 0.8을 곱한다. 두 결과에 편향까지 더하는 계산을 아핀 변환이라고 한다.
          이 예에서 편향은 0이다.
        </p>
        <p>
          합에 활성화 함수 <M>{"\\tanh"}</M>를 적용하면 −1과 1 사이의 새 상태가 나온다.
          이 계산을 식으로 쓰면 <M>{"h_t=\\tanh(0.8h_{t-1}+0.5x_t)"}</M>다.
        </p>
        <p>
          초기 상태 <M>{"h_0=0"}</M>에서 입력 <M>{"x_1=1"}</M>을 받으면 합이 0.5다.
          첫 상태는 <M>{"h_1=\\tanh(0.5)\\approx0.462"}</M>다.
          다음에는 <M>{"x_2=0"}</M>이므로 직전 상태에 0.8을 곱한 항만 남는다.
          곱한 값은 약 0.370이고, <M>{"h_2=\\tanh(0.8h_1)\\approx0.354"}</M>가 된다.
        </p>
        <p>
          세 번째로 1을 넣으면 합은 약 0.783이고 새 상태는 약 0.654다.
          첫 번째와 세 번째 입력은 둘 다 1이지만 그 직전의 상태가 달라서 결과가 달라졌다.
          그림과 본문에서는 소수 셋째 자리까지만 표시하고, 다음 계산에는 반올림하기 전 값을 썼다.
        </p>
      </div>

      <ExplainedFormula
        question="입력과 상태의 크기가 다르면 어떻게 더할까?"
        idea={<>두 벡터에 각각 가중치 행렬을 곱해 길이를 H로 맞춘다. 두 결과와 편향을 더한 뒤 각 좌표에 <M>{"\\tanh"}</M>를 적용한다.</>}
        formula={String.raw`a_t=W_{xh}x_t+W_{hh}h_{t-1}+b_h,\qquad h_t=\tanh(a_t)`}
        mobileFormula={String.raw`\begin{aligned}
a_t&=W_{xh}x_t\\
&\quad+W_{hh}h_{t-1}\\
&\quad+b_h\\
h_t&=\tanh(a_t)
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
a_t&=\underbrace{W_{xh}x_t}_{\text{현재 입력을 변환}}\\
&\quad+\underbrace{W_{hh}h_{t-1}}_{\text{직전 상태를 변환}}+b_h\\[3pt]
h_t&=\underbrace{\tanh(a_t)}_{\text{각 좌표의 범위 제한}}
\end{aligned}`}
        operations={[
          { expression: String.raw`W_{xh}x_t`, annotation: ["입력의 D개 좌표를", "상태의 H개 좌표로 변환"] },
          { expression: String.raw`W_{hh}h_{t-1}`, annotation: ["직전 상태의 H개 좌표를", "새 상태에 맞게 변환"] },
          { expression: String.raw`\tanh(a_t)`, annotation: ["합의 각 좌표를", "−1과 1 사이로 제한"] },
        ]}
        terms={[
          { symbol: "x_t\\in\\mathbb{R}^{D}", name: "현재 입력", description: "t번째 토큰의 임베딩이나 센서 관측값이다." },
          { symbol: "h_t\\in\\mathbb{R}^{H}", name: "은닉 상태", description: "지금까지 읽은 내용을 H차원으로 요약한 값이다. 직전 상태도 크기가 같다." },
          { symbol: "W_{xh}\\in\\mathbb{R}^{H\\times D}", name: "입력 가중치", description: "현재 입력을 상태와 같은 크기로 바꾼다." },
          { symbol: "W_{hh}\\in\\mathbb{R}^{H\\times H}", name: "순환 가중치", description: "직전 상태의 각 좌표가 새 상태에 미치는 영향을 조절한다." },
          { symbol: "b_h\\in\\mathbb{R}^{H}", name: "편향", description: "두 행렬 곱의 결과에 좌표별로 더하는 값이다." },
        ]}
        assumptions={["엘먼 방식의 기본 RNN 셀에 tanh를 쓴다.", "한 입력열만 나타내려고 배치 차원을 생략했다.", "초기 상태 h₀는 0으로 두거나 학습할 수 있다."]}
        interpretation="입력열이 길어져도 두 가중치 행렬은 한 벌만 쓴다. 각 시점의 상태를 계산하려면 직전 상태가 필요하므로 모든 시점을 동시에 처리할 수는 없다."
      />
      <CodeViewButton onClick={() => onCodeRef("recurrence-formula", codeRefs["recurrence-formula"])} />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          <a href="https://github.com/pytorch/pytorch/blob/v2.13.0/torch/nn/modules/rnn.py#L1391-L1552">PyTorch 2.13의 RNNCell</a>은
          두 가중치를 <code>weight_ih</code>와 <code>weight_hh</code>에 담는다.
          코드 창은 해당 부분을 줄여 보여 준다. 입력 쪽 편향과 상태 쪽 편향을 더하면 식의 <M>{"b_h"}</M>가 된다.
        </p>
        <h3>같은 상태에 이른 두 문장을 구별할 수 있을까?</h3>
        <p>
          같은 셀로 첫 단어만 다른 두 문장을 읽다가 똑같은 상태에 이르렀다고 하자.
          이후 같은 단어를 넣으면 두 경우 모두 같은 상태와 입력을 받는다. 계산 규칙이 일정하다면 다음 상태도 같다.
          그 상태만 받는 출력층은 두 문장에 똑같은 예측 분포를 내놓는다.
          이때는 첫 단어를 구분하던 정보가 이미 사라졌다.
        </p>
        <p>
          컴퓨터가 좌표 하나를 저장하는 정밀도에는 한계가 있다. 상태의 차원 H를 고정하면
          가능한 상태의 수도 유한하다. 반면 입력 길이에 제한이 없으면 서로 다른 입력열의 수는 끝없이 늘어난다.
          H를 키우면 더 많이 담을 수 있지만 계산 비용도 늘고, 원문을 언제나 복원할 수 있다는 보장은 없다.
        </p>
        <p>
          이런 요약을 손실 압축이라고 한다. 갱신을 거듭하면 여러 특징이 섞이고,
          앞선 입력의 영향은 약해지기도 강해지기도 한다.
          무엇이 얼마나 오래 남을지는 순환 가중치, 활성화 함수의 미분값과 학습 목표에 달렸다.
          실제 모델에서는 앞부분만 다른 입력열을 넣고 시점별 상태와 예측이 언제부터 비슷해지는지 비교해 볼 수 있다.
        </p>
      </div>

      <div id="paper-elman" className="not-prose mt-8 scroll-mt-24 border-l border-border/80 pl-4">
        <p className="text-sm font-bold text-primary">
          <a href="https://doi.org/10.1207/s15516709cog1402_1">엘먼(1990) · Finding Structure in Time</a>
        </p>
        <h3 className="mt-2 text-base font-bold">엘먼은 직전의 은닉 상태를 어디에 복사했을까?</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          엘먼의 <a href="https://pages.ucsd.edu/~rbelew/courses/readings/elman90-fsit.pdf#page=6">논문 그림 2</a>에서
          은닉층의 각 활성값은 다음 시점의 문맥 층에 그대로 복사된다.
          복사할 때 쓰는 연결의 가중치는 1로 고정하고, 그 값이 다음 은닉층에 미치는 영향은 학습했다.
          논문에서는 문맥 층의 초깃값을 0.5로 두었다. 위에서 0으로 시작한 계산은 원리를 설명하기 위한 예다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          엘먼은 글자와 단어를 예측하는 실험을 하고 은닉 상태에 어떤 패턴이 나타나는지 분석했다.
          신경망이 시간에 따른 구조를 포착한 범위는 당시 실험에 쓴 작은 신경망과 인공 언어, 학습 조건에 한정된다.
          원문을 손실 없이 저장하거나 아무리 멀리 떨어진 정보도 연결해 배운다는 보장은 없다.
        </p>
      </div>
    </section>
    </>
  );
}
