import Opening from "./dc-korea-project-status-2026/Opening";
import Cases from "./dc-korea-project-status-2026/Cases";
import Field from "./dc-korea-project-status-2026/Field";
import Limits from "./dc-korea-project-status-2026/Limits";

/**
 * 발표와 착공 사이: 2026년 말 한국 AI 데이터센터 사업 현황 사례 (hw-dc-build, 기준일 2026-12-25)
 *
 * 근거: 공개 보도자료·사업자 자료·보도를 2026-12-25에 직접 연 것만 쓴다(출처 주소는 등록 모듈 EVIDENCE). 사업자 주장은 "누가 주장"으로, 보도로만 확인한 값은 "보도 기준"으로 표시한다.
 * 공유 숫자: 새만금 MOU 2026-02 100MW → 투자협약 2026-12-18 165MW(1.65배) → 건축허가 2026-12-23, 착공 2027-03 예정, 건물 2.675조 + GPU 2.204조 = 4.879조, 입주 고객 포함 약 10조.
 *           동해 2.4GW(1.2GW 두 구간), 첫 건물 100MW(2028 2분기) = 100 ÷ 2,400 = 약 4.2%. 메가프로젝트 8.4GW = 5 + 2.4 + 1, 2035년 18.4GW = 15 + 2.4 + 1.
 *           투자액 ÷ MW: 포항 2조/40MW = 500억, 구미 4,273억/60MW = 약 71억, 새만금 건물 2.675조/165MW = 약 162억 (범위가 달라 서로 비교할 수 없다는 예).
 * 쇼츠: ./dc-korea-project-status-2026/viz/status.shorts.ts (dc-status 6장면). 감사: node scripts/audit-short-explainer.mjs --strict
 * 겹치는 글: dc-ai-build-korea-map(문 여섯과 상태 읽는 법), dc-grid-impact-assessment-korea(평가 서류), dc-colocation-due-diligence-ai(센터 고르기). 여기서는 사례만 다룬다.
 */
export default function DcKoreaProjectStatus2026Article() {
  return (
    <div className="space-y-16">
      <Opening />
      <Cases />
      <Field />
      <Limits />
    </div>
  );
}
