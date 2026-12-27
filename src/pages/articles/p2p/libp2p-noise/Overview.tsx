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
      <h2 className="mb-6 text-2xl font-bold">TCP로 연결한 상대가 밥인지 어떻게 확인할까?</h2>
      <ConnectionTraceViz kind="noise" />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          앨리스(Alice)가 밥(Bob)의 주소 <code>/ip4/203.0.113.7/tcp/4001</code>로 TCP 연결을 열었다. 아직 통신 상대가 밥이라고 확신할 수는 없다. libp2p의 Noise는 바이트 스트림을 보호하고 핸드셰이크에서 받은 Noise 고정 키가 어느 PeerId에 속하는지 서명으로 확인한다.
        </p>
        <p>
          Noise XX는 임시 키와 고정 키로 디피·헬먼(DH) 키 교환을 거쳐 세션 키를 만든다. 별도의 libp2p 신원 키는 Noise 고정 공개 키에 서명한다. Noise 고정 키가 통신에 쓸 키를 합의하는 동안 신원 키는 오래 유지할 PeerId를 뒷받침한다. 두 키의 관계를 증명하는 것이 이 서명이다.
        </p>
        <p>
          rust-libp2p v0.57.1에서 Noise는 서명을 확인해 실제 상대의 PeerId와 보호된 입출력 통로를 돌려준다. 이 값이 요청했던 밥의 ID와 같은지는 상위의 Swarm과 연결 시도를 관리하는 쪽이 확인한다. 어느 단계에서 거절했는지 알려면 이 두 검사를 구별해야 한다.
        </p>
        <p>
          <Link to="/cs/p2p/tls-fundamentals">TLS 1.3</Link>도 상대를 인증하고 채널을 보호한다. 그 글에서 인증서와 협상 기록, 키 스케줄을 다뤘다. 여기서는 libp2p가 선택한 XX/25519/ChaChaPoly/SHA256 조합과 신원을 연결하는 메시지를 살펴본다. 전체 연결에서 이 결과를 어디에 쓰는지는 <Link to="/cs/p2p/libp2p">libp2p 연결 과정</Link>에서 확인할 수 있다.
        </p>
      </div>
      <ContentBoundary article="libp2p-noise" />
      {onCodeRef && (
        <div className="not-prose my-5 flex flex-wrap items-center gap-3">
          <CodeViewButton onClick={() => onCodeRef("noise-config", codeRefs["noise-config"])} />
          <span className="text-xs text-muted-foreground">통신 규칙을 설정하고 신원 확인에 쓸 키를 준비하는 부분이다.</span>
          <CodeViewButton onClick={() => onCodeRef("noise-handshake", codeRefs["noise-handshake"])} />
          <span className="text-xs text-muted-foreground">핸드셰이크 작업에서 검증 결과를 넘기는 과정을 따라간다.</span>
        </div>
      )}
      <div id="paper-libp2p-noise-spec" className="prose prose-neutral max-w-none scroll-mt-24 border-l border-primary/50 pl-4 dark:prose-invert">
        <p className="text-xs font-bold text-primary">명세 읽기 · noise-libp2p</p>
        <p>
          공식 명세는 프로토콜 ID인 <code>/noise</code>와 XX 메시지 순서, 정해진 암호 조합과 신원 정보를 정의한다. 프레임 길이를 2바이트 빅엔디언으로 적고 검증 실패 시 연결을 끝내는 규칙도 정한다. 다른 Noise 패턴에 그대로 적용할 수는 없다. 인증 기관(CA)을 쓰는 웹 공개 키 기반 구조(PKI)의 정책은 별개다.
        </p>
        <CitationBlock source="libp2p Specifications — noise-libp2p Secure Channel Handshake" citeKey={1} href="https://github.com/libp2p/specs/blob/c750236de43cd8b246a824b377dfdb26bae686db/noise/README.md">
          Noise 고정 키를 libp2p 신원 키로 인증하는 메시지 내용과 XX의 전송 규칙을 확인한다.
        </CitationBlock>
      </div>
    </section>
  );
}
