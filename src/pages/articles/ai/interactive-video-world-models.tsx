import Opening from "./interactive-video-world-models/Opening";
import Frames from "./interactive-video-world-models/Frames";
import Streaming from "./interactive-video-world-models/Streaming";
import Frontier from "./interactive-video-world-models/Frontier";

/**
 * 키를 누르면 다음 화면이 나온다: 조작할 수 있는 영상 월드 모델 (1권 월드 모델 장)
 *
 * 쇼츠형 설명(ShortExplainer)을 먼저 보이고, 문단은 이유와 한계만 쓴다. 계산은 CalculationWalkthrough로 푼다.
 * 장면 데이터: ./interactive-video-world-models/viz/action-frame.shorts.ts (spec id interactive-video-world-models, 감사: node scripts/audit-short-explainer.mjs)
 * 기준 날짜 2026-12-24. 제품·공개 조건은 이 날 발표 글·논문을 열어 확인했고 숫자는 모두 만든 쪽의 주장이다.
 * 열어서 확인(2026-12-24): Genie 4 발표 글·모델 소개 페이지, Genie 3 발표 글, GameNGen(HTML 본문), Genie 1 초록, Self Forcing 초록,
 *   Matrix-Game 3.0 초록, LingBot-World 2.0(초록·HTML 본문).
 * A 개념 id 대기: 글 A(world-model-five-meanings)의 등록 모듈이 아직 없어 assumedKnowledge는 기존 개념만 쓴다.
 * 공유 숫자(모두 설명용 가정. 단 GameNGen의 20fps·64프레임·4스텝·PSNR 29.4는 논문 보고값):
 *   - 20fps → 프레임 하나 50ms, 4스텝이면 한 번 12.5ms 이하, 20스텝이면 2.5ms. 64프레임 ÷ 20 = 3.2초.
 *   - 영상 토큰(가정): 640×352, 공간 16배 → 40×22 = 880 토큰/묶음, 시간 4프레임 묶음, 24fps → 6묶음/초 × 880 = 5,280 토큰/초.
 *     8초 42,240, 60초 316,800(7.5배, 어텐션 쌍 56.25배). 120초는 8초의 15배·쌍 225배.
 *   - 잠재 행동: 코드북 8개 = 3비트, 초당 10프레임이면 최대 30비트/초.
 */
export default function InteractiveVideoWorldModelsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Frames />
      <Streaming />
      <Frontier />
    </div>
  );
}
