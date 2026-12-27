import { CitationBlock } from "@/components/ui/citation";
import SecurityViz from "./viz/SecurityViz";

export default function Security() {
  return (
    <section id="security" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        인증 실패와 전송 오류를 구분하는 법
      </h2>
      <div className="not-prose my-8">
        <SecurityViz />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          TLS 1.3에서 상대를 인증하고 통신용 비밀값을 얻는다. QUIC은 이 값으로 패킷 내용과 헤더 일부를 보호한다. 헤더 보호는 패킷 번호와 특정 비트가 그대로 드러나지 않게 한다. 모든 통신 정보를 감춰 주지는 않는다.
        </p>
        <p>
          암호화된 STREAM 프레임의 내용을 읽을 수 없어도 UDP 데이터그램 길이와 전송 시각, IP 경로는 노출될 수 있다. Initial 키의 입력도 공개돼 있다. 패킷 보호만으로 모든 부가 정보가 숨겨지지는 않는다.
        </p>
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>검사 단계에 따라 실패 원인이 다르다</h3>
        <p>
          인증서나 Finished 검증에 실패하면 신원이나 핸드셰이크 기록에 대한 합의에 문제가 있다. AEAD 태그 검증 실패는 패킷 변경과 잘못된 키, 상태 불일치 등이 원인일 수 있다. 흐름 제어나 최종 크기, 프레임 인코딩 규칙을 어긴 경우는 전송 프로토콜 오류다.
        </p>
        <p>
          오류의 원인과 기록은 달라도 인증하지 못한 평문과 불완전한 프레임을 앱에 넘기지 않는 원칙은 같다. 오류 코드와 연결을 닫을 범위도 명확히 정해야 한다.
        </p>
        <h3>패킷 손실은 별도로 복구한다</h3>
        <p>
          RFC 9002의 ACK 지연과 패킷 임계값, 응답 확인용 시간 제한(PTO), 혼잡 윈도는 전송 안정성과 공정한 네트워크 사용을 위한 장치다. 암호화가 올바르게 동작해도 손실 복구는 따로 검증해야 한다. ACK의 무결성과 자원 사용 제한, 경로의 주소 검증도 각각 시험해야 한다.
        </p>
        <div
          id="paper-rfc9002"
          className="scroll-mt-24 border-l border-primary/50 pl-4"
        >
          <p className="text-xs font-bold text-primary">명세 읽기 · RFC 9002</p>
          <p>
            RFC 9002는 QUIC에서 손실을 감지하고 혼잡을 제어하는 기준 알고리즘을 정의한다. 특정 구현의 처리량이나 모든 네트워크에서 TCP보다 빠르다는 결론까지 제시하지는 않는다.
          </p>
          <CitationBlock
            source="IETF RFC 9002 — QUIC Loss Detection and Congestion Control"
            citeKey={3}
            href="https://www.rfc-editor.org/rfc/rfc9002.html"
          >
            ACK 처리와 손실 판단, 확인용 시간 제한과 혼잡 제어가 패킷 보호와 구분되는 전송 계층의 역할임을 확인한다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
