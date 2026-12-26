import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import AgentReActViz from "./viz/AgentReActViz";
import TimelineDetailViz from "./viz/TimelineDetailViz";
import RefundRuntimeTraceViz from "./viz/RefundRuntimeTraceViz";

export default function Overview() {
  return (
    <>
    <section id="overview" className="mb-16 scroll-mt-20">
      <header className="mb-6 space-y-3">
        <p className="text-xs font-black tracking-[0.18em] text-primary">00 · 환불 한 건</p>
        <h2 className="text-2xl font-black leading-tight sm:text-3xl">프로세스가 바뀌어도 같은 요청 이어 가기</h2>
      </header>

      <div className="not-prose my-8">
        <RefundRuntimeTraceViz />
      </div>

      <p className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">A-104 환불이 승인 대기와 worker 장애를 지나도 중복 효과 없이 완료되는 경로를 먼저 본다.</p>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          답부터 말하면, 새 worker는 <strong>refund-8472의 마지막 checkpoint</strong>를 읽고 완료되지 않은 node부터 이어 간다. 그 node가 외부 환불을 이미 만들었을 가능성이 있으면 <code>refund:refund-8472:A-104</code>로 기존 operation을 먼저 조회하고, 영수증을 검증한 뒤에만 완료 상태를 저장한다.
        </p>
        <p>
          고객이 “주문 A-104를 환불해 주세요”라고 요청한 상황을 가정해 보자. 먼저 고객과 주문을 조회하고 요청 당시의 환불 정책을 확인해야 한다.
        </p>
        <p>
          금액이 크다면 담당자의 승인을 기다린다. 승인 뒤에는 같은 작업 키로 환불 API를 호출하고, 반환된 영수증이 실제 환불 건과 일치하는지 검증해야 비로소 완료다.
        </p>
        <p>
          모델은 다음 행동을 제안할 수 있지만, 어느 단계까지 끝났는지 저장하고 실패 뒤 어디서 재개할지는 모델 밖의 실행 계층이 결정해야 한다.
        </p>
        <p>
          <strong>Agent framework</strong>는 이 실행 문제를 반복해서 풀 수 있도록 모델·도구 연결, 상태 전이, 재시도, checkpoint, interrupt와 trace를 묶어 제공하는 라이브러리다.
        </p>
        <p>
          즉 더 정확한 답을 만들어 주는 새 모델이 아니라 애플리케이션이 직접 구현하던 실행 책임 일부를 가져가는 runtime이다. 그러니 비교의 첫 질문은 “무엇이 가장 똑똑한가?”가 아니라 “상태와 복구를 누가 소유해야 하는가?”가 된다.
        </p>
      </div>

    </section>

    <section id="direct-loop" className="mb-16 scroll-mt-20">
      <header className="mb-6 space-y-3">
        <p className="text-xs font-black tracking-[0.18em] text-primary">00 · 직접 구현</p>
        <h2 className="text-2xl font-black leading-tight sm:text-3xl">작은 tool loop는 직접 구현으로 충분할까</h2>
      </header>

      <div className="not-prose my-8">
        <AgentReActViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          환불 workflow의 최소 상태는 대화 전체가 아니라, 다음 단계를 판정하고 장애 뒤 복원하는 데 필요한 값이다.
        </p>
        <ul>
          <li>
            실행 식별자와 위치: <code>run_id=refund-8472</code>, <code>phase</code>, attempt
          </li>
          <li>판정 근거: customer·order record, 적용한 policy version, approval status</li>
          <li>외부 효과: refund idempotency key, receipt, 마지막 error</li>
        </ul>
        <p>
          애플리케이션은 이 상태 가운데 모델의 현재 판단에 필요한 부분만 보여 준다. 모델이 답이나 tool call을 제안하면 schema와 권한을 검증하고 실행 결과를 다시 상태에 기록한다.
        </p>
        <pre className="whitespace-pre-wrap break-words">
          <code>{`while state.phase != "completed":
    proposal = model.decide(public_view(state), tools)
    action = validate_proposal(proposal, policy, caller)
    observation = execute_or_pause(action)
    state = verify_and_transition(state, action, observation)
    save_trace(state)`}</code>
        </pre>
        <p>
          요청 한 건 안에서 짧게 끝나고 process가 죽어도 처음부터 안전하게 다시 실행할 수 있다면 이 직접 구현이 이해하기도 시험하기도 더 쉽다. Framework를 쓰지 않는다고 agent가 아니거나 production에 부적합한 것은 아니다.
        </p>
        <p>
          반대로 상태 저장, 재시도, 승인 대기, timeout과 trace를 여러 경로에서 중복 구현하기 시작했다면 별도 runtime을 검토할 이유가 생긴다.
        </p>

        <h3>ReAct를 네 개의 상태 전이로 읽기</h3>
        <p>
          <strong>ReAct</strong>(Reasoning and Acting)는 language model이 판단과 행동을 번갈아 수행하고 환경의 observation을 다음 판단에 반영하는 패턴이다. 운영 runtime에서는 이를 <strong>Decide→Act→Observe→Verify</strong>로 구체화할 수 있다.
        </p>
        <ul>
          <li><strong>Decide</strong>: 다음 tool이나 종료 후보를 만든다.</li>
          <li><strong>Act</strong>: 권한 검사를 통과한 tool만 실행한다.</li>
          <li><strong>Observe</strong>: raw result를 typed state로 바꾼다.</li>
          <li><strong>Verify</strong>: 근거와 완료 조건을 검사해 다음 phase를 정한다.</li>
        </ul>
        <p>
          이 구조는 model의 private chain-of-thought를 저장하거나 사용자에게 공개하라는 요구가 아니다. Runtime에는 선택한 action, tool input/output, validator verdict, state diff와 다음 transition처럼 외부에서 검증할 수 있는 trace만 남기면 된다.
        </p>
        <p>
          ReAct의 방법과 tool proposal 자체는
          <Link to="/cs/ai/agent-loop-foundations"> Agent loop 정본</Link>에서 다루고, 여기서는 그 loop를 어떤 runtime이 지속시키고 복구하는지만 다룬다.
        </p>

        <div id="paper-react-agent-loop" className="not-prose scroll-mt-24">
          <CitationBlock
            source="ReAct: Synergizing Reasoning and Acting in Language Models"
            citeKey={1}
            href="https://arxiv.org/abs/2210.03629"
          >
            문제: reasoning만 생성하거나 action만 선택하는 방식은 외부 환경의 새 정보를 서로 충분히 보완하지 못할 수 있다. 기여: 이 논문은 reasoning trace와 environment action·observation을 interleave하는 ReAct prompt와 agent 결과를 제시했다. 전제: 논문에 사용된 model, prompt, benchmark와 interactive environment 조건이다. 근거 범위: 해당 QA·decision task에서 보고된 방법과 실험이다. 하지 않는 주장: 모든 production agent에 같은 loop가 최적이거나, 공개된 reasoning text가 model 내부 계산의 충실한 설명이고 checkpoint·권한·복구까지 제공한다는 뜻은 아니다.
          </CitationBlock>
        </div>
      </div>

    </section>

    <section id="recovery-contract" className="mb-16 scroll-mt-20">
      <header className="mb-6 space-y-3">
        <p className="text-xs font-black tracking-[0.18em] text-primary">00 · 복구 계약</p>
        <h2 className="text-2xl font-black leading-tight sm:text-3xl">복구 계약이 생기면 Framework를 검토</h2>
      </header>

      <div className="not-prose my-8">
        <TimelineDetailViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Tool 호출 횟수만으로는 framework가 필요한지 판단할 수 없다. 대신 process restart 뒤에도 같은 request를 이어야 하는지, 승인 대기 중 상태를 확인하거나 수정해야 하는지를 묻는다.
        </p>
        <p>
          이미 성공한 API가 replay될 수 있는지, 과거 transition을 같은 입력으로 재현해야 하는지도 확인한다. 이런 요구가 생기면 durable checkpoint, interrupt/resume, idempotency, versioned state schema와 observability가 하나의 실행 계약으로 묶인다.
        </p>
        <p>
          반대로 framework는 tool의 권한을 저절로 최소화하거나 verifier를 만들어 주지 않는다. Capability, 검증과 recovery policy의 일반 원리는
          <Link to="/cs/ai/llm-harness"> harness 정본</Link>이 다루며, 여러 agent의 parallel update와 reducer 문제는
          <Link to="/cs/ai/multi-agent-implementation"> multi-agent 구현 정본</Link>에서 확장한다.
        </p>
        <p>
          여기서는 그보다 좁게, 한 환불 workflow가 상태를 저장하고 중단된 위치에서 재개되는 메커니즘을 설명한다. 제품 선택과 장애 실험은 다음 실무 글에서 이어진다.
        </p>
        <ContentBoundary article="agent-frameworks" />
      </div>
    </section>
    </>
  );
}
