import Intro from "./optics-cabling-field-guide/Intro";
import Budget from "./optics-cabling-field-guide/Budget";
import Cables from "./optics-cabling-field-guide/Cables";
import Buying from "./optics-cabling-field-guide/Buying";
import Closing from "./optics-cabling-field-guide/Closing";

/**
 * 광 모듈과 케이블 실물 편: 도달 거리 코드, 손실 예산, DAC·AEC·AOC 선택, 분기, 호환 광, 속도·거리별 값, 콘솔
 *
 * 앞 글(dc-network-equipment-field-guide)의 광·케이블 한 절(optics)을 선 한 줄 단위로 깊이 푼 후속 편입니다. 원리는 기존 글을 가리킵니다.
 * 장면 데이터: ./optics-cabling-field-guide/viz/*.shorts.ts (감사: node scripts/audit-short-explainer.mjs --strict)
 * 근거: Cisco 100G·400G 광 모듈 데이터시트, 10G SFP 데이터시트, 400G 케이블 표, 한 공급자의 광 지원 정책 문서, 한 콘솔 서버 제품 페이지(전부 2026-12-25 확인), 판매점·직판 호환사 목록의 표시가에서 계산한 배수. 주소는 등록 모듈 EVIDENCE.
 * 가격 규칙: 본문에는 배수·비율만 쓰고 달러 값은 근거 장부에만 둔다. 가격 종류(정가/판매점/호환)와 확인일을 밝힌다.
 * 공유 숫자: DR4 500m·허용 손실 3dB(-2.9 - (-5.9)), (가정) 0.4dB/km·0.5dB/쌍·300m → 남는 값 0.88dB·연결점 5쌍 한계,
 *           경로 4.2m → 5m, 링크당 3W 대 24W(32링크 96W 대 768W), 64포트 → 128(앞 글의 64 + 128), 25G 40링크 ÷ 4 = 100G 10포트,
 *           직렬 24개 ÷ 랙당 3대 = 8랙. 배수: 25G SR 50~90 → 800G SR8 약 4, 거리 1.4~1.9, DAC 9~15.
 * 절 id: overview reach-code link-budget copper-ladder breakout compat price-distance console-oob checklist.
 */
export default function OpticsCablingFieldGuideArticle() {
  return (
    <div className="space-y-16">
      <Intro />
      <Budget />
      <Cables />
      <Buying />
      <Closing />
    </div>
  );
}
