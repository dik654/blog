import Layers from "./reading-quantum-resource-estimates/Layers";
import Trend from "./reading-quantum-resource-estimates/Trend";
import Outlook from "./reading-quantum-resource-estimates/Outlook";

/**
 * 자원 추정서 읽는 법: RSA-2048은 큐비트 몇 개인가 (quantum-fault-tolerance, Q18)
 *
 * 날짜에 민감한 글: 기준일 2026-12(2026-12-24 확인). 갱신할 표는 ./reading-quantum-resource-estimates/estimateTable.ts 한 파일에 모았다.
 * 쇼츠: viz/layers.shorts.ts (spec resource-three-layers), viz/curves.shorts.ts (resource-two-curves)
 * 근거(2026-12-24에 열어 확인): 2505.15917 초록·HTML 본문 앞 10만 자(1,280×430, 131×1,352, 7×18, 897,864, 논리 1,537, 12.07시간, 9.2번, 4.96일),
 *   1905.09749 초록(2천만·8시간), 2602.11457 초록·본문 앞 10만 자(10만 미만, 한 달, 디코더는 범위 밖, 81개 처리 장치·100만 큐비트·세 달은 1 ms 주기·10⁻⁴),
 *   2611.08907 초록(1,450개·2.7일·100만 미만, 2.99×10⁹), 2605.03951 초록(약 50만, 10⁵ 벨 쌍/초, 측정 1 ms, 실행 시간 없음), 공급자 로드맵 페이지(목표, 변경될 수 있음).
 * 공유 숫자(Q7·Q15와 같은 표기): 거리 25, 1,352, 430, 논리 1,537개(1,280+131+126), 물리 897,864개, Toffoli 6.5×10⁹, 평균 약 584배.
 *   시공간: 2019 2×10⁷×8h = 1.6×10⁸ 큐비트·시간, 2025 897,864×119.04h ≈ 1.07×10⁸, 2026-02 상한 10⁵×720h = 7.2×10⁷.
 * 선행: Q15, Q16 fault-tolerant-gates-magic-states-decoders, Q7 shor-algorithm-circuit-and-cost, Q11, risk 9·10절(기존 글, 고치지 않음).
 */
export default function ReadingResourceEstimatesArticle() {
  return (
    <div className="space-y-16">
      <Layers />
      <Trend />
      <Outlook />
    </div>
  );
}
