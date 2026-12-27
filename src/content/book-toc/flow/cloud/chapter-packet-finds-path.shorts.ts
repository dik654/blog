import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 층(2권 1부 1장 패킷이 길을 찾는다) 흐름. 부 층의 이 장 칸을 확대한 것이라 zoom.origin이 그 상자 가운데(222, 25)다.
 * 장면 i ↔ 본문 절: l2-switching-vlan-stp-lacp, ip-addressing-arp-routing-basics, firewall-policy-nat-ha, l4-l7-load-balancing, software-l4-balancer-internals (맨 앞 장면은 도입, target null).
 * 값은 해당 절 글의 것이다: VLAN 20, 게이트웨이 ARP와 최장 접두, 443, VIP, 연결표와 일관 해시 표.
 */
const ZOOM = { path: ["Cloud", "2권", "패킷의 길"], origin: { x: 222, y: 25 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone });
const A1 = (role = "MAC과 VLAN", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a1", label: "L2 스위칭", role, x: C[1], y: R[0], tone });
const A2 = (role = "다음 홉", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a2", label: "주소·라우팅", role, x: C[1], y: R[1], tone });
const A3 = (role = "통과 판단", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a3", label: "방화벽", role, x: C[0], y: R[1], tone });
const A4 = (role = "서버 고르기", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a4", label: "부하 분산", role, x: C[0], y: R[2], tone });
const A5 = (role = "여러 대", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a5", label: "분산기 늘리기", role, x: C[1], y: R[2], tone });

export const CLOUD_CHAPTER_PACKET_FINDS_PATH_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-packet-path",
  tag: "패킷의 길",
  question: "패킷은 어떻게 길을 찾나?",
  scenes: [
    {
      label: "출발",
      title: "요청이 선을 타고 서버를 찾아간다",
      subtitle: "패킷의 다섯 관문",
      diagram: {
        nodes: [REQ("밖으로 나선다", "accent"), A1(), A2(), A3(), A4(), A5()],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**요청 하나**는 스위치, 라우터, 방화벽, 분산기를 차례로 지난다",
      narration: "요청 하나가 서버에 닿으려면 L2 스위칭으로 같은 망을 건너고, 주소·라우팅으로 다른 망에 가며, 방화벽을 통과한 다음 부하 분산이 서버를 고른다. 분산기 늘리기는 그 분산기 한 대가 모자랄 때의 이야기다.",
      mentions: ["요청 하나", "L2 스위칭", "주소·라우팅", "방화벽", "부하 분산", "분산기 늘리기"],
    },
    {
      label: "L2",
      title: "같은 스위치인데 옆 서버에 안 닿는다",
      subtitle: "MAC 표와 VLAN이 포트를 정한다",
      diagram: {
        nodes: [REQ("프레임이 된다"), A1("VLAN 20", "accent"), A2(), A3(), A4(), A5()],
        edges: [{ from: "req", to: "a1" }],
        pulses: [{ from: "req", to: "a1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a1"],
      },
      takeaway: "**L2 스위칭**은 출발지를 배우고 **VLAN 20** 안에서 목적지를 찾는다",
      narration: "L2 스위칭에서 스위치는 출발지 MAC을 배워 표에 적고 목적지를 찾는다. 모르면 모두에게 보내되 그 범위는 VLAN이 막으므로, VLAN 20에 있어야 할 서버가 VLAN 1에 보이면 링크는 살아 있어도 닿지 않는다.",
      mentions: ["L2 스위칭", "VLAN 20"],
    },
    {
      label: "주소",
      title: "옆 서버는 되는데 다른 망만 안 된다",
      subtitle: "마스크, ARP, 경로가 다음을 정한다",
      diagram: {
        nodes: [REQ("망 밖으로"), A1(), A2("게이트웨이", "accent"), A3(), A4(), A5()],
        edges: [{ from: "a1", to: "a2" }],
        pulses: [{ from: "a1", to: "a2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a2"],
      },
      takeaway: "**주소·라우팅**은 망 밖 패킷을 **게이트웨이**의 MAC에 실어 보낸다",
      narration: "마스크로 같은 망인지 가리고, 다른 망이면 ARP로 게이트웨이의 MAC을 묻는다. 주소·라우팅에서 IP 목적지는 그대로 둔 채 게이트웨이에 맡기고, 라우터는 가장 길게 맞는 경로를 고른다.",
      mentions: ["주소·라우팅", "게이트웨이"],
    },
    {
      label: "방화벽",
      title: "443을 열었는데 접속이 안 된다",
      subtitle: "허용, 연결 기억, 주소 변환",
      diagram: {
        nodes: [REQ("통과를 묻는다"), A1(), A2(), A3("443 허용", "accent"), A4(), A5()],
        edges: [{ from: "a2", to: "a3" }],
        pulses: [{ from: "a2", to: "a3", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a3"],
      },
      takeaway: "**방화벽**의 **443 허용**은 지나야 할 칸 가운데 하나를 통과한 것일 뿐이다",
      narration: "방화벽은 보낼지 정하기, 연결 적어 두기, 주소 고쳐 쓰기를 따로 한다. 443 허용 답을 받아도 주소 변환, 돌아오는 길, 서버가 듣는 포트에서 막힐 수 있다.",
      mentions: ["방화벽", "443 허용"],
    },
    {
      label: "분산",
      title: "서버를 빼야 하는데 끊기면 안 된다",
      subtitle: "VIP, 상태 검사, 비우기",
      diagram: {
        nodes: [REQ("주소 하나로"), A1(), A2(), A3(), A4("VIP", "accent"), A5()],
        edges: [{ from: "a3", to: "a4" }],
        pulses: [{ from: "a3", to: "a4", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a4"],
      },
      takeaway: "**부하 분산**은 **VIP** 하나를 갖고 살아 있는 서버를 골라 넘긴다",
      narration: "사용자가 아는 주소는 어느 서버의 것도 아닌 VIP다. 부하 분산은 요청을 받을 서버를 고르고, 따로 상태를 확인하며, 뺄 서버는 비운 뒤에 뺀다.",
      mentions: ["부하 분산", "VIP"],
    },
    {
      label: "증설",
      title: "분산기를 하나 빼자 연결이 끊겼다",
      subtitle: "연결표와 일관 해시 표 두 겹",
      diagram: {
        nodes: [REQ("분산기 여럿"), A1(), A2(), A3(), A4(), A5("연결표+해시", "accent")],
        edges: [{ from: "a4", to: "a5" }],
        pulses: [{ from: "a4", to: "a5", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a5"],
      },
      takeaway: "**분산기 늘리기**는 **연결표+해시** 두 겹으로 같은 서버를 고른다",
      narration: "라우터는 연결을 기억하지 않아 분산기 목록이 바뀌면 같은 연결이 다른 분산기로 갈 수 있다. 분산기 늘리기는 연결표+해시 구조로, 이미 시작한 연결은 연결표가 지키고 처음 보는 패킷은 모두가 똑같이 계산한 해시 표가 맡는다.",
      mentions: ["분산기 늘리기", "연결표+해시"],
    },
  ],
};
