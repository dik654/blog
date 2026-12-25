import Opening from "./dc-overseas-grid-rules/Opening";
import Field from "./dc-overseas-grid-rules/Field";
import Limits from "./dc-overseas-grid-rules/Limits";

/**
 * 다른 나라는 같은 문제를 어떻게 풀었나: 대형 부하 연결 규칙 비교 (hw-dc-build, 기준일 2026-12-25)
 *
 * 근거: 각 나라 규제기관·정부 문서를 2026-12-25에 직접 연 것만 쓴다. 텍사스 SB6 법안문·이력, FERC 명령(EL25-49-000, PDF 본문),
 *       아일랜드 CRU/2025236 결정문(PDF 본문)과 2025-02-18 결정안 발표, 아일랜드 통계청 CSO, 싱가포르 IMDA 로드맵(PDF 본문),
 *       일본 총무성 게재 정리 1.0(안)(PDF 본문). 2차 해설로만 본 것: FERC 2026-12-17 재심 명령(법무법인 해설).
 *       열지 못한 것: 일본 경제산업성 보도자료(403), 네덜란드 정부 문서(주소를 찾지 못함), LBNL 접속 대기 통계, 싱가포르 2019 중단과 2023 선정 본문.
 * 공유 숫자: 텍사스 75MW·최소 10만 달러·120일+60일=180일 상한, FERC 서비스 3종·상계 50MW(부하 80MW 가정 → 초과 30MW),
 *           아일랜드 1MVA 미만 면제·1~10MVA 자가발전·10MVA 이상 접속 용량 동반·재생 80%·유예 6년, 싱가포르 300MW 이상·PUE 1.3 이하·WUE 2.0 이하,
 *           일본 도쿄 근교 여유 최대 약 500만kW(문서의 표현).
 * 쇼츠: ./dc-overseas-grid-rules/viz/rules.shorts.ts (dc-grid-rules 6장면). 감사: node scripts/audit-short-explainer.mjs --strict
 * 겹치는 글: dc-grid-impact-assessment-korea(한국 평가), dc-korea-project-status-2026(사례). 여기서는 규칙의 모양만 비교한다.
 */
export default function DcOverseasGridRulesArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Field />
      <Limits />
    </div>
  );
}
