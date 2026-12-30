import ShortExplainer from "@/components/viz/ShortExplainer";
import { LT_DATA } from "./viz/release-flows.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import DataFormatViz from "./viz/DataFormatViz";
import MaskDenominatorViz from "./viz/MaskDenominatorViz";
import TruncationPackingViz from "./viz/TruncationPackingViz";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";

export default function Data({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="data" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        작은 adapter도 잘못 직렬화한 행동은 그대로 배운다
      </h2>
      <div className="not-prose my-6"><ShortExplainer spec={LT_DATA} /></div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          원본 JSON의 system·user·assistant field가 그대로 모델에 들어가지는 않는다. Base tokenizer의 chat template이 이 message들을 token sequence 하나로 직렬화한다.
        </p>
        <p>
          그러니 학습 전에 표본을 뽑아 실제 token ID, special token과 turn boundary를 확인해야 한다. 다른 model의 template을 가져다 쓰거나 special token을 두 번 넣으면 training과 serving이 서로 다른 입력을 보게 된다.
        </p>
        <p>
          다음으로 sequence의 어느 부분을 정답으로 채점할지를 loss mask가 정한다. Instruction tuning에서는 assistant response만 채점하는 일이 흔하지만 목적에 따라 sequence 전체를 학습하기도 한다. 어느 쪽이든 padding, packing, truncation의 경계도 함께 적어 두는 일이 필요하다.
        </p>
      </div>
      <ProgressiveDetail
        title="BOS token은 어떻게 두 번 들어갈까?"
        preview="Template과 tokenizer가 BOS를 하나씩 넣으면 학습 sequence의 첫머리가 serving과 달라진다."
      >
        <p>
          어떤 chat template은 문자열 앞에 <code>{"{{ bos_token }}"}</code>을 직접 넣는다. 그 결과를 다시 <code>add_special_tokens=True</code>로 encode하면 tokenizer도 BOS를 붙여 같은 token이 두 번 들어갈 수 있다.
        </p>
        <p>
          함께 담은 Unsloth snapshot은 encode 직전에 문자열 앞의 겹친 BOS를 지운다. 특정 보정 함수를 베껴 오는 것보다 중요한 일은 formatted text와 최종 token ID를 training과 serving 양쪽에서 비교하는 것이다.
        </p>
      </ProgressiveDetail>
      <div className="not-prose mb-8">
        <CodeViewButton
          label="remove_special_tokens — 이중 BOS의 원인과 수정"
          onClick={() => onCodeRef("double-bos-fix", codeRefs["double-bos-fix"])}
        />
      </div>
      <MaskDenominatorViz />
      <ExplainedFormula
        question="Assistant 답변만 학습할 때 prompt token은 loss에서 어떻게 뺄까?"
        idea={<>Token마다 0/1 mask를 두고 assistant target 위치만 negative log-likelihood의 합과 분모에 넣는다. 분모도 mask의 합이어야 prompt가 긴 example 때문에 평균의 scale이 흔들리지 않는다.</>}
        formula={String.raw`\begin{aligned}
Z&=\sum_{t=1}^{T}m_t,\qquad m_t\in\{0,1\}\\
\mathcal L_{\mathrm{resp}}&=-\frac{1}{Z}\sum_{t=1}^{T}m_t\log p_\theta(x_t\mid x_{<t})
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}Z&=\underbrace{\sum_{t=1}^{T}m_t}_{\text{assistant target token 수}},\qquad \underbrace{m_t\in\{0,1\}}_{\text{prompt=0, 답변=1}}\\\mathcal L_{\mathrm{resp}}&=-\underbrace{\frac{1}{Z}}_{\text{답변 token 평균}}\sum_{t=1}^{T}\underbrace{m_t\log p_\theta(x_t\mid x_{<t})}_{\text{답변 위치만 NLL}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}Z=\underbrace{\sum_{t=1}^{T}m_t}_{\text{assistant target token 수}},\\[8pt]\underbrace{m_t\in\{0,1\}}_{\text{prompt=0, 답변=1}}\\[9pt]\mathcal L_{\mathrm{resp}}=-\underbrace{\frac{1}{Z}}_{\substack{\text{답변 token}\\[2pt]\text{평균}}}\sum_{t=1}^{T}\\[4pt]\qquad\underbrace{m_t\log p_\theta(x_t\mid x_{<t})}_{\text{답변 위치만 NLL}}\end{gathered}`}
        operations={[
          { expression: String.raw`\sum_{t=1}^{T}m_t`, annotation: ["chat template 직렬화 후 assistant", "target 위치만 1로 센 개수다"] },
          { expression: String.raw`m_t\log p_\theta(x_t\mid x_{<t})`, annotation: ["mask가 0인 prompt token은 곱해져", "loss와 gradient에서 빠진다"] },
          { expression: String.raw`-\frac{1}{Z}`, annotation: ["전체 길이 T 대신 Z로 나눠야", "prompt가 긴 example의 scale이", "달라지지 않는다"] },
        ]}
        terms={[
          { symbol: "x_t", name: "target token", description: "Chat template으로 직렬화한 sequence에서 t번째의 다음-token target." },
          { symbol: "m_t", name: "loss mask", description: "학습할 assistant response 위치는 1, prompt·padding은 0이다." },
          { symbol: "p_theta", name: "model probability", description: "앞선 token을 조건으로 지금 token에 준 probability." },
          { symbol: "Z = sum m_t", name: "valid-token count", description: "실제로 채점한 response token의 수." },
        ]}
        assumptions={["Shift한 input/label index에서 mask가 target token과 정확히 맞는지 확인한다.", "Multi-turn에서는 어느 assistant turn을 배울지, tool/result token을 어떻게 다룰지 정해 둔다.", "Mask가 전부 0인 example은 지우거나 명시해서 처리한다."]}
        interpretation="전체 100 token 가운데 assistant target 30개만 mask=1이면 loss는 그 30개 NLL의 평균이다. Prompt 70개는 context로 읽기만 하고, 직접 맞히라고 채점하지는 않는다."
      />
      <div className="not-prose my-8"><DataFormatViz /></div>
      <TruncationPackingViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          Truncation은 긴 prompt의 앞부분, 최신 user 요청, assistant answer 가운데 무엇을 남길지를 정하는 일이다. Packing을 쓴다면 서로 다른 example이 attention이나 loss의 경계에서 섞이지 않는지 확인해야 한다.
        </p>
        <p>
          Data manifest에는 source, license, 개인정보 처리, dedup, evaluation contamination과 sample weight를 남긴다. 길이·task slice와 formatted token 표본도 학습 전에 사람이 직접 본다.
        </p>
      </div>
    </section>
  );
}
