import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import { codeRefs } from "./codeRefs";
import PreemptRecomputeViz from "./viz/PreemptRecomputeViz";
import BatchingGenerationsViz from "./viz/BatchingGenerationsViz";
import SchedulerKnobViz from "./viz/SchedulerKnobViz";
import StepOverlapTimelineViz from "./viz/StepOverlapTimelineViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { VS_LIMITS } from "./viz/section-flows.shorts";
const WASTE_TERMS = [
  {
    symbol: "n_r^{before}",
    name: "Preemption 전 계산량",
    description:
      "요청 r이 중단되기 직전까지 model forward를 마친 token 수.",
  },
  {
    symbol: "n_r^{hit}",
    name: "재개 시 다시 쓸 수 있는 prefix",
    description:
      "다시 admission될 때 prefix cache 등으로 계산을 건너뛸 수 있는 token 수. Hit가 없으면 0이다.",
  },
  {
    symbol: "W_r^{recompute}",
    name: "반복 계산 token",
    description:
      "전에 계산했지만 재개하면서 다시 prefill해야 하는 token 수.",
  },
  {
    symbol: "C_{preempt}",
    name: "전체 preemption 비용",
    description:
      "반복 model compute에 queue·scheduler·cache 복구 시간을 더한 비용.",
  },
] as const;

const OVERHEAD_TERMS = [
  {
    symbol: "t_{sched}",
    name: "Scheduling CPU 시간",
    description:
      "한 step의 running 순회·admission·SchedulerOutput 직렬화에 드는 CPU 시간. Running 수에 비례해 자란다.",
  },
  {
    symbol: "t_{gpu}",
    name: "GPU step 시간",
    description:
      "그 step의 forward가 GPU에서 도는 시간. Batch의 token 수와 KV 읽기량이 정한다.",
  },
  {
    symbol: "T_{sync}",
    name: "동기 step 주기",
    description:
      "Scheduling이 끝나야 forward를 시작하는 구조에서 step 하나가 차지하는 시간.",
  },
  {
    symbol: "T_{async}",
    name: "비동기 step 주기",
    description:
      "다음 step의 scheduling을 이번 forward와 겹치는 구조의 주기.",
  },
  {
    symbol: "U",
    name: "GPU 작업 시간 비율",
    description: "Step 주기 가운데 GPU가 실제로 일하는 비율.",
  },
] as const;

const KNOBS = [
  {
    name: "max_num_batched_tokens",
    controls: "한 iteration의 전체 token budget",
    watch: "GPU utilization · step time · ITL p95",
  },
  {
    name: "max_num_seqs",
    controls: "한 번에 진행할 request 상한",
    watch: "KV pressure · queue · CPU scheduling",
  },
  {
    name: "long_prefill_token_threshold",
    controls: "긴 prefill 요청의 한-step token 상한",
    watch: "Prefill chunk 수 · TTFT · decode stall",
  },
  {
    name: "scheduling_policy",
    controls: "FCFS 또는 priority queue ordering",
    watch: "Queue age · starvation · tenant SLO",
  },
] as const;

