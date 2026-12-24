import Opening from "./firewall-policy-nat-ha/Opening";
import State from "./firewall-policy-nat-ha/State";
import Nat from "./firewall-policy-nat-ha/Nat";
import Ha from "./firewall-policy-nat-ha/Ha";

/**
 * 방화벽 정책·NAT·이중화: 443을 열었는데 안 될 때
 *
 * 절마다 쇼츠형 장면 묶음(ShortExplainer) 하나를 먼저 보이고, 문단은 이유·확인 명령·함정을 쓴다.
 * 장면 데이터: ./firewall-policy-nat-ha/viz/*.shorts.ts (감사: node scripts/audit-short-explainer.mjs)
 * 근거: NIST SP 800-41 Rev.1, RFC 3022·4787·9568·3704, Linux nf_conntrack-sysctl·ip-sysctl 문서, nft(8)·conntrack(8).
 * 공유 숫자(주소는 모두 문서용, 가정): 클라이언트 198.51.100.7:51000 → 공개 주소 203.0.113.10:443 → DNAT → 10.0.0.5:8443,
 *           나갈 때 10.0.0.5:40001 → 192.0.2.1:61001, 포트 65,536 − 1,024 = 64,512개,
 *           conntrack 기본값 TCP 유휴 432,000초·UDP 30초/120초, 하트비트 1초·우선순위 100 → 3 × 1 + 0.609 = 3.609초.
 */
export default function FirewallPolicyNatHaArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <State />
      <Nat />
      <Ha />
    </div>
  );
}
