import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FeatureVsFinetuneViz from "./viz/FeatureVsFinetuneViz";
import { TL_COMPARE } from "./viz/sectionHeads.shorts";

export default function FeatureVsFinetune() {
  return (
    <section
      id="feature-vs-finetune"
      className="mb-16 scroll-mt-20"
      data-teach-level="3"
    >
      <h2 className="mb-6 text-2xl font-bold">
        Fixed·partial·full, 같은 validation 질문과 budget에서
      </h2>
      <div className="not-prose my-8">
        <ShortExplainer spec={TL_COMPARE} />
      </div>
      <div className="not-prose my-8">
        <FeatureVsFinetuneViz />
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Fixed feature는 새 head만 학습하므로 가장 싼 data·metric smoke test다. Partial은 target에 가까운 upper block까지, full은 backbone 전체까지 representation을 바꾼다. Trainable parameter가 늘수록 target에 적응할 자유도가 커지지만 optimizer state와 activation memory, overfitting 위험도 함께 커진다.
        </p>
        <p>
          세 실험은 같은 pretrained checkpoint와 preprocessing을 쓰고, entity나 time split, augmentation family와 metric도 고정한다.
        </p>
        <p>
          Search trial 수와 wall-clock budget, seed 수까지 맞춘 뒤에 validation mean, seed variance, worst group, calibration, peak memory, training time을 함께 보고 고른다.
        </p>
      </div>
      <ExplainedFormula
        question="더 큰 fine-tuning scope가 실제로 baseline보다 나아졌는지 seed 불확실성과 함께 어떻게 표시할까?"
        idea={
          <>
            같은 split에서 candidate와 fixed baseline의 metric 차이를 seed마다 계산하고, 그 paired difference의 평균과 표준오차를 본다. 따로 낸 평균 두 개를 견주는 대신 seed·data 조건을 공유한 차이를 곧바로 비교하는 것이다.
          </>
        }
        formula={String.raw`\begin{aligned}d_s&=M_s^{\mathrm{candidate}}-M_s^{\mathrm{fixed}},\\\bar d&=\frac1S\sum_{s=1}^{S}d_s,\\\operatorname{SE}(\bar d)&=\frac{\operatorname{sd}(d_1,\ldots,d_S)}{\sqrt S}.\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}d_s&=\underbrace{M_s^{\mathrm{candidate}}-M_s^{\mathrm{fixed}},}_{\text{seed s에서의 paired gain}}\\\bar d&=\underbrace{\frac1S\sum_{s=1}^{S}d_s,}_{\text{S개 seed 평균 gain}}\\\operatorname{SE}(\bar d)&=\underbrace{\frac{\operatorname{sd}(d_1,\ldots,d_S)}{\sqrt S}.}_{\text{seed 간 흔들림 ÷ √S}}\end{aligned}`}
        operations={[
          {
            expression: String.raw`M_s^{\mathrm{candidate}}-M_s^{\mathrm{fixed}},`,
            annotation: [
              "같은 seed·split·budget에서 partial 또는 full",
              "fine-tuning이 fixed feature baseline보다",
              "얻은 metric 차이다. 독립 평균 둘보다 공정하다",
            ],
          },
          {
            expression: String.raw`\frac1S\sum_{s=1}^{S}d_s,`,
            annotation: [
              "seed별 차이 S개를 평균한 mean gain이다.",
              "부호가 seed마다 바뀌면 이 평균이 0에 가깝다",
            ],
          },
          {
            expression: String.raw`\frac{\operatorname{sd}(d_1,\ldots,d_S)}{\sqrt S}.`,
            annotation: [
              "차이들의 표준편차를 √S로 나눈 mean gain의",
              "표준오차다. mean gain이 SE와 같은 크기면",
              "full fine-tuning 비용만 늘었을 수 있다",
            ],
          },
        ]}
        terms={[
          {
            symbol: "d_s",
            name: "paired gain",
            description:
              "Seed s의 같은 split·budget에서 candidate가 fixed baseline보다 더 얻은 metric 차이다.",
          },
          {
            symbol: "S",
            name: "replicate count",
            description: "독립 초기화·sampling seed로 반복한 실험 수다.",
          },
          {
            symbol: "SE",
            name: "standard error",
            description:
              "관측한 mean gain이 seed마다 얼마나 불확실한지 요약한다.",
          },
        ]}
        assumptions={[
          "각 pair는 같은 data split·preprocessing·search budget에서 비교한다.",
          "Seed 표본이 아주 작으면 normal approximation 대신 개별 점과 bootstrap interval을 함께 본다.",
          "Metric gain과 memory·latency·training cost는 별도 축으로 남긴다.",
        ]}
        interpretation="Mean gain이 작아 SE와 같은 크기인데 full fine-tuning 비용만 크게 늘었다면, fixed나 partial이 운영에서 더 나은 선택일 수 있다."
      />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Head-only가 training data에도 fit하지 못한다고 해서 representation이 부족하다고 곧장 결론 내리지는 않는다. Label과 head shape, normalization, optimizer와 metric을 먼저 확인하는 것이 순서다. 거꾸로 partial의 이득이 특정 deployment slice에서만 생긴다면 전체 평균 옆에 그 slice의 sample 수와 confidence interval을 함께 남긴다.
        </p>
      </div>
    </section>
  );
}
