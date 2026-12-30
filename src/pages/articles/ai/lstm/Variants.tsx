import ExplainedFormula from "@/components/ui/explained-formula";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import GRUFlowViz from "./viz/GRUFlowViz";
import ParamCellCountViz from "../gru/viz/ParamCellCountViz";
import ResetPlacementViz from "../gru/viz/ResetPlacementViz";

export default function Variants({
  onCodeRef,
  codeRefs,
}: {
  onCodeRef?: (key: string, ref: CodeRef) => void;
  codeRefs?: Record<string, CodeRef>;
} = {}) {
  return (
    <>
    <section id="state-update" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">과거 정보를 걸러 후보를 만든 뒤 은닉 상태를 갱신한다</h2>
      <GRUFlowViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          GRU(Gated Recurrent Unit)는 cell state를 따로 두지 않고, hidden state 하나 안에서 retention과 candidate update를 섞는다.
          affine block이 LSTM의 네 개보다 적은 세 개라서, input·hidden size가 같으면
          parameter와 recurrent state가 줄어든다.
        </p>
        <p>
          다만 어느 unit이 더 정확한지는 dependency·data scale·kernel implementation에
          따라 갈린다.
        </p>
      </div>

      <TermBreakdown
        title="GRU 네 줄 식의 물체를 먼저 한 줄씩 고정하자"
        items={[
          { term: "Reset gate rₜ", description: "Candidate를 만들 때 이전 hidden의 channel마다 얼마나 허용할지 정한다.", boundary: "최종 state를 직접 지우는 gate가 아니다." },
          { term: "Filtered history mₜ", description: "rₜ⊙hₜ₋₁로 계산하는 candidate 전용 과거 입력이다.", example: "r 좌표가 0이면 그 history 좌표는 candidate projection에 들어가지 않는다." },
          { term: "Candidate h̃ₜ", description: "현재 input과 filtered history에서 만든 새 내용 후보다.", boundary: "아직 최종 hₜ가 아니다." },
          { term: "Update gate zₜ", description: "기존 hₜ₋₁와 candidate h̃ₜ 사이를 channel마다 보간한다.", example: "z=0이면 기존 state를 유지하고 z=1이면 candidate로 교체한다." },
          { term: "Final state hₜ", description: "유지 항과 기록 항을 더한 recurrent state 하나다.", boundary: "LSTM처럼 C와 h 두 state를 두는 구조와 다르다." },
        ]}
      />

      <ExplainedFormula
        question="Cell state를 따로 두지 않고 기존 hidden과 candidate를 어떻게 보간할까?"
        idea={<>Update gate zₜ는 기존 state와 candidate 사이의 element-wise interpolation 비율을 정하고, reset gate rₜ는 candidate를 만들 때 과거 state를 얼마나 볼지 조절한다.</>}
        formula={String.raw`\begin{aligned}r_t&=\sigma(W_r x_t+U_r h_{t-1}+b_r)\\z_t&=\sigma(W_z x_t+U_z h_{t-1}+b_z)\\\widetilde h_t&=\tanh(W_hx_t+U_h(r_t\odot h_{t-1})+b_h)\\h_t&=(1-z_t)\odot h_{t-1}+z_t\odot\widetilde h_t\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
a_r
  &=\underbrace{W_rx_t}_{\text{현재 input}}
   +\underbrace{U_rh_{t-1}}_{\text{과거 state}}+b_r\\
r_t
  &=\underbrace{\sigma(a_r)}_{\text{0--1 reset 비율}}\\[3pt]
a_z
  &=\underbrace{W_zx_t}_{\text{현재 input}}
   +\underbrace{U_zh_{t-1}}_{\text{과거 state}}+b_z\\
z_t
  &=\underbrace{\sigma(a_z)}_{\text{0--1 update 비율}}\\[3pt]
m_t
  &=\underbrace{r_t\odot h_{t-1}}_{\text{candidate용 과거 mask}}\\
\widetilde h_t
  &=\tanh\!\left(
      \underbrace{W_hx_t}_{\text{현재 내용}}
      +\underbrace{U_hm_t}_{\text{허용 history}}+b_h\right)\\[3pt]
h_t
  &=\underbrace{(1-z_t)\odot h_{t-1}}_{\text{기존 state 유지}}\\
  &\quad+\underbrace{z_t\odot\widetilde h_t}_{\text{새 candidate 기록}}
\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}a_r =\underbrace{W_rx_t}_{\text{현재 input}} +\underbrace{U_rh_{t-1}}_{\text{과거 state}}+b_r\\[9pt]r_t =\underbrace{\sigma(a_r)}_{\text{0--1 reset 비율}}\\[9pt]a_z =\underbrace{W_zx_t}_{\text{현재 input}} +\underbrace{U_zh_{t-1}}_{\text{과거 state}}+b_z\\[9pt]z_t =\underbrace{\sigma(a_z)}_{\text{0--1 update 비율}}\\[9pt]m_t =\underbrace{r_t\odot h_{t-1}}_{\text{candidate용 과거 mask}}\\[9pt]\widetilde h_t =\tanh\!\big( \underbrace{W_hx_t}_{\text{현재 내용}}\\[8pt]{}+\underbrace{U_hm_t}_{\text{허용 history}}+b_h\big)\\[9pt]h_t =\underbrace{(1-z_t)\odot h_{t-1}}_{\text{기존 state 유지}}\\[9pt]\quad+\underbrace{z_t\odot\widetilde h_t}_{\text{새 candidate 기록}}\end{gathered}`}
        operations={[
          { expression: String.raw`\sigma(W_rx_t+U_rh_{t-1}+b_r)`, annotation: ["현재 입력과 과거 state를 합쳐", "candidate용 reset 비율 생성"] },
          { expression: String.raw`\sigma(W_zx_t+U_zh_{t-1}+b_z)`, annotation: ["유지할 과거와 쓸 새 내용 사이", "각 좌표의 update 비율 생성"] },
          { expression: String.raw`r_t\odot h_{t-1}`, annotation: ["candidate를 만들기 전에", "과거 state를 reset gate로 거름"] },
          { expression: String.raw`\begin{gathered}\tanh(W_hx_t\\[8pt]{}+U_h(r_t\odot h_{t-1})+b_h)\end{gathered}`, annotation: ["현재 입력과 허용된 history를 합쳐", "-1과 1 사이 candidate 생성"] },
          { expression: String.raw`(1-z_t)\odot h_{t-1}`, annotation: ["update하지 않을 비율만큼", "기존 hidden을 그대로 보존"] },
          { expression: String.raw`z_t\odot\widetilde h_t`, annotation: ["update gate가 연 좌표에", "새 candidate 내용을 기록"] },
        ]}
        terms={[
          { symbol: "r_t", name: "reset gate", description: "Candidate 계산에서 이전 hidden state가 기여하는 정도를 조절한다." },
          { symbol: "z_t", name: "update gate", description: "기존 state와 새 candidate 사이의 interpolation 비율이다." },
          { symbol: "\\widetilde h_t", name: "candidate state", description: "현재 input과 gated history에서 만든 새 내용이다." },
          { symbol: "h_t", name: "single recurrent state", description: "Memory와 공개 output 역할을 vector 하나가 함께 맡는다." },
          { symbol: "x_t", name: "현재 input", description: "이번 timestep에 새로 들어온 feature vector다." },
          { symbol: "h_{t-1}", name: "이전 hidden state", description: "직전 timestep까지의 recurrent memory다." },
          { symbol: "W_*,U_*", name: "Input·recurrent projection", description: "W는 현재 input을, U는 이전 hidden을 gate·candidate 좌표로 투영한다." },
          { symbol: "b_*", name: "Bias", description: "Input이 0이어도 gate와 candidate의 기본 offset을 학습할 수 있게 한다." },
          { symbol: "a_r,a_z", name: "Gate preactivation", description: "Sigmoid를 거치기 전의 현재 input·과거 state affine evidence다." },
          { symbol: "m_t", name: "Reset-filtered history", description: "Candidate에 허용할 만큼 reset gate를 곱한 이전 hidden이다." },
        ]}
        assumptions={["Cho 등의 GRU 계열 표기 중 하나이며, reset gate를 곱하는 위치는 구현에 따라 다르다(다음 절).", "LSTM과 공정하게 비교하려면 hidden size가 아니라 parameter·FLOP·state memory budget을 맞춘다."]}
        interpretation="z가 0이면 과거를 유지하고 1이면 candidate로 교체한다. LSTM의 input·forget gate를 interpolation policy 하나로 묶은 셈이지만 완전히 같은 parameterization은 아니다."
      />
      <ContentBoundary article="gru" />

    </section>
    <section id="reset-placement" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">리셋 게이트는 행렬 곱 앞에 둘까, 뒤에 둘까?</h2>
      <ResetPlacementViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          위 식은 Cho 등의 GRU 계열 표기 중 하나다. PyTorch nn.GRUCell은 reset gate를 U_h(r_t⊙h_{"{t-1}"})처럼 h_{"{t-1}"}에 먼저 곱하지 않고,
          r_t⊙(U_hh_{"{t-1}"}+b_h)처럼 행렬곱 결과 전체에 곱한다. 행렬곱은 elementwise 곱에 분배되지 않으므로 이 둘은 대수적으로 다른 함수다.
        </p>
      </div>
      {onCodeRef && codeRefs && (
        <CodeViewButton
          onClick={() => onCodeRef("gate-formula", codeRefs["gate-formula"])}
        />
      )}


    </section>
    <section id="budget" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">GRU와 LSTM의 예산은 얼마나 다를까</h2>
      <ParamCellCountViz />

      <ExplainedFormula
        question="같은 input·hidden 크기에서 GRU와 LSTM의 parameter·state 예산은 어떻게 다를까?"
        idea={<>affine block 하나는 input D개와 이전 hidden H개를 받아 값 H개를 만든다. GRU는 block 세 개에 state H개를 두고, LSTM은 block 네 개에 C·h 두 state를 둔다.</>}
        formula={String.raw`\begin{aligned}P_{\rm GRU}&=3H(D+H+1)\\P_{\rm LSTM}&=4H(D+H+1)\\M_{\rm state}^{\rm GRU}&=H\,B\\M_{\rm state}^{\rm LSTM}&=2H\,B\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
A&=\underbrace{H(D+H+1)}_{\text{한 affine block}}\\
P_{\rm GRU}&=\underbrace{3}_{\text{affine block 세 묶음}}\,A\\
P_{\rm LSTM}&=\underbrace{4}_{\text{affine block 네 묶음}}\,A\\
M_{\rm state}^{\rm GRU}&=\underbrace{H\,B}_{\text{hidden H개 × B byte}}\\
M_{\rm state}^{\rm LSTM}&=\underbrace{2H\,B}_{\text{cell·hidden 2H개 × B byte}}
\end{aligned}`}
        operations={[
          { expression: String.raw`3H(D+H+1)`, annotation: ["세 affine block의 크기를 더해", "GRU parameter 예산 계산"] },
          { expression: String.raw`4H(D+H+1)`, annotation: ["네 affine block의 크기를 더해", "LSTM parameter 예산 계산"] },
          { expression: String.raw`H\,B`, annotation: ["Hidden 원소 수에 dtype byte를 곱해", "GRU recurrent state byte 계산"] },
          { expression: String.raw`2H\,B`, annotation: ["Cell과 hidden 두 vector를 세어", "LSTM recurrent state byte 계산"] },
        ]}
        terms={[
          { symbol: "D", name: "input width", description: "한 timestep의 input feature 수다." },
          { symbol: "H", name: "hidden width", description: "Gate·candidate와 recurrent state의 channel 수다." },
          { symbol: "B", name: "bytes per element", description: "Recurrent state tensor dtype에서 원소 하나의 byte 수다." },
          { symbol: "3,4", name: "affine block count", description: "GRU의 reset·update·candidate와 LSTM의 forget·input·candidate·output이다." },
        ]}
        assumptions={["Peephole·projection·normalization이 없는 단일 layer·direction 기본 cell이다.", "Checkpoint bias layout과 fused-kernel workspace는 별도 receipt로 확인한다."]}
        interpretation="D=3,H=2로 같게 두면 GRU는 36개, LSTM은 48개 parameter다. 그래도 실제 선택은 같은 task·quality·hardware에서 latency와 state traffic까지 재 보고 해야 한다."
      />

      <div id="paper-gru" className="not-prose mt-8 scroll-mt-24 border-l border-border/80 pl-4">
        <p className="text-xs font-bold text-primary">논문 해설 · Learning Phrase Representations using RNN Encoder–Decoder</p>
        <h3 className="mt-2 text-base font-bold">GRU는 상태와 게이트의 구성을 어떻게 바꿨을까?</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Cho 등은 phrase representation을 학습하는 encoder–decoder와 reset·update gate를 가진 hidden unit을 제안했다. 논문의
          machine-translation phrase scoring 결과가 뒷받침하는 것은 그 pipeline까지다. 모든 sequence task에서 GRU가 LSTM보다 작고
          빠르면서 정확도까지 높다는 보편 비교로 넓힐 수는 없다.
        </p>
      </div>

      <div id="paper-recurrent-comparison" className="not-prose mt-6 scroll-mt-24 border-l border-border/80 pl-4">
        <p className="text-xs font-bold text-primary">논문 해설 · An Empirical Exploration of Recurrent Network Architectures</p>
        <h3 className="mt-2 text-base font-bold">같은 예산으로 같은 과제를 풀 때 두 구조를 비교한다</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          대규모 empirical comparison은 LSTM·GRU와 여러 gated architecture를 다양한 task에서 견줘, 어떤 unit도 모든 조건에서 일관되게 앞서지는
          않는다는 것을 보였다. 이 결론도 논문이 탐색한 configuration과 task distribution 안에서 선다. 현재 hardware kernel과 현대
          model scale의 serving 비용은 여기서 직접 측정하지 않았다.
        </p>
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>실제 배포 환경에서 맞춰야 할 조건을 비교한다</h3>
        <p>
          LSTM과 GRU는 timestep끼리 의존해 training을 병렬로 돌리기 어렵지만, 그 대신
          streaming inference에서는 고정 크기 state만 넘기면 된다.
        </p>
        <p>
          Transformer, state-space model, RWKV·RetNet 계열은 long-context access,
          parallel scan, recurrent inference를 저마다 다르게 조합한다. 현대
          recurrent model을 LSTM의 단순한 후속 버전으로 묶어서는 안 되고, state update와
          training kernel, causal semantics, memory scaling을 하나씩 따져야 한다.
        </p>
        <p>unit 이름만 보고 고를 일이 아니다. 같은 input·output 계약 위에서 parameter 수, state memory, timestep latency, validation metric을 함께 놓고 본다.</p>
      </div>
    </section>
    </>
  );
}
