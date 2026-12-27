import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import TLSOverviewViz from "./viz/TLSOverviewViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        브라우저는 서버를 확인한 뒤 로그인 요청을 보낸다
      </h2>
      <div className="not-prose my-8">
        <TLSOverviewViz />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          <strong>
            TLS 1.3은 브라우저가 의도한 서버에 연결했는지 확인하고, 양쪽이 합의한 키로 통신 내용을 보호한다.
          </strong>{" "}
          둘만 내용을 읽을 수 있고, 전송 중에 내용이 바뀌었는지도 확인할 수 있다.
        </p>
        <p>
          카페 Wi‑Fi에서 브라우저로 <code>https://api.example/login</code>을 연다고 하자. 이전 접속 정보가 없는 새 연결이다. 브라우저가 X25519 공개값과 <code>TLS_AES_128_GCM_SHA256</code>을 제안하면 서버는 그 조합을 고른다. 재시도 없이 연결하고 사전 공유 키(PSK)와 0‑RTT는 쓰지 않는다. 각 단계의 역할을 설명하려고 만든 예시로, 실제 패킷을 캡처한 값은 아니다.
        </p>
        <p>
          브라우저와 서버는 공개값을 주고받아 같은 비밀값을 계산한다. 브라우저는 인증서에 적힌 이름이 <code>api.example</code>과 일치하는지, 지금까지 주고받은 메시지가 그대로인지 확인한다. 이 과정을 <strong>핸드셰이크</strong>라 한다. 이제 브라우저가 보낼 HTTP 요청은 <strong>레코드 프로토콜</strong>이 합의한 키로 보호한다.
        </p>
      </div>
      <ContentBoundary article="tls-fundamentals" />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>네트워크에서는 어디까지 보일까?</h3>
        <p>
          이 예시에서는 ClientHello와 ServerHello에 담긴 협상 정보와 X25519 공개값이 보인다. 이어지는 EncryptedExtensions, Certificate, CertificateVerify, Finished는 핸드셰이크 키로 보호한다. 브라우저는 인증서 경로와 서비스 이름, 서명, Finished를 모두 확인해야 자신이 요청한 서버와 연결했다고 판단할 수 있다.
        </p>
        <p>
          이 전체 흐름에서 한 질문이 다음 질문을 낳습니다. 공개값만으로 같은
          비밀을 만들 수 있다면 중간자를 어떻게 막을까요? 인증서가 맞더라도 협상
          중 한 바이트가 바뀌지 않았다는 것은 어떻게 알까요? 하나의 비밀을
          양방향 모든 용도에 그대로 쓰지 않으려면 어떻게 나눌까요? 마지막으로
          같은 키로 여러 레코드를 보낼 때 nonce를 어떻게 겹치지 않게 할까요? 뒤
          절들은 이 네 질문을 같은 <code>api.example</code> 연결로 답합니다.
        </p>
        <p>
          여기서는 메시지를 정해진 순서와 길이에 맞춰 바이트로 옮긴다고 가정한다. X25519의 수학은{" "}
          <Link to="/cs/crypto/diffie-hellman">Diffie–Hellman 정본</Link>에서 다룬다. 다음 글에서 다룰{" "}
          <Link to="/cs/p2p/quic-fundamentals">QUIC</Link>은 이 핸드셰이크를 UDP 위의 패킷 전송과 손실 복구에 결합한다.
        </p>
        <div
          id="paper-rfc9846"
          className="scroll-mt-24 border-l border-primary/50 pl-4"
        >
          <p className="text-xs font-bold text-primary">명세 읽기 · RFC 9846</p>
          <p>
            2026년 7월에 나온 RFC 9846은 RFC 8446을 대체한 TLS 1.3 규격이다. 핸드셰이크와 레코드 보호, 키 스케줄, 0‑RTT의 동작 조건을 정의한다. 이 글의 메시지 순서와 보안 설명은 규격이 정한 상태 변화를 전제로 한다. 실제 지연 시간이나 특정 라이브러리의 API까지 보장하지는 않는다.
          </p>
          <CitationBlock
            source="IETF RFC 9846 — The Transport Layer Security (TLS) Protocol Version 1.3"
            citeKey={1}
            href="https://www.rfc-editor.org/rfc/rfc9846.html"
          >
            기본 핸드셰이크와 재시도·PSK를 쓰는 경우를 비교한다. AEAD 레코드 구조와 HKDF 키 스케줄, KeyUpdate로 보호할 수 있는 범위도 확인한다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
