import ExplainedFormula from "@/components/ui/explained-formula";
import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import { codeRefs } from "./codeRefs";
import ProgressGapViz from "./viz/ProgressGapViz";
import SchedulerLoopViz from "./viz/SchedulerLoopViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { VS_METHOD, VS_SOURCE } from "./viz/section-flows.shorts";
const GAP_TERMS = [
  {
    symbol: "n_r^{target}",
    name: "현재 목표 위치",
    description:
      "요청 r이 지금 계산을 마쳐야 하는 token 위치. Prompt·output placeholder·speculative 후보가 끼어 있어 단순 prompt 길이와 늘 같지는 않다.",
  },
  {
    symbol: "n_r^{computed}",
    name: "이미 계산한 token 수",
    description:
      "스케줄러가 관리하는 계산 진행 위치. 비동기 실행이나 계획 단계의 갱신에서는 실제 GPU 완료 시점과 구분해야 한다.",
  },
  {
    symbol: "n_r^{need}",
    name: "남은 계산량",
    description:
      "목표와 현재 진행량의 차이. 음수가 되지 않게 0에서 자른다.",
  },
  {
    symbol: "n_r^{sched}",
    name: "이번 iteration 배정량",
    description:
      "남은 계산량 가운데 token budget·model length·encoder·KV 조건을 통과해 실제로 배정한 token 수.",
  },
  {
    symbol: "B_{tok}",
    name: "Iteration token budget",
    description:
      "이번 model execution에 넣을 수 있는 scheduled token의 전체 상한.",
  },
] as const;

