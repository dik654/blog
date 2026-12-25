import Opening from "./capability-price-and-benchmark-saturation/Opening";
import Reliability from "./capability-price-and-benchmark-saturation/Reliability";
import Sources from "./capability-price-and-benchmark-saturation/Sources";

/**
 * 같은 점수는 얼마나 싸졌나, 그 점수는 믿을 만한가 (1권 효율 장, 앞 글: cost-per-solved-task)
 *
 * 장면 데이터: ./capability-price-and-benchmark-saturation/viz/price.shorts.ts (price-same-score), flaw.shorts.ts (benchmark-flaw-ceiling)
 * 근거(2026-12-25 확인): Epoch AI "The plunging price of thought"(2026-09-22, 앞 글에서 본문 확인), 품질 보정 가격 지수 논문(arXiv 2608.29843 v2, 초록만),
 *   작은 모델이 405B를 넘는다는 논문(arXiv 2502.06703, HTML 본문 표 3~5, 요약 도구 경유), Epoch AI의 대표 코딩 벤치마크 검토(2026-09-03),
 *   METR 시간 지평 안내 페이지와 arXiv 2503.14499 초록.
 * 공유 숫자:
 *   - (가정) 문턱 60점을 넘는 가장 싼 모델 30달러, 분기 47퍼센트 하락: 0.53^4 = 0.0789 → 12.7배. 43퍼센트면 0.57^4 → 9.5배, 58퍼센트면 0.42^4 → 약 32배.
 *   - (가정, 자연로그) 로그 0.07 하락은 연 6.8퍼센트, 0.51은 연 40퍼센트. 월 1만 달러 → 9,320 → 6,000(0.6배) → 787(12.7분의 1).
 *   - (가정) 과제당: 옛 모델 입력 2,000 × 2 + 출력 3,000 × 10 → 0.034달러, 새 모델 입력 2,000 × 0.4 + 출력 6,000 × 2 → 0.0128달러. 단가 5배 하락, 과제당 2.66배.
 *   - 저자 보고: 405B 71.4, 1B(N=512) 72.2, 1B(기본 예산) 66.2, AIME24 10.0 대 23.3, 기준선 26.0 → 66.2는 154.6퍼센트 향상.
 *   - 평가 기관 검토: 500문항, 감사 27.6퍼센트(138) 중 59.4퍼센트(약 82) 결함 → 16.4퍼센트, 정직한 상한 83.6(설명용 산술).
 * 경계: 평가의 일반 원리와 지표 선택은 llm-evaluation-criteria-and-methods, 과제당 비용 식은 cost-per-solved-task, 후보를 뽑고 고르는 방법은 search-based-reasoning-and-test-time-compute가 소유한다.
 */
export default function CapabilityPriceAndBenchmarkSaturationArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Reliability />
      <Sources />
    </div>
  );
}
