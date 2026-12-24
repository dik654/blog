import Opening from "./world-model-five-meanings/Opening";
import Axes from "./world-model-five-meanings/Axes";
import Limits from "./world-model-five-meanings/Limits";

/**
 * 월드 모델이라는 말이 가리키는 다섯 가지 (1권, 월드 모델 장의 입구 글)
 *
 * 쇼츠형 설명(ShortExplainer)을 먼저 보이고, 문단은 갈림 기준과 함정만 쓴다.
 * 장면 데이터: ./world-model-five-meanings/viz/five.shorts.ts (spec id world-model-five-meanings, 감사: node scripts/audit-short-explainer.mjs)
 * 근거: 조사 노트(.ops-logs/world-model-gap-research.md) 3-1·4-1절. 발표 글(영상 생성 모델을 월드 시뮬레이터로, 2024-02-15; 3D 월드 생성 발표 2025-11-12;
 *   프레임 생성형 월드 모델 발표 2025-10-16)은 조사 노트가 본문을 열어 확인한 것이고, 이 글에서는 한 문장씩만 "누가 주장"으로 쓴다.
 * 공유 숫자(모두 설명용 가정): 보상 추정 0.2. 속도 감쇠 실제 0.8 대 모델 0.9일 때 위치 오차는 1스텝 0.100, 3스텝 0.487, 10스텝 2.292(다음 글 B의 표와 같은 값).
 */
export default function WorldModelFiveMeaningsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Axes />
      <Limits />
    </div>
  );
}
