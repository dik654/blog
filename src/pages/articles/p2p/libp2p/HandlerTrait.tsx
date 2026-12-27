import { CitationBlock } from "@/components/ui/citation";
import SubstreamScopeViz from "./viz/SubstreamScopeViz";

export default function HandlerTrait({ title }: { title?: string }) {
  return (
    <section id="handler-trait" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">{title ?? "연결 42의 하위 스트림은 ConnectionHandler가 맡는다"}</h2>
      <SubstreamScopeViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          같은 상대와 연결이 두 개면 Handler도 두 개다. Handler는 들어오는 스트림에서 지원할 프로토콜을 알린다. 나가는 하위 스트림이 필요하면 <code>OutboundSubstreamRequest</code>를 반환한다. 연결 42의 Handler는 논스 7과 핑에 쓸 프로토콜 협상 정보를 함께 보관한다.
        </p>
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          다중화 계층(Muxer)이 스트림을 열고 multistream-select가 <code>/ipfs/ping/1.0.0</code> 같은 프로토콜 ID에 합의하면 그 스트림이 다시 같은 Handler로 돌아온다.
        </p>
        <p>
          다중화는 보안 연결 하나에서 순서를 보장하는 하위 스트림을 여러 개 여는 일이다. 프로토콜 협상은 그중 한 스트림의 바이트를 어떤 규칙으로 해석할지 고르는 일이다.
        </p>
        <p>
          Negotiation timeout,
          지원하지 않는 프로토콜과 스트림 초기화, 연결 종료를 구별해 애플리케이션에 알려야 어디까지 다시 시도할지 정할 수 있다.
        </p>
        <p>
          v0.57.1의 <code>Connection::poll</code>은 Handler가 낸 요청을 협상 대기열로 옮긴다. 협상이 끝나면 <code>FullyNegotiatedOutbound</code>로 같은 Handler에 스트림을 돌려준다. 퐁을 읽은 Handler가 <code>NotifyBehaviour</code>를 내면 그제야 대기 중인 요청과 맞춰 볼 이벤트가 올라간다.
        </p>

        <div id="paper-rust-libp2p-handler" className="scroll-mt-24 border-l border-primary/50 pl-4">
          <p className="text-xs font-bold text-primary">구현 정본 · rust-libp2p v0.57.1 ConnectionHandler</p>
          <p>
            Handler의 양방향 프로토콜 협상과 Connection이 돌려주는 성공, 시간 초과, 미지원 결과를 구분한다.
          </p>
          <CitationBlock
            source="rust-libp2p v0.57.1 — swarm/src/handler.rs · connection.rs"
            citeKey={5}
            href="https://github.com/libp2p/rust-libp2p/blob/v0.57.1/swarm/src/connection.rs"
          >
            Handler는 한 연결의 하위 스트림을 관리한다. 스트림 하나의 실패와 연결 종료가 미치는 범위를 구분한다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
