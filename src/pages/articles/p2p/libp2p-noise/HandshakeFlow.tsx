import { CitationBlock } from "@/components/ui/citation";
import XxDhViz from "./viz/XxDhViz";

export default function HandshakeFlow() {
  return (
    <section id="handshake-flow" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">XX에서 메시지 세 개로 양쪽 신원을 확인하는 순서</h2>
      <XxDhViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          첫 메시지 <code>→ e</code>에는 요청자인 앨리스의 임시 공개 키만 들어 있다. 이때는 아직 상대를 인증하지 않았다. 두 번째 메시지 <code>← e, ee, s, es</code>에서 응답자인 밥은 자신의 임시 공개 키를 보낸다. 양쪽 임시 키로 얻은 DH 결과를 반영한 뒤 고정 공개 키와 신원 정보를 보호해 보낸다. 앨리스는 이 정보를 받아 밥의 서명을 확인할 수 있다.
        </p>
        <p>
          세 번째 메시지 <code>→ s, se</code>에서는 앨리스의 고정 공개 키와 신원 정보를 보호해 보낸다. 양쪽이 모든 토큰과 메시지 내용을 처리하면 핸드셰이크 기록의 해시가 정해진다. 이어서 Split이 누적 키(chaining key)에서 두 방향의 전송 상태(CipherState)를 만든다.
        </p>
        <p>
          명세에 따르면 두 번째 메시지의 내용은 순방향 비밀성을 갖더라도, 보내는 밥이 앨리스를 인증하기 전이다. 이 단계에 민감한 애플리케이션 데이터를 미리 싣지 않는다.
        </p>
        <h3>메시지에 적힌 기호를 읽는 법</h3>
        <ul>
          <li><code>e</code>는 임시 공개 키, <code>s</code>는 고정 공개 키를 보낸다는 뜻이다.</li>
          <li><code>ee</code>, <code>es</code>, <code>se</code>는 DH에 어느 개인 키와 공개 키를 짝지어 쓸지 가리킨다.</li>
          <li>핸드셰이크 상태에 DH 결과를 순서대로 반영한다. 메시지 순서나 토큰이 달라지면 같은 키를 얻을 수 없다.</li>
        </ul>
        <div id="paper-noise-framework" className="scroll-mt-24 border-l border-primary/50 pl-4">
          <p className="text-xs font-bold text-primary">원 명세 읽기 · Noise Protocol Framework</p>
          <p>
            Noise Framework는 토큰을 읽는 방법과 SymmetricState, HandshakeState를 처리하는 규칙을 정한다. 여기에 noise-libp2p가 신원 정보를 담는 방법과 프로토콜 ID를 추가한다.
          </p>
          <CitationBlock source="Trevor Perrin — The Noise Protocol Framework, Revision 34" citeKey={2} href="https://noiseprotocol.org/noise.html">
            XX의 토큰 순서대로 DH 결과를 핸드셰이크 상태에 반영하고 전송용 CipherState로 넘어가는 공통 규칙을 확인한다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