export default function ScheduleMethod({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <div className="space-y-16">
      <section
        id="schedule-method"
        data-teach-level="4"
        className="scroll-mt-20"
      >
        <span id="running-waiting-order" className="scroll-mt-20" />
        <span id="closed-loop-update" className="scroll-mt-20" />
        <h2 className="mb-6 text-2xl font-bold">
          7. 예산 5를 1·1·3으로, 그리고 위치 갱신
        </h2>
        <ShortExplainer spec={VS_METHOD} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            R1의 남은 양은 9−8=1이다. R2도 1을 받으니 전체 예산 5 중 3이 남는다. P는 남은 입력 12, 요청별 상한 4, 전체 잔여 3이라는 조건에 걸려 3을 배정받는다. 합계는 1+1+3=5, 요청 수는 3이다. (가정)
          </p>
          <p>
            계산이 끝나 R1·R2는 각각 다음 출력을 얻고 P는 입력 3개를 처리했다고 하자. P의 위치는 3, 남은 입력은 9가 된다. 같은 조건이 이어지면 위치는 3→6→9→12로 바뀌고, 마지막 입력까지 처리한 뒤에야 첫 출력을 고른다. (가정)
          </p>
          <p>
            기본 흐름에서는 RUNNING을 먼저 살피고, 선점이 없으면서 예산과 요청 자리가 남을 때 WAITING을 살핀다. 그렇다고 이 순서가 모든 RUNNING의 실행이나 모든 WAITING의 공정한 대기를 보장하는 것은 아니다.
          </p>
        </div>
        <ExplainedFormula
          question="Prompt·decode·speculative verification을 한 scheduler가 같은 단위로 배정하려면 어떻게 표현해야 할까?"
          idea={
            <>
              요청마다 목표 위치와 이미 계산한 위치의 차이를 구하고, 남은
              budget과 다른 hard constraint 안에서 이번 배정량을 잘라 낸다.
              아래 식은 개념 모델이라서, 실제 V1 코드는 model length·encoder
              budget·KV block alignment와 speculative token 수를 더 조정한다.
            </>
          }
          formula={String.raw`\begin{aligned}
n_r^{need} &= \max\!\left(0,\;n_r^{target}-n_r^{computed}\right) \\
0 \le n_r^{sched} &\le n_r^{need} \\
\sum_{r\in\mathcal S} n_r^{sched} &\le B_{tok}
\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}\underbrace{n_r^{need}}_{\text{남은 계산량}} &= \max\!\left(0,\;\underbrace{n_r^{target}-n_r^{computed}}_{\text{목표까지 남은 거리}}\right) \\0 \le \underbrace{n_r^{sched}}_{\text{이번 배정량}} &\le n_r^{need} \\\underbrace{\sum_{r\in\mathcal S} n_r^{sched}}_{\text{모든 요청 배정 합}} &\le \underbrace{B_{tok}}_{\text{iteration 예산}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\underbrace{n_r^{need}}_{\text{남은 계산량}}\\[8pt]= \max\!\Bigl(0,\underbrace{n_r^{target}-n_r^{computed}}_{\substack{\text{목표까지}\\[2pt]\text{남은 거리}}}\Bigr)\\[8pt]0 \le \underbrace{n_r^{sched}}_{\text{이번 배정량}} \le n_r^{need}\\[8pt]\underbrace{\sum_{r\in\mathcal S} n_r^{sched}}_{\substack{\text{모든 요청}\\[2pt]\text{배정 합}}} \le \underbrace{B_{tok}}_{\substack{\text{iteration}\\[2pt]\text{예산}}}\end{gathered}`}
          operations={[
            { expression: String.raw`\max\!\left(0,n_r^{target}{-}n_r^{computed}\right)`, annotation: ["목표 위치에서 계산한 위치를 빼고","음수면 0으로 자른다","예: R1은 9−8=1, P는 남은 입력 12"] },
            { expression: String.raw`0 \le n_r^{sched}`, annotation: ["남은 양 중 요청별 상한·잔여 예산을","통과한 만큼만 배정한다","예: P는 12 → 상한 4 → 잔여 3"] },
            { expression: String.raw`\sum_{r\in\mathcal S} n_r^{sched}`, annotation: ["이번 iteration에 배정한 양을 모두 더해","예산 B_tok=5 이하인지 본다","예: 1+1+3=5"] },
          ]}
          terms={GAP_TERMS}
          assumptions={[
            "각 request의 target·computed counter는 같은 tokenizer와 position 기준을 쓴다.",
            "집합 S에 드는 것은 이번 iteration에서 token을 하나 이상 배정받은 request뿐이다.",
            "이 부등식은 token budget만 나타낸다. sequence cap과 KV·encoder memory가 모자라면 더 줄어든다.",
          ]}
          interpretation="R1과 R2에 1 token씩 배정하면 예산 5 중 3이 남는다. P의 남은 12를 chunk 상한 4로 줄여도 실제 배정은 남은 예산 3을 넘지 못하므로 합계는 1+1+3=5다. (가정)"
          title="Request progress gap과 token-budget 보존"
        />
        <ProgressGapViz />
        <SchedulerLoopViz />
      </section>
      <section
        id="scheduler-source"
        data-teach-level="5"
        className="scroll-mt-20"
      >
        <h2 className="mb-6 text-2xl font-bold">
          8. 실행 중인 요청에 남은 9개가 4개, 다시 3개로 줄어드는 과정
        </h2>
        <ShortExplainer spec={VS_SOURCE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            코드 패널의 세 파일은 v0.27.1 commit 6e448d0ea9bf3d88d898b65449ca6dc2aec170ac의 원문이다. scheduler.py 516–523행이 남은 양, 요청별 상한, 전체 잔여 예산을 차례로 적용한다.
          </p>
          <p>
            P가 다음 실행부터 RUNNING에 있다면 9가 상한 4로, 다시 잔여 3으로 줄어든다. 처음에 WAITING에서 받아들일 때는 별도 경로가 잔여 예산을 검사한다.
          </p>
          <p>
            계획한 양은 631–638행에서 num_scheduled_tokens에 기록되고 전체 예산에서 빠진다. 나중에 요청이 선점되면 이미 배정한 양을 되돌리는 분기도 있다.
          </p>
          <p>
            결과 반영과 비동기 진행까지 넣으면 counter가 언제 앞서 갱신되는지도 따져야 한다. 그래서 num_computed_tokens를 언제나 GPU 완료의 증명으로 쓰지는 않는다.
          </p>
          <p>
            실제 상태에는 후보 token, 출력 placeholder, 인코더 입력, 최대 길이, 블록 정렬이 더 붙는다. 이 사례는 그런 추가 조건이 작동하지 않는 설정이라고 가정했다. 계산식과 코드가 어긋나는 지점을 숨기지 않고, 이 경계에서부터 넓혀 읽으면 된다.
          </p>
        </div>
        <CodeViewButton
          label="실제 token 배정 조건"
          onClick={() => onCodeRef("preempt-chunk", codeRefs["preempt-chunk"])}
        />
      </section>
    </div>
  );
}
