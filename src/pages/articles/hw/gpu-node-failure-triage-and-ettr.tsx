import Opening from "./gpu-node-failure-triage-and-ettr/Opening";
import Isolation from "./gpu-node-failure-triage-and-ettr/Isolation";
import Ettr from "./gpu-node-failure-triage-and-ettr/Ettr";
import Limits from "./gpu-node-failure-triage-and-ettr/Limits";

/**
 * GPU 노드 고장을 분류하고 자동 복구를 ETTR로 읽기
 *
 * 쇼츠: ./gpu-node-failure-triage-and-ettr/viz/{triage,classes,isolation,stack,cross,ettr,limits}.shorts.ts
 * 근거(2026-12-24에 직접 열어 확인): Meta의 연구용 클러스터 신뢰성 분석(arXiv HTML), ByteDance의 학습 인프라 논문(arXiv HTML),
 *   NVIDIA GPU 디버그 가이드의 노드 분류 표. 출처 주소는 등록 모듈 EVIDENCE에만 둔다.
 * 소유 범위: 고장 가시성 세 부류, Xid 조치표의 자동화 해석, 과잉 축출·스택 묶음·예비 노드, MTTF와 ETTR 계산, 이력으로 문제 노드 빼기.
 *   랙 앞 사람의 Xid 절차는 dc-rack-floor-practice, 체크포인트 저장은 ai-cluster-storage-io가 소유한다.
 * 숫자 규칙: 7.9·1.8·0.23시간, 40대·14→4%, 32.52·22.70·9.20·1.23%는 저자 보고값. 128 GPU 예, 체크포인트 주기, 재시작 시간, 6.5건/1,000대·일(역산)은 설명용이다.
 */
export default function GpuNodeFailureTriageAndEttrArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Isolation />
      <Ettr />
      <Limits />
    </div>
  );
}
