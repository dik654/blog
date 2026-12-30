import type { CodeRef } from "@/components/code/types";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";
import LstmViz from "./viz/LstmViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DZ_LSTM } from "./viz/section-flows.shorts";

export default function LstmCell({ onCodeRef }: { onCodeRef: (key: string, ref: CodeRef) => void }) {
  const open = (key: string) => onCodeRef(key, codeRefs[key]);
  return (
    <section id="lstm" data-teach-level="1" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">LSTM cell 안에는 projection 넷과 상태 갱신 두 번</h2>
      <div className="not-prose my-8"><ShortExplainer spec={DZ_LSTM} /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          현재 입력과 이전 hidden state는 forget, input, output gate와 candidate를 위한 projection 네 개로 들어간다. 세 gate에는 sigmoid를 씌워 0과 1 사이의 비율을 만들고, candidate에는 tanh를 씌워 새로 기록할 내용을 만든다.
        </p>
        <p>
          <code>c = f*c_prev + i*g</code>로 cell state를 먼저 갱신하고 <code>h = o*tanh(c)</code>로 hidden state를 만든다. 첫 시점에는 이전 상태가 없으니 0으로 초기화하거나 분기를 따로 두는데, 어느 쪽이든 batch size와 device·dtype이 일관되게 유지되는지 확인해야 한다.
        </p>
      </div>
      <ExplainedFormula
        question="Forget·input·output gate는 cell state와 hidden state를 어떤 순서로 바꿀까?"
        idea={<>이전 memory에 forget 비율을 곱하고 새 candidate에 input 비율을 곱해 더한다. 그렇게 갱신한 cell state를 tanh로 눌러 output gate만큼만 밖에 내보낸다.</>}
        formula={String.raw`\begin{aligned}
c_t&=f_t c_{t-1}+i_t g_t,\\
h_t&=o_t\tanh(c_t),\\
f_t=.8,\ c_{t-1}=1,\ i_t=.25,\ g_t=.4
&\Rightarrow c_t=.9,\\
o_t=.5&\Rightarrow h_t\approx.358.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
c_t&=\underbrace{f_t c_{t-1}}_{\text{남길 옛 memory}}+\underbrace{i_t g_t}_{\text{새로 쓸 양}},\\
h_t&=\underbrace{o_t\tanh(c_t)}_{\text{외부 공개분}},\\
f_t=.8,\ c_{t-1}=1,\ i_t=.25,\ g_t=.4
&\Rightarrow c_t=.9,\\
o_t=.5&\Rightarrow h_t\approx.358.
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}c_t=\underbrace{f_t c_{t-1}}_{\text{남길 옛 memory}}+\underbrace{i_t g_t}_{\text{새로 쓸 양}},\\[9pt]h_t=\underbrace{o_t\tanh(c_t)}_{\text{외부 공개분}},\\[9pt]f_t=.8,\ c_{t-1}=1,\\[8pt]i_t=.25,\ g_t=.4\\[8pt]\Rightarrow c_t=.9,\\[9pt]o_t=.5\Rightarrow h_t\approx.358.\end{gathered}`}
        operations={[
          { expression: String.raw`f_t c_{t-1}`, annotation: ["이전 cell state에 forget 비율을 곱해", "유지할 만큼만 남김", ".8×1=.8"] },
          { expression: String.raw`i_t g_t`, annotation: ["tanh candidate g에 input 비율 i를 곱해", "기록할 양을 정함", ".25×.4=.1 → c_t=.9"] },
          { expression: String.raw`o_t\tanh(c_t)`, annotation: ["갱신된 cell state를 tanh로 제한하고", "output gate 비율만 hidden으로 공개", ".5×tanh(.9)≈.5×.716≈.358"] },
        ]}
        terms={[
          { symbol: "f_t", name: "forget gate", description: "이전 cell state를 channel별로 얼마나 남길지 정하는 비율." },
          { symbol: "i_t g_t", name: "gated candidate", description: "새 candidate 중 cell state에 기록할 양." },
          { symbol: "o_t", name: "output gate", description: "갱신한 cell state에서 hidden state로 내보낼 비율." },
        ]}
        assumptions={[
          "수치 예제는 hidden dimension 1인 scalar cell이고, 실제 model은 element-wise vector 연산이다.",
          "Gate 값은 sigmoid output이라 0과 1 사이에 있고 candidate는 tanh output이다.",
          "State value를 다음 chunk로 넘길지와 이전 graph를 detach할지는 서로 다른 결정이다.",
        ]}
        interpretation="Cell state는 .8+.1=.9가 되고, tanh(.9)≈.716의 절반인 약 .358이 hidden state로 나간다. Gate별 projection과 state update 순서를 바꾸면 shape가 같아도 다른 cell이다."
      />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>projection 넷을 큰 행렬곱 하나로</h3>
        <p>
          교육용 구현은 gate마다 Linear를 나눠 두면 흐름이 잘 읽히지만, 실제 프레임워크는 보통 projection 네 개를 큰 행렬곱 하나로 합친 뒤 결과를 쪼갠다. 이렇게 합치면 kernel launch와 메모리 접근이 줄어든다. 분리 구현으로 수치가 맞는지 먼저 검증하고 fused 형태의 결과와 견준다.
        </p>
      </div>
      <div className="not-prose my-8"><LstmViz onOpenCode={open} /></div>
    </section>
  );
}
