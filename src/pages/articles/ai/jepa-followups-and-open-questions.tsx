import Opening from "./jepa-followups-and-open-questions/Opening";
import Followups from "./jepa-followups-and-open-questions/Followups";
import Horizon from "./jepa-followups-and-open-questions/Horizon";
import Ledger from "./jepa-followups-and-open-questions/Ledger";

/**
 * JEPA 후속 연구와 아직 열린 질문 (1권, 월드 모델 장, JEPA 묶음 넷째 글)
 *
 * 앞선 세 글(표현 맞히기, 붕괴와 규제, 행동 조건 계획) 위에서 2026년의 후속 셋과 계획 범위 한계 연구를 읽고,
 * 무엇이 보였고 무엇이 아직인지를 장부로 정리한다.
 * 장면 데이터: ./jepa-followups-and-open-questions/viz/*.shorts.ts (spec id jepa-followups, jepa-ctx-loss, jepa-horizon)
 * 근거(2026-12-25에 본문·공개 코드를 직접 열어 확인한 것): V-JEPA 2.1 논문(표 6·7, 방법)과 공개 코드(app/vjepa_2_1),
 *   DINO-WM 논문(표 1~4), LeWorldModel 논문과 공개 코드(train.py), 계획 범위 한계 논문(독립 연구진, 시뮬레이션 중심).
 * 공유 숫자(저자 보고값): 표 6 집기 60%·70%·80%, 계획 3초·14초, 이동 103.2초·10.6초, PushT 0.44 대 0.90, 범위 5~10스텝, 시연 16~53(보통 33),
 *   92%→41%, 후보 8개 선별 65%→77%. 설명용 가정: λ 0.5, 오차 0.6, 거리 1·4·9(맥락 손실 0.55).
 * 다른 글 몫: 가리고 맞히기(jepa-predict-representations), 붕괴 방지(jepa-collapse-and-regularizers), V-JEPA 2-AC 계획(jepa-action-conditioned-planning).
 */
export default function JepaFollowupsAndOpenQuestionsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Followups />
      <Horizon />
      <Ledger />
    </div>
  );
}
