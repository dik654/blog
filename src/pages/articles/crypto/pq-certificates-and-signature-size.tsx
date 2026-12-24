import Opening from "./pq-certificates-and-signature-size/Opening";
import Bytes from "./pq-certificates-and-signature-size/Bytes";
import Options from "./pq-certificates-and-signature-size/Options";
import Limits from "./pq-certificates-and-signature-size/Limits";

/**
 * 인증서와 서명 크기: 인증 쪽 전환이 느린 이유 (crypto 카테고리, post-quantum, 조사 노트 C9)
 *
 * 쇼츠형 설명(ShortExplainer) 하나: viz/bytes.shorts.ts(spec id pq-handshake-byte-stack). 감사: node scripts/audit-short-explainer.mjs.
 * 선행: C8 hybrid-key-exchange-tls-ssh(같은 묶음, 앞서 병합), C4 pqc-standards-map-and-families(다른 담당, 병합 전이라 '대기'),
 *   기존 crypto/post-quantum-signatures(ML-DSA 크기), p2p/tls-fundamentals. assumedKnowledge는 기존 개념 id와 C8의 개념 id만 쓴다.
 * 근거(2026-12-24에 직접 열어 확인): RFC 9881 표 2, MTC 초안 09(앞부분), RFC 10073·9935(번호·상태), draft-ietf-tls-mldsa-06(상태), RFC 9000 8.1절, RFC 6928 식, OpenSSH pq.html, IR 8547 PDF.
 * 공유 숫자(구성은 설명용 가정, 크기는 표준 문서 값):
 *   - 서명 5개(사슬 둘 + 로그 증거 둘 + 핸드셰이크 하나), 공개키 2개(리프·중간).
 *   - Ed25519 원시 크기 5 × 64 + 2 × 32 = 384. ML-DSA-44 5 × 2,420 + 2 × 1,312 = 12,100 + 2,624 = 14,724(38.3배). ML-DSA-65 5 × 3,309 + 2 × 1,952 = 16,545 + 3,904 = 20,449.
 *   - TCP 초기 창 10 × 1,460 = 14,600 → 124바이트 초과. QUIC 3 × 1,200 = 3,600 → 11,124 초과. SLH-DSA-128s 서명 5 × 7,856 = 39,280.
 *   - 포함 증명: 2^20개 나무, 해시 32바이트 → 20 × 32 = 640. 잎 8개 예는 해시 3개. 초안 서론의 7,260(= 3 × 2,420), 9,927(= 3 × 3,309). 남는 것(가정) 2,420 + 1,312 + 640 = 4,372.
 * 열지 못한 것(본문 "확인하지 못한 것"에 적음): 사업자 측정(중앙값·느려짐), 루트 프로그램 일정, MTC 초안 6.5절 크기 추정, 추가 서명 후보 크기, RFC 10073 부록, DNSSEC·JWT 상한.
 */
export default function PqCertificatesAndSignatureSizeArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Bytes />
      <Options />
      <Limits />
    </div>
  );
}
