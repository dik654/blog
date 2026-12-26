import Opening from "./jepa-collapse-and-regularizers/Opening";
import Teacher from "./jepa-collapse-and-regularizers/Teacher";
import Regularizers from "./jepa-collapse-and-regularizers/Regularizers";
import Frozen from "./jepa-collapse-and-regularizers/Frozen";
import Limits from "./jepa-collapse-and-regularizers/Limits";

/**
 * 붕괴와 막는 방법 넷 (JEPA 묶음 2편, 1권 월드 모델 장)
 *
 * 쇼츠형 설명(ShortExplainer) 9장면(점 구름 모임·둥글게 퍼짐 포함)은 Opening 절 안에 있고 장면 데이터는 ./jepa-collapse-and-regularizers/viz/collapse.shorts.ts(spec id jepa-collapse).
 * 근거(2026-12-25에 원문 HTML 본문을 직접 열어 확인): VICReg 방법 절, LeJEPA 이론·방법 절 앞부분, LeWorldModel 손실, V-JEPA 2 사전학습·AC 절,
 *   I-JEPA 교사 설명, DINO-WM 방법 절, SimSiam·DirectPred 초록, I-JEPA·V-JEPA 2 학습 스크립트(코드는 복사하지 않음; I-JEPA는 비상업 라이선스).
 * 공유 숫자(모두 설명용 가정, 손으로 계산): 네 조각 목표 Z=(1.2,0.6),(0.6,1.2),(−0.6,−1.2),(−1.2,−0.6)와 예측 P=(1.0,0.8),(0.8,1.0),(−0.8,−1.0),(−1.0,−0.8).
 *   평균 제곱 오차 0.04(붕괴는 0). VICReg γ=1, ε=0.0001, 가중치 25·25·1: 살아 있는 쪽 4.0594, 붕괴 49.5.
 *   SIGReg 간이(t=1): 가로축 0.0002, 대각선 0.098, 반대 대각선 0.093, 붕괴 0.155. EMA m=0.996: 100스텝 뒤 교사 1.330, 반감 약 173스텝.
 * 선행: 이 묶음 첫 글(jepa-predict-representations). 행동 조건 계획은 jepa-action-conditioned-planning, 후속과 정리는 jepa-followups-and-open-questions.
 */
export default function JepaCollapseAndRegularizersArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Teacher />
      <Regularizers />
      <Frozen />
      <Limits />
    </div>
  );
}
