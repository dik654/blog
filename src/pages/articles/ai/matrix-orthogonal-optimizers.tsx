import Opening from "./matrix-orthogonal-optimizers/Opening";
import Update from "./matrix-orthogonal-optimizers/Update";
import Limits from "./matrix-orthogonal-optimizers/Limits";

/**
 * AdamW 다음: 갱신을 직교화하는 옵티마이저와 그 이득 논쟁 (선행: adam-optimizer, momentum-optimizer, weight-decay)
 *
 * 장면 데이터: ./matrix-orthogonal-optimizers/viz/ortho.shorts.ts (spec muon-orthogonalize-step), debate.shorts.ts (spec muon-gain-debate)
 * 근거(2026-12-25에 열어 확인): 옵티마이저 제안자의 블로그(뉴턴-슐츠 식·계수·적용 대상·자체 속도 기록·한계),
 *   arXiv 2502.16982 본문(갱신 크기 맞추기, 가중치 감쇠, 2배 효율의 조건), arXiv 2611.02529 초록(기준선 튜닝),
 *   arXiv 2611.03633 초록(사전학습 규모와 미세조정 역전), arXiv 2610.37062 초록(MoE 손실 스파이크). 초록만 읽은 것은 본문에 그렇게 적었다.
 * 공유 숫자: G = [[3,1],[1,0.5]] 특잇값 3.351·0.149, 프로베니우스 크기 3.354, Adam 첫 걸음 부호 행렬 특잇값 2·0,
 *   정규화 뒤 0.999·0.0445, 뉴턴-슐츠 5번 뒤 0.80·0.70(numpy로 실행한 값). 스칼라 열 (10, 0.1) → 5번 뒤 (0.6965, 0.6989).
 *   0.2 × √11008 = 20.98, 1/√11008 = 0.00953. 4096×4096에서 5번 = 2.06e12, 토큰 100만이면 6 × 100만 × 4096² = 1.0e14의 2.0퍼센트.
 * 이 글은 Muon 대 AdamW의 직접 비교와 Muon 안에서의 감쇠 방식 비교를 구분한다(2611.02529는 후자).
 */
export default function MatrixOrthogonalOptimizersArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Update />
      <Limits />
    </div>
  );
}
