import Opening from "./rdma-congestion-signals/Opening";
import Signals from "./rdma-congestion-signals/Signals";
import Recovery from "./rdma-congestion-signals/Recovery";
import Choose from "./rdma-congestion-signals/Choose";

/**
 * 혼잡 신호는 무엇인가: 표시·지연·스위치 내부 측정값, 그리고 손실을 견디는 전송
 *
 * 쇼츠 장면: ./rdma-congestion-signals/viz/signals.shorts.ts (spec id rdma-congestion-signals, 감사: node scripts/audit-short-explainer.mjs)
 * 근거(2026-12-24에 직접 열어 확인): RFC 3168(ECN 코드포인트와 라우터·TCP 동작), Ultra Ethernet 설계 개요 본문(NSCC·살포·SACK·트리밍·RCCC),
 *   IRN 초록(6~83퍼센트, NIC 자원 3~10퍼센트). DCQCN·TIMELY·HPCC·IRN 방법 절의 세부는 조사 노트(.ops-logs/roce-inference-research.md 10절)가
 *   원문 PDF에서 읽어 정리한 것을 따랐고, 이 세션에서 PDF를 다시 열지는 못했다(글 끝 "확인하지 못한 것"에 적음).
 * 1번 글(roce-congestion-host-vs-switch)이 PFC·incast·ECN/DCQCN 기본을 소유한다. 이 글은 그 위에서 신호별 비교를 소유한다.
 * 공유 숫자(모두 설명용 가정, 실측 아님): 링크 100Gbps = 12.5KB/µs, 기본 왕복 시간 8µs, BDP 100KB, 패킷 1KB(BDP 100개).
 *   - 큐 100KB는 100Gbps에서 8µs, 400Gbps에서 2µs. 큐 100KB가 있으면 왕복 시간 8 → 16µs.
 *   - ECN 표시: Kmin 20KB, Kmax 100KB, Pmax 10%. 큐 60KB → (60−20)/(100−20) × 10% = 5%. 50µs 동안 625개 중 약 31개 표시, CNP는 1개.
 *   - 감속 폭: 첫 CNP에서 α=1이면 ×(1−1/2)=×0.5, α=0.05면 ×0.975.
 *   - TIMELY: 왕복 시간 16 → 20 → 24µs, 차 +4µs, 기본 8µs로 나누면 0.5, 감소 계수 0.8 → ×(1−0.8×0.5)=×0.6. 100 → 60Gbps.
 *   - 속도만 묶고 신호가 32µs 늦으면 12.5KB/µs × 32 = 400KB가 더 나가고, 창 100KB는 100KB에서 멈춘다.
 *   - HPCC: 첫 홉 큐 50KB+전송률 100G → U=(50+100)/100=1.5, 둘째 홉 0.6. 목표 0.95 → 창 100KB × 0.95/1.5 ≈ 63.3KB.
 *   - 손실 복구: 창 100개 중 40번 손실. go-back-N은 40~100번 61개, SACK은 1개. IRN 비트맵은 BDP-FC 100개 → 100비트.
 *   - 경로 분산: 100G 상향 4개, 100G 흐름 2개(각 1GB). 같은 길에 겹칠 확률 1/4, 겹치면 각 50G. 80ms 대 160ms, 기대 100ms, 살포하면 80ms.
 */
export default function RdmaCongestionSignalsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Signals />
      <Recovery />
      <Choose />
    </div>
  );
}
