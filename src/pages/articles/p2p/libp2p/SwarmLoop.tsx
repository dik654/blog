import { CitationBlock } from "@/components/ui/citation";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import ConnectionTraceViz from "./viz/ConnectionTraceViz";
import PollFairnessViz from "./viz/PollFairnessViz";

export default function SwarmLoop() {
  return (
    <section id="swarm-loop" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Swarm은 핑 요청과 결과를 어떻게 전달할까?</h2>
      <ConnectionTraceViz kind="swarm" />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          Rust의 비동기 <code>poll</code>은 당장 할 수 있는 일을 진행한다. 더 진행할 수 없으면 다시 깨워 줄 장치(waker)를 등록하고 <code>Pending</code>을 돌려준다. Swarm의 이벤트 스트림을 계속 읽어야 리스너와 연결, Handler와 Behaviour가 모두 진행된다. 이벤트를 읽지 않으면 네트워크 전체가 멈춘 것처럼 보일 수 있다.
        </p>
        <p>
          Behaviour가 <code>ToSwarm::Dial</code>을 내면 Swarm이 연결 작업을 관리한다. 연결이 맺어지면 그 연결의 Handler가 생긴다. 이 예시에서 Ping Behaviour의 <code>SendPing(7)</code>은 <code>NotifyHandler</code>에 실려 연결 42로 간다.
        </p>
        <p>
          전달 전에 연결 42가 닫히면 v0.57.1은 별도 통지 없이 이 이벤트를 버릴 수 있다. 요청을 대기열에 넣었더라도 밥이 핑을 처리했는지는 아직 알 수 없다.
        </p>
      </div>

      <AlgorithmBlock
        title="Swarm::poll_next_event가 명령과 이벤트를 처리하는 순서"
        input={[
          "Behaviour pending request: SendPing(peer=Bob, nonce=7)",
          "connection pool: Bob → connection ID 42",
          "리스너와 전송 작업도 같은 실행 환경에서 poll",
        ]}
        steps={[
          {
            code: "if pending SwarmEvent exists: return Ready(event)",
            note: "애플리케이션에 보낼 이벤트가 이미 있으면 먼저 돌려준다.",
          },
          {
            code: "if pending handler event exists: deliver to connection 42 or drop if gone",
            note: "NotifyHandler를 대기열에 넣은 시점과 실제로 Handler에 전달한 시점을 구분한다.",
          },
          {
            code: "action = behaviour.poll(cx)",
            note: "Ready로 Dial, NotifyHandler, GenerateEvent 중 하나를 받으면 처리한 뒤 반복을 이어 간다.",
          },
          {
            code: "pool_event = connectionPool.poll(cx)",
            note: "Handler의 입출력, 연결 시작과 종료, 연결 시도 결과가 Behaviour 콜백이나 SwarmEvent로 올라온다.",
          },
          {
            code: "transport_event = listeners.poll(cx)",
            note: "새 수신 주소와 들어온 연결을 처리한다.",
          },
          {
            code: "if every component is blocked: register waker and return Pending",
            note: "Pending은 다음 입출력이 준비될 때까지 CPU를 양보한 상태다.",
          },
        ]}
        repeatUntil="Swarm 스트림을 계속 poll한다. 애플리케이션이 이벤트 스트림을 읽지 않으면 요청과 응답이 오가지 못한다."
        output="다음 SwarmEvent 하나 또는 Poll::Pending"
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>처리 순서가 같아도 대기 시간은 다를 수 있다</h3>
      </div>
      <PollFairnessViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          v0.57.1에서는 Behaviour, 연결 풀, 리스너 순서로 poll한다. Behaviour나 Handler가 계속 <code>Ready</code>를 내놓는다면 실제 실행 파일에서 다른 구성 요소의 이벤트가 얼마나 늦어지는지 측정해야 한다. 직접 만든 프로토콜도 대기열 크기와 한 번에 처리할 작업량을 제한하고 다른 작업에 실행 기회를 넘겨야 한다.
        </p>
        <p>
          버퍼를 키우면 순간적으로 몰리는 일을 받아 줄 수 있지만 메모리와 전달 지연이 늘어난다. 배포 전에는 같은 부하에서 처리량과 대기열 길이, 이벤트 지연의 95백분위수(p95), 유휴 CPU 사용량, 종료 완료 여부를 함께 확인한다.
        </p>
        <div id="paper-rust-libp2p-swarm" className="scroll-mt-24 border-l border-primary/50 pl-4">
          <p className="text-xs font-bold text-primary">구현 정본 · rust-libp2p v0.57.1 Swarm</p>
          <p>
            Swarm은 네트워크 상태와 Behaviour를 함께 관리한다. <code>Stream</code>으로 poll할 때 동작이 진행된다. Config 문서에 따르면 연결별 이벤트 버퍼가 너무 작으면 잠들어 대기하는 횟수가 늘고, 너무 크면 메모리 사용량과 전달 지연이 늘 수 있다.
          </p>
          <CitationBlock source="rust-libp2p v0.57.1 — swarm/src/lib.rs" citeKey={3} href="https://github.com/libp2p/rust-libp2p/blob/v0.57.1/swarm/src/lib.rs">
            Swarm을 생성할 때 받는 값과 이벤트 스트림, 진행 중인 작업을 마치고 종료하는 규칙을 확인한다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
