import Opening from "./dc-network-equipment-field-guide/Opening";
import Silicon from "./dc-network-equipment-field-guide/Silicon";
import Boxes from "./dc-network-equipment-field-guide/Boxes";
import Cabling from "./dc-network-equipment-field-guide/Cabling";
import Rack from "./dc-network-equipment-field-guide/Rack";

/**
 * 데이터센터 네트워크 장비 실물 편: 모델명 읽는 법과 가격의 구조
 *
 * 절마다 h2 바로 아래에 쇼츠형 장면 묶음(ShortExplainer)을 먼저 보이고, 문단은 이유와 한계를 쓴다. 원리는 기존 글을 가리킨다.
 * 글 머리 큰 그림: src/content/book-toc/flow/cloud/articles/dc-network-equipment-field-guide.shorts.ts(장면 하나 = 절 하나).
 * 장면 데이터: ./dc-network-equipment-field-guide/viz/*.shorts.ts (감사: node scripts/audit-short-explainer.mjs)
 * 근거: 공급자 데이터시트·제품 페이지, 판매점 공개 가격 페이지(전부 2026-12-25 확인), BGP 경로표 관측(2026-12-25), 한 시장 조사 기관 집계. 주소는 등록 모듈 EVIDENCE.
 * 가격 규칙: 본문에는 자릿수·배수·비율만 쓰고 달러 단위 값은 근거 장부에만 둔다. 가격 종류(정가/판매점/호환/중고)와 확인일을 밝힌다.
 * 공유 숫자: 48 + 8 포트(48×25G + 8×100G = 2.0 Tbps), 방화벽 39 → 9 → 6 Gbps, 64포트 → 모듈 64 + 128,
 *           인터넷 경로 약 110만(1,095,658, 2026-12-25 한 관측점), 일반 랙 서버 링크 20 × 2 = 40, 상향 2 × 4 = 8.
 * 절 id: overview slots switch-specs silicon model-names edge-router firewall-numbers adc nic-dpu optics price-kinds rack-math scale-examples checklist.
 * 후속 편(optics-cabling-field-guide)이 생기면 optics 절 끝 주석 자리에 링크를 건다.
 */
export default function DcNetworkEquipmentFieldGuideArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Silicon />
      <Boxes />
      <Cabling />
      <Rack />
    </div>
  );
}
