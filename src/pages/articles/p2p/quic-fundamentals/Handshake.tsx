import { CitationBlock } from "@/components/ui/citation";
import HandshakeViz from "./viz/HandshakeViz";
import PacketNumberSpaceViz from "./viz/PacketNumberSpaceViz";

export default function Handshake() {
  return (
    <section id="handshake" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        처음 연결할 때 무엇을 함께 정할까?
      </h2>
      <div className="not-prose my-8">
        <HandshakeViz />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          앱은 Initial 패킷의 CRYPTO 프레임에 TLS ClientHello를 싣는다. ServerHello는 Initial 단계에서 오고 인증서와 Finished는 Handshake 단계에서 온다. QUIC은 TLS 레코드를 만들지 않는다. TLS가 만든 통신용 비밀값에서 패킷 보호 키와 초기화 벡터(IV), 헤더 보호 키를 얻는다.
        </p>
        <p>
          양쪽은 ClientHello와 EncryptedExtensions로 QUIC의 전송 설정을 교환한다. 스트림 수 제한과 유휴 시간 제한, 연결 ID 관련 설정이 TLS 핸드셰이크 기록에 함께 들어간다. 이 값들을 일찍 읽었더라도 핸드셰이크가 끝나야 인증한 것으로 볼 수 있다.
        </p>
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>패킷 번호를 세 묶음으로 나누는 이유</h3>
      </div>
      <PacketNumberSpaceViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          Initial, Handshake, Application Data는 번호를 따로 매긴다. 그래야 ACK를 해석할 때 패킷에 쓴 키와 수신 확인 범위가 섞이지 않는다. Initial의 2번과 Handshake의 2번은 별개다. 0-RTT와 1-RTT는 Application Data에서 번호를 함께 쓴다.
        </p>
        <h3>서버의 신원은 언제 확인될까?</h3>
        <p>
          Initial 키의 입력인 버전별 salt와 클라이언트가 고른 목적지 연결 ID는 공개된 값이다. 따라서 Initial 단계의 보호만으로 서버만 읽을 수 있다는 기밀성이나 서버 인증을 얻지는 못한다. 서버 인증서와 Finished를 검증하고 1-RTT 키를 얻어야 인증된 연결로 본다.
        </p>
        <h3>재연결과 주소 확인 전의 전송 한도</h3>
        <p>
          처음 연결하는 이 예와 달리 재연결할 때는 0-RTT를 쓸 수 있다. ClientHello는 Initial 패킷의 CRYPTO 프레임에, 미리 보내는 응용 데이터는 별도의 0-RTT 패킷에 담는다. 이때는 TLS의 사전 공유 키(PSK)를 이용한 재연결에서 같은 요청을 다시 받을 위험과 저장해 둔 전송 설정의 제약을 함께 고려한다.
        </p>
        <p>
          서버는 주소를 검증하기 전에는 해당 주소에서 받은 바이트 수의 세 배까지만 보낼 수 있다. 1,200바이트를 받았다면 상한은 3,600바이트다. Retry 토큰으로는 클라이언트가 그 주소에서 답을 받을 수 있는지만 확인한다. 신원 인증은 별도다.
        </p>
        <div
          id="paper-rfc9001"
          className="scroll-mt-24 border-l border-primary/50 pl-4"
        >
          <p className="text-xs font-bold text-primary">명세 읽기 · RFC 9001</p>
          <p>
            RFC 9001은 CRYPTO 프레임으로 TLS 메시지를 나르는 방법과 Initial, Handshake, 0-RTT, 1-RTT 단계의 패킷 보호를 정의한다. 이 문서가 인용한 TLS 1.3 규격은 RFC 8446이고 현재 규격은 RFC 9846이다. 어느 쪽에서도 QUIC 패킷 위에 TLS 레코드 형식을 그대로 얹지 않는다.
          </p>
          <CitationBlock
            source="IETF RFC 9001 — Using TLS to Secure QUIC"
            citeKey={2}
            href="https://www.rfc-editor.org/rfc/rfc9001.html"
          >
            TLS 통신용 비밀값에서 QUIC 패킷 키를 얻고 암호화 단계별로 CRYPTO 데이터를 처리하는 방식을 확인한다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
