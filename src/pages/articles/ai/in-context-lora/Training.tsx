import { Link } from "react-router-dom";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import ShortExplainer from "@/components/viz/ShortExplainer";
import NegativePositionViz from "./viz/NegativePositionViz";
import { TRAINING_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function Training({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="training" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        대상에만 잡음을 섞고 참조 이미지는 원래 상태로 이어 붙인다
      </h2>

      <ShortExplainer spec={TRAINING_HEAD_SHORT} />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          IC-LoRA에는 새 objective(학습 목적함수)가 없다. 학습 목적함수는{" "}
          <Link to="/cs/ai/diffusion-continuous-time#flow-matching">
            flow matching
          </Link>{" "}
          그대로이고, IC-LoRA가 바꾸는 것은 그 objective를 <em>어느 latent에</em>{" "}
          적용하느냐이다. reference는 이미 완성된 데이터로 보아 forward
          noise(원본에 잡음을 섞는 과정)를 전혀 섞지 않고, target에만 flow matching의 직선 보간
          <code>x_t=(1-t)x_0+tx_1</code>을 적용한다.
        </p>
      </div>

      <ExplainedFormula
        title="Reference는 clean, target만 noised — 한 sequence 안 두 처리"
        question="reference와 target을 하나의 attention sequence에 이어붙일 때, 학습 objective는 둘을 어떻게 다르게 처리할까?"
        idea={
          <>
            flow matching의 직선 보간은 <code>target</code>에만 적용한다.
            <code>reference</code>는 <code>t=0</code>에 고정된 것처럼 noise
            없이 그대로 두므로, model이 "이미 주어진 조건"과 "지금 생성해야 할
            대상"을 구분할 수 있다.
          </>
        }
        formula={String.raw`\begin{aligned}
          z_\text{ref} &= x_0^{\text{ref}} \\
          z_t^{\text{tgt}} &= (1-t)\,x_0^{\text{tgt}} + t\,x_1^{\text{tgt}} \\
          u_t^{\text{tgt}} &= x_1^{\text{tgt}} - x_0^{\text{tgt}} \\
          z &= \mathrm{concat}(z_\text{ref},\, z_t^{\text{tgt}})
        \end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}z_\text{ref} &= \underbrace{x_0^{\text{ref}}}_{\text{noise 없는 reference}} \\z_t^{\text{tgt}} &= \underbrace{(1-t)\,x_0^{\text{tgt}} + t\,x_1^{\text{tgt}}}_{\text{target만 직선 보간}} \\u_t^{\text{tgt}} &= \underbrace{x_1^{\text{tgt}} - x_0^{\text{tgt}}}_{\text{target 위치의 정답 velocity}} \\z &= \underbrace{\mathrm{concat}(z_\text{ref},\, z_t^{\text{tgt}})}_{\text{attention이 보는 한 sequence}}\end{aligned}`}
        operations={[
          { expression: String.raw`x_0^{\text{ref}}`, annotation: ["reference는 t=0에 고정된 것처럼", "forward noise를 전혀 섞지 않는다"] },
          { expression: String.raw`(1-t)\,x_0^{\text{tgt}} + t\,x_1^{\text{tgt}}`, annotation: ["target의 clean latent와 noise를", "flow matching 직선 x_t로 섞는다"] },
          { expression: String.raw`x_1^{\text{tgt}} - x_0^{\text{tgt}}`, annotation: ["직선의 기울기가 model이 예측할", "velocity이고 target 위치에만 있다"] },
          { expression: String.raw`\mathrm{concat}(z_\text{ref},\, z_t^{\text{tgt}})`, annotation: ["clean 조건과 생성할 대상을 이어붙여", "self-attention이 둘을 함께 본다"] },
        ]}
        terms={[
          {
            symbol: String.raw`x_0^{\text{ref}}, x_0^{\text{tgt}}`,
            name: "clean latent",
            description:
              "reference와 target의 noise 없는 원본 latent(압축 표현)이다.",
          },
          {
            symbol: "x_1",
            name: "표준 Gaussian noise",
            description:
              "diffusion-continuous-time의 flow matching과 동일한 noise 항이다.",
          },
          {
            symbol: String.raw`u_t^{\text{tgt}}`,
            name: "velocity target",
            description: "model이 예측해야 할 대상이며, target 위치에만 존재한다.",
          },
          {
            symbol: "z",
            name: "concatenated context",
            description:
              "clean reference와 noised target을 이어붙인, self-attention이 실제로 보는 sequence이다.",
          },
        ]}
        assumptions={[
          "base model이 flow-matching objective로 사전학습된 DiT라고 가정한다.",
          "reference와 target이 같은 latent space(같은 VAE encoder로 만든 표현 공간)에서 나온다고 가정한다.",
        ]}
        interpretation="이 식은 '어떤 latent에 noise를 섞는가'만 규정한다. loss가 실제로 어느 위치에 걸리는지, position이 어떻게 부여되는지는 별도로 확인해야 한다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>음의 위치로 참조 이미지가 과거에 있음을 표시한다</h3>
      </div>

      <NegativePositionViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          context를 이어붙이기만 하면{" "}
          <Link to="/cs/ai/yarn-rope-extension#rope-foundation">RoPE</Link>(위치를 회전 각도로 넣는 position embedding)는
          reference와 target을 같은 함수로 0부터 매긴 같은 위치에 겹쳐 읽는다. 그래서 ID-LoRA는 두 block이 겹치지 않고 순서가 드러나도록
          reference block 전체를 target(<code>t=0</code>에서 시작)보다 확실히 이전 시점으로 밀어 넣는 negative position(음수 위치)을 부여한다.
        </p>
      </div>

      <ExplainedFormula
        title="Reference block을 통째로 과거 시점으로 미는 offset"
        question="reference가 target보다 항상 이전 시점으로 읽히도록 position을 어떻게 정할까?"
        idea={
          <>
            reference에도 target과 같은 방식으로 우선 '보통' 위치를 계산한 뒤,
            그 구간의 마지막 위치(<code>duration</code>)와 한 latent frame의
            시간 간격(<code>Δt</code>)만큼을 빼서 block 전체를 과거로 밀어
            넣는다.
          </>
        }
        formula={String.raw`p'_{\text{ref}} = p_{\text{ref}} - \text{duration}_{\text{ref}} - \Delta t`}
        annotatedFormula={String.raw`p'_{\text{ref}} = \underbrace{p_{\text{ref}}}_{\text{target과 같은 계산}} - \underbrace{\text{duration}_{\text{ref}}}_{\text{reference 마지막 위치}} - \underbrace{\Delta t}_{\text{한 frame 간격}}`} mobileFormula={String.raw`\begin{gathered}p'_{\text{ref}} = \underbrace{p_{\text{ref}}}_{\substack{\text{target과 같은}\\[2pt]\text{계산}}}\\[8pt]- \underbrace{\text{duration}_{\text{ref}}}_{\substack{\text{reference}\\[2pt]\text{마지막 위치}}} - \underbrace{\Delta t}_{\substack{\text{한 frame}\\[2pt]\text{간격}}}\end{gathered}`}
        operations={[
          { expression: String.raw`p_{\text{ref}} - \text{duration}_{\text{ref}} - \Delta t`, annotation: ["보통 위치에서 마지막 위치와 Δt를 빼", "reference block 전체를 t=0인 target보다", "확실히 이전 시점으로 민다"] },
        ]}
        terms={[
          {
            symbol: "p_{\\text{ref}}",
            name: "표준 position",
            description:
              "target과 동일한 함수로 계산한, reference 구간 안에서의 상대 위치이다.",
          },
          {
            symbol: String.raw`\text{duration}_{\text{ref}}`,
            name: "reference 구간의 마지막 위치",
            description: "reference 구간의 마지막 위치(끝나는 시각)이다.",
          },
          {
            symbol: String.raw`\Delta t`,
            name: "한 latent frame의 시간 간격",
            description:
              "reference와 target 사이에 최소 한 칸의 간격을 남겨 경계가 겹치지 않게 한다.",
          },
        ]}
        assumptions={[
          "position embedding이 RoPE처럼 상대 회전으로 encode되어, 음수 위치도 유효한 상대 관계를 표현할 수 있다고 가정한다.",
        ]}
        interpretation="이 offset은 reference를 위한 별도 position 공식을 새로 만들지 않고, target과 같은 함수의 결과를 통째로 이동시키는 방식이다. RoPE가 아닌 절대 position embedding에는 그대로 옮기기 어렵다."
      />

      <AlgorithmBlock
        title="IC-LoRA — reference·target 한 쌍의 학습 step"
        input={[
          "x0_ref ~ clean reference latent",
          "x0_tgt ~ clean target latent",
          "Base DiT weight (frozen), LoRA A·B (학습 대상)",
        ]}
        steps={[
          {
            code: "t ~ timestep_sampler, x1_tgt ~ N(0, I)",
            note: "target에만 적용할 flow-matching timestep(진행 시점)과 noise를 샘플링한다.",
          },
          {
            code: "z_tgt = (1 - t) * x0_tgt + t * x1_tgt",
            note: "diffusion-continuous-time의 직선 보간 — target만 noised.",
          },
          {
            code: "u_tgt = x1_tgt - x0_tgt",
            note: "model이 target 위치에서 예측해야 할 velocity target(정답 속도)이다.",
          },
          {
            code: "z_ref = x0_ref",
            note: "reference는 noise를 섞지 않고 clean 상태 그대로 둔다.",
          },
          {
            code: "z = concat([z_ref, z_tgt], dim=sequence)",
            note: "별도 cross-attention 없이 하나의 attention sequence로 이어붙인다.",
          },
          {
            code: "p_ref = get_positions(ref) - duration_ref - Δt; p_tgt = get_positions(tgt)",
            note: "reference는 negative position, target은 t=0에서 시작하는 표준 position이다.",
          },
          {
            code: "u_hat = DiT_theta(z, positions=concat([p_ref, p_tgt]))",
            note: "base weight는 frozen(얼림), LoRA A·B만 gradient(기울기)를 받는다.",
          },
          {
            code: "loss = mean(((u_hat - u_tgt) ** 2)[loss_mask])",
            note: "loss_mask는 reference 위치 0, target 위치만 1이다. reference는 조건일 뿐 예측 대상이 아니다.",
          },
        ]}
        output="학습된 LoRA A·B (base DiT weight는 변경 없음)"
        repeatUntil="validation(검증)에서 reference를 따르는 target 생성 품질이 더 개선되지 않을 때까지 반복한다."
      />
      <CodeViewButton
        onClick={() =>
          onCodeRef("reference-conditioning", codeRefs["reference-conditioning"])
        }
      />

      <TermBreakdown
        title="학습이 도입하는 두 개념"
        items={[
          {
            term: "flow-matching reference conditioning",
            description:
              "target에만 forward noise를 적용하고 reference는 clean 상태로 유지하는 학습 절차이다.",
            example:
              "noisy_target_audio = (1-t)*target_audio_latents + t*audio_noise로 target에만 보간을 적용하고, reference audio latent는 그대로 사용한다.",
            boundary:
              "reference에도 noise를 섞으면 model이 무엇을 조건으로 삼아야 할지 모호해져 in-context 신호가 약해진다.",
          },
          {
            term: "negative temporal position conditioning",
            description:
              "reference block에 target보다 이전 시점의 negative position을 부여해 시간축 순서를 명시하는 방법이다.",
            example:
              "positions = positions - audio_duration - time_per_latent로 reference 전체를 target(t=0에서 시작)보다 확실히 이전 시점으로 밀어 넣는다.",
            boundary:
              "RoPE처럼 상대 위치가 회전으로 encode되는 position embedding에서만 의미가 있으며, 절대 위치를 그대로 학습하는 방식에는 적용하기 어렵다.",
          },
        ]}
      />
    </section>
  );
}
