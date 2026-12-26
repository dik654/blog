import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import ConditionalSequenceViz from "./viz/ConditionalSequenceViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Thank you는 왜 ‘고마워’ 한 토큰으로도 번역될까?</h2>
      <ConditionalSequenceViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          영어로 쓴 “Thank you”를 한국어로는 “고마워”나 “고마워요”로 옮길 수 있다.
          원문을 Thank와 you로 나누고 ‘고마워’와 ‘요’를 각각 한 토큰으로 세어 보자(가정).
          원문은 두 토큰이지만 짧은 번역은 한 토큰이면 충분하다.
        </p>
        <p>
          분류 문제라면 입력에 이름표 하나를 붙이면 된다. 번역에서는 원문과 어순이 달라지기도 하고 어디서 문장을 끝낼지도 정해야 한다.
          음성을 글로 옮기거나 긴 글을 요약할 때, 사진을 보고 설명을 쓸 때도 입력을 바탕으로 새 문장을 만든다.
        </p>
        <p>
          이런 일을 하는 시퀀스 변환 모델을 Seq2Seq(sequence-to-sequence)라고 한다.
          입력을 순서대로 읽는 쪽이 인코더이고, 읽은 내용을 바탕으로 출력을 이어 쓰는 쪽이 디코더다.
          디코더가 종료 토큰(EOS)을 고르면 그 자리가 번역의 끝이다. 모델은 EOS를 언제 고를지 학습하면서 출력 길이도 배운다.
        </p>
        <p>
          짧은 번역부터 보자. 원문을 읽고 ‘고마워’를 쓸 확률에, 거기서 ‘요’를 더 쓰지 않고 끝낼 확률을 곱한다.
          두 번째 확률에는 원문과 함께 이미 쓴 ‘고마워’도 조건으로 들어간다.
          이렇게 조건을 바꿔 가며 구한 확률을 곱하면 번역문 전체의 확률이 나온다.
        </p>
        <p>
          식에서 세로줄 오른쪽은 이미 아는 조건이고 큰 기호 ∏는 각 항을 곱하라는 뜻이다.
          <Link to="/cs/ai/math-probability-expectation-variance#conditional-probability">조건부확률과 확률의 연쇄법칙</Link>에
          이 계산을 숫자로 풀어 쓴 예가 있다.
        </p>
      </div>

      <ExplainedFormula
        question="‘고마워’ 다음에 끝내는 경우까지 포함해 번역 전체의 확률을 어떻게 구할까?"
        idea={<>출력의 t번째 토큰을 고를 때 원문 X와 지금까지 쓴 번역을 조건으로 삼는다. EOS도 하나의 토큰이므로 마지막에 EOS를 고를 확률까지 곱한다.</>}
        formula={String.raw`\begin{aligned}p_t&=P_\theta(y_t\mid y_{<t},X)\\P_\theta(Y\mid X)&=\prod_{t=1}^{T}p_t\\\log P_\theta(Y\mid X)&=\sum_{t=1}^{T}\log p_t\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}p_t=P_\theta(y_t\mid y_{<t},X)\\[5pt]P_\theta(Y\mid X)=\prod_{t=1}^{T}p_t\\[5pt]\log P_\theta(Y\mid X)=\sum_{t=1}^{T}\log p_t\end{gathered}`}
        annotatedFormula={String.raw`\begin{aligned}p_t&=\underbrace{P_\theta(y_t\mid y_{<t},X)}_{\text{다음 토큰의 조건부확률}}\\P_\theta(Y\mid X)&=\underbrace{\prod_{t=1}^{T}p_t}_{\text{연쇄법칙으로 곱하기}}\\\log P_\theta(Y\mid X)&=\underbrace{\sum_{t=1}^{T}\log p_t}_{\text{로그를 취해 더하기}}\end{aligned}`}
        operations={[
          { expression: String.raw`P_\theta(y_t\mid y_{<t},X)`, annotation: "원문 X와 지금까지 쓴 번역을 보고 다음 토큰에 준 확률이다. EOS도 같은 방법으로 계산한다." },
          { expression: String.raw`\prod_{t=1}^{T}p_t`, annotation: "연쇄법칙에 따라 T개 확률을 곱한다. 출력 길이 T와 입력 길이 S는 달라도 된다." },
          { expression: String.raw`\sum_{t=1}^{T}\log p_t`, annotation: "작은 확률을 계속 곱하면 컴퓨터가 0으로 처리할 수 있다. 로그를 더하면 이런 언더플로를 피하기 쉽다. 학습 손실과 번역 후보의 점수도 이 합으로 계산한다." },
        ]}
        terms={[
          { symbol: "X=(x_1,\\ldots,x_S)", name: "입력", description: "인코더가 읽는 원문이다. 토큰은 모두 S개다." },
          { symbol: "Y=(y_1,\\ldots,y_T)", name: "출력", description: "디코더가 쓰는 번역문이다. 이 예에서는 EOS를 포함해 T개로 센다." },
          { symbol: "y_{<t}", name: "접두사", description: "현재 위치보다 앞에 주어진 토큰이나 모델이 이미 쓴 토큰을 순서대로 모은 것이다." },
          { symbol: "p_t", name: "이번 토큰의 확률", description: "t번째에 실제로 이어 붙일 토큰 하나에 해당하는 값이다." },
          { symbol: "\\theta", name: "모델의 매개변수", description: "인코더와 디코더, 임베딩과 출력을 계산하는 층의 매개변수를 모두 포함한다." },
        ]}
        assumptions={[
          "번역문을 어떤 단위로 나누고 어떤 순서로 쓸지 미리 정했다.",
          "연쇄법칙은 토큰끼리 독립이라고 가정하지 않는다. 이 식만으로 인코더의 구조가 정해지지도 않는다.",
        ]}
        interpretation="‘고마워’ 뒤에 EOS를 고르는 경우에는 조건부확률 두 개를 곱한다. RNN과 트랜스포머 모두 이 확률을 계산할 수 있다. 모델 구조에 따라 각 항을 계산하는 방법이 다르고, 번역 후보를 찾는 방법도 따로 정한다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          2014년의 Seq2Seq는 LSTM 인코더가 원문을 고정된 크기의 벡터로 요약했다.
          디코더는 그 값에서 출발해 방금 고른 토큰을 다음 입력으로 삼아 번역을 이어 갔다. 이런 생성을 자기회귀 생성이라고 한다.
        </p>
        <div id="paper-seq2seq" className="not-prose my-8 border-l border-primary/50 pl-4 scroll-mt-24">
          <p className="text-xs font-bold text-primary">논문 읽기 · 2014년 Seq2Seq</p>
          <p className="mt-2 text-sm font-semibold">Sequence to Sequence Learning with Neural Networks</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            저자들은 여러 층을 쌓은 LSTM 두 개로 길이가 다른 원문과 번역문을 처리했다.
            원문의 길이가 달라도 인코더가 넘기는 벡터의 크기는 일정하다. 그 벡터를 받은 디코더가 번역문을 각기 다른 길이로 썼다.
          </p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            WMT 영불 번역 실험에서는 원문의 단어 순서를 뒤집었다. 서로 대응하는 입력과 출력 단어 중 일부가 가까워져 학습이 쉬워졌다.
            이 결과는 논문에서 쓴 어휘와 모델 규모, 탐색 조건에서 관찰한 것이다. 모든 작업에서 입력을 뒤집어야 한다고 볼 근거는 없다.
          </p>
          <a className="mt-3 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline" href="https://proceedings.neurips.cc/paper_files/paper/2014/hash/a14ac55a4f27472c5d894ec1c3c743d2-Abstract.html" target="_blank" rel="noreferrer">원 논문과 실험 조건 보기</a>
        </div>
        <p>
          어텐션과 트랜스포머가 등장하면서 계산 방식은 바뀌었다. 원문 X가 주어졌을 때 번역문 Y의 확률을 구한다는 문제는 그대로다.
          트랜스포머를 쓰더라도 BERT는 인코더만, GPT는 디코더만 쓴다. 두 모듈이 정보를 주고받는 구조와는 차이가 있다.
        </p>
        <p>
          <Link to="/cs/ai/rnn">RNN</Link>에서는 이전 상태를 이어받는 법을,
          <Link to="/cs/ai/lstm">LSTM</Link>에서는 게이트로 기억을 조절하는 법을 봤다.
          그렇다면 원문을 읽는 네트워크에서 번역문을 쓰는 네트워크로 무엇을 넘겨야 할까?
        </p>
      </div>
    </section>
  );
}
