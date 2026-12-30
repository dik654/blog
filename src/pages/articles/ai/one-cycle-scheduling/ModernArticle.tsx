import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import {
  OneCyclePolicyViz,
  OneCycleReleaseGateViz,
} from "../lr-scheduling/viz/ModernLrScheduleViz";
import {
  LearningRateFamilyLocator,
  LearningRateFamilyMapReturn,
} from "../shared/LearningRateFamilyLocator";
import PhaseClockViz from "./viz/PhaseClockViz";
import RangeTestLogScaleViz from "./viz/RangeTestLogScaleViz";

export default function OneCycleSchedulingArticle() {
  return (
    <div className="space-y-16">
      <LearningRateFamilyLocator current="one-cycle" />
      <section
        id="overview"
        data-teach-level="big-picture"
        className="scroll-mt-20"
      >
        <h2 className="mb-6 text-2xl font-bold">
          OneCycle 전에 maximum LR 후보를 진단한다
        </h2>
        <OneCyclePolicyViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>Learning-rate range test</strong>는 짧은 별도 run에서 LR를 올려 가며 loss가 좋아지는 범위와 instability가 시작되는 점을 찾는다.{" "}
            <strong>One-cycle policy</strong>는 선택한 maximum을 실제 total budget의 상승·하강 phase에 배치한다.
          </p>
        </div>
        <p className="font-semibold">
          학습률의 최댓값과 상승 구간을 정할 때 다음 세 가지를 생각해 보자.
        </p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>
            Range test에서 손실이 급증한 학습률을 그대로 maximum으로 써야
            할까?
          </li>
          <li>
            T=1,000, 상승 비율 p=0.3이면 300번째 갱신 부근에서 maximum LR에
            도달할까?
          </li>
          <li>
            Micro-batch 횟수가 바뀌어도 optimizer 갱신 수가 같으면 같은 phase
            위치일까?
          </li>
        </ol>
        <p>
          답을 차례로 적으면 <strong>아니요, 예, 예</strong>순이다. 짧은 진단으로 불안정 경계보다 여유 있는 maximum을 고르고, 실제 일정은 epoch보다 optimizer 갱신 시계에 맞춘다.
        </p>
        <TermBreakdown
          title="진단과 실행을 이루는 네 용어"
          items={[
            {
              term: "Range-test trace",
              description:
                "LR와 smoothed loss를 update 순서대로 묶은 진단 기록이다.",
              example: "1e−6에서 1까지 LR를 올린다.",
              boundary: "noisy trace 하나를 optimum의 증명으로 쓰지 않는다.",
            },
            {
              term: "Instability boundary",
              description:
                "Loss 급증·nonfinite·gradient overflow가 시작되는 구간이다.",
              example: "η=.2 부근에서 loss가 급증한다.",
              boundary: "정확히 .2를 max LR로 고른다는 뜻은 아니다.",
            },
            {
              term: "Rise fraction p",
              description: "Total updates 중 max LR까지 올리는 데 쓰는 비율이다.",
              example: "T=1000, p=.3이면 rise는 300 updates다.",
              boundary:
                "Epoch fraction이 아니라 optimizer-update fraction이다.",
            },
            {
              term: "Inverse momentum",
              description:
                "LR가 오를 때 momentum은 낮추고 LR가 내릴 때 높이는 선택적 phase다.",
              example: "η high ↔ β low다.",
              boundary: "Optimizer가 momentum이나 β₁ 변경을 지원해야 한다.",
            },
          ]}
        />
        <ContentBoundary article="one-cycle-scheduling" />
      </section>

      <section
        id="range-test"
        data-teach-level="mechanism"
        className="scroll-mt-20"
      >
        <h2 className="mb-5 text-2xl font-bold">
          Range test는 LR를 log scale로 올리는 진단 run이다
        </h2>
        <RangeTestLogScaleViz />
        <ExplainedFormula
          question="ηstart에서 ηend까지 R updates 동안 같은 비율로 올리려면 각 LR를 어떻게 계산할까?"
          idea={
            <p>
              End/start 비율의 R제곱근을 한-step multiplier로 만든 뒤 시작 LR에 t번 곱한다.
            </p>
          }
          formula={String.raw`\begin{aligned}\gamma&=(\eta_{\rm end}/\eta_{\rm start})^{1/R}\\\eta_t&=\eta_{\rm start}\gamma^t\\t_*&=\min\{t:\operatorname{unstable}(t)\}\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}\gamma&=\underbrace{(\eta_{\rm end}/\eta_{\rm start})^{1/R}}_{\substack{\text{전체 LR 비율의 R제곱근으로}\\\text{한-step multiplier 계산}}}\\\eta_t&=\underbrace{\eta_{\rm start}\gamma^t}_{\text{t번 multiplier를 적용해 현재 LR 생성}}\\t_*&=\underbrace{\min\{t:\operatorname{unstable}(t)\}}_{\text{첫 instability event 위치 기록}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\gamma=\underbrace{(\eta_{\rm end}/\eta_{\rm start})^{1/R}}_{\substack{\text{전체 LR 비율의 R제곱근으로}\\[2pt]\text{한-step multiplier 계산}}}\\[9pt]\eta_t=\underbrace{\eta_{\rm start}\gamma^t}_{\substack{\text{t번 multiplier를 적용해}\\[2pt]\text{현재 LR 생성}}}\\[9pt]t_*=\underbrace{\min\{t:\operatorname{unstable}(t)\}}_{\text{첫 instability event 위치 기록}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`(\eta_{\rm end}/\eta_{\rm start})^{1/R}`,
              annotation: [
                "전체 LR 배율을 R개 동일 ratio로 나눠",
                "update당 multiplier 계산",
              ],
            },
            {
              expression: String.raw`\eta_{\rm start}\gamma^t`,
              annotation: [
                "시작 LR에 multiplier를 t번 곱해",
                "log-scale current LR 생성",
              ],
            },
            {
              expression: String.raw`\min\{t:\operatorname{unstable}(t)\}`,
              annotation: [
                "instability가 참인 update 중 최소를 골라",
                "첫 실패 경계 기록",
              ],
            },
          ]}
          terms={[
            {
              symbol: "R",
              name: "Range-test updates",
              description: "진단 run의 길이다.",
            },
            {
              symbol: String.raw`\gamma`,
              name: "Per-update multiplier",
              description: "LR를 매 update 늘리는 고정 비율이다.",
            },
            {
              symbol: String.raw`t_*`,
              name: "Instability index",
              description: "정의한 failure signal이 처음 나타난 update다.",
            },
          ]}
          assumptions={[
            "Optimizer·batch·augmentation·initialization은 실제 run과 맞춘다.",
            "Loss smoothing과 divergence rule은 미리 고정한다.",
            "Range test 뒤에는 model·optimizer state를 버리거나 초기 checkpoint로 rollback한다.",
          ]}
          interpretation="Range test는 candidate generator다. Instability LR보다 낮은 max 후보 여러 개를 독립 validation run에서 비교한다."
        />
      </section>

      <section
        id="one-cycle"
        data-teach-level="mechanism"
        className="scroll-mt-20"
      >
        <h2 className="mb-5 text-2xl font-bold">
          Total budget 안에 rise와 decay local clock을 만든다
        </h2>
        <PhaseClockViz />
        <ExplainedFormula
          question="T=1000, p=.3인 OneCycle에서 두 phase의 길이와 local progress는 무엇일까?"
          idea={
            <p>
              먼저 rise 길이를 floor(pT)로 고정하고, 현재 update를 해당 phase의 시작점과 길이로 정규화한다.
            </p>
          }
          formula={String.raw`\begin{aligned}T_\uparrow&=\lfloor pT\rfloor\\r_\uparrow&=t/T_\uparrow\\r_\downarrow&=(t-T_\uparrow)/(T-T_\uparrow)\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}T_\uparrow&=\underbrace{\lfloor pT\rfloor}_{\text{total budget의 p만큼 rise에 배정}}\\r_\uparrow&=\underbrace{t/T_\uparrow}_{\text{rise 안의 0–1 progress 계산}}\\r_\downarrow&=\underbrace{(t-T_\uparrow)/(T-T_\uparrow)}_{\substack{\text{rise 이후 local step을}\\\text{남은 decay length로 나눔}}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`\lfloor pT\rfloor`,
              annotation: [
                "total updates에 rise fraction을 곱해",
                "상승 phase 길이 확정",
              ],
            },
            {
              expression: String.raw`t/T_\uparrow`,
              annotation: [
                "현재 rise step을 phase 길이로 나눠",
                "상승 progress 생성",
              ],
            },
            {
              expression: String.raw`(t-T_\uparrow)/(T-T_\uparrow)`,
              annotation: [
                "rise offset을 빼고 남은 길이로 나눠",
                "하강 progress 생성",
              ],
            },
          ]}
          terms={[
            {
              symbol: "T",
              name: "Total updates",
              description: "OneCycle 전체의 optimizer-update budget이다.",
            },
            {
              symbol: "p",
              name: "Rise fraction",
              description: "Max LR까지 올리는 데 쓰는 budget 비율이다.",
            },
            {
              symbol: String.raw`r_\uparrow`,
              name: "Rise progress",
              description: "Initial→max 보간에 쓰는 local progress다.",
            },
            {
              symbol: String.raw`r_\downarrow`,
              name: "Decay progress",
              description: "Max→final 보간에 쓰는 local progress다.",
            },
          ]}
          assumptions={[
            "Run을 시작하기 전에 T를 안다.",
            "Scheduler는 optimizer update마다 정확히 한 번 호출한다.",
            "Linear·cosine interpolation과 two/three phase 설정은 따로 기록한다.",
          ]}
          interpretation="Rise는 300 updates, decay는 700 updates다. 같은 OneCycle이라는 이름이어도 p·max/final LR·interpolation·momentum이 다르면 다른 policy다."
        />
      </section>

      <section
        id="release-boundary"
        data-teach-level="failure"
        className="scroll-mt-20"
      >
        <h2 className="mb-4 text-2xl font-bold">
          큰 LR는 regularization 보장이 아니라 failure budget이다
        </h2>
        <OneCycleReleaseGateViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            nonfinite loss와 gradient overflow, loss ratio, update norm의 상한을 정해 두고, 넘으면 마지막 healthy checkpoint로 rollback한다. Range-test의 model state는 실제 run에 이어 쓰지 않는다. max LR·batch·optimizer·regularization 중 하나라도 바뀌면 진단도 다시 한다.
          </p>
        </div>
        <div id="paper-super-convergence" className="scroll-mt-24">
          <CitationBlock
            source="Super-Convergence: Very Fast Training of Neural Networks Using Large Learning Rates"
            citeKey={1}
            href="https://arxiv.org/abs/1708.07120"
          >
            <strong>문제:</strong> 적은 iteration으로 deep network를 학습하면서 generalization을 유지할 조건 탐색. <strong>기여:</strong> 큰 maximum
            LR를 포함한 one-cycle policy와 range-test 관찰.{" "}
            <strong>전제:</strong> 논문의 vision
            architectures·datasets·optimizer·regularization 조합.{" "}
            <strong>근거 범위:</strong> 보고된 실험. <strong>한계:</strong>{" "}
            같은 speedup이나 큰 LR의 이점이 임의의 LLM·optimizer에서 재현된다는 결론은 아니다.
          </CitationBlock>
        </div>
      </section>
      <LearningRateFamilyMapReturn current="one-cycle" />
    </div>
  );
}
