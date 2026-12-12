import Opening from "./dc-rack-floor-practice/Opening";
import Mechanism from "./dc-rack-floor-practice/Mechanism";
import Field from "./dc-rack-floor-practice/Field";
import Limits from "./dc-rack-floor-practice/Limits";

/**
 * 랙 앞에서 일하는 사람이 아는 것: 꽂고, 닦고, 태우고, 부르는 일의 이유
 *
 * 근거: docs/datacenter-operations-research-2026-12-11/05-rack-floor-practice.md
 *       (각 수치의 원문 위치는 그 노트의 출처 목록과 "확인 결과" 절, 00-index.md의 충돌 정리)
 * 공유 숫자: GPU 서버 32대(랙 8개에 4대씩, GPU 256개)를 새로 받는 클러스터(가정).
 *           전원 코드 서버당 6가닥 → 192가닥, 컴퓨트 링크 서버당 8개 → 256개, 링크 양 끝 광 포트 512개.
 *           인수 검증 탈락 10.36%(SuperBench) → 약 3대. 링크 월 고장 0.057%(알리바바 HPN) → 월 0.146개, 1년 약 1.75개.
 *           야간 20분 대리 작업: 시간당 $375·15분 단위 → 30분 청구 $187.50, 시간당 $250·1시간 단위 → $250.
 */
export default function DcRackFloorPracticeArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
