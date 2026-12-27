import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import ConnectionTraceViz from "./viz/ConnectionTraceViz";
import TransportPathsViz from "./viz/TransportPathsViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        밥의 주소에서 핑 응답까지 어떤 단계가 필요할까?
      </h2>
      <ConnectionTraceViz kind="stack" />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          <strong>
            libp2p는 주소로 연결을 열고 상대를 인증한 뒤 원하는 프로토콜로 데이터를 주고받을 수 있게 여러 부품을 조합한다.
          </strong>{" "}
          연결과 인증, 다중화, 응용 프로토콜을 각자 다른 부품이 맡는다. 그래서 TCP를 QUIC으로 바꾸거나 핑(Ping) 옆에 Kademlia를 추가해도 각 부품이 맡은 일은 그대로다.
        </p>
        <p>
          앨리스(Alice)가 밥(Bob)에게 핑을 한 번 보내 보자. 밥의 주소는 <code>/ip4/203.0.113.7/tcp/4001/p2p/12D3KooWBob</code>으로 줄여 쓴다. 앨리스는 TCP 위에서 Noise와 Yamux를 협상한다. 예시에서 Swarm에 등록한 연결 번호는 <code>42</code>, 핑을 구별하는 예시 논스(nonce)는 <code>7</code>, 하위 스트림의 프로토콜은 <code>/ipfs/ping/1.0.0</code>이다. 실제 핑은 임의의 32바이트를 보낸 뒤 같은 바이트를 돌려받는다. 여기서는 이 요청을 7로 표시한다.
        </p>
        <p>
          누구에게 무엇을 보낼지는 NetworkBehaviour가 정한다. Transport는 연결 방법을, ConnectionHandler는 연결 42에서 열 스트림을 맡는다. Swarm이 이들 사이에서 명령과 이벤트를 전달한다. 논스 7이 명령에 실려 내려갔다가 응답과 함께 돌아오는 길을 따라가 보자.
        </p>
        <p>
          통신을 보호하는 방법은 <Link to="/cs/p2p/tls-fundamentals">TLS 1.3</Link>, 전송 계층에 보호 기능을 갖춘 사례는 <Link to="/cs/p2p/quic-fundamentals">QUIC</Link>, 받은 블록의 바이트를 확인하는 방법은 <Link to="/cs/p2p/content-addressing">내용 주소 지정</Link>에서 다룬다. 여기서는 libp2p에서 각 기능이 어느 단계에 들어가는지 살펴본다.
        </p>
      </div>
      <ContentBoundary article="libp2p" />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>단계마다 무엇을 넘길까?</h3>
        <p>
          TCP만 연결하면 상대의 신원을 모르는 <code>TcpStream</code>이 생긴다. Noise 협상이 끝나면 상대의 식별자인 <code>PeerId</code>와 암호화된 입출력 통로를 얻는다. 여기에 Yamux 같은 다중화 기능을 더하면 여러 양방향 하위 스트림을 열 수 있는 <code>StreamMuxerBox</code>를 얻는다.
        </p>
        <p>
          Swarm이 <code>(PeerId, StreamMuxerBox)</code>를 받았다면 여기까지 준비가 끝났다. Kademlia나 GossipSub를 실제로 실행하는 일은 그다음이다.
        </p>
      </div>
      <TransportPathsViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          QUIC은 전송 계층에 TLS 기반 인증과 스트림 다중화가 들어 있어 바깥에 기능을 덧붙이는 위치가 다르다. 두 경로 모두 Swarm 위에서는 인증된 상대와의 연결과 하위 스트림으로 보인다. 덕분에 응용 프로토콜은 TCP 소켓 설정이나 QUIC 패킷 번호를 직접 관리할 필요가 없다.
        </p>
        <div id="paper-libp2p-connections" className="scroll-mt-24 border-l border-primary/50 pl-4">
          <p className="text-xs font-bold text-primary">명세 읽기 · libp2p connection establishment</p>
          <p>
            libp2p 연결 명세는 기본 연결 위에 보안 프로토콜과 다중화 방식을 협상하는 단계와 이후 하위 스트림마다 응용 프로토콜을 고르는 단계를 구분한다. 구현마다 API 이름이 달라도 실제 통신에서 호환되어야 하는 협상 절차와 각 단계가 넘길 결과는 이 구분을 따른다.
          </p>
          <CitationBlock
            source="libp2p Specifications commit c750236 — Connection Establishment"
            citeKey={1}
            href="https://github.com/libp2p/specs/tree/c750236de43cd8b246a824b377dfdb26bae686db/connections"
          >
            연결을 맺을 때 전송 기능 확장과 보안 채널, 스트림 다중화, 프로토콜 협상이 맡는 역할을 확인한다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
