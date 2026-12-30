import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ExplainedFormula from "@/components/ui/explained-formula";
import CheckpointParityViz from "./viz/CheckpointParityViz";
import OverviewViz from "./viz/OverviewViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20" data-teach-level="1">
      <h2 className="mb-6 text-2xl font-bold">
        전이 학습, 출발점을 옮기는 방법
      </h2>
      <div className="not-prose my-8">
        <OverviewViz />
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="text-lg leading-8">
          고양이·자동차를 가르도록 학습한 image encoder는 edge와 texture를 이미 표현할 줄 알고, 일반 문서로 학습한 language model은 단어와 문장의 관계를 이미 담고 있다. 새 task에서는 이 representation을 그대로 쓸지, 일부만 고칠지, 전부 다시 조정할지를 정해야 한다. 가져오는 것은 정답 자체가 아니라{" "}
          <strong>parameter initialization과 preprocessing contract</strong>
          이다.
        </p>
        <p>
          첫 baseline은 pretrained backbone을 고정하고 새 head만 학습하는 fixed feature다. 여기서 input·label·metric이 정상인지 확인한 다음에 upper block, 전체 model 순으로 trainable scope를 넓혀 간다.
        </p>
        <p>
          “label이 몇 개면 full fine-tuning” 같은 고정 임계값에는 기대지 않는다. Source–target 차이와 반복 분산을 확인하고, memory·wall time과 target validation gain을 견주며 단계마다 판단한다.
        </p>
        <p>
          Training loop·checkpoint는{" "}
          <Link to="/cs/ai/training-pipeline">학습 파이프라인 글</Link>, learning-rate schedule 자체는{" "}
          <Link to="/cs/ai/lr-scheduling">scheduler 글</Link>에서 다룬다. 여기서 집중하는 것은 pretrained state의 어느 부분을 바꾸느냐, 그리고 negative transfer를 어떻게 판별하느냐다.
        </p>
      </div>
      <ContentBoundary article="transfer-learning-practice" />
      <ExplainedFormula
        question="Pretrained backbone과 새 task head는 target data에서 어떤 함수로 학습될까?"
        idea={
          <>
            Source에서 얻은 θsrc로 representation f를 시작하고, 새 head φ는 target label에 맞춰 초기화한다. Fixed feature는 θ를 고정한 채 φ만 조정하고, full fine-tuning은 둘 다 target empirical risk로 조정한다.
          </>
        }
        formula={String.raw`\begin{aligned}\hat y_i&=g_{\phi}(f_{\theta}(x_i)),\\\theta_0&=\theta_{\mathrm{src}},\quad \phi_0=\phi_{\mathrm{new}},\\\mathcal L_t(\theta,\phi)&=\frac1n\sum_{i=1}^{n}\ell(\hat y_i,y_i),\\(\theta^*,\phi^*)&=\arg\min_{\theta,\phi}\mathcal L_t(\theta,\phi).\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}\hat y_i&=\underbrace{g_{\phi}}_{\text{새 task head}}(\underbrace{f_{\theta}(x_i)}_{\text{pretrained backbone 표현}}),\\\theta_0&=\underbrace{\theta_{\mathrm{src}},}_{\text{source checkpoint}}\quad \phi_0=\underbrace{\phi_{\mathrm{new}},}_{\text{target label에 맞춰 새로}}\\\mathcal L_t(\theta,\phi)&=\underbrace{\frac1n\sum_{i=1}^{n}\ell(\hat y_i,y_i),}_{\text{target train split 평균 loss}}\\(\theta^*,\phi^*)&=\underbrace{\arg\min_{\theta,\phi}\mathcal L_t(\theta,\phi).}_{\text{어느 변수를 풀지가 scope}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\hat y_i=\underbrace{g_{\phi}}_{\text{새 task head}}(\underbrace{f_{\theta}(x_i)}_{\substack{\text{pretrained}\\[2pt]\text{backbone 표현}}}),\\[9pt]\theta_0=\underbrace{\theta_{\mathrm{src}},}_{\text{source checkpoint}}\\[8pt]\phi_0=\underbrace{\phi_{\mathrm{new}},}_{\text{target label에 맞춰 새로}}\\[9pt]\mathcal L_t(\theta,\phi)=\underbrace{\frac1n\sum_{i=1}^{n}\ell(\hat y_i,y_i),}_{\substack{\text{target train split}\\[2pt]\text{평균 loss}}}\\[9pt](\theta^*,\phi^*)=\underbrace{\arg\min_{\theta,\phi}\mathcal L_t(\theta,\phi).}_{\substack{\text{어느 변수를}\\[2pt]\text{풀지가 scope}}}\end{gathered}`}
        operations={[
          {
            expression: String.raw`g_{\phi}(f_{\theta}(x_i)),`,
            annotation: [
              "backbone f가 input을 representation으로 바꾸고",
              "새 head g가 그것을 target class·score로 바꾼다.",
            ],
          },
          {
            expression: String.raw`\theta_{\mathrm{src}},\quad \phi_0=\phi_{\mathrm{new}},`,
            annotation: [
              "backbone은 source pretraining 결과에서 시작하고",
              "head는 target label 수에 맞춰 새로 초기화한다.",
            ],
          },
          {
            expression: String.raw`\frac1n\sum_{i=1}^{n}\ell(\hat y_i,y_i),`,
            annotation: [
              "target train split n개 sample의 loss 평균이",
              "실제 최적화 목적인 empirical risk다.",
            ],
          },
          {
            expression: String.raw`\arg\min_{\theta,\phi}\mathcal L_t(\theta,\phi).`,
            annotation: [
              "fixed feature는 θ를 빼고 φ만, partial은 고른",
              "block만, full fine-tuning은 θ·φ 전부를",
              "이 최소화의 변수로 둔다",
            ],
          },
        ]}
        terms={[
          {
            symbol: "f_θ",
            name: "backbone · encoder",
            description:
              "Source pretraining에서 출발해 input을 representation으로 바꾸는 함수다.",
          },
          {
            symbol: "g_φ",
            name: "target head",
            description:
              "Representation을 새 task의 class·score로 바꾸는 출력 함수다.",
          },
          {
            symbol: "θ_src",
            name: "pretrained state",
            description:
              "Source data와 objective가 만든 backbone의 초기 parameter다.",
          },
          {
            symbol: "ℓ",
            name: "target loss",
            description:
              "Target label의 뜻에 맞춰 정한 sample별 학습 오차다.",
          },
          {
            symbol: "ℒ_t",
            name: "target empirical risk",
            description:
              "Target train split에서 sample별 loss를 평균한 것으로, 실제 최적화 목적이다.",
          },
        ]}
        assumptions={[
          "Checkpoint architecture·input normalization·tokenizer·label mapping을 확인한다.",
          "Target train/validation/test split은 adaptation 전에 고정한다.",
          "Fixed feature에서는 최적화 변수에서 θ를 빼고, partial fine-tuning에서는 고른 block만 넣는다.",
        ]}
        interpretation="Transfer learning의 핵심 선택은 pretrained를 쓰느냐가 아니라, target loss가 θ의 어느 부분까지 바꾸도록 허용하느냐다."
      />
      <div id="checkpoint-parity" className="scroll-mt-24">
        <h3 className="mt-10 mb-3 text-xl font-semibold">
          Checkpoint는 출력까지 같아야 넘겨받은 것
        </h3>
        <CheckpointParityViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            같은 preprocessing을 거친 tensor 하나를 reference와 target 구현에 넣는다. 두 구현 모두 eval mode여야 하고 output shape, dtype, class order부터 같아야 한다. 그다음 class별 logit 차이의 최댓값이 precision별로 미리 정한 ε 이하인지 본다.
          </p>
          <p>
            이 검사는 checkpoint와 실행 경로가 수치적으로 호환되는지 보는 smoke test일 뿐, 전체 dataset의 accuracy, calibration, latency를 대신하지 않는다. ViT처럼 입력 해상도가 바뀐다면 먼저
            <Link to="/cs/ai/vision-transformer#position-resize">
              position grid 변환
            </Link>
            을 끝낸 뒤에 같은 검사를 적용한다.
          </p>
        </div>
      </div>
      <div
        id="docs-transfer-tutorial"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">
          공식 예제 따라 읽기 · PyTorch Transfer Learning
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          공식 tutorial은 두 경우를 구분한다. ImageNet pretrained ConvNet을 initialization으로 삼아 전체를 fine-tuning하는 쪽과 마지막 layer만 학습하는 fixed feature extractor 쪽이다. Ant·bee 소규모 image classification 예제의 결과를 다른 modality와 domain에도 늘 우월하다고 일반화할 수는 없다.
        </p>
        <a
          className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          href="https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html"
          target="_blank"
          rel="noreferrer"
        >
          현재 tutorial의 두 시나리오 보기
        </a>
      </div>
    </section>
  );
}
