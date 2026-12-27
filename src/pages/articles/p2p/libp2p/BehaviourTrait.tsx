import { CitationBlock } from "@/components/ui/citation";
import OwnershipViz from "./viz/OwnershipViz";

export default function BehaviourTrait({ title }: { title?: string }) {
  return (
    <section id="behaviour-trait" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">{title ?? "여러 상대에 걸친 요청은 NetworkBehaviour가 관리한다"}</h2>
      <OwnershipViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          <code>NetworkBehaviour</code>는 어떤 바이트를 어느 상대에게 보낼지 정한다. Kademlia의 라우팅 표나 GossipSub의 메시처럼 여러 상대를 함께 살펴야 하는 상태도 여기에 둔다. 소켓 입출력과 하위 스트림 협상은 연결과 그 연결의 Handler가 맡으므로 Behaviour가 직접 poll하지 않는다.
        </p>
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          이 예시에서 Behaviour는 밥에게 보낸 논스 7의 핑이 응답을 기다린다고 기록한다. 밥과 연결되지 않았다면 <code>ToSwarm::Dial</code>을, 연결 42가 있다면 <code>ToSwarm::NotifyHandler</code>를 내놓는다. 퐁(Pong)이 돌아오면 기다리던 요청과 맞춰 애플리케이션에 결과를 알린다.
        </p>
        <p>
          연결 전 콜백은 후보 주소를 추가하거나 정책에 따라 연결을 거부할 수 있다. 연결이 성립하면 콜백이 전용 Handler를 만든다. 파생한 Behaviour 하나에 여러 프로토콜을 묶으면 하위 프로토콜을 poll하는 순서가 대기 시간에 영향을 줄 수 있다. 일이 몰린 프로토콜 때문에 다른 프로토콜이 계속 기다리는지 측정해야 한다.
        </p>
        <div id="paper-network-behaviour" className="scroll-mt-24 border-l border-primary/50 pl-4">
          <p className="text-xs font-bold text-primary">API 정본 · rust-libp2p v0.57.1 NetworkBehaviour</p>
          <p>
            이 트레이트는 연결 단계별 콜백, Handler와 Swarm에서 온 이벤트 수신, 다음 동작을 고르는 poll을 구분한다. Behaviour는 이 경로로 네트워크 작업을 요청하고 결과를 받는다.
          </p>
          <CitationBlock source="rust-libp2p v0.57.1 — swarm/src/behaviour.rs" citeKey={4} href="https://github.com/libp2p/rust-libp2p/blob/v0.57.1/swarm/src/behaviour.rs">
            Behaviour가 내 노드에서 프로토콜의 동작을 정하고 Transport가 바이트 전달을 맡는 구조를 확인한다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
