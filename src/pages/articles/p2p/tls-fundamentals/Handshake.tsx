import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import TLSHandshakeViz from "./viz/TLSHandshakeViz";
import TLSMitmViz from "./viz/TLSMitmViz";

export default function Handshake() {
  return (
    <section id="handshake" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        핸드셰이크에서 서버와 협상 기록, 공유 비밀값을 확인한다
      </h2>
      <div className="not-prose my-8">
        <TLSHandshakeViz />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          브라우저가 보내는 ClientHello에는 TLS 1.3, AES‑128‑GCM/SHA‑256, X25519 공개값과 허용할 서명 알고리즘이 들어간다. 서버는 ServerHello로 선택한 버전과 암호 조합, 자신의 X25519 공개값을 보낸다. 이제 양쪽은 같은 공유 비밀값(shared secret)을 계산한다.
        </p>
      </div>
      <div className="not-prose my-8">
        <TLSMitmViz />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          하지만 이것만으로 상대가 진짜
          <code>api.example</code>인지는 알 수 없습니다. 중간자가 양쪽과 별도의
          비밀을 만들 수 있기 때문입니다.{" "}
          <Link to="/cs/crypto/diffie-hellman#security">
            인증 없는 DH의 중간자 경계
          </Link>
          가 TLS에서 certificate와 CertificateVerify가 필요한 이유입니다.
        </p>
        <p>
          이 예시는 인증서를 쓰는 전체 핸드셰이크에서 X25519를 선택한 경우다. TLS 1.3에서는 클라이언트가 <code>key_share</code> 목록을 비워 보내고 서버가 그룹을 먼저 고르게 할 수도 있다. 다시 연결할 때는 PSK만 쓰는 <code>psk_ke</code>와 비대칭 키 교환을 함께 쓰는 <code>psk_dhe_ke</code>가 있다.
        </p>
      </div>
      <ExplainedFormula
        question="서버 서명은 이번 연결에서 어떤 메시지까지 확인해 줄까?"
        idea={
          <>
            순서대로 직렬화한 핸드셰이크 메시지의 바이트를 모아 해시를 계산한다. 이 값을 기록 해시(transcript hash)라 한다. 서버는 전용 문맥 문자열과 이 해시를 포함한 값에 서명한다. 메시지 내용이 달라지면 해시도 달라져 원래 서명으로는 확인할 수 없다.
          </>
        }
        formula={String.raw`\begin{aligned}
T_{cert} &= \operatorname{Hash}(M_1\,\|\cdots\|\,M_{cert}),\\
S &= 0x20^{64}\,\|\,\text{context}\,\|\,0x00\,\|\,T_{cert},\\
\sigma &= \operatorname{Sign}_{sk_{cert}}(S),\qquad
\operatorname{Verify}_{pk_{cert}}(\sigma,S)=\mathrm{true}.
\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}
T_{cert}=\operatorname{Hash}\\
(M_1\|\cdots\|M_{cert}),\\
S = 0x20^{64}\,\|\,\text{context}\\
  \qquad\|\,0x00\,\|\,T_{cert},\\
\sigma =\operatorname{Sign}_{sk_{cert}}(S),\\
\operatorname{Verify}_{pk_{cert}}(\sigma,S)=\mathrm{true}.
\end{gathered}`}
        annotatedFormula={String.raw`\begin{aligned}
T_{cert} &= \operatorname{Hash}(\underbrace{M_1\,\|\cdots\|\,M_{cert}}_{\text{ClientHello부터 Certificate까지}}),\\
S &= \underbrace{0x20^{64}}_{\text{공백 64바이트}}\,\|\,
\underbrace{\text{context}}_{\text{서버 CertificateVerify 전용 문자열}}\\
&\quad\|\,
\underbrace{0x00}_{\text{구분자}}\,\|\,\underbrace{T_{cert}}_{\text{이번 협상}},\\
\underbrace{\operatorname{Verify}_{pk_{cert}}(\sigma,S)}_{\text{인증서 공개키로 검사}}&=\mathrm{true}.
\end{aligned}`}
        operations={[
          {
            expression: String.raw`\operatorname{Hash}(M_1\,\|\cdots\|\,M_{cert})`,
            annotation: [
              "직렬화된 메시지를 실제 순서대로 누적",
              "ClientHello부터 서버 Certificate까지 포함",
              "협상 한 바이트가 달라도 다른 값",
            ],
          },
          {
            expression: String.raw`0x20^{64}\,\|\,\text{context}\,\|\,0x00\,\|\,T_{cert}`,
            annotation: [
              "공백 64바이트와 0 구분자를 정확히 포함",
              "서버 문맥은 “TLS 1.3, server CertificateVerify”",
              "다른 프로토콜 서명과 혼동을 막음",
            ],
          },
          {
            expression: String.raw`\operatorname{Verify}_{pk_{cert}}(\sigma,S)`,
            annotation: [
              "브라우저가 인증서 공개키로 같은 S를 검증",
              "참이면 해당 개인키 소유와 transcript 결속",
              "서비스 이름 일치는 별도 검사",
            ],
          },
        ]}
        terms={[
          {
            symbol: "M_i",
            name: "handshake message bytes",
            description:
              "ClientHello부터 지금까지 전송한 메시지 중 i번째를 바이트로 나타낸 값이다.",
          },
          {
            symbol: "T_cert",
            name: "transcript hash",
            description: "메시지 내용과 순서를 반영한 누적 해시다.",
          },
          {
            symbol: "sk_cert, pk_cert",
            name: "certificate key pair",
            description:
              "서버가 소유를 증명할 개인 키와 인증서에 담긴 공개 키다.",
          },
          {
            symbol: "context",
            name: "TLS 1.3 signature context",
            description:
              "서명을 쓰는 곳을 구분하는 문자열이다. 서버는 정확히 “TLS 1.3, server CertificateVerify”를 쓴다.",
          },
        ]}
        assumptions={[
          "클라이언트는 별도 정책에 따라 인증서 경로와 유효 기간, 접속할 서버 이름을 확인한다.",
          "Hash의 collision resistance와 signature의 unforgeability, 정확한 transcript 직렬화가 필요합니다.",
          "이 식은 인증서로 서버를 확인할 때 쓴다. PSK만 쓰면 이 인증서 서명 단계가 없다.",
        ]}
        interpretation="api.example 연결에서 공개값이나 암호 조합의 한 바이트가 바뀌면 T_cert와 S가 달라져 서명 검증에 실패한다. 서명이 맞더라도 브라우저는 URL에서 얻은 DNS-ID인 api.example을 인증서의 subjectAltName과 따로 대조해야 한다."
      />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>브라우저는 확인할 서비스 이름을 URL에서 정한다</h3>
        <p>
          브라우저는 서버가 인증서를 보내기 전에 사용자가 연 URL에서 기준이 될 이름 <code>api.example</code>을 정한다. 이를 인증서의 subjectAltName에 담긴 DNS-ID와 비교한다. Common Name은 서비스 식별에 쓰지 않는다. 이름이 다르면 개인 키로 만든 서명이 맞아도 의도한 서버라고 확인할 수 없다.
        </p>
        <div
          id="paper-rfc9525"
          className="scroll-mt-24 border-l border-primary/50 pl-4"
        >
          <p className="text-xs font-bold text-primary">명세 읽기 · RFC 9525</p>
          <CitationBlock
            source="IETF RFC 9525 — Service Identity in TLS"
            citeKey={2}
            href="https://www.rfc-editor.org/rfc/rfc9525.html"
          >
            클라이언트가 서버가 제시한 값과 무관하게 참조 식별자를 만들고 인증서의 식별자와 맞추는 절차를 확인한다. 서비스 이름을 확인할 때는 Common Name을 제외한다.
          </CitationBlock>
        </div>
        <h3>Finished로 양쪽의 협상 결과를 맞춰 본다</h3>
        <p>
          CertificateVerify는 서버의 신원과 협상 기록을 연결한다. Finished는 핸드셰이크용 비밀값에서 얻은 finished key로 협상 기록의 메시지 인증 코드(MAC)를 계산한다. 양쪽의 메시지 순서나 키 계산 결과가 다르면 검증에 실패한다.
        </p>
        <p>
          브라우저가 서버의 Finished를 확인하고 자신의 Finished를 보내면 이 예시의 핸드셰이크가 끝난다. 이후에는 애플리케이션 데이터를 보호하는 비밀값을 방향별로 나누어 쓴다.
        </p>
        <h3>0‑RTT는 latency와 replay risk를 교환합니다</h3>
        <p>
          이것은 현재의 새 연결 사례가 아니라 다음 연결의 변형입니다. Resumption
          ticket의 PSK로 early traffic key를 만들면 ClientHello와 함께 early
          data를 보낼 수 있습니다.
        </p>
        <p>
          하지만 공격자가 같은 암호문을 다시 전달할 수
          있으므로 “GET이면 항상 안전”처럼 메서드 이름만 보고 결정할 수
          없습니다. 결제·할당량·로그처럼 다시 실행될 때 생기는 효과를 확인하고,
          replay cache와 application idempotency key를 두거나 0‑RTT를 거부해야
          합니다.
        </p>
      </div>
    </section>
  );
}
