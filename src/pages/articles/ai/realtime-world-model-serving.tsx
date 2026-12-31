import Opening from "./realtime-world-model-serving/Opening";
import Cache from "./realtime-world-model-serving/Cache";
import Session from "./realtime-world-model-serving/Session";
import Limits from "./realtime-world-model-serving/Limits";

/**
 * 프레임 하나에 40ms: 실시간 월드 모델 서빙은 LLM 서빙과 무엇이 다른가 (2권 추론 인프라)
 *
 * 절마다 흐름 그림(ShortExplainer)을 먼저 보이고, 문단은 이유와 한계만 쓴다. 계산은 CalculationWalkthrough로 푼다.
 * 장면 데이터: ./realtime-world-model-serving/viz/serving.shorts.ts (spec id rt-*, 감사: node scripts/audit-short-explainer.mjs --strict)
 * 영상 월드 모델 자체(행동 조건 생성, 잠재 행동)는 interactive-video-world-models 글이 소유하고 여기서는 서버가 받는 일만 다룬다.
 * KV 캐시 기본은 kv-cache-fundamentals, 창 밖 버리기와 sink는 sliding-window-kv-and-attention-sinks, 수용량 계산은 llm-serving-capacity가 소유한다.
 * 근거(모두 2026-12-24에 직접 열어 확인, 모두 초록·본문 일부만 읽음): Dreamer 4 논문(K=4, 256 토큰, 192프레임, 1.6B), Self Forcing 논문(굴러가는 캐시, 4스텝, H100),
 *   CausVid 초록(50→4스텝), DreamZero 논문 HTML 앞 10만 자(5.7초→150ms, 표 1·3), LingBot-World 2.0 논문(비동기 복원, 안정과 기억 구분),
 *   Matrix-Game 3.0 초록, World Labs RTFM 글.
 * 공유 숫자(모두 설명용 가정, 실측 아님):
 *   - 초당 24장이면 1,000 ÷ 24 = 41.7ms, 20장이면 50ms.
 *   - 프레임당 순전파 4번으로 256토큰 × 4번 = 누적 1,024토큰을 처리한다. 초당 20장이면 순전파 80번, 누적 20,480토큰이다. 모델 1.6B(Dreamer 4 설정을 빌린 가정).
 *   - 순전파 한 번의 계산량 ≈ 2 × 1.6e9 × 256 FLOP(어텐션 제외). 프레임당 2 × 1.6e9 × 1,024 = 3.28 TFLOP, 유효 200 TFLOP/s 가정이면 16.4ms.
 *   - 한 장에 16.4ms면 50ms 안에 3.05장분이 들어가고, 안전 여유까지 두면 2개 스트림(32.8ms, 여유 17.2ms).
 *   - 140억 매개변수라면 2 × 14e9 × 1,024 = 28.7 TFLOP, 200 TFLOP/s에서 143ms → 마감 50ms에 GPU 3장(통신 비용 무시).
 *   - 맥락 192프레임 × 256 = 49,152 토큰 = 9.6초(20장/초). 한 시간은 20 × 3,600 × 256 = 18,432,000 토큰.
 *   - 토큰당 KV 96 KiB(층 24 × K·V 2 × 1,024값 × 2byte, 가정): 49,152 × 96 KiB = 4.5 GiB, 한 시간은 약 1.65 TiB.
 *   - 한 프레임이 4번 캐시를 읽으면 4.5 GiB × 4 × 20 = 360 GiB/s(가정 대역폭 3 TB/s의 약 13%).
 *   - 묶음 4장, 초당 24장: 묶음 길이 4 ÷ 24 = 167ms. 최악 반응 = 167 + 65.6(묶음 생성 4 × 16.4) = 232.6ms, 한 장씩이면 41.7 + 16.4 = 58.1ms.
 * 확인한 값(저자 평가, 조건 다름): Self Forcing 묶음 단위 17.0장/초·0.69초, 한 장씩 8.9장/초·0.45초(H100, 4스텝). DreamZero 표 1, 표 3.
 */
export default function RealtimeWorldModelServingArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Cache />
      <Session />
      <Limits />
    </div>
  );
}
