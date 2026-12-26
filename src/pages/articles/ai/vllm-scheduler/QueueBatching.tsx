import TermBreakdown from "@/components/articles/term-breakdown";
import type { CodeRef } from "@/components/code/types";
import SchedulerContractViz from "./viz/SchedulerContractViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { VS_BOUNDARY } from "./viz/section-flows.shorts";

export default function QueueBatching({
  onCodeRef: _onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <div className="space-y-16">
      <section
        id="queue-batching"
        data-teach-level="3"
        className="scroll-mt-20"
      >
        <span id="scheduler-boundary" className="scroll-mt-20" />
        <span id="batching-generations" className="scroll-mt-20" />
        <span id="request-queue" className="scroll-mt-20" />
        <h2 className="mb-6 text-2xl font-bold">
          6. 묶음을 언제 바꾸나, 누구를 먼저 보나
        </h2>
        <ShortExplainer spec={VS_BOUNDARY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            지금까지 살핀 선택 담당자를 scheduler라고 부른다. 먼저 처리 단위와 진행 중·대기 중 상태에 이름을 붙이고, 다음 절에서는 숫자 5가 어떻게 나뉘는지를 원문 필드와 이어 본다.
          </p>
        </div>
        <TermBreakdown
          title="역할을 알고 난 뒤에 붙이는 이름"
          items={[
            {
              term: "Token / progress gap",
              description:
                "처리 단위, 그리고 목표 위치에서 계산한 위치를 뺀 남은 양.",
              boundary: "생성한 출력 수와 계산한 입력 위치는 다르다.",
            },
            {
              term: "RUNNING / WAITING",
              description:
                "진행 대상으로 관리하는 요청의 집합과, 수용을 기다리는 요청의 집합.",
              boundary:
                "RUNNING이어도 실행 차례마다 빠짐없이 계산되는 것은 아니다.",
            },
            {
              term: "Prefill / decode",
              description:
                "입력을 읽는 계산, 그리고 이미 만든 기록으로 다음 출력을 이어 가는 계산.",
              boundary:
                "후보 검증을 켜면 한 번에 확정되는 출력 수가 달라질 수 있다.",
            },
            {
              term: "Chunked prefill",
              description: "긴 입력을 여러 실행에 나눠 읽는다.",
              boundary: "실제 배정량이 설정한 상한보다 작을 수 있다.",
            },
            {
              term: "Static / dynamic / continuous batching",
              description:
                "차례로 묶음 고정, 도착을 모아 묶음 생성, 실행 경계마다 묶음 변경.",
              boundary:
                "Dynamic이라는 이름만으로는 모르니 세부 동작은 구현에서 확인한다.",
            },
            {
              term: "FCFS / priority / queue discipline",
              description:
                "도착 순서나 우선순위처럼 검토 순서를 정하는 규칙.",
              boundary: "순서가 앞서도 예산·공간 조건은 통과해야 한다.",
            },
            {
              term: "Fairness / starvation",
              description:
                "사용자별 서비스 몫, 그리고 처리할 수 있는 요청이 오래 뽑히지 못하는 현상.",
              boundary: "공정성의 분모와 시간 구간부터 정한다.",
            },
            {
              term: "Head-of-line blocking",
              description:
                "앞 요청이 진행하지 못해 뒤의 가능한 요청까지 기다리는 현상.",
              boundary:
                "실행 묶음 안의 긴 계산이 주는 간섭과는 따로 잰다.",
            },
            {
              term: "KV cache / preemption",
              description:
                "과거 위치의 계산 기록, 그리고 자원을 얻으려고 요청을 잠시 빼는 동작.",
              boundary:
                "기록을 해제하면 나중에 다시 계산하는 비용이 생길 수 있다.",
            },
            {
              term: "Scheduler overhead",
              description: "선택·조회·할당·전달에 드는 시간.",
              boundary:
                "GPU 계산과 겹쳐도 CPU 자원을 쓴다는 사실은 그대로다.",
            },
          ]}
        />
        <SchedulerContractViz />
      </section>
    </div>
  );
}
