import Opening from "./pqc-migration-timelines-and-inventory/Opening";
import Budget from "./pqc-migration-timelines-and-inventory/Budget";
import Inventory from "./pqc-migration-timelines-and-inventory/Inventory";
import Limits from "./pqc-migration-timelines-and-inventory/Limits";

/**
 * 전환 일정과 암호 목록 조사 (crypto 카테고리, post-quantum, 조사 노트 C10)
 *
 * 쇼츠형 설명(ShortExplainer) 둘: viz/migration.shorts.ts(spec id migration-x-plus-y, crypto-inventory-layers). 감사: node scripts/audit-short-explainer.mjs.
 * 선행: C9 pq-certificates-and-signature-size, C8 hybrid-key-exchange-tls-ssh(같은 묶음, 앞서 병합), C4 pqc-standards-map-and-families(다른 담당, 병합 전이라 '대기'; 본문 링크 없음),
 *   기존 crypto/quantum-computing-and-cryptographic-risk(10절). assumedKnowledge는 기존 개념 id와 C8·C9의 개념 id만 쓴다.
 * 근거(2026-12-24에 직접 열어 확인): OMB M-26-15 PDF 본문, NIST IR 8547 PDF 본문, NCSC 시간표 페이지. 노트의 "키 2030-12-31·서명 2031-12-31"과 "CBOM 270일"은
 *   메모 본문에서 확인되지 않아 쓰지 않았다(메모는 국면 3 키 설정 2028~2030, 국면 4 서명 2031, 계획 제출 120일, CBOM은 기한 없이 언급).
 * 공유 숫자(모두 설명용 가정, 실제 예측 아님):
 *   - X = 10년, Y = 6년(조사 2 + 시범 2 + 전환 2), Z = 15년 → 16 > 15, 1년 늦음. Y를 4년으로 줄이면 14. Z를 12년으로 두면 14 − 12 = 2년 늦음.
 *   - 펌웨어 검증 키: Y 2년(설계에서 출하), X 15년(기기 수명), Z 15년 → 17 > 15, 2년 늦음.
 *   - 칸 크기 128바이트(서명)·64바이트(공개키): 2,420 − 128 = 2,292 초과, 1,312 − 64 = 1,248 초과, 2,420 ÷ 128 ≈ 18.9배.
 * 열지 못한 것(본문 "확인하지 못한 것"에 적음): CNSA 2.0, 행정명령 원문, 한국·유럽연합 일정, 민간 강제 경로.
 */
export default function PqcMigrationTimelinesAndInventoryArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Budget />
      <Inventory />
      <Limits />
    </div>
  );
}
