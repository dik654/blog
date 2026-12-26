import Opening from "./jepa-action-conditioned-planning/Opening";
import Training from "./jepa-action-conditioned-planning/Training";
import Planning from "./jepa-action-conditioned-planning/Planning";
import Limits from "./jepa-action-conditioned-planning/Limits";

/**
 * 행동 조건 예측기와 로봇 계획 (1권 월드 모델 장, JEPA 묶음 ③)
 *
 * 장면 데이터: ./jepa-action-conditioned-planning/viz/train.shorts.ts(spec id jepa-ac-train),
 *   ./jepa-action-conditioned-planning/viz/plan.shorts.ts(spec id jepa-ac-plan). 감사: node scripts/audit-short-explainer.mjs --strict
 * 근거(2026-12-25에 직접 열어 확인): V-JEPA 2 논문 본문 HTML(식 2~5, 부록 B.1·B.2·B.4, 표 2·3, 4.3절)과 공개 저장소(MIT)의
 *   app/vjepa_droid/train.py, configs/train/vitg16/droid-256px-8f.yaml, notebooks/utils/mpc_utils.py.
 * 논문 보고값(저자 평가): 인코더는 얼림, 예측기 약 3억 매개변수 24층, DROID 62시간 미만·궤적 2만 3천 개,
 *   손실 = 정답 입력 한 스텝(T=15) + 자기 출력 굴리기(T=2), 계획 = 표본 800·반복 10·상위 10·길이 1·L1 반지름 0.075(약 13cm),
 *   표 2 성공률(두 연구실, 각 10번), 표 3 연구실 2에서 행동당 16초 대 4분(영상 생성형은 표본 80).
 * 설명용 가정(실측 아님): 표현 z1=(1,0), z2=(2,1), z3=(3,3), 예측값 (1.5,1)·(3.5,2)·(4,2) → 한 스텝 손실 1.0, 굴린 뒤 손실 2.0, 합 3.0.
 *   방향 10가지 가정의 후보 수 10·1,000·100,000.
 * 계산(표 3 값에서 직접 나눔): 800×10=8,000후보, 16초÷8,000=2ms, 80×10=800후보, 240초÷800=300ms, 비 150배.
 */
export default function JepaActionConditionedPlanningArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Training />
      <Planning />
      <Limits />
    </div>
  );
}
