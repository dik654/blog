import Opening from "./ai-fabric-ecmp-skew-and-placement/Opening";
import Mechanism from "./ai-fabric-ecmp-skew-and-placement/Mechanism";
import Field from "./ai-fabric-ecmp-skew-and-placement/Field";
import Limits from "./ai-fabric-ecmp-skew-and-placement/Limits";

/**
 * 링크는 남는데 한 줄만 넘친다: AI 망의 ECMP 쏠림과 배선·배치
 *
 * 쇼츠형 설명(ShortExplainer)을 먼저 보이고, 문단은 이유와 한계만 쓴다. 계산은 CalculationWalkthrough로 푼다.
 * 장면 데이터: ./ai-fabric-ecmp-skew-and-placement/viz/ecmp-skew.shorts.ts (spec id ai-fabric-ecmp-skew, 감사: node scripts/audit-short-explainer.mjs)
 * 근거(모두 2026-12-24에 열어 확인, 주소는 등록 모듈 EVIDENCE): Meta 학습 전용 RoCE 망 운영 논문, Alibaba 학습 망 논문(2계층 듀얼 플레인)·
 *   가상화 NIC 논문·스토리지 RDMA 운영 논문, Tencent 학습 인프라 논문, ByteDance 대규모 학습 논문, Azure 스토리지 RDMA 논문,
 *   Oracle 블로그(2025, 웹 아카이브 사본), 사쿠라인터넷 논문, PFN 발표 슬라이드. 노트: .ops-logs/commodity-ai-network-cases.md
 * 앞선 글: roce-congestion-host-vs-switch(넘친 뒤), rdma-congestion-signals(신호). 이 글은 넘치기 전의 길 나누기만 맡는다.
 * 다음 글(ethernet-ai-fabric-cases)이 패킷 살포·스케줄드 패브릭·층 질문을 맡으므로 여기서는 재서술하지 않는다.
 * 공유 숫자(모두 설명용 가정, 실측 아님): 서버 A·B 각 GPU 8개·400G NIC 8장, 리프 L1·L2, L1에서 올라가는 800G 링크 4개(용량 3,200G),
 *   A→B 한 방향 큰 흐름 8개(400G, 총량 3,200G, 가입비 1:1). 이상적 분배는 링크마다 2개.
 *   - 정확히 2개씩 나뉠 확률 8! ÷ (2!)⁴ ÷ 4⁸ = 2,520 ÷ 65,536 ≈ 3.85%. 최대 링크 흐름 수 분포: 3개 51.3%, 4개 34.0%, 5개 이상 약 10.9%. 빈 링크가 생길 확률 37.7%.
 *   - 한 번의 던지기 [3,2,1,2]: 링크 ① 요구 1,200G, 흐름당 800 ÷ 3 ≈ 267G(67%), 집합 통신 시간 400 ÷ 267 ≈ 1.5배, 흐른 총량 2,800G(87.5%).
 *   - 가장 붐비는 링크 ÷ 평균: 8개 1.77, 32개 1.37, 128개 1.19(정확 계산), 1,000개 1.06(20,000번 모의실험). 링크 용량이 흐름 4개분(1,600G)이면 최대 4개 이하일 확률 89.1%.
 *   - 레일 배선(NIC ①~④는 L1, ⑤~⑧은 L2)이면 번호가 같은 8쌍 중 올라가는 흐름 0개.
 * 사례의 숫자(당사자 자체 측정): Meta 연결 수 15·4개, 모의 1,000흐름·16링크 최대-평균 1.2 초과, QP 확장+QP 해시 AllReduce 최대 40%, 1:2→1:1.125, 조각난 배치 30% 넘는 하락.
 *   Alibaba 학습 망 96.3%, 쏠림 3배, 큐 91.8% 감소, 34.7%, 링크 고장 0.057%·0.051%, 깜빡임 5천~6만/일, 이중 ToR 6.25%·9초. Alibaba NIC 0.72% 대 6%·14%.
 *   Tencent 19~37%, ECN 계수기 5초, 26시간, PCIe 고장 효율 절반. ByteDance 400G→200G 둘 분할. Oracle 깜빡임 10~15초. Pangu TCP 50%·타임아웃 16초→4배.
 */
export default function AiFabricEcmpSkewAndPlacementArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
