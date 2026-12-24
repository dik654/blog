import Opening from "./roce-congestion-host-vs-switch/Opening";
import Mechanisms from "./roce-congestion-host-vs-switch/Mechanisms";
import Compare from "./roce-congestion-host-vs-switch/Compare";
import Closing from "./roce-congestion-host-vs-switch/Closing";

/**
 * RoCE 혼잡 제어: 스위치가 멈추게 할까, 서버가 덜 보낼까 (hw-infra, rdma-roce 다음 글)
 *
 * 쇼츠형 설명(ShortExplainer)으로 방향(요청·신호·데이터)을 먼저 보이고, 문단은 이유와 깨지는 곳만 쓴다.
 * 장면 데이터: ./roce-congestion-host-vs-switch/viz/congestion.shorts.ts, viz/inference.shorts.ts (감사: node scripts/audit-short-explainer.mjs)
 * 짝글: /cs/gpu/rdma-congestion-signals (신호별 비교와 손실을 견디는 전송). 이 글이 pfc-dcqcn 설명을 소유하고 짝글은 신호별 비교를 소유한다.
 * 공유 숫자(모두 설명용 가정, 실측 아님): 보내는 서버 4대 × 100G → 받는 서버 1대 100G. 쌓이는 속도 400 − 100 = 300Gbps = 37.5KB/µs.
 *   포트 큐 3MB → 3,000 ÷ 37.5 = 80µs. 멈춤선 2MB → 53.3µs. 표시 시작 500KB → 13.3µs.
 *   멈춤 요청이 듣는 데 2µs × 포트당 12.5KB/µs × 4포트 = 100KB 여유 버퍼. 반응 10µs면 500 + 375 = 875KB, 50µs면 500 + 1,875 = 2,375KB(멈춤선 2,000KB 초과).
 * 공급자 표(한 스위치 공급자의 자체 측정, 서버 2대·스위치 1대, 2025-05-19 글을 2026-12-24에 열어 확인):
 *   처리량 10.7 ÷ 8.39 = 1.275(동시 100), P90 지연 (0.113 − 0.090) ÷ 0.113 = 20.4%(동시 50), 첫 토큰 시간은 다섯 지점 모두 InfiniBand가 낮음(동시 20에서 0.94 대 0.76, +23.7%).
 * 논문이 보고한 값은 모두 "저자 평가"로 쓴다(IRN 6~83%, 분리 서빙 KV 1.13GB·약 90Gbps). 출처 주소는 등록 모듈 EVIDENCE에만 둔다.
 */
export default function RoceCongestionHostVsSwitchArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanisms />
      <Compare />
      <Closing />
    </div>
  );
}
