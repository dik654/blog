import Opening from "./dc-korea-power-price-ppa-selfgen/Opening";
import Mechanism from "./dc-korea-power-price-ppa-selfgen/Mechanism";
import Field from "./dc-korea-power-price-ppa-selfgen/Field";
import Limits from "./dc-korea-power-price-ppa-selfgen/Limits";

/**
 * 전기를 어디서 얼마에 사나: 요금 인상 누계, 지역요금제, 직접 PPA와 자가 발전의 규제 (hw-dc-build)
 *
 * 기준일 2026-12-25. 열어 본 원문: 전기사업법 제7조·제16조의5·제31조·제32조·제2조 정의, 같은 법 시행령 제1조의2·제19조·제20조,
 * 분산에너지 활성화 특별법 제2조·제43~45조와 시행령 제2·3조(국가법령정보센터 본문을 옮긴 사본으로 대조), 기후에너지환경부 보도자료
 * 「산업용 지역요금제, 내년(2027년) 4월 1일 시행」(2026-12-22)과 「에너지위원회 커뮤니티형 분산특구 의결」(2026-12-22), 12차 전기본 정책토론회 보도참고자료(2026-08-14),
 * 원전 공론화 결과 보도자료(2026-12-17). 전기사업법 열람본은 일부 개정 시행 예정분이 섞여 있어 제7조는 항 번호를 쓰지 않는다.
 * 한전 요금표 단가(9,810원/kW·월, 연평균 전력량요금 139.2원)는 앞선 글 dc-power-usage-billing이 2026-12-11 한전ON 화면에서 읽은 값이고 이번에 다시 열지 못했다.
 * 쇼츠: ./dc-korea-power-price-ppa-selfgen/viz/price.shorts.ts (dc-price 6장면, dc-ppa 6장면, dc-selfgen 6장면). 감사: node scripts/audit-short-explainer.mjs --strict
 * 공유 숫자: (가정) 계약 40MW·평균 32MW·15분 최대수요 36MW → 연 280.32GWh(32,000×8,760), 단가 153.2원(139.2+9+5), 기본 9,810원/kW·월,
 *   전력량요금 429.5억·기본요금 42.4억·소계 471.8억·×1.127=약 532억, kWh당 약 190원. 인상 누계 고압A +71.0원(6.9+5.0+14.4+13.1+8.0+6.7+16.9)·고압B·C +82.5원
 *   → 280.32GWh×71.0=199.0억, ×82.5=231.3억. 지역요금제 최대 16.4원(11.4+5, 석탄폐지지역 +1=17.4) → 280.32GWh×16.4=46.0억(인상의 23%).
 *   (가정) 태양광 40MW·이용률 15% → 52.56GWh=18.75%, 연 합계에 필요한 설비 213MW(5.3배), 한낮 잉여 181MW.
 *   (가정) 구역전기 35MW·가용률 90% → 275.9GWh=98.4%. 직접 구매 자격 3만kVA, (가정) 역률 0.95 → 40,000kW÷0.95=42,105kVA.
 *   12차 보도 기준: 데이터센터 2040년 14.2GW·순증 11.9GW·계약 20.8GW 중 1단계 10.8GW 반영, 소비량 847.3~885.1TWh.
 */
export default function DcKoreaPowerPricePpaSelfgenArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
