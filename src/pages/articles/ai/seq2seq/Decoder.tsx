import ExplainedFormula from "@/components/ui/explained-formula";
import AutoregressiveDecodeViz from "./viz/AutoregressiveDecodeViz";
import BeamScoreViz from "./viz/BeamScoreViz";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";

export default function Decoder({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="decoder" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">‘고마워’에서 끝낼까, ‘요’를 더 붙일까?</h2>
      <AutoregressiveDecodeViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          디코더는 인코더가 넘긴 상태에서 시작 토큰 SOS를 읽고 ‘고마워’를 고른다(가정).
          ‘고마워’를 다시 넣어 ‘요’를 고른 뒤 ‘요’를 넣었을 때 EOS가 나오면 번역은 ‘고마워요’로 끝난다.
          EOS가 나오지 않아도 미리 정한 최대 길이에 이르면 생성을 멈춘다.
        </p>
        <p>
          각 시점에는 직전 토큰의 임베딩과 이전 상태로 새 상태를 구한다.
          새 상태에서 어휘 목록의 토큰마다 점수인 로짓을 구하고 소프트맥스로 확률을 계산한다.
          다음 입력은 지금 어떤 토큰을 고르느냐에 달려 있어 실제 번역은 차례대로 진행된다.
        </p>
        <p>
          지금까지 쓴 앞부분을 접두사라고 한다. 매번 가장 확률이 높은 토큰 하나만 고르는 방식을 탐욕 탐색이라고 한다.
          첫 토큰에서 ‘고마워’가 0.6이고 ‘감사’가 0.4라면 ‘감사’는 탈락한다(가정).
          그 뒤를 한 토큰 더 본다면 순위가 바뀔까?
        </p>
      </div>
      <BeamScoreViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          빔 탐색은 누적 점수가 높은 접두사를 여러 개 남긴다. 남기는 후보 수가 빔의 폭이다.
          폭이 2라면 첫 토큰에서 ‘감사’도 남는다.
          ‘고마워’ 뒤에 ‘요’를 붙이는 경로의 확률은 0.6 × 0.5다. ‘감사’ 뒤에 ‘해요’를 붙이는 경로는 0.4 × 0.9다.
        </p>
        <p>
          두 토큰까지의 확률은 ‘감사해요’ 쪽이 더 크다.
          두 접두사를 각각 두 개 이상으로 늘렸다면 후보가 네 개 이상이다.
          그림에는 그중 세 개만 표시했다. 자연로그로 계산한 누적 점수는 순서대로 약 −1.02, −1.20, −1.71이다.
        </p>
      </div>

      <ExplainedFormula
        question="접두사에 토큰 하나를 붙이면 디코더 상태와 누적 점수는 어떻게 달라질까?"
        idea={<>직전 토큰으로 상태를 갱신하고 다음 토큰의 확률을 구한다. 각 후보의 누적 점수에 이번에 붙인 토큰의 로그 확률을 더하면 길어진 후보끼리 비교할 수 있다.</>}
        formula={String.raw`\begin{aligned}u_t&=e(y_{t-1})\\s_t&=\operatorname{LSTM}_D(u_t,s_{t-1})\\p_t&=\operatorname{softmax}(W_os_t+b_o)\\q_t&=q_{t-1}+\log p_t[y_t]\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}u_t=e(y_{t-1})\\s_t=\operatorname{LSTM}_D(u_t,s_{t-1})\\p_t=\operatorname{softmax}(W_os_t+b_o)\\q_t=q_{t-1}+\log p_t[y_t]\end{gathered}`}
        annotatedFormula={String.raw`\begin{aligned}u_t&=\underbrace{e(y_{t-1})}_{\text{직전 토큰의 임베딩}}\\s_t&=\underbrace{\operatorname{LSTM}_D(u_t,s_{t-1})}_{\text{상태 갱신}}\\p_t&=\underbrace{\operatorname{softmax}(W_os_t+b_o)}_{\text{다음 토큰의 확률 분포}}\\q_t&=q_{t-1}+\underbrace{\log p_t[y_t]}_{\text{고른 토큰의 로그 확률}}\end{aligned}`}
        operations={[
          { expression: String.raw`e(y_{t-1})`, annotation: "직전에 고른 토큰을 벡터로 바꾼다. 처음에는 t=1이고 y₀은 SOS다." },
          { expression: String.raw`\operatorname{LSTM}_D(u_t,s_{t-1})`, annotation: "인코더에서 받은 초깃값으로 시작한다. 직전 상태와 입력을 사용해 원문과 이미 쓴 번역을 함께 요약한다." },
          { expression: String.raw`\operatorname{softmax}(W_os_t+b_o)`, annotation: "은닉 상태에서 각 토큰의 로짓을 구한다. 소프트맥스를 적용하면 확률의 합이 1이 된다." },
          { expression: String.raw`\log p_t[y_t]`, annotation: "선택한 토큰의 로그 확률을 직전 점수에 더한다. 빔 탐색에서는 이 합으로 후보의 순위를 정한다." },
        ]}
        terms={[
          { symbol: "s_t", name: "디코더 상태", description: "원문과 지금까지 입력한 번역 토큰의 정보를 담는다." },
          { symbol: "p_t", name: "다음 토큰의 확률 분포", description: "여기서는 현재 접두사 뒤에 올 수 있는 어휘 전체의 확률을 묶어 쓴다." },
          { symbol: "p_t[y_t]", name: "선택한 토큰의 확률", description: "앞에서 번역문 전체의 확률을 구할 때 곱한 값 하나에 해당한다." },
          { symbol: "W_o,b_o", name: "출력층의 매개변수", description: "디코더의 은닉 상태를 어휘 목록의 크기에 맞는 로짓 벡터로 바꾼다." },
          { symbol: "q_t", name: "누적 점수", description: "0에서 출발해 선택한 토큰의 로그 확률을 차례로 더한 값이다." },
        ]}
        assumptions={[
          "상태를 갱신하는 식에서는 셀 상태까지 s로 묶어 썼다. 출력층에는 은닉 상태를 넣는다.",
          "작업에 따라 빔 점수를 길이로 정규화하거나 원문에서 빠뜨린 부분에 감점을 줄 수 있다.",
        ]}
        interpretation="빔의 폭을 늘리면 살펴볼 접두사가 늘어난다. 모델이 준 확률이 더 높다고 번역이 꼭 더 좋지는 않다. 탐색에 쓸 계산량, 특정 길이를 선호하는 편향, 응답 시간을 함께 확인해야 한다."
      />
      <CodeViewButton
        onClick={() => onCodeRef("decoder-step", codeRefs["decoder-step"])}
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          예제 코드의 디코더는 직전 토큰을 임베딩으로 바꾼 뒤 GRU와 출력층을 거쳐 로짓을 구한다.
          정답을 주지 않으면 점수가 가장 높은 토큰 하나를 다음 입력으로 쓴다.
          이 구현은 중간에 EOS가 나와도 반복문을 끝내지 않고 정해 둔 최대 길이까지 계산한다.
        </p>
      </div>
    </section>
  );
}