export default function Preemption({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <div className="space-y-16">
      <section id="preemption" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          12. 비운 기록은 재사용한 만큼만 빼고 다시 계산
        </h2>
        <PreemptRecomputeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            다른 시점에 P가 입력 8 token을 처리하다가 저장 공간이 모자라 잠시 빠졌다고 하자. 재개할 때 유효하게 다시 쓸 수 있는 기록이 3 token이라면 이전 계산 중 8−3=5 token을 또 처리해야 한다. 아직 손대지 않았던 입력은 이 반복량에 따로 더해진다. (가정)
          </p>
          <p>
            원문의 _preempt_request는 저장 공간을 해제하고 상태를 PREEMPTED로 바꾸며 계산 위치를 0으로 되돌린다. 그런 뒤 waiting.prepend_request를 부르지만, 앞 절에서 봤듯 실제 위치는 queue 정책에 달렸다. 재개할 때 얼마를 다시 쓸지는 그때의 조회 결과로 확인한다.
          </p>
          <p>
            이 전환은 메모리 압박에 대응하는 절차지만 공짜는 아니다. 똑같이 선점 1회라도 중단 위치와 다시 쓴 기록이 다르면 비용이 달라지니, 횟수만 세지 말고 반복 계산·대기·복원 시간을 같은 요청 기록에 남겨야 한다.
          </p>
        </div>
        <ExplainedFormula
          question="Preemption 한 번이 실제로 되풀이시킨 계산량은 어떻게 추적할까?"
          idea={
            <>
              중단 전에 계산한 token에서, 재개할 때 prefix cache로 다시 쓸 수
              있는 부분을 빼면 최소 반복 계산량이 나온다. 사용자가 체감하는 전체
              비용은 여기에 WAITING queue에 머문 시간과 cache lookup·allocation
              시간까지 더해야 한다.
            </>
          }
          formula={String.raw`\begin{aligned}
W_r^{recompute} &= \max\!\left(0,\;n_r^{before}-n_r^{hit}\right) \\
C_{preempt} &\approx T_{model}\!\left(W_r^{recompute}\right)
 + t_{requeue}+t_{restore}
\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
W_r^{recompute} &= \underbrace{\max\!\left(0,\;n_r^{before}-n_r^{hit}\right)}_{\text{중복 계산한 부분}} \\
C_{preempt} &\approx T_{model}\!\left(W_r^{recompute}\right)
 + t_{requeue}+t_{restore}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}W_r^{recompute}\\[8pt]= \underbrace{\max\!\left(0,\;n_r^{before}-n_r^{hit}\right)}_{\text{중복 계산한 부분}}\\[8pt]C_{preempt}\\[8pt]\approx T_{model}\!\left(W_r^{recompute}\right)\\[8pt]+ t_{requeue}+t_{restore}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\max\!\left(0,\;n_r^{before}-n_r^{hit}\right)`,
              annotation: [
                "이전에 계산한 양에서 실제 재사용한 양을 빼고 0 미만은 자른다.",
                "중단 전에 계산한 token 가운데 재개 시 prefix",
                "cache로 다시 쓸 수 있는 부분을 빼면 최소 반복 계산량을",
                "얻는다.",
              ],
            },
          ]}
          terms={WASTE_TERMS}
          assumptions={[
            "n_hit은 재개할 때 실제 cache lookup이 낸 결과이며, preemption 전 cached token 수와 같다고 가정하지 않는다.",
            "T_model은 반복 token 수에 꼭 선형은 아닐 수 있어 trace의 model execution time으로 검증한다.",
            "한 요청이 여러 번 preempt되면 episode마다 반복 계산과 queue 시간을 따로 적은 뒤 합친다.",
          ]}
          interpretation="P가 8 token을 계산한 뒤 중단됐고 재개할 때 유효한 기록이 3 token뿐이면, 이전 계산 5 token을 다시 처리한다. 새로 처리할 입력은 이 반복량과 별개이고 저장·대기·재시도 비용도 더 확인해야 한다. (가정)"
          title="Recomputation waste와 사용자 지연"
        />
        <CodeViewButton
          label="실제 선점과 재삽입 원문"
          onClick={() =>
            onCodeRef("preempt-request", codeRefs["preempt-request"])
          }
        />
        <div id="paper-fastserve" className="mt-8 scroll-mt-20">
          <CitationBlock
            source="FastServe — output-token preemption"
            citeKey={1}
            href="https://arxiv.org/abs/2305.05920"
          >
            <q>skip-join</q>
          </CitationBlock>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              FastServe는 출력 token 경계에서의 선점, 여러 우선순위 대기열,
              GPU와 호스트 사이의 상태 이동을 결합한다. 누가 자리를 양보하는지와
              그 기록을 저장·이동·재계산하는 방식은 별개의 설계 선택이다. 이
              논문을 지금 vLLM의 기본 경로도 같다는 근거로 쓰지는 않는다.
            </p>
          </div>
        </div>
      </section>
      <section
        id="scheduler-overhead"
        data-teach-level="5"
        className="scroll-mt-20"
      >
        <h2 className="mb-6 text-2xl font-bold">
          13. 겹쳐 숨겨도 CPU 5ms는 든다
        </h2>
        <StepOverlapTimelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            선택과 준비에 CPU 5ms, 실제 계산에 GPU 20ms가 든다고 하자. 직렬로 돌리면 주기는 25ms이고 GPU가 일한 비율은 20/25=80%다. 두 자원이 다음 실행과 완전히 겹치는 이상적 정상 상태라면 주기는 20ms가 된다. 실제로 잰 값을 보고하는 것은 아니다. (가정)
          </p>
          <p>
            실제 겹침에는 결과를 기다려야 하는 의존성과 전달·동기화 비용이 있다. 앞 출력이 끝났는지 모른 채 다음 계산을 계획한다면 취소, 정지, 후보 거부를 반영하는 절차도 필요하다. 그러니 식의 max를 모든 설정에서 관측되는 지연으로 읽어서는 안 된다.
          </p>
          <p>
            묶음을 고정할 때 생기는 빈 자리는 따로 견줘 볼 수 있다. 출력 길이가 40·120·200·400이고 모든 자리의 비용이 같다면 4×400=1,600자리 중 실제 출력은 760개, 빈 비중은 52.5%다.
          </p>
          <p>
            이는 자리 수로 만든 모형이지 실제 GPU 이용률을 잰 값이 아니다. 도착을 잠깐 모아 묶는 방식도 구현에 따라서는 묶음 안의 길이 차이가 그대로 남는다. (가정)
          </p>
        </div>
        <ExplainedFormula
          question="Scheduling 시간은 step 주기와 GPU 점유율에 얼마나 남을까?"
          idea="동기 구조에서는 scheduling과 forward가 직렬이라 두 시간이 더해진다. 비동기 구조에서 둘이 완전히 겹치는 정상 상태라면 이상적인 주기는 큰 쪽 시간이다. 여기서 GPU 비율은 주기 가운데 forward가 차지하는 시간 비율이라, 실제 하드웨어 이용률 지표와는 구분한다."
          formula={String.raw`\begin{aligned}
T_{sync} &= t_{sched} + t_{gpu}, \qquad T_{async} = \max\!\left(t_{sched},\; t_{gpu}\right) \\
U &= \frac{t_{gpu}}{T}
\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
T_{sync} &= \underbrace{t_{sched} + t_{gpu}}_{\text{직렬이라 더해짐}}, \qquad T_{async} = \underbrace{\max\!\left(t_{sched},\; t_{gpu}\right)}_{\text{겹쳐서 큰 쪽만 남음}} \\
U &= \underbrace{\frac{t_{gpu}}{T}}_{\text{주기 중 GPU 가 일하는 비율}}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}T_{sync} = \underbrace{t_{sched} + t_{gpu}}_{\text{직렬이라 더해짐}},\\[8pt]T_{async} = \underbrace{\max\!\left(t_{sched},\; t_{gpu}\right)}_{\text{겹쳐서 큰 쪽만 남음}}\\[8pt]U = \underbrace{\frac{t_{gpu}}{T}}_{\substack{\text{주기 중 GPU 가}\\[2pt]\text{일하는 비율}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`t_{sched} + t_{gpu}`,
              annotation: [
                "Scheduling이 끝나야 forward가 시작하므로",
                "두 시간을 그대로 더한다",
              ],
            },
            {
              expression: String.raw`\max\!\left(t_{sched},\; t_{gpu}\right)`,
              annotation: [
                "다음 step의 scheduling을 이번 forward와 겹치면",
                "둘 중 긴 쪽이 주기가 된다",
              ],
            },
            {
              expression: String.raw`\frac{t_{gpu}}{T}`,
              annotation: [
                "Forward 시간을 주기로 나눠",
                "GPU가 일하는 비율을 읽는다",
              ],
            },
          ]}
          terms={OVERHEAD_TERMS}
          assumptions={[
            "Scheduling과 forward는 서로 다른 자원(CPU와 GPU)을 쓰므로 겹칠 수 있다.",
            "Worker로 보내고 output을 받는 시간은 t_sched에, sampling은 t_gpu에 넣었다.",
            "비동기 식은 완전한 겹침과 충분한 파이프라인을 가정한 이상적 정상 상태다. 의존성과 통신·동기화·시작·종료 비용이 더 붙을 수 있다.",
          ]}
          interpretation="t_sched=5 ms, t_gpu=20 ms면 동기 주기 25 ms에 U=80%, 비동기 주기 20 ms에 U=100%다. t_gpu가 8 ms로 줄면 동기 U는 8/13≈61.5%로 떨어진다. t_sched가 t_gpu를 넘는 순간부터는 비동기 주기도 CPU 시간이 정하므로, running 수를 늘려 t_sched를 키우는 설정은 GPU를 키우는 설정이 아니다."
          title="동기·비동기 scheduling의 step 주기"
        />
        <BatchingGenerationsViz />
        <div id="paper-orca" className="mt-8 scroll-mt-20">
          <CitationBlock
            source="Orca — iteration-level scheduling"
            citeKey={1}
            href="https://www.usenix.org/conference/osdi22/presentation/yu"
          >
            <q>iteration-level scheduling</q>
          </CitationBlock>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              Orca는 묶음 전체가 끝나기를 기다리다 생기는 지연을 줄이려고 실행
              경계마다 구성을 바꾼다. 원문은 GPT-3 175B로 FasterTransformer와
              견줘 같은 지연 수준에서 36.9× 처리량을 보고했는데, 그 실험 조건을
              지금의 일반 성능으로 넓히지는 않는다.
            </p>
          </div>
        </div>
      </section>
      <section
        id="scheduler-limits"
        data-teach-level="7"
        className="scroll-mt-20"
      >
        <span id="scheduler-knobs" className="scroll-mt-20" />
        <span id="workload-replay" className="scroll-mt-20" />
        <span id="preemption-diagnosis" className="scroll-mt-20" />
        <h2 className="mb-6 text-2xl font-bold">
          14. 평균 길이와 선점 횟수만으로는 설정을 못 고른다
        </h2>
        <ShortExplainer spec={VS_LIMITS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            평균 입력 길이가 같아도 긴 입력이 몰리면 지연과 저장 공간 압박이 달라지므로, 입력·출력 길이 분포, 도착 간격, 사용자와 우선순위 구성을 그대로 살린 같은 부하로 견준다. CPU 시간이 요청 수에 언제나 정확히 비례하지도 않아 실제 선택·할당·조회 시간을 잰다.
          </p>
          <p>
            우선순위가 낮은 요청은 자원 조건을 채워도 높은 요청이 계속 들어오면 오래 기다릴 수 있다. 전체 처리량과 함께 사용자별 대기 시간과 오래된 요청을 확인해야 하고, queue age도 맨 앞 한 요청의 나이만이 아니라 정책상 뒤로 밀린 요청의 분포까지 본다.
          </p>
          <p>
            예산, 요청 수, 입력 조각 상한, 순서 정책을 바꿀 때는 첫 출력과 이후 간격의 분포, KV 사용량, 재계산, CPU 비용을 함께 남긴다. 선점한 요청이 실제로 다시 필요로 하는 KV 양과 재사용 범위는 할당기 설정에 따라 검증한다.
          </p>
        </div>
        <SchedulerKnobViz items={KNOBS} />
      </section>
      <section
        id="prediction-questions"
        data-teach-level="review"
        className="scroll-mt-20"
      >
        <h2 className="mb-6 text-2xl font-bold">
          15. 남은 양과 시간의 뜻부터 예상해 보기
        </h2>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            전체 예산 5 가운데 R1·R2가 1개씩 쓰면 입력 12개인 P에게는 얼마를 줄 수 있을까? 요청별 상한 4는 실제 배정량일까? (답: 7절)
          </p>
          <p>
            P가 8개를 계산한 뒤 선점됐다가 재개하며 3개를 다시 쓰면, 이전 계산 중 얼마를 되풀이할까? (답: 12절)
          </p>
          <p>
            VTC의 서비스 차이 상한에 붙은 2를 두 사용자의 GPU 시간 비율로 읽어도 될까? (답: 11절)
          </p>
        </div>
      </section>
    </div>
  );
}
