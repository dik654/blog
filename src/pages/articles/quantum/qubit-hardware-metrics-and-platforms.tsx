import Opening from "./qubit-hardware-metrics-and-platforms/Opening";
import Platforms from "./qubit-hardware-metrics-and-platforms/Platforms";
import Limits from "./qubit-hardware-metrics-and-platforms/Limits";

/**
 * 큐비트를 만드는 방식들과 지표 읽는 법 (quantum-hardware)
 *
 * 쇼츠: ./qubit-hardware-metrics-and-platforms/viz/metrics.shorts.ts (spec id qubit-five-metrics), clock.shorts.ts (qubit-fast-slow-clock)
 * 근거(2026-12-24에 초록·본문을 직접 열어 확인, 수치는 모두 "2026-12 기준" 논문 보고값): 아래 arXiv 번호는 등록 모듈 EVIDENCE에 있다.
 *   98큐비트 이온 장치 2511.05465, 원자 2큐비트 게이트 2604.25987, 원자 6,100개 배열 2403.12021, 트랜스몬 수명 2503.14798,
 *   300 mm 공정 스핀 2410.15590, 광자 플랫폼 2404.17570, 위상 큐비트 로드맵 2502.12252, 타원곡선 추정서(빠른·느린 시계) 2603.28846,
 *   표면 부호 실험 2408.13687(주기 1.1 µs).
 * 공유 숫자(CalculationWalkthrough): 문턱 1%(표면 부호 기준, 모형에 따라 다름) 대비 7.9×10⁻⁴ → 12.7배, 1.46×10⁻³ → 6.8배, 5.9×10⁻⁴ → 17배.
 *   결맞음/주기: 1.68 ms ÷ 1.1 µs ≈ 1,527, 12.6 s ÷ 1 ms(가정) = 12,600. 느린 시계: 1주 × 1,000 = 1,000주 ≈ 19년(구조가 같다는 가정).
 * 선행(다른 에이전트가 쓰는 글, 병합 전이라 링크만): Q1 qubit-amplitude-phase-measurement, Q2 entanglement-no-cloning-teleportation,
 *   Q3 quantum-gates-and-reversible-circuits. 등록 모듈의 assumedKnowledge는 기존 개념 id만 쓴다(대기).
 */
export default function QubitHardwareMetricsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Platforms />
      <Limits />
    </div>
  );
}
