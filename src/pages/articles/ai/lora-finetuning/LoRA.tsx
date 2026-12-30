import ShortExplainer from "@/components/viz/ShortExplainer";
import { LF_RANK } from "./viz/section-flows.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import LoraMatrixViz from "./viz/LoraMatrixViz";
import LowRankShapeViz from "./viz/LowRankShapeViz";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";

export default function LoRA({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="lora" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        Rank r은 adapter가 배울 변화 방향의 수를 묶는다
      </h2>
      <div className="not-prose my-6"><ShortExplainer spec={LF_RANK} /></div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          Linear layer의 base weight가 <code>d_out × d_in</code>이면 제한 없는 full update도 같은 크기다. LoRA는 이 큰 변화량을 곧바로 학습하지 않는다.
        </p>
        <p>
          대신 input을 <code>d_in → r</code>로 줄이는 A와 다시 <code>r → d_out</code>으로 늘리는 B를 학습한다. 가운데 통로의 폭이 r이라서 <code>BA</code>가 만들 수 있는 독립 변화 방향도 많아야 r개다.
        </p>
      </div>
      <ExplainedFormula
        question="LoRA forward와 adapter 행렬 두 개의 shape는 어떻게 맞물릴까?"
        idea={<>Base output Wx는 그대로 두고 adapter branch BAx를 더한다. α/r는 rank를 바꿀 때 update scale이 따라 커지는 정도를 맞추는 convention일 뿐, 최적값을 보장하는 상수는 아니다.</>}
        formula={String.raw`\begin{aligned}
y&=Wx+sBAx\\
A&\in\mathbb R^{r\times d_{\mathrm{in}}}\\
B&\in\mathbb R^{d_{\mathrm{out}}\times r}\\
s&=\frac{\alpha}{r}
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}y&=\underbrace{Wx}_{\text{고정된 base 출력}}+\underbrace{sBAx}_{\text{adapter branch}}\\A&\in\underbrace{\mathbb R^{r\times d_{\mathrm{in}}}}_{\text{입력 차원을 r로 축소}}\\B&\in\underbrace{\mathbb R^{d_{\mathrm{out}}\times r}}_{\text{r을 출력 차원으로 복원}}\\s&=\underbrace{\frac{\alpha}{r}}_{\text{update 배율}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}y=\underbrace{Wx}_{\substack{\text{고정된}\\[2pt]\text{base 출력}}}+\underbrace{sBAx}_{\text{adapter branch}}\\[9pt]A\in\underbrace{\mathbb R^{r\times d_{\mathrm{in}}}}_{\text{입력 차원을 r로 축소}}\\[9pt]B\in\underbrace{\mathbb R^{d_{\mathrm{out}}\times r}}_{\text{r을 출력 차원으로 복원}}\\[9pt]s=\underbrace{\frac{\alpha}{r}}_{\text{update 배율}}\end{gathered}`}
        operations={[
          { expression: String.raw`Wx+sBAx`, annotation: ["base output Wx는 그대로 두고", "A로 줄였다 B로 늘린 update를 더한다", "d=4096, r=8이면 A 8×4096, B 4096×8"] },
          { expression: String.raw`\frac{\alpha}{r}`, annotation: ["rank를 바꿀 때 update 크기가", "따라 변하는 정도를 맞추는 convention", "최적값을 보장하는 상수는 아니다"] },
        ]}
        terms={[
          { symbol: "W", name: "frozen base weight", description: "Shape가 dout×din인 pretrained linear weight." },
          { symbol: "A", name: "down projection", description: "Input feature를 r차원 adapter coordinate로 줄인다." },
          { symbol: "B", name: "up projection", description: "r차원 adapter 값을 output dimension으로 되돌린다." },
          { symbol: "r", name: "rank budget", description: "Adapter의 가운데 폭이자 update matrix rank의 상한." },
          { symbol: "s", name: "adapter scale", description: "구현 convention에 따라 α/r 같은 식으로 정하는 update 배율." },
        ]}
        assumptions={["Target은 affine/linear weight이며 bias를 학습하는지는 따로 적어 둔다.", "행렬을 곱하는 순서와 library의 A/B naming·fan-in/fan-out convention을 확인한다.", "Dropout을 쓴다면 training 때 adapter branch에만 걸리는 위치와 inference 때의 동작을 정해 둔다."]}
        interpretation="din=dout=4096, r=8이면 A는 8×4096, B는 4096×8이다. Base output과 똑같이 4096차원인 update가 나오니 두 값을 더할 수 있다."
      />
      <div className="not-prose my-8"><LowRankShapeViz /></div>
      <ExplainedFormula
        question="r이 작으면 parameter가 크게 줄면서 update 자유도까지 묶이는 이유는 무엇일까?"
        idea={<>Full matrix에는 값이 din·dout개 있지만 adapter 두 개에는 r(din+dout)개뿐이다. 행렬 곱 BA의 rank는 A의 rank도 B의 rank도 넘지 못하므로 많아야 r이다.</>}
        formula={String.raw`\begin{aligned}
N_{\mathrm{LoRA}}&=r(d_{\mathrm{in}}+d_{\mathrm{out}})\\
\operatorname{rank}(BA)&\le \min(\operatorname{rank}A,\operatorname{rank}B)\\
&\le r
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}N_{\mathrm{LoRA}}&=\underbrace{r(d_{\mathrm{in}}+d_{\mathrm{out}})}_{\text{A와 B의 scalar 수}}\\\operatorname{rank}(BA)&\le \underbrace{\min(\operatorname{rank}A,\operatorname{rank}B)}_{\text{좁은 쪽이 상한}}\\&\le \underbrace{r}_{\text{독립 변화 방향 최대 수}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}N_{\mathrm{LoRA}}=\underbrace{r(d_{\mathrm{in}}+d_{\mathrm{out}})}_{\text{A와 B의 scalar 수}}\\[9pt]\operatorname{rank}(BA)\\[8pt]\le \underbrace{\min(\operatorname{rank}A,\operatorname{rank}B)}_{\text{좁은 쪽이 상한}}\\[9pt]\le \underbrace{r}_{\text{독립 변화 방향 최대 수}}\end{gathered}`}
        operations={[
          { expression: String.raw`r(d_{\mathrm{in}}+d_{\mathrm{out}})`, annotation: ["full update d_in·d_out 대신", "r=8, 4096×4096이면 8·8192=65,536개", "약 1,678만의 0.39%다"] },
          { expression: String.raw`\min(\operatorname{rank}A,\operatorname{rank}B)`, annotation: ["행렬 곱의 rank는 두 인자의", "rank보다 클 수 없고 중간 폭이 r이라", "BA의 update rank는 최대 8이다"] },
        ]}
        terms={[
          { symbol: "N_LoRA", name: "adapter parameters", description: "Target weight 하나에 덧붙는 A와 B의 scalar 수." },
          { symbol: "din·dout", name: "full update parameters", description: "같은 layer에서 제한 없는 full matrix가 갖는 scalar 수." },
          { symbol: "rank(BA)", name: "update rank", description: "LoRA가 표현할 수 있는 독립 output/input 변화 방향의 수." },
        ]}
        assumptions={["Layer 하나의 A/B만 센 값이라 전체 합계에는 target layer 수·bias·modules_to_save를 넣는다.", "작은 rank로 실제 task update가 충분한지는 data와 validation으로 확인한다.", "Parameter 수가 줄었다고 wall-clock과 peak memory가 같이 줄지는 않으므로 activation·kernel·optimizer를 따로 잰다."]}
        interpretation="4096×4096 full update는 약 1,678만 parameter인데 r=8 LoRA는 65,536개로 약 0.39%다. 대신 BA가 표현하는 update rank는 최대 8에 그친다."
      />
      <div className="not-prose my-8"><LoraMatrixViz /></div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          그렇다고 rank 하나만 고르면 끝나지는 않는다. Attention의 query, key, value, output projection과 MLP의 gate, up, down projection 가운데 어디에 adapter를 붙이느냐도 capacity를 바꾼다.
        </p>
        <p>
          Module 이름과 fused layout은 model family마다 다르다. 다른 설정의 문자열을 그대로 복사하지 말고 실제 named module과 trainable parameter 수를 확인해야 한다.
        </p>
        <p>
          후보를 비교할 때는 data, update 수, α, dropout과 initialization을 고정한다. 여러 seed에서 target·general metric뿐 아니라 peak memory와 step time까지 같은 protocol로 적어야 rank의 효과만 떼어 볼 수 있다.
        </p>
      </div>
      <TermBreakdown
        title="Rank 말고도 adapter 크기를 바꾸는 세 값"
        description="Rank가 같아도 alpha·scaling·dropout이 다르면 실제로 배우는 delta와 정규화가 달라진다."
        items={[
          {
            term: "LoRA alpha",
            description:
              "Adapter branch의 배율을 정하는 고정 hyperparameter다. Rank r과는 따로 지정하며, 실제로 곱해지는 값은 alpha 그 자체가 아니라 alpha와 r의 비율이다.",
            example: "앞에서 본 s=α/r의 α가 이 값이다. Unsloth snapshot은 r=16, α=16을 쓰므로 s=1이 된다.",
            boundary: "Alpha를 rank와 같게 두라는 규칙은 없고, 구현마다 s를 계산하는 공식이 다를 수도 있다.",
          },
          {
            term: "LoRA scaling",
            description:
              "s=α/r처럼 alpha와 rank의 비율로 adapter delta의 크기를 조절하는 계산이다. Alpha는 그대로 두고 rank만 바꾸면 s가 달라지니 같은 학습 곡선을 기대할 수 없다.",
            example: "α=16을 유지한 채 r을 16에서 32로 올리면 s는 1에서 0.5로 줄고 delta도 더 작아진다.",
            boundary: "s를 rank와 상관없이 비슷한 크기로 유지하려는 rank-stabilized 방식(예: α/√r)도 있으니, 어떤 scaling 공식을 쓰는지부터 확인해야 한다.",
          },
          {
            term: "LoRA dropout",
            description:
              "Base weight가 아니라 adapter 입력에만 거는 dropout이다. A로 들어가기 전의 활성값 일부를 무작위로 0으로 만들어 low-rank branch만 정규화한다.",
            example: "흔히 0~0.1 사이를 쓰고, 값이 클수록 학습 중 adapter 출력의 분산이 커진다.",
            boundary: "Inference나 merge 때는 dropout을 끈다. 켠 채로 비교하면 merge 전후 결과가 달라져 앞에서 본 동치 조건이 깨진다.",
          },
        ]}
      />
      <ExplainedFormula
        question="Rank를 낮춰 trainable parameter ratio를 줄이면 memory와 compute budget도 같은 비율로 줄까?"
        idea={<>Trainable parameter ratio는 adapter parameter를 전체 model parameter로 나눈 값이다. Memory footprint에서 gradient·optimizer state는 이 비율을 따라 줄지만 base forward와 activation은 rank와 무관하게 남는다. Compute budget은 대부분 frozen base를 지나는 FLOPs가 정하기 때문에 adapter parameter를 줄여도 크게 줄지 않는다.</>}
        formula={String.raw`\begin{aligned}
\rho&=\frac{N_{\mathrm{adapter}}}{N_{\mathrm{model}}}\\
M_{\mathrm{train}}&\approx N_{\mathrm{model}}b_{\mathrm{base}}+M_{\mathrm{act}}\\
&\quad+N_{\mathrm{adapter}}(b_p+b_g+b_o)\\
C_{\mathrm{step}}&\approx C(N_{\mathrm{model}})
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
\rho&=\underbrace{\frac{N_{\mathrm{adapter}}}{N_{\mathrm{model}}}}_{\text{trainable parameter ratio}}\\
M_{\mathrm{train}}&\approx \underbrace{N_{\mathrm{model}}b_{\mathrm{base}}+M_{\mathrm{act}}}_{\text{rank와 무관한 항}}\\
&\quad+\underbrace{N_{\mathrm{adapter}}(b_p+b_g+b_o)}_{\text{rank를 따라 줄어드는 항}}\\
C_{\mathrm{step}}&\approx \underbrace{C(N_{\mathrm{model}})}_{\text{base FLOPs가 지배}}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\rho=\underbrace{\frac{N_{\mathrm{adapter}}}{N_{\mathrm{model}}}}_{\substack{\text{trainable}\\[2pt]\text{parameter ratio}}}\\[9pt]M_{\mathrm{train}}\approx \underbrace{N_{\mathrm{model}}b_{\mathrm{base}}+M_{\mathrm{act}}}_{\text{rank와 무관한 항}}\\[9pt]\quad+\underbrace{N_{\mathrm{adapter}}(b_p+b_g+b_o)}_{\text{rank를 따라 줄어드는 항}}\\[9pt]C_{\mathrm{step}}\approx \underbrace{C(N_{\mathrm{model}})}_{\text{base FLOPs가 지배}}\end{gathered}`}
        operations={[
          { expression: String.raw`\frac{N_{\mathrm{adapter}}}{N_{\mathrm{model}}}`, annotation: ["분자에 둔 adapter parameter 수를 분모의","전체 model parameter 수로 정규화한다."] },
          { expression: String.raw`N_{\mathrm{model}}b_{\mathrm{base}}+M_{\mathrm{act}}`, annotation: ["Base storage와 activation은 rank를 바꿔도","거의 그대로 남는 항이다."] },
          { expression: String.raw`N_{\mathrm{adapter}}(b_p+b_g+b_o)`, annotation: ["Adapter parameter·gradient·optimizer state만","rank를 따라 늘거나 줄어드는 항이다."] },
        ]}
        terms={[
          { symbol: "rho", name: "trainable parameter ratio", description: "Adapter parameter 수를 전체 model parameter 수로 나눈 값." },
          { symbol: "N_adapter", name: "adapter parameter count", description: "선택한 target module 전부의 A,B를 합한 parameter 수." },
          { symbol: "N_model", name: "model parameter count", description: "Base 전체의 parameter 수." },
          { symbol: "b_base,b_p,b_g,b_o", name: "per-parameter bytes", description: "차례로 base 저장, adapter 저장, gradient, optimizer state에 드는 parameter 하나당 byte." },
          { symbol: "M_act", name: "activation memory", description: "Sequence·batch·checkpointing에 따라 달라지는 backward용 activation." },
          { symbol: "C_step", name: "step compute budget", description: "Step 하나에 필요한 FLOPs를 GPU-시간으로 바꾼 예산." },
        ]}
        assumptions={["N_adapter는 실제로 고른 target module과 rank로 계산하며, 후보를 바꿀 때마다 다시 센다.", "byte 상수는 storage/compute/training dtype과 optimizer 종류에 따라 달라지니 profiling으로 확인한다.", "Compute budget은 GPU-시간(step time × step 수)으로 재며 parameter ratio만으로 추정하지 않는다."]}
        interpretation="여기의 target-module 예시를 7B model 전체와 견주면 r=8일 때 adapter parameter는 약 20M, trainable parameter ratio는 약 0.29%이고 r=16이면 약 0.57%다. Hu 등은 GPT-3 175B에 rank 4 LoRA를 적용해 trainable parameter를 약 10,000배, GPU memory를 약 3배 줄였다고 보고했다. 다만 forward/backward는 여전히 175B parameter 전체를 지나므로 이 절감이 compute budget까지 같은 비율로 옮겨 가지는 않는다."
      />
      <ProgressiveDetail
        title="함께 보관한 Unsloth snapshot은 target module을 어떻게 고를까?"
        preview="실전 기본값 하나일 뿐이어서, 지금 설치된 model과 PEFT가 같은 module과 option을 지원하는지 확인해야 한다."
      >
        <p>
          함께 담은 <code>get_peft_model()</code> snapshot은 r=16, lora_alpha=16으로 두고 attention·MLP의 linear projection 일곱 개를 target으로 고른다. 모든 model에 맞는 최적값이 아니라 해당 구현이 내주는 출발점이다.
        </p>
        <p>
          Snapshot에는 rank가 커질 때 scale을 조정하는 <code>use_rslora</code>도 있다. 이 option을 지원하지 않는 PEFT version에서 요청하면 조용히 넘기지 않고 오류를 내도록 경계를 둔다.
        </p>
      </ProgressiveDetail>
      <div className="not-prose mb-8">
        <CodeViewButton
          label="get_peft_model — 실전 기본값과 rslora 검증"
          onClick={() => onCodeRef("lora-hyperparams", codeRefs["lora-hyperparams"])}
        />
      </div>
      <div id="reading-lora" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">핵심 논문 · LoRA</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Hu 등은 pretrained weight를 고정하고 Transformer layer에 trainable rank-decomposition matrix를 끼워 넣었다. Task마다 드는 trainable parameter와 checkpoint 비용을 줄이자는 제안이었다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          논문은 RoBERTa, DeBERTa, GPT-2와 GPT-3 조건에서 full fine-tuning과 품질·throughput·memory를 비교하고 adaptation update의 rank deficiency를 분석했다. 보고한 절감 배율을 다른 model, target module, optimizer에 그대로 적용할 수는 없다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://arxiv.org/abs/2106.09685" target="_blank" rel="noreferrer">Low-rank parameterization과 실험 범위 보기</a>
      </div>
    </section>
  );
}
