import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ExplainedFormula from "@/components/ui/explained-formula";
import PeftCompareViz from "./viz/PeftCompareViz";
import LoraLearningFlowViz from "./viz/LoraLearningFlowViz";

export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        7B base를 고정하고 20M adapter만 학습해도 base forward는 남는다
      </h2>
      <LoraLearningFlowViz />
      <p className="mb-4 max-w-3xl text-sm leading-6 text-muted-foreground">
        입력 하나가 두 계산 경로를 지나고 그중 어느 값만 바뀌어 저장되는지부터 따라가 보자.
      </p>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          Parameter 70억 개짜리 base model에 trainable adapter 2천만 개를 붙였다고 하자. LoRA는 base를 고정한 채 골라 둔 linear layer의 변화량만 작은 행렬 두 개로 배운다.
        </p>
        <p className="font-semibold">답을 읽기 전에 세 가지를 예측해 보자.</p>
        <ol>
          <li>Optimizer는 base parameter 70억 개를 모두 업데이트할까?</li>
          <li>Gradient와 optimizer state는 주로 adapter parameter 2천만 개에 필요할까?</li>
          <li>Forward도 adapter 2천만 개만 지나니 base 계산은 사라질까?</li>
        </ol>
        <p>
          답은 <strong>아니요, 예, 아니요</strong>다. 먼저 줄어드는 것은 trainable parameter·gradient·optimizer state와 task마다 따로 저장하는 양이다. Frozen base의 forward와 activation은 그대로 남기 때문에 전체 계산이 20M/7B 비율만큼 줄지는 않는다.
        </p>
      </div>
      <p className="mt-8 max-w-3xl text-sm leading-6 text-muted-foreground">
        같은 경계를 full fine-tuning과 QLoRA에 나란히 대 보면 무엇을 학습하는지와 실행에 무엇이 드는지를 따로 적게 된다.
      </p>
      <div className="not-prose my-6"><PeftCompareViz /></div>
      <ContentBoundary article="lora-finetuning" />
      <ProgressiveDetail
        title="LoRA를 어떤 순서로 풀어 갈까?"
        preview="Base와 adapter의 경계를 먼저 잡고, 저랭크 update를 거쳐 QLoRA의 정밀도 경로까지 내려간다."
      >
        <p>
          Low-rank update의 shape와 capacity를 먼저 계산한다. 이어 QLoRA에서 저장·연산·학습 precision을 갈라 놓고, low-bit base 바깥에 남는 activation·adapter state·workspace를 다시 더하는 데까지가 여기서 답하는 개념의 범위다.
        </p>
        <p>
          실제 chat template과 loss mask, 중단 복구, merge와 requantization 승인은 <a href="/cs/ai/lora-training-and-release"> LoRA 학습·배포 글</a>에서 이어 다룬다.
        </p>
        <p>
          어떤 adaptation 방법을 고를지는 <a href="/cs/ai/domain-finetuning"> 도메인 적응 글</a>에서 보고, 행렬의 rank가 처음이라면 <a href="/cs/ai/math-matrices-svd">행렬·SVD 글</a>을 먼저 읽어 두면 좋다.
        </p>
        <p>
          여기의 target-module 원칙을 이미지·영상 diffusion model에 적용하는 이야기는 <a href="/cs/ai/image-video-lora-architecture">Image·Video LoRA architecture</a>에서 이어진다. LoRA 수식은 같아도 spatial, temporal, cross-modal path 가운데 무엇을 배우게 할지는 host model이 정한다.
        </p>
      </ProgressiveDetail>
      <ExplainedFormula
        question="Full fine-tuning과 LoRA는 실제로 업데이트하는 parameter 집합이 어떻게 다를까?"
        idea={<>Loss는 같은 model output에서 계산해도 gradient를 적용하는 집합이 다르다. Full fine-tuning은 base parameter 전부를 optimizer에 넘기지만, LoRA가 넘기는 것은 adapter와 명시해서 저장하는 module뿐이다.</>}
        formula={String.raw`\begin{aligned}
\Theta_{\mathrm{train}}^{\mathrm{full}}&=\Theta_{\mathrm{base}}\\
\Theta_{\mathrm{train}}^{\mathrm{LoRA}}&=\{A_m,B_m:m\in\mathcal T\}\\
&\quad\cup\Theta_{\mathrm{save}}
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}\Theta_{\mathrm{train}}^{\mathrm{full}}&=\underbrace{\Theta_{\mathrm{base}}}_{\text{base 7B 전부}}\\\Theta_{\mathrm{train}}^{\mathrm{LoRA}}&=\underbrace{\{A_m,B_m:m\in\mathcal T\}}_{\text{target module의 adapter 20M}}\\&\quad\cup\underbrace{\Theta_{\mathrm{save}}}_{\text{의도적으로 함께 학습}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\Theta_{\mathrm{train}}^{\mathrm{full}}=\underbrace{\Theta_{\mathrm{base}}}_{\text{base 7B 전부}}\\[9pt]\Theta_{\mathrm{train}}^{\mathrm{LoRA}}=\underbrace{\{A_m,B_m:m\in\mathcal T\}}_{\substack{\text{target module의}\\[2pt]\text{adapter 20M}}}\\[9pt]\quad\cup\underbrace{\Theta_{\mathrm{save}}}_{\text{의도적으로 함께 학습}}\end{gathered}`}
        operations={[
          { expression: String.raw`\Theta_{\mathrm{base}}`, annotation: ["full fine-tuning은 70억 개 base 전부를", "optimizer에 넘겨 gradient·state를 둔다"] },
          { expression: String.raw`\{A_m,B_m:m\in\mathcal T\}`, annotation: ["LoRA는 고른 linear module의", "작은 두 행렬만 학습해 약 2천만 개", "base forward·activation은 그대로 남는다"] },
          { expression: String.raw`\cup\Theta_{\mathrm{save}}`, annotation: ["classifier·embedding 일부처럼", "adapter 밖에서 따로 저장할 module이다"] },
        ]}
        terms={[
          { symbol: "Theta_base", name: "base parameters", description: "Pretrained checkpoint에 든 weight와 bias 전체." },
          { symbol: "T", name: "target modules", description: "LoRA update를 끼워 넣기로 한 실제 linear module의 경로 집합." },
          { symbol: "A_m,B_m", name: "adapter matrices", description: "Target module m에서 학습하는 low-rank 행렬 두 개." },
          { symbol: "Theta_save", name: "modules to save", description: "Classifier·embedding 일부처럼 adapter 밖에서 일부러 함께 학습해 저장하는 module." },
        ]}
        assumptions={["Optimizer가 받는 parameter의 requires_grad와 checkpoint에 실제로 저장되는 목록을 모두 확인한다.", "Frozen base의 dropout·normalization buffer 같은 train/eval state는 parameter를 얼리는 것과 별개로 관리한다.", "Trainable set이 작아도 activation memory와 base forward cost까지 같은 비율로 줄지는 않는다."]}
        interpretation="7B weight 가운데 adapter 20M만 학습하면 optimizer state와 gradient는 주로 20M에만 필요하다. 그래도 forward/backward가 base network를 지나며 activation을 붙들고 있는 비용은 남는다."
      />
    </section>
  );
}
