import Opening from "./observability-oncall/Opening";
import Mechanism from "./observability-oncall/Mechanism";
import Field from "./observability-oncall/Field";
import Limits from "./observability-oncall/Limits";

/**
 * 관측과 온콜: 장애를 보는 눈과 깨우는 줄이 장애와 함께 죽지 않게
 *
 * 근거: docs/devops-operations-research-2026-12-11/04-observability-oncall.md
 *       (각 수치의 원문 위치는 그 노트의 출처 목록과 "확인 결과" 절, 5차·6차 보강 표시)
 * 공유 숫자(가정): 주문 API 파드 30개 × 라벨 조합 300(경로 20·메서드 3·상태 5) = 9,000 시계열.
 *           21:00 user_id 라벨 배포, 사용자 1명당 조합 5개, 2시간 동안 고유 사용자 36만 명 → 180만 시계열(200배).
 *           100만 시계열당 약 4.5 GiB(Robust Perception 최악 가정) → 8.1 GiB > 메모리 한도 8 GiB → 23:10 재시작 반복.
 *           바깥 감시자 1분 신호·5분 무신호 호출 → 23:15 호출(탐지 지연 5분, 없었다면 다음 날 09:00까지 590분).
 *           23:20 응답, 23:22 장애 선언, 23:35 롤백, 23:50 해제 → 경보 지속 35분, 지표 공백 40분, 다음 날 반차(경험담 규칙).
 */
export default function ObservabilityOncallArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
