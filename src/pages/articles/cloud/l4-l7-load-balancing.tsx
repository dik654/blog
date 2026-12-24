import Opening from "./l4-l7-load-balancing/Opening";
import Layers from "./l4-l7-load-balancing/Layers";
import Ops from "./l4-l7-load-balancing/Ops";
import Limits from "./l4-l7-load-balancing/Limits";

/**
 * L4·L7 부하 분산: 주소 하나 뒤에 서버 여러 대를 두는 법
 *
 * 절마다 쇼츠형 장면 묶음(ShortExplainer) 하나를 먼저 보이고, 문단은 이유·확인 명령·함정을 쓴다.
 * 장면 데이터: ./l4-l7-load-balancing/viz/*.shorts.ts (감사: node scripts/audit-short-explainer.mjs)
 * 근거: RFC 7239·9110·6265, PROXY protocol 명세, Linux ip-sysctl(arp_ignore·arp_announce)·IPVS 문서, Kubernetes Service 문서.
 * 공유 숫자(주소는 모두 문서용, 가정): VIP 203.0.113.20:443, 서버 A·B·C = 10.0.1.11~13:8080, 클라이언트 198.51.100.7,
 *           검사 5초마다·연속 3회 실패 15초·연속 2회 성공 10초·비우기 30초,
 *           해시 0~5: mod 3 → A(0,3) B(1,4) C(2,5), C 제거 뒤 mod 2 → 4개 이동(꼭 옮길 것은 2개), 일관 해시는 2개만 이동.
 */
export default function L4L7LoadBalancingArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Layers />
      <Ops />
      <Limits />
    </div>
  );
}
