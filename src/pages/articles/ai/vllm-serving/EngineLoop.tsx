import ExplainedFormula from "@/components/ui/explained-formula";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import { codeRefs } from "./codeRefs";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { NAMES_SHORT } from "./viz/sections.shorts";
import RequestLifecycleViz from "./viz/RequestLifecycleViz";
import PrefillDecodeViz from "./viz/PrefillDecodeViz";
import IterationSlotTraceViz from "./viz/IterationSlotTraceViz";
import ResourceGateViz from "./viz/ResourceGateViz";
import SchedulerStepViz from "./viz/SchedulerStepViz";
const FEASIBILITY_TERMS = [
  {
    symbol: "n_{tok}",
    name: "이번 iteration의 scheduled token",
    description:
      "Prefill chunk와 decode token을 합쳐 이번 model execution에 넣은 token 수다.",
  },
  {
    symbol: "B_{tok}",
    name: "Token budget",
    description:
      "한 scheduling iteration에 허용한 최대 batched token 수다.",
  },
  {
    symbol: "n_{seq}",
    name: "진행할 sequence 수",
    description:
      "이번 iteration에서 token을 하나 이상 처리하는 active sequence 수다.",
  },
  {
    symbol: "B_{seq}",
    name: "Sequence cap",
    description: "batch에 함께 넣을 수 있는 sequence 수의 상한이다.",
  },
  {
    symbol: "M_{KV}^{need}",
    name: "추가 KV block 수요",
    description:
      "선택한 token을 처리하고 state를 남기려면 새로 필요한 KV memory다.",
  },
  {
    symbol: "M_{KV}^{free}",
    name: "사용 가능한 KV pool",
    description:
      "지금 비어 있는 block과 회수할 수 있는 block을 allocator의 계산 규칙대로 센 memory다.",
  },
] as const;

