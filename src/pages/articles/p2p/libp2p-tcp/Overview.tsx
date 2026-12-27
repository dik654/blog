import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { CitationBlock } from "@/components/ui/citation";
import ConnectionTraceViz from "../libp2p/viz/ConnectionTraceViz";
import { codeRefs } from "../libp2p/codeRefs";

export default function Overview({ onCodeRef }: { onCodeRef?: (key: string, ref: CodeRef) => void }) {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">TCP가 연결되면 바로 핑을 보낼 수 있을까?</h2>
      <ConnectionTraceViz kind="tcp" />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          TCP 전송 계층은 밥(Bob)의 주소 <code>/ip4/203.0.113.7/tcp/4001</code>을 운영체제가 읽을 소켓 주소로 바꾼다. 기다리는 동안 다른 작업을 할 수 있는 비차단 방식으로 연결을 마치면 <code>TcpStream</code>을 얻는다. 여기까지는 상대가 밥인지, 통신을 암호화했는지, 핑 프로토콜을 쓸 수 있는지 모른다.
        </p>
        <p>
          IP 주소와 포트는 통신할 지점을 가리킨다. <Link to="/cs/p2p/libp2p-noise">Noise</Link>가 서명을 확인하면 실제로 응답한 상대의 PeerId가 나온다. 이어서 Yamux로 하위 스트림을 열 준비를 마치면 <code>(PeerId, StreamMuxer)</code>를 얻는다. Swarm의 연결 풀에서 이 PeerId가 밥의 ID와 맞는지 확인한다.
        </p>
        <p>
          앨리스(Alice)가 밥에게 한 번 연결을 시도하는 예를 따라가 보자. TCP가 주소를 거부했을 때, 소켓 연결이 막혔을 때, Noise나 Yamux 협상이 막혔을 때를 구분해 기록하는 것이 목표다.
        </p>
      </div>
      <ContentBoundary article="libp2p-tcp" />
      {onCodeRef && (
        <div className="not-prose my-5 flex flex-wrap items-center gap-3">
          <CodeViewButton onClick={() => onCodeRef("tcp-transport", codeRefs["tcp-transport"])} />
          <span className="text-xs text-muted-foreground">전송 계층에서 dial, listen, poll이 맡은 일을 확인한다.</span>
          <CodeViewButton onClick={() => onCodeRef("tcp-socket", codeRefs["tcp-socket"])} />
          <span className="text-xs text-muted-foreground">소켓을 만들고 설정을 적용하는 코드를 따라간다.</span>
        </div>
      )}
      <div id="paper-rust-libp2p-tcp" className="prose prose-neutral max-w-none scroll-mt-24 border-l border-primary/50 pl-4 dark:prose-invert">
        <p className="text-xs font-bold text-primary">구현 정본 · rust-libp2p v0.57.1 / libp2p-tcp 0.45.0</p>
        <p>
          이 버전의 기본값은 TCP_NODELAY 활성화, 운영체제의 기본 TTL, 수신 대기열(backlog) 1024다. 이전 설정인 <code>Config::port_reuse</code>는 더 이상 권장하지 않으며 호출해도 효과가 없다. 지금은 연결을 시도할 때마다 <code>DialOpts::port_use</code>로 정한다. 이 값들은 해당 구현의 설정이다. 성능은 사용할 운영체제와 부하에서 직접 측정해야 한다.
        </p>
        <CitationBlock source="rust-libp2p v0.57.1 — transports/tcp/src/lib.rs" citeKey={1} href="https://github.com/libp2p/rust-libp2p/blob/2fed78f/transports/tcp/src/lib.rs">
          소켓 기본값과 연결 시작 시점, 요청별 PortUse, 리스너 이벤트와 accept 오류 처리를 확인한다.
        </CitationBlock>
      </div>
    </section>
  );
}
