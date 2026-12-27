import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { CitationBlock } from "@/components/ui/citation";
import { codeRefs } from "./codeRefs";
import DialRaceViz from "./viz/DialRaceViz";

export default function TransportTrait({ onCodeRef }: { title?: string; onCodeRef?: (key: string, ref: CodeRef) => void }) {
  return (
    <section id="transport-trait" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">주소를 받아 실제 연결을 시작하는 시점</h2>
      <DialRaceViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          TCP용 Transport는 밥의 주소인 multiaddr를 받아 나중에 <code>TcpStream</code>을 돌려줄 연결 작업(future)을 만든다. <code>listen_on</code>은 들어오는 연결을 기다릴 리스너를 등록한다. <code>poll</code>은 새 수신 주소나 들어온 연결을 <code>TransportEvent</code>로 알린다. 이 단계에서는 핑의 논스 7이 무엇을 뜻하는지 모른다.
        </p>
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          <code>dial</code>을 부르면 언제 연결이 시작될까? v0.57.1의 Transport 규칙에 따르면 반환받은 작업에 처음 <code>poll</code>을 호출할 때다. 호출자는 밥의 여러 주소에서 만든 작업 가운데 일부를 동시에 진행하고 인증까지 마친 첫 유효한 결과를 고를 수 있다.
        </p>
        <p>
          작업만 만들고 poll하지 않으면 네트워크 입출력이 진행되지 않는다. 선택하지 않은 작업을 취소하면 소켓과 타이머도 정리해야 한다. <code>Transport</code>가 내놓는 값의 형식은 구현마다 다르다. TCP는 기본 바이트 스트림을 내놓고, Noise와 Yamux를 조합해 Swarm에 넘기는 boxed transport는 <code>(PeerId, StreamMuxerBox)</code>를 내놓는다.
        </p>
      </div>
      {onCodeRef && (
        <div className="not-prose my-5 flex flex-wrap items-center gap-3">
          <CodeViewButton onClick={() => onCodeRef("transport-trait", codeRefs["transport-trait"])} />
          <span className="text-xs text-muted-foreground">연관 타입과 dial, listen_on, poll의 선언을 확인한다.</span>
        </div>
      )}
      <div id="paper-rust-libp2p-transport" className="prose prose-neutral max-w-none scroll-mt-24 border-l border-primary/50 pl-4 dark:prose-invert">
        <p className="text-xs font-bold text-primary">API 정본 · rust-libp2p v0.57.1 Transport</p>
        <p>
          v0.57.1의 트레이트는 <code>Dial</code>, <code>ListenerUpgrade</code>, <code>Output</code>, <code>Error</code>와 필수 메서드 네 개를 정한다. 실제 실행 파일을 만들 때 쓴 Cargo.lock과 이 글이 참조한 버전이 다르면 세부 항목은 실제 버전에서 다시 확인해야 한다.
        </p>
        <CitationBlock source="rust-libp2p v0.57.1 — core/src/transport.rs" citeKey={2} href="https://github.com/libp2p/rust-libp2p/blob/v0.57.1/core/src/transport.rs">
          dial이 반환한 작업이 첫 poll 전에는 시작하지 않아야 한다는 규칙도 확인한다.
        </CitationBlock>
      </div>
    </section>
  );
}
