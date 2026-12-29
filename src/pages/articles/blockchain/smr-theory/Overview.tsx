import DistributedSystemsPathLocator from "../distributed-systems/DistributedSystemsPathLocator";
import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import ContextViz from "./viz/ContextViz";
import SMRModelViz from "./viz/SMRModelViz";
import SMRRequestTraceViz from "./viz/SMRRequestTraceViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        세 복제본이 잔액을 똑같이 계산하려면
      </h2>
      <ContextViz />
      <SMRRequestTraceViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="text-lg leading-8">
          세 복제본이 같은 계좌 서비스를 운영한다고 하자. 입금 명령 <code>deposit 3</code>과 출금 명령 <code>withdraw 1</code>을 실행하는 순서가 다르면 중간 잔액과 고객이 받는 응답도 달라질 수 있다.
        </p>
        <p>
          상태 머신 복제(State machine replication, SMR)에서는 먼저 클라이언트가 보낸 명령 전체에 순서를 하나 정한다. 같은 상태에서 출발한 결정적 상태 머신이 그 차례대로 명령을 적용한다. 이렇게 하면 여러 복제본이 장애를 견디는 서비스 하나처럼 동작한다.
        </p>
        <p>
          명령을 같은 순서로 전달하는 일부터 로그의 확정(commit)과 적용(apply), Paxos와 Raft가 안전성을 지키는 방법까지 살펴보자. 시간과 고장에 관한 가정은 <Link to="/cs/blockchain/distributed-systems">분산 시스템 기초</Link>에서, 비잔틴 장애를 견디는 데 필요한 정족수는 <Link to="/cs/blockchain/bft-theory">BFT 이론</Link>에서 다룬다.
        </p>
      </div>

      <DistributedSystemsPathLocator current="smr" />
      <SMRModelViz />

      <ExplainedFormula
        question="같은 로그를 적용한 복제본들은 왜 같은 상태가 될까?"
        idea="상태를 바꾸는 함수 δ가 결정적이면 같은 상태에서 같은 명령을 적용할 때마다 같은 결과가 나온다. 따라서 출발점이 같고 앞에서부터 같은 명령을 같은 순서로 적용하면 결과가 같음을 귀납적으로 보일 수 있다."
        formula={String.raw`\begin{aligned}
          (S_i,r_i)&=\delta(S_{i-1},c_i)\\
          S_m&=\delta^*(S_0,[c_1,\ldots,c_m])
        \end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}
          (S_i,r_i)=\delta(S_{i-1},c_i)\\
          S_m=\delta^*(S_0,[c_1,\ldots,c_m])
        \end{gathered}`}
        annotatedFormula={String.raw`\begin{aligned}
          \underbrace{(S_i,r_i)}_{\text{새 state·결과}}&=\delta(\underbrace{S_{i-1}}_{\text{직전 state}},\underbrace{c_i}_{\text{log i번 명령}})\\
          S_m&=\delta^*(\underbrace{S_0}_{\text{공통 시작 state}},\underbrace{[c_1,\ldots,c_m]}_{\text{committed prefix}})
        \end{aligned}`}
        operations={[
          { expression: String.raw`\delta(S_{i-1},c_i)`, annotation: ["정해진 규칙으로 명령 하나를 적용","시각과 난수는 명령에 고정"] },
          { expression: String.raw`\delta^*(S_0,[c_1,\ldots,c_m])`, annotation: ["같은 시작 상태에 같은 로그 앞부분을","하나씩 적용하면 귀납적으로 같은 S_m","상태 요약값이 다르면 세 조건을 각각 검사"] },
        ]}
        terms={[
          { symbol: "S_0,S_i", name: "replica state", description: "모두 같은 시작 상태와 i번째 명령을 적용한 뒤의 상태다." },
          { symbol: "c_i", name: "ordered command", description: "합의로 로그의 i번째 자리에 정해 둔 명령이다." },
          { symbol: "r_i", name: "command result", description: "상태를 바꿀 때 클라이언트에게 보여 줄 결과다." },
          { symbol: String.raw`\delta,\delta^*`, name: "transition", description: "명령 하나와 순서가 정해진 명령열을 각각 적용하는 결정적 함수다." },
        ]}
        assumptions={[
          "각 복제본은 같은 시점의 저장본과 똑같이 확정된 로그 앞부분에서 출발한다.",
          "시각이나 난수, 외부에서 읽은 값처럼 달라질 수 있는 입력은 명령이나 로그의 증거에 고정한다.",
        ]}
        interpretation="로그가 같아도 시작 상태와 결정적 실행 규칙을 맞춰야 결과가 같다. 상태 요약값이 다르면 세 조건을 하나씩 확인한다."
      />

      <AlgorithmBlock
        title="요청 r-17을 한 번만 적용하는 복제본의 의사코드"
        input={[
          "request = { id: r-17, command: withdraw(3) }",
          "committed log, commitIndex, lastApplied, resultByRequestId",
        ]}
        steps={[
          {
            code: "if resultByRequestId contains request.id: return saved result",
            note: "같은 요청을 다시 받으면 명령을 재실행하지 않고 이미 확정해 둔 결과를 돌려준다.",
          },
          {
            code: "entry = appendNextSlot(request.id, request.command)",
            note: "요청 식별자와 명령을 다음 로그 자리의 후보로 적는다. 자기 로그에 적었다는 이유만으로 성공을 알리지는 않는다.",
          },
          {
            code: "wait until entry.index <= commitIndex",
            note: "선택한 합의 프로토콜의 확정 조건을 충족할 때까지 기다린다. 과반 규칙은 중단 고장을 가정한 Raft 예시에 해당한다.",
          },
          {
            code: "while lastApplied < commitIndex: apply log[lastApplied + 1]",
            note: "확정된 로그를 앞에서부터 빼놓지 않고 결정적으로 적용한다.",
          },
          {
            code: "store resultByRequestId[entry.requestId] with applied state",
            note: "바뀐 상태와 요청 결과를 같은 복제 상태에 남긴다. 응답이 사라져도 중복 실행을 막을 수 있다.",
          },
          {
            code: "return resultByRequestId[request.id]",
            note: "클라이언트가 응답을 받지 못했더라도 복구 뒤에 확정된 로그와 결과가 그대로 남아 있어야 한다.",
          },
        ]}
        output="r-17 → balance 7; 같은 request ID의 재시도는 상태를 다시 바꾸지 않음"
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>요청은 어디까지 처리됐을까?</h3>
        <p>
          클라이언트의 요청이 명령이고 합의로 정한 자리가 로그 번호다. 복제본 하나가 디스크에 항목을 추가했다는 사실만으로는 정족수를 채워 확정했다고 볼 수 없다. 확정한 항목을 상태 머신이 적용했는지도 따로 확인한다.
        </p>
        <p>
          프로토콜에서 정한 내구성과 확정 조건을 갖춘 뒤에만 클라이언트에 성공을 알린다. 명령을 적용한 결과와 요청 식별자를 함께 보존하면 재시도하더라도 같은 효과가 두 번 생기지 않는다.
        </p>
        <p>
          별개의 예로 <code>r-17: increment</code>라는 증가 요청을 확정한 직후 응답이 사라졌다고 하자. 클라이언트가 같은 요청을 다시 보내도 복제본이 요청 식별자별로 확정한 결과를 기억한다면 값을 다시 늘리지 않고 이전 결과를 돌려준다.
        </p>
        <p>
          SMR로 명령의 순서를 하나로 정해도 외부 결제 API의 실행까지 정확히 한 번으로 보장할 수는 없다. 외부에 미친 효과를 관리하려면 중복을 가려낼 멱등 키와 보낼 내역을 담는 아웃박스, 결과를 대조하는 절차가 따로 필요하다.
        </p>
      </div>

      <div id="paper-schneider-smr" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">논문 읽기 · SMR 정본</p>
        <p className="mt-2 text-sm font-semibold">Implementing Fault-Tolerant Services Using the State Machine Approach</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          결정적인 상태 머신을 복제해 장애를 견디는 서비스를 구현할 조건을 다룬다. 복제본을 조율하고 명령 순서를 정하며 출력값을 투표로 고르는 방법을 하나로 묶어 설명한다. 실행할 때마다 결과가 달라지는 응용 프로그램이나 외부에 미치는 영향까지 저절로 안전해진다는 결론은 아니다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://www.cs.cornell.edu/fbs/publications/SMSurvey.pdf" target="_blank" rel="noreferrer">Schneider tutorial 원문 보기</a>
      </div>
    </section>
  );
}
