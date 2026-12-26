import Opening from "./jepa-predict-representations/Opening";
import Boxes from "./jepa-predict-representations/Boxes";
import Video from "./jepa-predict-representations/Video";
import Limits from "./jepa-predict-representations/Limits";

/**
 * 픽셀 대신 표현을 맞힌다: 가리고 맞히기와 JEPA의 네 상자 (1권, 월드 모델 장, JEPA 묶음 ①)
 *
 * 장면 데이터: ./jepa-predict-representations/viz/predict.shorts.ts(spec id jepa-pixel), clip.shorts.ts(spec id jepa-clip). 감사: node scripts/audit-short-explainer.mjs --strict
 * 근거(2026-12-25에 직접 열어 확인): I-JEPA 논문(방법·가림 실험 표 6·8·9·10·선형 평가), V-JEPA 논문(마스크 두 종류, L1, 표 1, 표 6),
 *   V-JEPA 2 논문(사전학습 절), 공개 저장소 I-JEPA(src/train.py, configs/in1k_vith14_ep300.yaml), V-JEPA 2(app/vjepa/train.py, configs/train/vitg16).
 *   I-JEPA·V-JEPA 저장소는 CC BY-NC 4.0이라 코드를 옮기지 않았고 의사코드와 파일·함수 이름만 쓴다.
 * 공유 숫자(모두 설명용 가정): 잎 한 점 밝기 0 또는 1 반반 → 예측 1이면 0.5, 예측 0.5이면 0.25, 질감 표현이면 0.
 *   표현 2차원 두 조각 예측 [0.8,0.2],[0.5,0.5] 정답 [1.0,0.0],[0.5,0.5] → 절댓값 평균 0.1, 제곱 평균 0.02.
 *   224 화면 14 패치 → 16 x 16 = 256칸, 목표 15~20% = 38.4~51.2칸. 224 화면 16프레임 토큰 2 x 16 x 16 → 8 x 196 = 1,568토큰, 90% 가림 후 약 157개.
 * 논문이 보고한 값은 본문에서 저자 평가로 표시했다(가림 실험 표, 표현 대 픽셀 표, 선형 평가 79.3 대 77.2).
 */
export default function JepaPredictRepresentationsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Boxes />
      <Video />
      <Limits />
    </div>
  );
}
