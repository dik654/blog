import Opening from "./speculation-length-adaptation/Opening";
import Signal from "./speculation-length-adaptation/Signal";
import Limits from "./speculation-length-adaptation/Limits";

/**
 * 추측 길이를 실행 중에 바꾸기: 요청마다 K가 다르면 누가 정하나
 *
 * 쇼츠형 설명(ShortExplainer)을 먼저 보이고, 문단은 이유와 함정만 쓴다. 계산은 CalculationWalkthrough로 푼다.
 * 장면 데이터: ./speculation-length-adaptation/viz/length.shorts.ts (spec id speculation-length-adaptation, 감사: node scripts/audit-short-explainer.mjs)
 * 근거(2026-12-24에 열어 확인): DSDE 논문(arXiv 2509.01083)의 HTML 판, vLLM 추측 디코딩 글(/cs/ai/vllm-spec-decode#dynamic-policy)의 고정 판 확인 내용.
 * 공유 숫자(모두 설명용 가정, 실측 아님):
 *   - 한 회차 시간 = 후보 한 개 c=0.1 × K + 검증 v=1.2 (기준 모델 한 토큰 시간 = 1). 평균 확정 수 E[Y] = 1+α+…+α^K.
 *   - 쉬운 요청 α=0.9: K=2 → 1.936배, K=4 → 2.559배, K=8 → 3.063배, K=12 → 3.108배. 어려운 요청 α=0.5: K=2·3 → 1.25배, K=4 → 1.211배, K=8 → 0.998배.
 *   - 논문의 갱신식: 요청별 K = (1 − SF·WVIR)(K_max − K_min) + K_min, SF = e^(2μ) − 1, K_min=2, 여기서는 K_max=8로 둔다.
 *     잔잔(WVIR 1.0, μ 0.1): SF 0.2214 → 약 6.7. 중간(WVIR 1.2, μ 0.2): SF 0.4918 → 약 4.5. 급변(WVIR 1.5, μ 0.3): SF·WVIR=1.233>1 → 2.
 *   - 배치 네 요청의 K 6.7·4.5·2·2 → 평균 3.8(정수 처리 방식은 확인하지 못함). 초안 쓰기가 한 걸음씩 나란히 진행된다고 가정하면 가장 긴 K=7이면 0.7, 상한 4이면 0.4.
 * 논문이 보고한 값(저자 평가, 8×A100 80GB, 데이터셋 8종, 온도 0, 128 프롬프트 평균 완료 시간): 추측 없음 38.41초, 데이터셋별 최적 고정 길이 13.44초, 이 방법 13.97초, 비교 방법 13.83초.
 */
export default function SpeculationLengthAdaptationArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Signal />
      <Limits />
    </div>
  );
}
