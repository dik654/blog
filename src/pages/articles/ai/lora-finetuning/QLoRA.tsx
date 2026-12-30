import ShortExplainer from "@/components/viz/ShortExplainer";
import { LF_QLORA } from "./viz/section-flows.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import QLoraDetailViz from "./viz/QLoraDetailViz";
import QloraPeakShareViz from "./viz/QloraPeakShareViz";

export default function QLoRA() {
  return (
    <section id="qlora" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        QLoRA는 저장·연산·학습 정밀도를 따로 봐야 한다
      </h2>
      <div className="not-prose my-6"><ShortExplainer spec={LF_QLORA} /></div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          “Base가 4-bit다”라는 말만으로는 QLoRA의 계산이 설명되지 않는다. 무엇을 4-bit로 <em>저장</em>하는지, 어떤 dtype으로 <em>연산</em>하고 <em>학습</em>하는지를 갈라서 봐야 한다.
        </p>
        <p>
          Base weight는 NF4 같은 low-bit code와 scale metadata로 저장된다. Matmul을 할 때는 지정한 compute dtype으로 복원하고, LoRA parameter·gradient·optimizer state는 별도의 training dtype을 쓴다.
        </p>
        <p>
          그러니 base 저장량만 보고 training memory 전체나 최종 artifact의 dtype을 판단해서는 안 된다.
        </p>
        <p>
          NF4·block quantization·double quantization의 일반 원리는 <a href="/cs/ai/quantization"> 양자화 글</a>에서 이어진다. QLoRA의 quantized base는 frozen이어서 일반 QAT처럼 quantizer error를 gradient로 직접 고치지 않는다. Adapter가 task loss 아래에서 그 오차 일부를 메울 수 있을 뿐이다.
        </p>
      </div>
      <ExplainedFormula
        question="QLoRA의 layer 하나에서 저장값·연산값·학습값은 어떻게 갈릴까?"
        idea={<>Base weight는 quantized code와 scale로 저장했다가 forward 때 compute dtype으로 복원한다. Base 쪽 gradient는 남기지 않지만 그 layer를 지난 loss gradient는 adapter A와 B까지 역전파된다.</>}
        formula={String.raw`\begin{aligned}
y&=\operatorname{cast}_{c}\!\bigl(D(q_W,s_W)\bigr)x\\
&\quad+\frac{\alpha}{r}BAx\\
\nabla_{q_W,s_W}\mathcal L&=0\\
\nabla_{A,B}\mathcal L&\ne0
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}y&=\underbrace{\operatorname{cast}_{c}\!\bigl(D(q_W,s_W)\bigr)x}_{\text{4-bit 저장, bf16 등으로 연산}}\\&\quad+\underbrace{\frac{\alpha}{r}BAx}_{\text{학습되는 adapter}}\\\nabla_{q_W,s_W}\mathcal L&=\underbrace{0}_{\text{base code는 고정}}\\\nabla_{A,B}\mathcal L&\ne\underbrace{0}_{\text{gradient는 A·B로}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}y=\underbrace{\operatorname{cast}_{c}\!\bigl(D(q_W,s_W)\bigr)x}_{\substack{\text{4-bit 저장,}\\[2pt]\text{bf16 등으로 연산}}}\\[9pt]\quad+\underbrace{\frac{\alpha}{r}BAx}_{\text{학습되는 adapter}}\\[9pt]\nabla_{q_W,s_W}\mathcal L=\underbrace{0}_{\text{base code는 고정}}\\[9pt]\nabla_{A,B}\mathcal L\ne\underbrace{0}_{\text{gradient는 A·B로}}\end{gathered}`}
        operations={[
          { expression: String.raw`\operatorname{cast}_{c}\!\bigl(D(q_W,s_W)\bigr)x`, annotation: ["low-bit code와 scale로 저장한 base를", "forward 때 compute dtype으로 복원해", "matmul한다"] },
          { expression: String.raw`\nabla_{q_W,s_W}\mathcal L`, annotation: ["frozen base엔 gradient·optimizer를", "만들지 않아 quantizer error를", "직접 고치지 않는다"] },
          { expression: String.raw`\nabla_{A,B}\mathcal L`, annotation: ["loss gradient는 그 layer를 지나", "higher precision인 adapter A와 B에", "도달해 학습된다"] },
        ]}
        terms={[
          { symbol: "q_W,s_W", name: "quantized base storage", description: "Low-bit code와 block/group별 quantization metadata." },
          { symbol: "D", name: "dequantization", description: "Code와 scale에서 근사 weight를 되살리는 연산." },
          { symbol: "c", name: "compute dtype", description: "Matmul에 쓰는 bf16·fp16 같은 연산 precision." },
          { symbol: "A,B", name: "trainable adapter", description: "더 높은 training precision으로 두고 gradient를 받는 LoRA parameter." },
        ]}
        assumptions={["Base quantizer·block size·scale dtype·compute dtype·kernel을 함께 적는다.", "Frozen base에 gradient/optimizer state가 생기지 않는지 runtime에서 확인한다.", "Dequantized weight는 원래의 full-precision W와 같지 않으므로 full-precision LoRA와 paired quality를 비교한다."]}
        interpretation="GPU에는 4-bit code만 계속 두더라도 matmul 때는 bf16 값을 쓰거나 fused dequantize를 할 수 있다. Adapter는 그 위에서 학습되고 base code는 바뀌지 않는다."
      />
      <div className="not-prose my-8"><QloraPeakShareViz /></div>
      <ExplainedFormula
        question="QLoRA가 peak memory에서 줄이는 항과 그대로 두는 항은 어떻게 가릴까?"
        idea={<>Base storage, quantization metadata, adapter의 parameter·gradient·optimizer, activation과 workspace를 따로 적어 더한다. Parameter의 bit만 계산하면 activation peak와 dequant에 잠깐 쓰는 workspace를 놓친다.</>}
        formula={String.raw`\begin{aligned}
M_{\mathrm{train}}&\approx \frac{N_Wb}{8}+M_{\mathrm{qmeta}}+M_{A,B}\\
&\quad+M_{\mathrm{grad}}+M_{\mathrm{opt}}+M_{\mathrm{act}}\\
&\quad+M_{\mathrm{workspace}}
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
M_{\mathrm{train}}&\approx \underbrace{\frac{N_Wb}{8}+M_{\mathrm{qmeta}}}_{\text{frozen base와 quantization metadata}}+\underbrace{M_{A,B}+M_{\mathrm{grad}}+M_{\mathrm{opt}}}_{\text{trainable adapter state}}\\
&\quad+\underbrace{M_{\mathrm{act}}+M_{\mathrm{workspace}}}_{\text{sequence와 kernel이 만드는 runtime peak}}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}M_{\mathrm{train}}\approx \underbrace{\frac{N_Wb}{8}+M_{\mathrm{qmeta}}}_{\substack{\text{frozen base와}\\[2pt]\text{quantization metadata}}}\\[8pt]{}+\underbrace{M_{A,B}+M_{\mathrm{grad}}+M_{\mathrm{opt}}}_{\text{trainable adapter state}}\\[9pt]\quad+\underbrace{M_{\mathrm{act}}+M_{\mathrm{workspace}}}_{\substack{\text{sequence와 kernel이}\\[2pt]\text{만드는 runtime peak}}}\end{gathered}`}
        operations={[
          { expression: String.raw`\frac{N_Wb}{8}+M_{\mathrm{qmeta}}`, annotation: ["Base scalar와 bit 수를 byte로 바꾸고", "quantization metadata를 더한다"] },
          { expression: String.raw`M_{A,B}+M_{\mathrm{grad}}+M_{\mathrm{opt}}`, annotation: ["학습되는 adapter의 weight·gradient·optimizer를", "각 dtype의 실제 byte로 합산한다"] },
          { expression: String.raw`M_{\mathrm{act}}+M_{\mathrm{workspace}}`, annotation: ["Backward activation과 temporary workspace를 더해", "parameter만 적으면 놓치는 peak를 넣는다"] },
        ]}
        terms={[
          { symbol: "N_W,b", name: "base count · storage bits", description: "Frozen base의 scalar 수와 scalar 하나의 low-bit code 크기." },
          { symbol: "M_qmeta", name: "quantization metadata", description: "Scale·zero-point·double-quant metadata와 alignment." },
          { symbol: "M_A,B,grad,opt", name: "adapter training state", description: "Adapter의 weight·gradient·optimizer state가 dtype별로 실제 차지하는 byte." },
          { symbol: "M_act", name: "saved activations", description: "Sequence·batch·checkpointing에 따라 달라지는 backward용 activation." },
          { symbol: "M_workspace", name: "runtime workspace", description: "Kernel의 temporary buffer·paged optimizer·allocator reserve 따위." },
        ]}
        assumptions={["Byte 단위를 맞추고 allocator가 보고한 peak와 비교한다.", "Gradient checkpointing·sequence packing·batch·optimizer를 같게 둔 상태에서 후보를 비교한다.", "식은 1차 ledger여서 fragmentation·offload·communication·kernel별 temporary peak는 profile로 보완한다."]}
        interpretation="Base storage가 16-bit에서 4-bit로 줄어도 activation이 peak의 절반이면 전체 memory는 4배 줄지 않는다. 장부에서 가장 큰 항이 무엇인지부터 확인해야 한다."
      />
      <div className="not-prose my-8"><QLoraDetailViz /></div>
      <ProgressiveDetail
        title="QLoRA의 품질 차이를 base quantization 탓이라고 말하려면 무엇을 고정해야 할까?"
        preview="LoRA와 QLoRA의 data·adapter·update 조건을 맞춘 paired comparison이 필요하다."
      >
        <p>
          Base revision, data split, rank, target module, α, optimizer와 update 수를 같게 둔다. Storage dtype과 compute dtype, seed도 함께 적는다.
        </p>
        <p>
          그런 뒤 손대지 않은 test에서 target·general·safety slice를 평가하고 peak memory와 step time을 같은 실행 조건에서 잰다. 그래야 아낀 memory와 품질 차이를 서로 다른 원인으로 갈라 볼 수 있다.
        </p>
      </ProgressiveDetail>
      <div id="reading-qlora" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">핵심 논문 · QLoRA</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Dettmers 등은 frozen 4-bit quantized base를 지나 LoRA adapter로 gradient를 보내고 NF4·double quantization·paged optimizer를 함께 썼다. 이 구성으로 65B model을 48GB GPU 한 장에서 fine-tuning한 결과를 보고했다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          논문의 LLaMA/T5, instruction dataset, Guanaco와 당시 chatbot 평가 범위에서 나온 결과다. 모든 hardware·kernel·task에서 full 16-bit fine-tuning과 같다거나 judge benchmark 하나면 충분하다는 뜻은 아니다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://arxiv.org/abs/2305.14314" target="_blank" rel="noreferrer">NF4·double quantization·paged optimizer와 평가 보기</a>
      </div>
    </section>
  );
}
