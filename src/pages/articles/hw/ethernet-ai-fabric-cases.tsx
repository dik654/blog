import Opening from "./ethernet-ai-fabric-cases/Opening";
import Scheduled from "./ethernet-ai-fabric-cases/Scheduled";
import Opposite from "./ethernet-ai-fabric-cases/Opposite";
import Limits from "./ethernet-ai-fabric-cases/Limits";

/**
 * 이더넷으로 AI 망을 지은 회사들: 무엇을 그대로 두고 무엇을 바꿨나 (사례편)
 *
 * 쇼츠 장면: ./ethernet-ai-fabric-cases/viz/{spray,scheduled,layers}.shorts.ts
 *   (spec id ethernet-spray-reorder, ethernet-scheduled-fabric, ethernet-which-layer-open, 감사: node scripts/audit-short-explainer.mjs)
 * 근거(2026-12-24에 직접 열어 확인): Meta DSF 엔지니어링 글, Meta RoCE 학습 망 논문(DCQCN 끔·22µs·QP scaling),
 *   AWS SRD 논문과 EFA 문서, Google Falcon·Swift 논문, Alibaba Stellar·Solar·HPN 논문, Tencent Astral 논문,
 *   NVIDIA Cumulus 문서와 개발자 블로그 둘, Oracle·NVIDIA 공동 글.
 *   Broadcom·Arista 페이지는 열리지 않아 앞선 조사 노트(.ops-logs/commodity-ai-network-cases.md)의 읽은 내용을 따랐다(글 끝 "확인하지 못한 것").
 * 쓰지 않은 것: xAI 보도자료, 사쿠라인터넷, PFN(요약 도구로만 읽음), Alibaba HPN·Stellar의 PFC 사용 여부(원문에 없음).
 * 소유 범위: 순서 복원의 위치, 스케줄드 패브릭, 같은 진단의 반대 결론, 층으로 본 "이더넷 기반". ECMP 쏠림·배선은 ai-fabric-ecmp-skew-and-placement,
 *   혼잡 제어 원리는 roce-congestion-host-vs-switch·rdma-congestion-signals가 소유한다.
 * 숫자 규칙: 수치는 논문·공급자의 자체 측정으로 표시하고, 이 글이 만든 값은 "서버 16대" 설명용 가정 하나뿐이다.
 */
export default function EthernetAiFabricCasesArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Scheduled />
      <Opposite />
      <Limits />
    </div>
  );
}
