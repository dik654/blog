import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CheckpointViz from "./viz/CheckpointViz";
import { TP_CKPT } from "./viz/sectionHeads.shorts";
import ResumeCompareViz from "./viz/ResumeCompareViz";

export default function Checkpoint() {
  return (
    <section
      id="checkpoint"
      className="mb-16 scroll-mt-20"
      data-teach-level="3"
    >
      <h2 className="mb-6 text-2xl font-bold">
        Best artifact와 resume checkpoint, 목적도 저장 상태도 다르다
      </h2>
      <div className="not-prose my-8">
        <ShortExplainer spec={TP_CKPT} />
      </div>
      <div className="not-prose my-8">
        <CheckpointViz />
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Best artifact는 미리 정한 validation policy로 고른 배포 후보다. Model <code>state_dict</code>와 architecture config, tokenizer·scaler·label map 같은 preprocessing contract가 필요하다.
        </p>
        <p>
          Last checkpoint는 장애 직전에서 학습을 이어 가려고 남기는 복구 지점이다. 그래서 optimizer와 scheduler, AMP scaler만으로는 모자라고 optimizer update와 micro-batch 위치, sampler cursor, RNG state까지 저장해야 한다.
        </p>
        <p>
          Momentum과 Adam moment를 잃으면 같은 weight에서 출발해도 다음 update가 달라진다. Scheduler 위치나 GradScaler state를 잃어도 마찬가지여서 learning rate와 skipped update가 어긋날 수 있다. Stream이나 distributed sampler라면 “epoch=3”만으로 다음 sample을 재현할 수 있는지도 따로 확인해야 한다.
        </p>
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>Resume이 되는지는 새 process에서 비교한다</h3>
      </div>
      <div className="not-prose my-8">
        <ResumeCompareViz />
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          먼저 같은 초기 상태 C에서 K+M updates를 쭉 실행해 reference를 만든다. 다른 실행은 K updates 뒤에 저장하고 process를 완전히 끝낸다. 새 process가 checkpoint를 load해 M updates를 더 돌렸을 때 sample ID 순서와 learning rate, global update, loss와 최종 parameter가 허용 오차 안에서 맞는지 비교한다.
        </p>
      </div>

      <ExplainedFormula
        question="저장 후 재개가 중단 없는 실행과 같은 training trajectory인지 어떻게 검사할까?"
        idea={
          <>
            같은 초기 contract에서 출발한 연속 실행의 최종 state를, K번째 checkpoint를 새 process에서 불러 M번 더 update한 state와 비교한다. 어디까지를 같다고 볼지는 deterministic mode와 hardware 조건에 맞게 정한다.
          </>
        }
        formula={String.raw`\begin{aligned}\theta_{K+M}^{\mathrm{continuous}}&=\operatorname{Run}(C,K+M),\\\theta_{K+M}^{\mathrm{resume}}&=\operatorname{Run}(\operatorname{Load}(S_K),M),\\\delta_{\mathrm{resume}}&=\|\theta_{K+M}^{\mathrm{continuous}}-\theta_{K+M}^{\mathrm{resume}}\|.\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}\theta_{K+M}^{\mathrm{continuous}}&=\underbrace{\operatorname{Run}(C,K+M)}_{\text{중단 없는 reference}},\\\theta_{K+M}^{\mathrm{resume}}&=\underbrace{\operatorname{Run}(\operatorname{Load}(S_K),M)}_{\text{새 process에서 재개}},\\\delta_{\mathrm{resume}}&=\underbrace{\|\theta_{K+M}^{\mathrm{continuous}}-\theta_{K+M}^{\mathrm{resume}}\|}_{\text{두 trajectory 차이}}.\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\theta_{K+M}^{\mathrm{continuous}}\\[8pt]=\underbrace{\operatorname{Run}(C,K+M)}_{\text{중단 없는 reference}},\\[14pt]\theta_{K+M}^{\mathrm{resume}}\\[8pt]=\underbrace{\operatorname{Run}(\operatorname{Load}(S_K),M)}_{\text{새 process에서 재개}},\\[14pt]\delta_{\mathrm{resume}}\\[8pt]=\underbrace{\|\theta_{K+M}^{\mathrm{continuous}}-\theta_{K+M}^{\mathrm{resume}}\|}_{\text{두 trajectory 차이}}.\end{gathered}`}
        operations={[
          {
            expression: String.raw`\operatorname{Run}(C,K+M)`,
            annotation: [
              "같은 code·data·seed C에서 출발해",
              "K+M update를 한 process로 쭉 실행한 기준",
            ],
          },
          {
            expression: String.raw`\operatorname{Run}(\operatorname{Load}(S_K),M)`,
            annotation: [
              "K번째 update 뒤 저장한 S_K를",
              "완전히 새 process가 load해 M번 더 update",
              "optimizer·scheduler·RNG·sampler까지 복원",
            ],
          },
          {
            expression: String.raw`\|\theta_{K+M}^{\mathrm{continuous}}-\theta_{K+M}^{\mathrm{resume}}\|`,
            annotation: [
              "두 최종 parameter의 norm 차이",
              "허용 오차 안이면 resume이 trajectory 보존",
              "크면 첫 어긋난 update의 LR·RNG 비교",
            ],
          },
        ]}
        terms={[
          {
            symbol: "C",
            name: "initial run contract",
            description:
              "Code·data·config·seed·environment를 포함한 공통 초기 조건이다.",
          },
          {
            symbol: "S_K",
            name: "checkpoint state",
            description:
              "K번째 optimizer update 뒤에 저장한 model·optimizer·scheduler·RNG·sampler 상태다.",
          },
          {
            symbol: "θ",
            name: "model parameters",
            description: "연속 실행과 resume 실행에서 마지막에 남은 학습 weight다.",
          },
          {
            symbol: "δ_resume",
            name: "resume divergence",
            description:
              "두 최종 parameter vector의 차이를 정해 둔 norm으로 잰 값이다.",
          },
        ]}
        assumptions={[
          "두 실행은 같은 sample order와 augmentation randomness를 소비한다.",
          "같은 PyTorch·CUDA·library·hardware 조건에서 deterministic algorithm을 요구할지 먼저 정한다.",
          "Bitwise equality가 보장되지 않는 조건이라면 loss·metric·parameter tolerance와 비교할 step을 미리 고정한다.",
        ]}
        interpretation="δ가 커졌을 때는 model weight만 볼 일이 아니다. 처음 갈라진 update의 sample IDs·LR·AMP scale·optimizer buffer·RNG를 차례로 비교한다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>저장 파일도 commit처럼 다 쓴 뒤에 공개한다</h3>
        <p>
          같은 filesystem의 임시 경로에 전부 쓰고 flush·checksum을 확인한 다음 atomic rename한다. Distributed run에서는 저장 owner와 barrier를 정해 둔다. 믿을 수 없는 pickle checkpoint는 임의 code가 실행될 위험이 있으니 받지 않으며, 가능하면 <code>weights_only=True</code>와
          명시적인{" "}
          <code>state_dict</code> schema를 쓴다.
        </p>
      </div>

      <div
        id="docs-pytorch-checkpoint"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">
          공식 예제 따라 읽기 · Saving and Loading Models
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          공식 recipe도 inference용 weight 저장과 general checkpoint를 구분하고, resume에는 optimizer state를 넣어야 한다고 설명한다. 다만 sampler·RNG·distributed cursor는 pipeline마다 쓰는 무작위성과 data path에 맞춰 직접 채워 넣어야 한다.
        </p>
        <a
          className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          href="https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html"
          target="_blank"
          rel="noreferrer"
        >
          공식 state_dict·general checkpoint recipe 보기
        </a>
      </div>
    </section>
  );
}
