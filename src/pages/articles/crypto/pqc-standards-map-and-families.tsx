import Opening from "./pqc-standards-map-and-families/Opening";
import Standards from "./pqc-standards-map-and-families/Standards";
import Sizes from "./pqc-standards-map-and-families/Sizes";
import Closing from "./pqc-standards-map-and-families/Closing";

/**
 * 양자내성암호 지도: 표준, 계열, 크기 (crypto / post-quantum, ML-KEM·양자내성 서명 글 뒤)
 *
 * 쇼츠형 설명(ShortExplainer)을 먼저 보이고, 문단은 이유와 함정만 쓴다. 계산은 CalculationWalkthrough로 푼다.
 * 장면 데이터: ./pqc-standards-map-and-families/viz/{sizes,asymptotic}.shorts.ts
 *   (spec id pqc-size-map, pqc-asymptotic-reading, 감사: node scripts/audit-short-explainer.mjs)
 * 선행: crypto/quantum-computing-and-cryptographic-risk, ml-kem-and-noisy-equations, post-quantum-signatures. 같은 묶음의 hybrid-key-exchange-tls-ssh·pq-certificates-and-signature-size·qkd-distance-nodes-and-device-attacks 링크는 함께 병합해야 끊기지 않는다.
 * 기준일 2026-12-24. 근거(모두 이 날 직접 열어 확인): NIST 사업 페이지(갱신 2026-12-14 표기), IR 8547 최종본 PDF 본문, 추가 서명 3라운드 페이지,
 *   SP 800-230 초안 공지, SP 800-227, NIST pqc-forum의 FN-DSA 새 계획(2026-09-28), RFC 9881·9909·9935·10024, Falcon·HQC·SQIsign·UOV 공식 사이트,
 *   기계 검증 저장소의 Module-LWE 정리문, 미국 세 기관 공동 성명(2026-12-02) PDF.
 * 공유 숫자(표준 문서·공식 사이트의 값, 단위 바이트. Ed25519만 잘 알려진 값):
 *   - 서명 공개키/서명: Ed25519 32/64, ML-DSA-44 1,312/2,420, ML-DSA-65 1,952/3,309, FN-DSA-512 897/666, SLH-DSA-128s 32/7,856, 128f 32/17,088, SQIsign 83/200.
 *   - 한 쌍 합: 96, 3,732(38.9배), 1,563(16.3배), 7,888(82.2배), 283(2.9배), ML-DSA-65 5,261(54.8배).
 *   - KEM 합: ML-KEM-768 1,184+1,088 = 2,272, HQC-1 2,241+4,433 = 6,674, HQC-3 4,514+8,978 = 13,492(5.9배), HQC-5 7,237+14,421 = 21,658.
 *   - 격자 정리: 3⁸ = 6,561, (log₂ 256)² = 64, 곱 419,904, ÷192 = 2,187. q 하한 11×3×1×256 = 8,448 > 3,329. 예외 비율 2^(−256/720) ≈ 0.78, 1%이려면 n ≥ 약 4,784(→8,192).
 */
export default function PqcStandardsMapAndFamiliesArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Standards />
      <Sizes />
      <Closing />
    </div>
  );
}
