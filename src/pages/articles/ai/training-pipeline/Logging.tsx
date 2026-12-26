import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import LoggingViz from "./viz/LoggingViz";
import { TP_LOG } from "./viz/sectionHeads.shorts";
import MetricPoolingViz from "./viz/MetricPoolingViz";

export default function Logging() {
  return (
    <section id="logging" className="mb-16 scroll-mt-20" data-teach-level="3">
      <h2 className="mb-6 text-2xl font-bold">
        로그, 점수에서 원인과 artifact까지 거슬러 가는 index
      </h2>
      <div className="not-prose my-8">
        <ShortExplainer spec={TP_LOG} />
      </div>
      <div className="not-prose my-8">
        <LoggingViz />
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Validation score 하나만 남겨 두면 어느 data와 code로 만든 결과인지 알 수 없다. Run ID에서 code revision, data snapshot, split manifest, resolved config, environment fingerprint, checkpoint, evaluation report까지 따라갈 수 있어야 한다.
        </p>
        <p>
          Model 안쪽에서는 loss와 task metric에 더해 learning rate, gradient norm, AMP scale, skipped updates를 함께 기록한다.
        </p>
        <p>
          System 지표로는 samples/s 또는 valid tokens/s와 data wait, device compute, GPU memory를 더한다. 결과가 나빠졌을 때 optimization 문제인지 input starvation인지 가려내려면 품질과 system timeline이 같은 optimizer update clock에 정렬돼 있어야 한다.
        </p>
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>Batch metric의 평균이 dataset metric과 같지는 않다</h3>
      </div>
      <div className="not-prose my-8">
        <MetricPoolingViz />
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          크기 64인 batch와 마지막에 남은 크기 5인 batch의 accuracy를 단순 평균하면 두 batch에 같은 weight가 실린다. Token task에서는 padding 양이 다른 batch끼리도 같은 문제가 생긴다. Metric을 합산할 수 있는 sufficient statistics로 표현해 두면, rank와 batch마다 분자와 분모를 누적했다가 마지막에 한 번만 나누면 된다.
        </p>
      </div>

      <ExplainedFormula
        question="Batch 크기나 valid token 수가 달라도 전체 평균 metric을 정확히 어떻게 계산할까?"
        idea={
          <>
            Batch metric 자체를 평균내지 않고, metric의 합계인 분자와 유효 관측 수인 분모를 따로 더한다. Distributed run도 두 값을 먼저 all-reduce한 뒤에 나눈다.
          </>
        }
        formula={String.raw`\begin{aligned}U&=\sum_{r=1}^{W}\sum_{b}U_{r,b},\\N&=\sum_{r=1}^{W}\sum_{b}N_{r,b},\\M&=U/N.\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}U&=\underbrace{\sum_{r=1}^{W}\sum_{b}U_{r,b}}_{\text{분자 누적}},\\N&=\underbrace{\sum_{r=1}^{W}\sum_{b}N_{r,b}}_{\text{유효 관측 수 누적}},\\M&=\underbrace{U/N}_{\text{마지막에 한 번 나눔}}.\end{aligned}`}
        operations={[
          {
            expression: String.raw`\sum_{r=1}^{W}\sum_{b}U_{r,b}`,
            annotation: [
              "모든 rank·batch의 맞힌 수나 loss 합을 더함",
              "64-batch에서 32개 + 5-batch에서 5개 = 37",
            ],
          },
          {
            expression: String.raw`\sum_{r=1}^{W}\sum_{b}N_{r,b}`,
            annotation: [
              "실제 sample 수(PAD 제외 token)를 더함",
              "64+5=69",
              "distributed면 U·N을 먼저 all-reduce",
            ],
          },
          {
            expression: String.raw`U/N`,
            annotation: [
              "누적을 끝낸 뒤 마지막에 한 번만 나눔",
              "37/69≈.536",
              "batch accuracy 단순 평균 .75와 다름",
            ],
          },
        ]}
        terms={[
          {
            symbol: "U_r,b",
            name: "metric numerator",
            description:
              "Rank r의 batch b에서 맞힌 sample 수·loss 합·correct token 수처럼 합산할 수 있는 값이다.",
          },
          {
            symbol: "N_r,b",
            name: "valid denominator",
            description:
              "해당 batch의 실제 sample 수, 또는 PAD를 뺀 token 수다.",
          },
          {
            symbol: "W",
            name: "world size",
            description: "Metric statistics를 합칠 distributed rank 수다.",
          },
          {
            symbol: "M",
            name: "global metric",
            description: "전체 유효 관측에 같은 weight를 준 최종 평균이다.",
          },
        ]}
        assumptions={[
          "Metric이 numerator와 denominator로 분해되는 평균형 통계라고 둔다.",
          "F1·AUROC처럼 전체 prediction order나 confusion totals가 필요한 metric은 해당 sufficient statistics나 prediction을 따로 집계한다.",
          "Checkpoint를 고르기 전에 모든 rank의 통계를 같은 evaluation set에서 reduce한다.",
        ]}
        interpretation="Accuracy .5인 64-sample batch와 1.0인 5-sample batch를 단순 평균하면 .75지만, 올바른 전체 accuracy는 (32+5)/(64+5)≈.536이다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>Learning curve는 결론이 아니라 다음 진단을 고르는 신호</h3>
        <p>
          Train loss는 내려가는데 validation이 나빠지면 overfitting을 의심하게 되지만, split shift나 metric bug, eval mode 누락도 같은 모양을 만든다. Class와 source, sequence length 같은 slice를 대표 prediction과 함께 보며 원인을 좁힌다.
        </p>
        <p>
          Early stopping도 monitor metric과 direction, minimum delta, patience, evaluation interval을 미리 정해 두는 model-selection policy다.
        </p>
      </div>

      <div
        id="docs-pytorch-reproducibility"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">
          공식 문서 따라 읽기 · Reproducibility
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Seed는 출발점일 뿐이다. PyTorch 문서는 release·platform·CPU/GPU가 달라지면 완전한 재현을 보장하지 않는다고 못 박고, Python·NumPy·PyTorch RNG와 DataLoader worker seed, cuDNN benchmark와 deterministic algorithms를 서로 다른 설정으로 나눠 설명한다.
        </p>
        <a
          className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          href="https://docs.pytorch.org/docs/stable/notes/randomness"
          target="_blank"
          rel="noreferrer"
        >
          재현성의 보장 범위와 worker seeding 보기
        </a>
      </div>
    </section>
  );
}
