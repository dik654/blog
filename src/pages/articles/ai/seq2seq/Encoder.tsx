import ExplainedFormula from "@/components/ui/explained-formula";
import StateHandoffViz from "./viz/StateHandoffViz";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";

export default function Encoder({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="encoder" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">원문을 다 읽은 뒤 어떤 상태를 넘길까?</h2>
      <StateHandoffViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Thank와 you를 차례로 읽는 LSTM을 생각해 보자.
          인코더는 각 토큰을 숫자 벡터인 임베딩으로 바꾸고 두 상태를 갱신한다.
          밖으로 내보내는 값이 은닉 상태 h이고, 셀 안에 기억을 이어 가는 값이 셀 상태 C다.
        </p>
        <p>
          고정된 크기로 원문을 요약하는 방식에서는 you까지 읽은 뒤 두 상태를 한 번만 넘긴다.
          디코더는 이 값을 초깃값으로 받아 번역을 시작한다.
          어떤 정보를 남겨 넘길지는 두 네트워크가 함께 학습한다. 사람이 문장의 의미를 미리 정해 벡터에 채워 주는 방식과 다르다.
        </p>
        <p>
          두 네트워크가 쓰는 벡터의 크기가 다르면 어떻게 할까?
          인코더의 은닉 상태는 네 좌표이고 디코더의 은닉 상태는 세 좌표라고 하자(가정).
          행이 3개, 열이 4개인 행렬을 곱하면 디코더에 맞는 세 좌표를 얻는다.
          이런 변환을 투영이라고 한다.
        </p>
      </div>

      <ExplainedFormula
        question="원문을 끝까지 읽은 두 상태는 디코더에서 어떤 값이 될까?"
        idea={<>두 네트워크가 같은 크기의 상태를 쓰면 인코더의 마지막 두 값을 그대로 넘겨도 된다. 크기가 다르면 각 상태에 맞춰 학습한 행렬을 곱하고 편향을 더한다.</>}
        formula={String.raw`\begin{aligned}(h_j^E,C_j^E)&=\operatorname{LSTM}_E(e(x_j),h_{j-1}^E,C_{j-1}^E)\\s_0^D&=W_hh_S^E+b_h\\m_0^D&=W_CC_S^E+b_C\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}(h_j^E,C_j^E)=\\\operatorname{LSTM}_E\bigl(e(x_j),\\ h_{j-1}^E,C_{j-1}^E\bigr)\\[5pt]s_0^D=W_hh_S^E+b_h\\m_0^D=W_CC_S^E+b_C\end{gathered}`}
        annotatedFormula={String.raw`\begin{aligned}(h_j^E,C_j^E)&=\underbrace{\operatorname{LSTM}_E(e(x_j),h_{j-1}^E,C_{j-1}^E)}_{\text{원문 토큰 하나 읽기}}\\s_0^D&=\underbrace{W_hh_S^E+b_h}_{\text{은닉 상태 전달}}\\m_0^D&=\underbrace{W_CC_S^E+b_C}_{\text{셀 상태 전달}}\end{aligned}`}
        operations={[
          { expression: String.raw`\begin{gathered}\operatorname{LSTM}_E(e(x_j),\\ h_{j-1}^E,C_{j-1}^E)\end{gathered}`, annotation: "현재 토큰의 임베딩과 직전 두 상태로 새 상태를 구한다. 원문의 마지막 위치 S까지 반복한다." },
          { expression: String.raw`W_hh_S^E+b_h`, annotation: "마지막 은닉 상태를 디코더에 맞게 바꾼다. 네 좌표를 세 좌표로 바꿀 때 W_h의 크기는 [3,4]다." },
          { expression: String.raw`W_CC_S^E+b_C`, annotation: "마지막 셀 상태를 디코더가 기억할 초깃값으로 바꾼다. 은닉 상태를 바꿀 때와 다른 행렬을 쓴다." },
        ]}
        terms={[
          { symbol: "h_j^E,C_j^E", name: "인코더의 두 상태", description: "원문의 j번째 토큰까지 읽은 LSTM의 은닉 상태와 셀 상태다." },
          { symbol: "S", name: "원문 길이", description: "실제 입력의 마지막 위치다. 길이를 맞추려고 덧붙인 빈칸은 세지 않는다." },
          { symbol: "s_0^D,m_0^D", name: "디코더의 두 초깃값", description: "시작 토큰 SOS를 읽기 직전의 은닉 상태와 셀 상태다." },
          { symbol: "W_h,W_C", name: "변환 행렬", description: "두 네트워크의 상태를 연결할 때 필요에 따라 학습한다. b는 각 변환에 더하는 편향이다." },
        ]}
        assumptions={[
          "이 식은 원문을 한 방향으로 읽는 LSTM을 쓴다. 양방향 인코더라면 두 방향의 상태를 이어 붙여 투영할 수 있다.",
          "길이가 다른 문장을 묶으려고 빈칸을 덧붙이는 일을 패딩이라고 한다. 패딩이 있다면 각 문장에서 실제 마지막 토큰을 읽은 상태를 고른다.",
        ]}
        interpretation="디코더가 원문에서 얻는 정보는 마지막 두 상태에 남은 것뿐이다. 벡터의 크기를 늘려도 원문의 특정 위치를 다시 읽는 경로가 생기지는 않는다."
      />
      <CodeViewButton
        onClick={() => onCodeRef("encoder-handoff", codeRefs["encoder-handoff"])}
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          위의 파이토치(PyTorch) 예제 코드는 GRU를 쓴다.
          GRU에는 별도 셀 상태가 없어서 은닉 상태 하나만 넘긴다.
          두 네트워크의 은닉 상태 크기도 같으므로 코드에서는 변환 행렬을 곱하지 않는다.
        </p>
      </div>
    </section>
  );
}
