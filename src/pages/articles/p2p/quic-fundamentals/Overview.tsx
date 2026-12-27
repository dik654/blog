import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import QUICStackViz from "./viz/QUICStackViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        대화가 잠시 끊겨도 미리보기가 먼저 오는 이유
      </h2>
      <div className="not-prose my-8">
        <QUICStackViz />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          <strong>
            파일 한 조각을 기다리는 동안 미리보기를 먼저 받을 수 있을까? QUIC은 UDP 위에서 여러 데이터 흐름을 한 연결에 담고 도착 확인, 손실 복구, 혼잡 조절과 TLS 보호를 사용자 공간에서 함께 관리한다.
          </strong>{" "}
          UDP를 썼다고 저절로 빨라지는 것은 아니다. 처음 연결 조건을 맞추는 핸드셰이크부터 전송 상태까지 함께 설계한 점이 중요하다.
        </p>
        <p>
          모바일 앱이 카페 와이파이에서 api.example에 처음 연결한다고 하자. 이전 접속 정보가 없으므로 0-RTT는 쓰지 않는다. 앱은 양방향 스트림 0으로 대화 내용을, 스트림 4로 미리보기를 받는다. 스트림 0의 100~199번 바이트가 들어 있던 패킷 18이 사라진다. 필요한 바이트는 새 패킷 25로 다시 온다. 이어 휴대전화가 와이파이에서 LTE로 옮긴다. 이 한 연결을 따라가 보자.
        </p>
        <p>
          UDP는 IP와 포트를 기준으로 데이터그램을 전달하고 체크섬을 검사한다. 양쪽 QUIC 구현은 패킷 번호와 수신 확인(ACK)을 읽고 여전히 필요한 프레임 정보를 새 패킷에 넣는다. 네트워크의 혼잡을 고려한 전송 한도와 상대가 받을 수 있는 양도 관리한다. 같은 프레임의 바이트를 다시 보내더라도 패킷 번호는 새로 붙인다.
        </p>
        <p>
          QUIC은 <Link to="/cs/p2p/tls-fundamentals">TLS 1.3</Link>의 핸드셰이크와 인증된 암호화(AEAD), 키 유도 절차를 쓴다. 여기서는 TLS 메시지를 CRYPTO 프레임으로 나르는 방법과 단계별 패킷 번호, 스트림별 복구, 연결 ID와 경로 검증을 살핀다. HTTP/3이나 libp2p의 응용 프로토콜은 이 전송 계층 위에서 별도로 동작한다.
        </p>
      </div>
      <ContentBoundary article="quic-fundamentals" />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>패킷 18은 어떻게 전달될까?</h3>
        <p>
          보내는 쪽은 스트림 0에서 위치(offset)가 100~199인 바이트를 STREAM 프레임에 넣어 패킷 18에 싣는다. 패킷을 보호한 다음 UDP 데이터그램으로 보낸다. 받는 쪽은 도착한 패킷을 인증하고 복호화해 수신을 확인한 번호 범위를 기록한다. 각 프레임은 해당 스트림에서 제자리에 놓는다.
        </p>
        <p>
          패킷 18이 사라지면 보내는 쪽은 ACK와 타이머로 손실을 판단한다. 아직 필요한 STREAM 프레임의 내용을 새 패킷 25에 담아 보낸다. 원래 암호문과 패킷 번호를 그대로 다시 쓰지는 않는다.
        </p>
        <p>
          스트림 0의 빈 구간을 기다리는 동안에도 스트림 4에서 연속으로 도착한 바이트는 앱으로 넘길 수 있다. 다만 두 스트림은 혼잡 제어와 연결 전체의 흐름 제어 한도를 공유한다. 손실 뒤 혼잡 윈도가 줄면 전체 처리량도 줄 수 있다.
        </p>
        <div
          id="paper-rfc9000"
          className="scroll-mt-24 border-l border-primary/50 pl-4"
        >
          <p className="text-xs font-bold text-primary">명세 읽기 · RFC 9000</p>
          <p>
            RFC 9000은 QUIC 연결과 스트림, 패킷과 경로 이동 규칙을 정한다. 손실을 감지하고 혼잡을 조절하는 구체적인 기준은 RFC 9002에, TLS를 연결하고 패킷을 보호하는 절차는 RFC 9001에 있다.
          </p>
          <CitationBlock
            source="IETF RFC 9000 — QUIC: A UDP-Based Multiplexed and Secure Transport"
            citeKey={1}
            href="https://www.rfc-editor.org/rfc/rfc9000.html"
          >
            UDP 위에서 여러 스트림을 나르는 방법과 연결 ID, 패킷과 프레임, 전송 상태의 범위를 확인한다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
