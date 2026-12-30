import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import {
  LearningRateFamilyLocator,
  LearningRateFamilyMapReturn,
} from "../shared/LearningRateFamilyLocator";
import DisplacementScaleViz from "./viz/DisplacementScaleViz";
import { ResumeBoundaryViz, ScheduleClockViz } from "./viz/ModernLrScheduleViz";
import ResumeTraceViz from "./viz/ResumeTraceViz";
import UpdateBudgetViz from "./viz/UpdateBudgetViz";

export default function LrSchedulingArticle() {
  return (
    <div className="space-y-16">
      <LearningRateFamilyLocator current="clock" />
      <section
        id="overview"
        data-teach-level="big-picture"
        data-calculation-explained
        className="scroll-mt-20"
      >
        <h2 className="mb-6 text-2xl font-bold">
          Sample 51,200개를 열 epoch, optimizer update로는 1,000회
        </h2>
        <ScheduleClockViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Rank 하나가 micro-batch마다 16 sample을 읽어 4회 누적하고 rank가 8개라면, update 한 번은 16 sample/회 × 4회/rank × 8 rank = 512 sample을 소비한다. 그러니 한 epoch은 51,200÷512=100 updates이고, 열 epoch의 total budget은 1,000 updates다.
          </p>
          <p className="font-semibold">
            한 번의 갱신을 기준으로 학습 일정을 계산해 보자.
          </p>
          <ol>
            <li>Backward 네 번이 곧 optimizer update 네 번일까?</li>
            <li>한 optimizer update가 512 sample을 소비할까?</li>
            <li>
              Resume할 때 LR 숫자만 저장하면 같은 update clock이 복원될까?
            </li>
          </ol>
          <p>
            답은 <strong>아니요, 예, 아니요</strong>이다. Scheduler가 세는 것은 micro-batch가 아니라 parameter가 실제로 바뀐 update이므로 cursor·budget·state·호출 순서를 함께 저장해야 한다.
          </p>
        </div>
        <ContentBoundary article="lr-scheduling" />
        <TermBreakdown
          title="Schedule contract의 네 요소"
          items={[
            {
              term: "Optimizer update",
              description: "Parameter가 실제로 한 번 바뀐 사건이다.",
              example:
                "앞의 예라면 rank마다 gradient를 4회 누적한 뒤의 optimizer.step 한 번이 update 1회다.",
              boundary: "Micro-batch·backward·epoch와 같은 단위가 아니다.",
            },
            {
              term: "Update index t",
              description:
                "이미 끝냈거나 곧 실행할 update를 세는 integer cursor다.",
              example: "t=240이면 schedule이 η₂₄₀을 반환한다.",
              boundary:
                "Framework가 step 전과 후 중 어느 쪽 convention인지 기록해야 한다.",
            },
            {
              term: "Total budget T",
              description: "이번 run에 허용된 optimizer update의 총수다.",
              example: "100 updates/epoch × 10 epochs면 T=1000이다.",
              boundary:
                "Dataset size만으로 정해지지 않고 drop-last·accumulation에도 달려 있다.",
            },
            {
              term: "Scheduler state",
              description:
                "Cursor·phase·best metric처럼 다음 LR를 결정하는 저장값이다.",
              example:
                "Resume checkpoint에 last_epoch와 param-group LR를 저장한다.",
              boundary:
                "Optimizer moments만 복원했다고 같은 trajectory가 된다는 뜻은 아니다.",
            },
          ]}
        />
      </section>

      <section
        id="update-clock"
        data-teach-level="mechanism"
        className="scroll-mt-20"
      >
        <h2 className="mb-5 text-2xl font-bold">
          Effective batch에서 update budget으로
        </h2>
        <UpdateBudgetViz />
        <ExplainedFormula
          question="Dataset 51,200개를 batch 512로 10 epoch 학습하면 T=1,000이 되는 이유는 무엇일까?"
          idea={
            <p>
              Update 한 번이 소비하는 sample 수를 먼저 계산하고, dataset의 sample 수를 그 값으로 나눈 다음 epoch 수를 곱한다.
            </p>
          }
          formula={String.raw`\begin{aligned}B_{\rm eff}&=B_\mu A W\\U&=\left\lceil N/B_{\rm eff}\right\rceil\\T&=EU\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}B_{\rm eff}&=\underbrace{B_\mu A W}_{\substack{\text{micro batch·accumulation·rank를 곱해}\\\text{update당 sample 수 계산}}}\\U&=\underbrace{\left\lceil N/B_{\rm eff}\right\rceil}_{\substack{\text{dataset을 update당 sample로 나눠}\\\text{epoch당 update 수 계산}}}\\T&=\underbrace{EU}_{\text{epoch 수를 곱해 total budget 확정}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}B_{\rm eff}=\underbrace{B_\mu A W}_{\substack{\text{micro batch·}\\[2pt]\text{accumulation·rank를 곱해}\\[2pt]\text{update당 sample 수 계산}}}\\[9pt]U=\underbrace{\left\lceil N/B_{\rm eff}\right\rceil}_{\substack{\text{dataset을 update당}\\[2pt]\text{sample로 나눠}\\[2pt]\text{epoch당 update 수 계산}}}\\[9pt]T=\underbrace{EU}_{\substack{\text{epoch 수를 곱해}\\[2pt]\text{total budget 확정}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`B_\mu A W`,
              annotation: [
                "micro-batch·누적·rank를 곱해",
                "update당 sample 수 계산",
              ],
            },
            {
              expression: String.raw`\lceil N/B_{\rm eff}\rceil`,
              annotation: [
                "dataset 크기를 effective batch로 나눠",
                "epoch당 update 수 계산",
              ],
            },
            {
              expression: String.raw`EU`,
              annotation: [
                "epoch 수와 update/epoch를 곱해",
                "total update budget 확정",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`B_\mu`,
              name: "Per-rank micro-batch",
              description: "Rank 하나가 forward/backward 한 번에 처리하는 sample 수다.",
            },
            {
              symbol: "A",
              name: "Accumulation count",
              description: "Parameter update 전에 gradient를 모으는 횟수다.",
            },
            {
              symbol: "W",
              name: "World size",
              description:
                "서로 다른 data shard를 동시에 처리하는 rank 수다.",
            },
            {
              symbol: "N,E,T",
              name: "Data·epochs·updates",
              description:
                "Dataset sample 수, epoch 수, total optimizer updates다.",
            },
          ]}
          assumptions={[
            "모든 rank가 같은 수의 sample을 처리한다.",
            "마지막의 incomplete batch는 ceil로 포함하는 실행이다.",
            "AMP overflow로 건너뛴 optimizer.step은 별도 사건으로 기록한다.",
          ]}
          interpretation="16×4×8=512, 51,200/512=100, 10×100=1,000이다. Batch topology가 바뀌면 epoch 수가 같아도 schedule budget은 다시 계산한다."
        />
      </section>

      <section
        id="schedule-function"
        data-teach-level="mechanism"
        className="scroll-mt-20"
      >
        <h2 className="mb-5 text-2xl font-bold">
          Scheduler가 바꾸는 것은 direction이 아니라 scale
        </h2>
        <DisplacementScaleViz />
        <ExplainedFormula
          question="Schedule이 반환한 ηₜ는 optimizer update의 어디에 쓰일까?"
          idea={
            <p>
              Optimizer가 gradient와 state로 direction을 만들면, scheduler의 learning rate가 그 방향 전체의 이동 크기를 조절한다.
            </p>
          }
          formula={String.raw`\begin{aligned}\eta_t&=S(t,s_t;c)\\\Delta_t&=-\eta_tu_t\\\theta_{t+1}&=\theta_t+\Delta_t\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}\eta_t&=\underbrace{S(t,s_t;c)}_{\substack{\text{clock·state·config를 읽어}\\\text{현재 learning rate 반환}}}\\\Delta_t&=\underbrace{-\eta_tu_t}_{\substack{\text{optimizer direction의 부호를 뒤집고}\\\text{LR로 displacement 크기 조절}}}\\\theta_{t+1}&=\underbrace{\theta_t+\Delta_t}_{\text{parameter에 displacement 적용}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\eta_t=\underbrace{S(t,s_t;c)}_{\substack{\text{clock·state·config를 읽어}\\[2pt]\text{현재 learning rate 반환}}}\\[9pt]\Delta_t=\underbrace{-\eta_tu_t}_{\substack{\text{optimizer direction의}\\[2pt]\text{부호를 뒤집고}\\[2pt]\text{LR로 displacement 크기 조절}}}\\[9pt]\theta_{t+1}=\underbrace{\theta_t+\Delta_t}_{\substack{\text{parameter에}\\[2pt]\text{displacement 적용}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`S(t,s_t;c)`,
              annotation: [
                "update index·state·config를 읽어",
                "현재 param-group LR 반환",
              ],
            },
            {
              expression: String.raw`-\eta_tu_t`,
              annotation: [
                "optimizer direction에 LR를 곱해",
                "signed displacement 계산",
              ],
            },
            {
              expression: String.raw`\theta_t+\Delta_t`,
              annotation: [
                "현재 parameter에 이동량을 더해",
                "next parameter state 확정",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`S`,
              name: "Schedule function",
              description: "Clock·state·configuration에서 LR를 반환한다.",
            },
            {
              symbol: String.raw`s_t`,
              name: "Scheduler state",
              description:
                "Phase·metric best·bad-count 같은 선택적 state다.",
            },
            {
              symbol: String.raw`u_t`,
              name: "Optimizer direction",
              description:
                "SGD의 gradient나 Adam의 preconditioned direction이다.",
            },
            {
              symbol: String.raw`\Delta_t`,
              name: "Parameter displacement",
              description: "Update 전후의 parameter 차이다.",
            },
          ]}
          assumptions={[
            "Parameter group마다 base LR가 다를 수 있다.",
            "Weight decay 같은 별도 update 항은 따로 기록한다.",
            "S의 call order는 training loop에 고정돼 있다.",
          ]}
          interpretation="ηₜ가 같아도 uₜ가 다르면 실제 이동량은 달라진다. 그래서 schedule을 비교할 때는 LR trace와 displacement trace가 함께 필요하다."
        />
      </section>

      <section
        id="resume-boundary"
        data-teach-level="failure"
        className="scroll-mt-20"
      >
        <h2 className="mb-4 text-2xl font-bold">
          Resume가 되살릴 것은 LR 숫자 하나가 아니라 trajectory
        </h2>
        <ResumeBoundaryViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Checkpoint에는 global update와 total budget, scheduler class와 version을 저장하고, state dict·optimizer state·현재 param-group LR·step 호출 순서까지 함께 넣는다.
          </p>
        </div>
        <ResumeTraceViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            연속 1000 updates와 600+resume+400 updates의 LR trace와 parameter를 비교해야 off-by-one이 드러난다.
          </p>
        </div>
        <div id="docs-pytorch-scheduler" className="scroll-mt-24">
          <CitationBlock
            source="PyTorch · How to adjust learning rate"
            citeKey={1}
            href="https://docs.pytorch.org/docs/stable/optim.html#how-to-adjust-learning-rate"
          >
            <strong>문제:</strong> optimizer와 scheduler의 호출 순서·state를
            일관되게 사용함. <strong>기여:</strong> 현재 LRScheduler 종류와
            optimizer.step 뒤 scheduler.step 호출 semantics를 문서화.{" "}
            <strong>전제:</strong> 사용하는 PyTorch version·scheduler
            class·parameter groups. <strong>근거 범위:</strong> PyTorch API
            동작과 예제. <strong>한계:</strong> 특정 곡선이 모든 model에서 가장 정확하다는 추천은 아니다.
          </CitationBlock>
        </div>
      </section>
      <LearningRateFamilyMapReturn current="clock" />
    </div>
  );
}