export default function EngineLoop({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <div className="space-y-16">
      <section id="engine-loop" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          6. 요청 교체와 기록 저장, 서로 다른 역할
        </h2>
        <ShortExplainer spec={NAMES_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            지금까지 문장 조각이라고 부른 것이 token이다. 입력을 처리하는 단계와 그 뒤 출력을 이어 가는 단계, 실행을 맡는 담당자에도 이름이 있으니 아래에서 같은 역할끼리 연결해 보자. vLLM은 이 흐름을 구현한 추론 서빙 시스템이다.
          </p>
        </div>
        <TermBreakdown
          title="역할을 먼저 보고 이름 붙이기"
          items={[
            {
              term: "Token",
              description: "모델이 읽고 생성하는 정수 단위다.",
              boundary: "한 글자나 한 단어와 늘 일치하지는 않는다.",
            },
            {
              term: "Prefill / decode",
              description:
                "입력을 처리해 첫 출력을 준비하는 단계가 prefill, 그 뒤 출력을 이어 가는 단계가 decode다.",
              boundary:
                "일반적인 순차 생성에서 쓰는 구분이어서, 후보 검증을 쓰면 한 실행에서 여러 출력이 확정될 수 있다.",
            },
            {
              term: "KV cache",
              description:
                "이미 처리한 위치에서 계산한 key와 value를 다음 attention에 다시 쓰는 기록이다.",
              boundary: "이 기록 말고도 가중치와 실행용 메모리가 필요하다.",
            },
            {
              term: "Continuous batching",
              description:
                "한 계산이 끝날 때마다 다음 계산에 들어갈 요청을 다시 고르는 방식이다.",
              boundary: "늘 최대 크기를 채운다는 뜻은 아니다.",
            },
            {
              term: "Static batching",
              description:
                "함께 시작한 묶음이 다 끝나기를 기다렸다가 다음 묶음을 시작하는 방식이다.",
              boundary: "패딩·마스킹 비용과 효율은 구현마다 다르다.",
            },
            {
              term: "Scheduler / token budget",
              description:
                "이번 계산에 넣을 요청·양을 고르는 부분과 그 총량의 상한이다.",
              boundary: "Token 상한은 시간 상한이나 KV 메모리 상한과 같지 않다.",
            },
            {
              term: "Frontend / engine core",
              description:
                "입력 검증·변환·전송을 맡는 입구와, 요청 상태·계획을 맡는 실행 중심이다.",
              boundary: "구체적인 프로세스 배치는 버전·설정마다 확인해야 한다.",
            },
            {
              term: "Executor / worker",
              description:
                "작업자 실행을 조정하는 부분과 실제 모델 계산을 맡는 부분이다.",
              boundary: "주소 하나로 호출해도 안에서 실패하는 위치는 다르다.",
            },
            {
              term: "Preemption",
              description:
                "진행 중인 요청을 잠시 빼서 자원을 확보하는 동작이다.",
              boundary: "다시 시작할 때 드는 재계산이나 전송 비용은 따로 봐야 한다.",
            },
            {
              term: "TTFT / ITL / TPOT",
              description:
                "차례로 첫 출력까지의 시간, 이어지는 출력 사이의 간격, 그 간격의 평균이다.",
              boundary:
                "측정 위치와 출력 개수 기준이 같아야 비교가 된다.",
            },
            {
              term: "DP / TP / PP",
              description:
                "복제본, 한 층의 계산, 여러 층의 묶음을 나누는 배치 축이다.",
              boundary: "GPU 수가 같아도 통신과 메모리를 누가 갖는지는 다르다.",
            },
            {
              term: "SLO / goodput",
              description:
                "미리 정한 서비스 조건과, 그 조건을 지킨 결과만 센 처리량이다.",
              boundary: "요청/s와 token/s 정의는 섞지 않는다.",
            },
          ]}
        />
        <RequestLifecycleViz />
        <div id="prefill-decode" className="scroll-mt-20">
          <PrefillDecodeViz />
        </div>
      </section>
      <section id="request-trace" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          7. B가 끝난 자리에 C가 들어온다
        </h2>
        <IterationSlotTraceViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            첫 실행은 A의 prefill 4 token이다. A는 4/6을 읽었을 뿐 출력은 아직 없다. 두 번째 실행에서 A의 남은 2와 B의 2가 token budget 4를 모두 쓰면 두 요청의 prefill이 끝나 각각 첫 token을 얻는다. (가정)
          </p>
          <p>
            세 번째 실행은 A와 B의 decode 입력을 하나씩 처리한다. 두 요청 모두 두 번째 output token을 얻는데, B는 설정한 2개를 채웠으므로 여기서 완료된다. 이번에 쓴 token budget은 2이고 요청 자리 하나가 비었다. (가정)
          </p>
          <p>
            네 번째 실행에는 A의 decode 1 token과 새로 온 C의 prefill 3 token을 넣어 합계 4, 요청 수 2가 된다. A는 세 번째 출력, C는 첫 출력을 얻어 둘 다 끝난다. 다만 완료 처리와 다음 요청 수용은 실제 실행 결과와 KV 할당 가능성을 확인한 뒤에 정해진다. (가정)
          </p>
          <p>
            아래 세 조건은 어떤 요청이 이번 실행에 들어갈 수 있는지를 판정한다. 부등식을 통과했다고 해서 사용자가 겪는 지연까지 짧다고 결론 내릴 수는 없다.
          </p>
        </div>
        <div id="resource-feasibility" className="scroll-mt-20">
          <ResourceGateViz />
          <ExplainedFormula
            question="Scheduler가 고른 요청들이 실제로 한 GPU iteration에 들어가려면 무엇을 만족해야 할까?"
            idea={
              <>
                계산할 token 수, 함께 진행할 sequence 수, 새 state를 남길 KV
                memory를 저마다의 상한과 비교한다. 셋 가운데 하나라도 넘으면
                waiting에 그대로 두거나 chunk를 줄여야 하고, 경우에 따라서는
                running request를 preempt해야 한다.
              </>
            }
            formula={String.raw`\begin{aligned}
n_{tok} &\le B_{tok} \\
n_{seq} &\le B_{seq} \\
M_{KV}^{need} &\le M_{KV}^{free}
\end{aligned}`}
            annotatedFormula={String.raw`\begin{aligned}
n_{tok} &\le \underbrace{B_{tok}}_{\text{동시에 만족할 상한}} \\
n_{seq} &\le \underbrace{B_{seq}}_{\text{동시에 만족할 상한}} \\
M_{KV}^{need} &\le \underbrace{M_{KV}^{free}}_{\text{동시에 만족할 상한}}
\end{aligned}`}
            operations={[
              {
                expression: String.raw`B_{tok}`,
                annotation: [
                  "이번 실행에서 계산할 token 수 n_tok의 상한이다.",
                  "n_tok가 이 값 이하여야 한다.",
                ],
              },
              {
                expression: String.raw`B_{seq}`,
                annotation: [
                  "함께 진행할 sequence 수 n_seq의 상한이다.",
                  "n_seq가 이 값을 넘으면 안 된다.",
                ],
              },
              {
                expression: String.raw`M_{KV}^{free}`,
                annotation: [
                  "새 state를 남길 KV memory의 남은 여유다.",
                  "필요한 KV memory가 이 안에 들어가야 한다.",
                ],
              },
            ]}
            terms={FEASIBILITY_TERMS}
            assumptions={[
              "B_tok와 B_seq는 해당 vLLM version의 effective SchedulerConfig 값이다.",
              "KV 수요는 block rounding·prefix hit·local/global layer·speculative branch까지 runtime allocator 기준으로 계산한다.",
              "세 부등식은 실행 가능성만 나타내므로 TTFT·ITL·throughput이 좋은지는 load test로 따로 판단한다.",
            ]}
            interpretation="두 번째 실행은 token 2+2=4≤4, 요청 2≤2이고 여기에 추가 KV 공간까지 확보해야 한다. Token budget을 8로 높여도 요청 상한 2와 KV 여유가 그대로라면 C가 들어온다는 보장은 없다. (가정)"
            title="Iteration-level scheduling의 hard feasibility"
          />
        </div>
      </section>
      <section
        id="scheduler-source"
        data-teach-level="5"
        className="scroll-mt-20"
      >
        <h2 className="mb-6 text-2xl font-bold">
          8. 원문에서 남은 양을 자르고 저장 공간 확인하기
        </h2>
        <SchedulerStepViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            확인한 코드는 vLLM v0.27.1의 고정 commit 6e448d0ea9bf3d88d898b65449ca6dc2aec170ac이다. 코드 패널에는 scheduler.py 전체 원문을 실었고, 설명하려고 주석이나 조건을 바꾸지 않았다. 아직 계산하지 않은 token 수는 516–520행에서 num_tokens_with_spec + num_output_placeholders − num_computed_tokens로 구한다.
          </p>
          <p>
            521–522행은 long_prefill_token_threshold가 0보다 크고 남은 token 수가
            이 값을 넘을 때 그 값으로 자르며, 523행이 남은 token_budget으로 한 번 더
            제한한다.
          </p>
          <p>
            사례의 두 번째 실행에서 A는 num_tokens_with_spec=6, num_computed_tokens=4, num_output_placeholders=0이다. 그래서 6 + 0 − 4 = 2이고, 남은 예산 4와의 min인 2를 고른다. 추가 조건이 모두 통과한다면 637행에서 예산이 2로 줄어 B에 남은 2를 쓸 수 있다. (가정)
          </p>
          <p>
            578–586행의 allocate_slots가 실패하면 590행부터는 정책에 따라 다른 요청을 빼고 다시 시도한다. 우선순위 정책은 priority와 도착 시각을 보고 고르지만 다른 정책은 running의 뒤에서 꺼낸다. 항상 마지막 요청만 뺀다고 뭉뚱그려 설명하면 원문과 달라진다.
          </p>
          <p>
            683행부터는 기다리는 요청을 검토하는데, 689–692행에서 진행 요청 수의 상한을 검사한다. 실제 구현에는 비동기 진행·입력 인코더·후보 token 같은 조건도 있어서, 네 번에 걸친 가정 사례가 모든 설정에서 그대로 실행된다는 뜻은 아니다.
          </p>
        </div>
        <CodeViewButton
          label="고정 commit의 scheduler.py 원문"
          onClick={() =>
            onCodeRef(
              "schedule-resource-feasibility",
              codeRefs["schedule-resource-feasibility"],
            )
          }
        />
        <div id="paper-orca" className="mt-8 scroll-mt-20">
          <CitationBlock
            source="Orca — OSDI 2022, iteration-level scheduling"
            citeKey={1}
            href="https://www.usenix.org/conference/osdi22/presentation/yu"
          >
            <q>iteration-level scheduling</q>
          </CitationBlock>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              Orca는 요청 전체가 아니라 모델 계산 한 번을 단위로 다음 묶음을 정한 선행 시스템이다. 사례에서 B가 세 번째 실행에 끝나면 C가 네 번째에 들어오는 자리를 이 관점으로 읽으면 된다. Orca의 selective batching은 당시 attention은 요청별로, 다른 연산은 함께 처리한 구현상의 선택이었고 지금 vLLM의 내부 모듈 이름은 아니다.
            </p>
          </div>
        </div>
        <div id="paper-vllm" className="mt-8 scroll-mt-20">
          <CitationBlock
            source="vLLM / PagedAttention — §4"
            citeKey={1}
            href="https://arxiv.org/abs/2309.06180"
          >
            <q>non-contiguous</q>
          </CitationBlock>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              vLLM의 원 논문은 요청마다 생기는 KV 기록을 꼭 연속된 큰 메모리에 둘 필요가 없도록 블록으로 이었다. 길이가 서로 다른 A·B·C에 필요한 만큼 할당하고 다시 쓸 여지를 만드는 접근이다. 다만 원 논문의 모델·장비·부하에서 잰 처리량을 지금 배포의 보장값으로 가져오지는 않는다.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
