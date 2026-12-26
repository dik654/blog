import Opening from "./dc-colocation-due-diligence-ai/Opening";
import Mechanism from "./dc-colocation-due-diligence-ai/Mechanism";
import Field from "./dc-colocation-due-diligence-ai/Field";
import Limits from "./dc-colocation-due-diligence-ai/Limits";

/**
 * AI 랙을 넣을 센터를 고를 때 물을 것: 전력·하중·수냉·등급·회선 (hw-dc-build)
 *
 * 기준일 2026-12-25. ②(dc-floor-load-structure) ③(dc-liquid-cooling-building-retrofit) ④(dc-grid-impact-assessment-korea)는 링크만 하고 다시 정의하지 않는다.
 * 쇼츠: ./dc-colocation-due-diligence-ai/viz/mw.shorts.ts (dc-mw-three-numbers 4장면, dc-rack-kw-limit 5장면), viz/sections.shorts.ts (절 머리 그림 7개). 감사: node scripts/audit-short-explainer.mjs
 * 공유 숫자(모두 설명용 가정): 수전 100MW → 계약 80MW → IT 50MW → AI 랙 130kW당 384대(50,000 ÷ 130). 랙당 10kW, 열 10대 → 100kW, 130kW 랙은 평균으로도 초과.
 *   고밀도 구역 650kW ÷ 130 = 5대. 랙 1,500kg → 14.7kN, 5kPa면 2.9㎡·12kPa면 1.2㎡. 수냉 랙 열의 15%가 공기로 → 19.5kW.
 * 사업자 자료(하남): 수전용량 40MW, 목표 IT 부하 25.44MW(63.6%), 서버랙 2,800개 → 25,440 ÷ 2,800 ≈ 9.1kW(단순 평균), 25,440 ÷ 130 ≈ 195랙.
 * 확인하지 못해 쓰지 않은 값: KDS 전산실 활하중, AI 랙 무게의 공급자 원문, 소방청 배터리실 미분리 비율.
 */
export default function DcColocationDueDiligenceAiArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
