import Opening from "./dc-korea-siting-permits-opposition/Opening";
import Mechanism from "./dc-korea-siting-permits-opposition/Mechanism";
import Field from "./dc-korea-siting-permits-opposition/Field";
import Limits from "./dc-korea-siting-permits-opposition/Limits";

/**
 * 왜 동네에서 막히나: 인허가, 전자파 논쟁, 지방 분산 (hw-dc-build)
 *
 * 기준일 2026-12-25. 열어 본 원문: 건축법 제11조·제18조·제21조, 전기사업법·시행령 일부는 이 글에서 쓰지 않음.
 * 사례 날짜는 2024년 9월 세계일보, 2024년 10월 파이낸셜뉴스·경기일보, 2026년 10월 주간경향 기사를 직접 열어 맞췄다.
 * 앞선 조사에서 한 해 어긋나 있던 김포·고양 연도는 2024년 기사 원문으로 확정(착공신고 2024-05·06, 반려 2024-07·08, 심판 인용 2024-10).
 * 쇼츠: ./dc-korea-siting-permits-opposition/viz/siting.shorts.ts (dc-permit 7장면, dc-emf 6장면). 감사: node scripts/audit-short-explainer.mjs --strict
 * 공유 숫자: 인체보호기준 833mG(=83.3μT, 1μT=10mG, 보도 기준) · 사업자 시뮬레이션 인입로 13.82mG·부지 주변 5.90mG(2024-09 보도) ·
 *   13.82÷833=1.7%, 5.90÷833=0.7% · (가정) 주민 잣대 3mG → 13.82÷3=4.6배 · 독산동 수전 4.98MW → 10MW의 49.8%,
 *   (가정) PUE 1.4·랙 10kW → IT 3.56MW·약 356랙 · 산업부 2023-03 문서 신청 601곳 중 40곳(6.7%), 131곳 중 64곳(48.9%), 수도권 신청 몫 601÷732=82.1%.
 */
export default function DcKoreaSitingPermitsOppositionArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
