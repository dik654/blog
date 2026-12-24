import Opening from "./hybrid-key-exchange-tls-ssh/Opening";
import Wire from "./hybrid-key-exchange-tls-ssh/Wire";
import Field from "./hybrid-key-exchange-tls-ssh/Field";
import Limits from "./hybrid-key-exchange-tls-ssh/Limits";

/**
 * 하이브리드 키 교환: TLS와 SSH에서 실제로 오가는 바이트 (crypto 카테고리, post-quantum, 조사 노트 C8)
 *
 * 쇼츠형 설명(ShortExplainer) 둘: viz/hybrid.shorts.ts(spec id hybrid-kex-two-secrets, hybrid-first-packet). 감사: node scripts/audit-short-explainer.mjs.
 * 선행: C4 pqc-standards-map-and-families(다른 담당이 쓰는 글, 병합 전이라 '대기'; 본문은 링크만, assumedKnowledge는 기존 개념 id만),
 *   기존 crypto/ml-kem-and-noisy-equations(ML-KEM 크기 1,184·1,088), p2p/tls-fundamentals(핸드셰이크·키 유도), crypto/diffie-hellman.
 * 근거(2026-12-24에 직접 열어 확인): RFC 10024, RFC 9954, RFC 10042, OpenSSH pq.html, NIST IR 8547 PDF 본문.
 * 공유 숫자:
 *   - X25519MLKEM768(0x11EC): 클라이언트 1,184 + 32 = 1,216, 서버 1,088 + 32 = 1,120, 비밀 32 + 32 = 64(ML-KEM이 앞). 합 2,336, X25519만 64 → 36.5배.
 *   - SecP256r1MLKEM768(0x11EB) 1,249 = 65 + 1,184 / 1,153 = 1,088 + 65. SecP384r1MLKEM1024(0x11ED) 1,665 / 1,665. 둘 다 타원곡선 비밀이 앞.
 *   - 첫 메시지(설명용 가정): 나머지 250바이트 + 키 값. X25519만 282, 하이브리드 1,466, 둘을 함께 제안 1,498. MSS 1,460(MTU 1,500 − 40, 옵션 없는 IPv4 가정) → 6바이트 초과.
 * 열지 못한 것(본문 "확인하지 못한 것"에 적음): 사업자 집계 비율, 브라우저·라이브러리 기본값 날짜, IPsec RFC, 순수 ML-KEM 그룹 문서, OpenSSL 옵션, RFC 8446 재요청 규칙.
 */
export default function HybridKeyExchangeTlsSshArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Wire />
      <Field />
      <Limits />
    </div>
  );
}
