import Opening from "./model-based-rl-imagination/Opening";
import Imagine from "./model-based-rl-imagination/Imagine";
import Lineage from "./model-based-rl-imagination/Lineage";

/**
 * 상상 속에서 배운다: 전이 모델에서 Dreamer까지 (1권, 월드 모델 장)
 *
 * 쇼츠형 설명(ShortExplainer)을 먼저 보이고, 문단은 이유와 한계만 쓴다. 계산은 CalculationWalkthrough로 푼다.
 * 장면 데이터: ./model-based-rl-imagination/viz/imagine.shorts.ts (spec id model-based-rl-imagination, 감사: node scripts/audit-short-explainer.mjs)
 * 근거: 조사 노트(.ops-logs/world-model-gap-research.md) 4-2·4-3절. 이 글을 쓰며 2026-12-24에 직접 연 것은 World Models, Dreamer 1, Dreamer 4의 초록과
 *   Dreamer 4 본문 일부(맥락 192프레임, 프레임당 공간 토큰 256, 철 곡괭이 29%, 다이아몬드 0.7%)다. 나머지는 조사 노트가 초록·본문을 열어 확인한 내용이다.
 * 공유 숫자(모두 설명용 가정, 실측 아님):
 *   - 격자 3×3, 시작 (0,0), 목표 (2,1) +10, 함정 (1,0) −10, 이동 −1. 후보 4개 수익 −11, +7, −11, −3. 4^3 = 64, 4^15 = 1,073,741,824.
 *   - 속도 감쇠 실제 0.8 대 모델 0.9: 위치 오차 1스텝 0.100, 2스텝 0.270, 3스텝 0.487, 10스텝 2.292.
 *   - 화면 64×64×3 = 12,288개. 후보 1,000개 × 15스텝 = 15,000 스텝, 화면이면 184,320,000개, 잠재 64개면 960,000개(192배).
 *   - 할인율 0.9, 상상 보상 (−1, −1, +9): −1 + 0.9×(−1) + 0.81×9 = 5.39. 끝 가치 추정 4면 + 0.729×4 = 2.916 → 8.31.
 */
export default function ModelBasedRlImaginationArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Imagine />
      <Lineage />
    </div>
  );
}
