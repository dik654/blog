import Opening from "./ip-addressing-arp-routing-basics/Opening";
import Address from "./ip-addressing-arp-routing-basics/Address";
import Routing from "./ip-addressing-arp-routing-basics/Routing";
import Choice from "./ip-addressing-arp-routing-basics/Choice";
import Field from "./ip-addressing-arp-routing-basics/Field";

/**
 * 주소와 라우팅 기초: ARP, 서브넷 계산, 경로 고르기
 *
 * 쇼츠형 설명(ShortExplainer) 글. 절마다 짧은 장면 묶음을 먼저 보이고, 문단은 이유·함정·확인 명령을 쓴다.
 * 장면 데이터: ./ip-addressing-arp-routing-basics/viz/*.shorts.ts (감사: node scripts/audit-short-explainer.mjs)
 * 근거: RFC 826(ARP), 5227(주소 충돌 탐지), 4861(NDP), 4291(IPv6 주소), 4632(CIDR), 3021(/31), 1812(가장 긴 일치),
 *       2328(OSPFv2), 4271(BGP-4), 2992(ECMP 해시), 7938(데이터센터 BGP), Linux 커널 문서 ip-sysctl, ip-route(8)·ip-neighbour(8)·arping(8).
 * 벤더 값은 "Cisco IOS 계열 예시"로만 쓰고 출력은 모두 (예시 출력)이다.
 * 공유 숫자(모두 가정):
 *   ARP 절: 서버 A 10.0.1.10/24 …0A, 서버 B 10.0.1.20 …0B, 게이트웨이 10.0.1.1 …01, 다른 망 목적지 192.0.2.10.
 *   서브넷 절: 10.0.1.0/24 → /25 둘(128개) → /26 넷(64개, 경계 0·64·128·192) → 조각마다 62대, /27 = 32개·30대, /30 = 4개·2대, /31 = 2개·2대.
 *   오설정 절: 새 서버 10.0.1.70, 맞는 값 /26·게이트웨이 10.0.1.65, 같은 망 이웃 10.0.1.100, 다른 망 10.0.1.130.
 *   IPv6 절: 2001:db8:1::a → 2001:db8:1::b, 그룹 ff02::1:ff00:b.
 *   경로 절: 192.168.1.0/24 · 192.168.1.128/25 · 0.0.0.0/0, 목적지 192.168.1.130 → /25. 관리 거리 정적 1 · OSPF 110. 비용 10 대 20.
 *           OSPF 링크 비용 1–2: 10 · 2–3: 10 · 1–3: 30. AS 65001·65002·65003. ECMP 흐름 넷 → 0·1·1·0.
 */
export default function IpAddressingArpRoutingBasicsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Address />
      <Routing />
      <Choice />
      <Field />
    </div>
  );
}
