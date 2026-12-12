import Opening from "./dc-cooling-operations/Opening";
import Mechanism from "./dc-cooling-operations/Mechanism";
import Field from "./dc-cooling-operations/Field";
import Limits from "./dc-cooling-operations/Limits";

/**
 * 데이터센터 냉각 운영: 멈추면 몇 분, 평소엔 몇 도, 물은 어떻게 지키나
 *
 * 근거: docs/datacenter-operations-research-2026-12-11/04-cooling-environment-ops.md
 *       (각 수치의 원문 위치는 그 노트의 출처 목록 [S..]과 "확인 결과" 절),
 *       외기냉방 시간은 같은 폴더 data/free_cooling_hours.md (Open-Meteo 2021~2025 직접 집계)
 * 공유 숫자: IT 400kW 공랭 방(30m × 24m × 4m + 바닥 밑 0.6m, WP179 예시 1), 공기 열용량 약 4.0MJ/K →
 *           공기만 데워지면 분당 6°C, 20°C에서 32°C까지 2분. 찬물 기계 재기동 12분 → 물탱크 8.3m³(ΔT 8.3K),
 *           4분이면 2.8m³. 같은 방의 115kW 수랭 랙(가정) 130L/분 → 출구 13K, 랙 안 물 50L(가정) → 분당 약 34°C.
 *           펌프 정지 실측(빙엄턴대, CPU 랙): 2차 전부 정지 23·56·305초, 1차 정지 약 1,872초. 벤더 주장 1초·30초.
 *           서울 습식 완전 외기냉방 연 2,348(7°C) → 4,877(18°C) → 8,683시간(W32).
 */
export default function DcCoolingOperationsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
