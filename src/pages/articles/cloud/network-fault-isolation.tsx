import Opening from "./network-fault-isolation/Opening";
import Ladder from "./network-fault-isolation/Ladder";
import Transport from "./network-fault-isolation/Transport";
import Tools from "./network-fault-isolation/Tools";
import Closing from "./network-fault-isolation/Closing";

/**
 * 망 고장 좁히기: "인터넷이 안 된다"에서 원인 한 칸까지
 *
 * 절마다 짧은 장면 묶음(ShortExplainer)을 먼저 보이고, 문단은 이유와 함정만 쓴다.
 * 장면 데이터: ./network-fault-isolation/viz/*.shorts.ts (감사: node scripts/audit-short-explainer.mjs)
 * 지도 카드: src/content/netops-map/cards-troubleshoot.ts 전부, cards-transport.ts의 ping-ok-https-fail·syn-retry-vs-rst·mtu-blackhole.
 * 근거: RFC 9293(TCP), RFC 1191·2923·4821(Path MTU), RFC 792(ICMP), tcp(7), ping(8), tcpdump(1), traceroute(8), Google SRE 책.
 * 공유 사례: 내 서버 10.0.10.25/24, 게이트웨이 10.0.10.1, 외부 IP 203.0.113.10(문서용 대역), 이름 app.example.com.
 *           MTU 1500 − 40 = MSS 1460. 새 회선 구간 MTU 1400(가정) → MSS 1360. ping -s 1372(+28 = 1400) 통과, 1472(+28 = 1500) 실패.
 *           SYN 재전송 1·2·4·8·16·32초 뒤, 마지막 대기 64초 → 합 127초(Linux 기본 tcp_syn_retries 6).
 */
export default function NetworkFaultIsolationArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Ladder />
      <Transport />
      <Tools />
      <Closing />
    </div>
  );
}
