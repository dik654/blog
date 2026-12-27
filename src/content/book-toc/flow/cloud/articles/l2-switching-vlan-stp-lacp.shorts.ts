// 장면 1 overview, 장면 2 mac-learning, 장면 3 vlan-tag, 장면 4 vlan-config, 장면 5 trunk-mismatch, 장면 6 svi,
// 장면 7 loop-storm, 장면 8 stp, 장면 9 lacp, 장면 10 port-access, 장면 11 triage, 장면 12 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/l2-switching-vlan-stp-lacp. 장 그림(cl-packet-path)의 "L2 스위칭" 칸(C1·R0)을 확대한다.
 * 주인공은 장 층과 같은 "요청 하나"(C0·R0, 분홍 원 pulse)이고 role만 바뀐다. 스위치는 C1·R0에 계속 남는다.
 * 숫자(300초, VLAN 20, 4바이트, 10.0.10.1, 4096, 10G, MAC 1개, 24비트)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_packet-finds-path_contract.md
 */
const ZOOM = { path: ["Cloud", "패킷의 길", "L2 스위칭"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string): ShortNode => N("req", "요청 하나", role, C[0], R[0], "accent");
const SW = (role: string, tone: Tone = "base"): ShortNode => N("sw", "스위치", role, C[1], R[0], tone);
const B = (role: string, tone: Tone = "base"): ShortNode => N("b", "서버 B", role, C[0], R[1], tone);
const TABLE = (role: string, tone: Tone = "store"): ShortNode => N("table", "MAC 테이블", role, C[1], R[1], tone);
const TRUNK = (role: string, tone: Tone = "base"): ShortNode => N("trunk", "trunk", role, C[1], R[2], tone);
const SW2 = (role: string, tone: Tone = "base"): ShortNode => N("sw2", "옆 스위치", role, C[0], R[1], tone);

const IN: ShortEdge = { from: "req", to: "sw" };
const RING: readonly ShortEdge[] = [IN, { from: "sw", to: "sw2", dir: "both" }, { from: "sw2", to: "sw3", dir: "both" }, { from: "sw", to: "sw3", dir: "both" }];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-cl-l2",
  tag: "L2 스위칭",
  question: "옆 서버에 왜 안 닿을까?",
  scenes: [
    {
      label: "증상",
      title: "링크 불은 켜졌는데 ping이 안 간다",
      subtitle: "먼저 볼 곳은 스위치",
      diagram: { nodes: [REQ("프레임이 된다"), SW("어느 포트로?"), B("안 닿음", "warn")], edges: [IN, { from: "sw", to: "b", dashed: true }], pulses: [{ from: "req", to: "sw", kind: "request" }], zoom: ZOOM, highlight: ["sw"] },
      takeaway: "**요청 하나**가 갈 포트는 **스위치**가 정한다",
      narration: "요청 하나가 프레임이 되어 스위치에 들어왔는데 서버 B에 닿지 않는다. 어느 포트로 내보낼지 정하는 규칙부터 본다.",
      mentions: ["요청 하나", "스위치", "서버 B"],
    },
    {
      label: "배우기",
      title: "출발지를 배우고 목적지를 찾는다",
      subtitle: "모르면 모두에게",
      diagram: { nodes: [REQ("프레임"), SW("배우고 찾음", "accent"), B("2번 포트"), TABLE("MAC → 포트")], edges: [IN, { from: "sw", to: "table" }, { from: "sw", to: "b" }], pulses: [{ from: "sw", to: "table", kind: "payload" }], zoom: ZOOM, highlight: ["table"] },
      takeaway: "**MAC 테이블**에 있으면 한 포트, 없으면 모두에게",
      narration: "스위치는 출발지 MAC을 MAC 테이블에 적고 목적지를 찾는다. 서버 B가 표에 없으면 들어온 포트를 뺀 모든 포트로 복사하며, 항목은 흔히 300초 뒤 지워진다.",
      mentions: ["스위치", "MAC 테이블", "서버 B"],
    },
    {
      label: "VLAN",
      title: "번호표가 퍼지는 범위를 끊는다",
      subtitle: "trunk에서는 태그",
      diagram: { nodes: [REQ("VLAN 20"), SW("VLAN별 표"), B("VLAN 20"), TABLE("VLAN마다"), TRUNK("태그 4바이트", "accent")], edges: [IN, { from: "sw", to: "table" }, { from: "sw", to: "b" }, { from: "table", to: "trunk", dir: "none" }], zoom: ZOOM, highlight: ["trunk"] },
      takeaway: "**trunk**는 **VLAN 20** 번호를 태그로 붙여 나른다",
      narration: "flooding은 VLAN 안에서만 퍼진다. 요청 하나가 VLAN 20에 속하면 trunk를 건널 때 태그 4바이트를 달고 간다.",
      mentions: ["VLAN 20", "trunk", "태그 4바이트", "요청 하나"],
    },
    {
      label: "설정",
      title: "포트에 넣고 세 곳을 확인한다",
      subtitle: "저장은 확인 뒤",
      diagram: { nodes: [REQ("VLAN 20"), SW("설정 중"), N("port", "서버 포트", "VLAN 20", C[0], R[1], "accent"), TABLE("MAC 학습"), TRUNK("허용에 20")], edges: [IN, { from: "sw", to: "port" }, { from: "sw", to: "table" }, { from: "table", to: "trunk", dir: "none" }], zoom: ZOOM, highlight: ["port"] },
      takeaway: "**서버 포트**, trunk, MAC 테이블을 보고 저장한다",
      narration: "서버 포트가 VLAN 20인지, trunk 허용 목록에 20이 있는지, MAC 테이블에 학습됐는지 차례로 본 뒤 startup 설정에 저장한다.",
      mentions: ["서버 포트", "trunk", "MAC 테이블", "VLAN 20"],
    },
    {
      label: "어긋남",
      title: "한쪽 목록이 다르면 조용히 죽는다",
      subtitle: "링크는 Up",
      diagram: { nodes: [REQ("버려진다"), SW("허용 10, 20"), { ...B("안 닿음", "warn"), y: R[2] }, SW2("허용 10만", "warn")], edges: [IN, { from: "sw", to: "sw2" }, { from: "sw2", to: "b", dashed: true, dir: "none" }], pulses: [{ from: "sw", to: "sw2", kind: "request" }], zoom: ZOOM, highlight: ["sw2"] },
      takeaway: "**옆 스위치**의 허용 목록에 20이 없으면 버려진다",
      narration: "스위치는 VLAN 20을 보내는데 옆 스위치가 허용 10만이면 서버 B에 닿지 않는다. native 번호가 다르면 두 VLAN이 섞인다.",
      mentions: ["스위치", "옆 스위치", "허용 10만", "서버 B"],
    },
    {
      label: "SVI",
      title: "다른 VLAN은 게이트웨이를 거친다",
      subtitle: "IP를 보고 넘긴다",
      diagram: { nodes: [REQ("다른 VLAN으로"), SW("L2는 못 넘김"), N("svi", "SVI", "10.0.10.1", C[0], R[1], "accent"), N("l3", "L3 스위치", "경로표", C[1], R[1])], edges: [IN, { from: "req", to: "svi" }, { from: "svi", to: "l3" }], pulses: [{ from: "req", to: "svi", kind: "request" }], zoom: ZOOM, highlight: ["svi", "l3"] },
      takeaway: "**L3 스위치**의 **SVI**가 VLAN 사이를 잇는다",
      narration: "다른 VLAN으로 갈 요청 하나는 게이트웨이 SVI로 간다. L3 스위치가 경로표로 넘기고 MAC은 새로 쓴다.",
      mentions: ["요청 하나", "SVI", "L3 스위치", "경로표"],
    },
    {
      label: "고리",
      title: "선 하나가 더 꽂히면 끝없이 돈다",
      subtitle: "프레임에는 TTL이 없다",
      diagram: { nodes: [REQ("복사본 증가"), SW("모두에게", "warn"), SW2("모두에게", "warn"), N("sw3", "셋째 장비", "선이 하나 더", C[1], R[1], "warn")], edges: RING, pulses: [{ from: "sw", to: "sw2", kind: "request" }, { from: "sw2", to: "sw3", kind: "request", delay: 0.4 }, { from: "sw3", to: "sw", kind: "request", delay: 0.8 }], zoom: ZOOM, highlight: ["sw3"] },
      takeaway: "**선이 하나 더** 생기면 복사본이 멈추지 않는다",
      narration: "셋째 장비로 선이 하나 더 이어지면 요청 하나의 복사본이 돌고 또 복사된다. 망 전체가 느려지니 방금 꽂은 선부터 뽑는다.",
      mentions: ["셋째 장비", "선이 하나 더", "요청 하나"],
    },
    {
      label: "STP",
      title: "루트를 뽑고 남는 포트를 막는다",
      subtitle: "우선순위로 정한다",
      diagram: { nodes: [REQ("한 길로"), SW("루트 · 4096", "accent"), SW2("STP 예비 길"), N("sw3", "셋째 장비", "포트 막음", C[1], R[1], "muted")], edges: [IN, { from: "sw", to: "sw2", dir: "both" }, { from: "sw2", to: "sw3", dir: "none", dashed: true, label: "막음" }, { from: "sw", to: "sw3", dir: "both" }], zoom: ZOOM, highlight: ["sw"] },
      takeaway: "**STP**는 루트까지 가장 싼 길만 남긴다",
      narration: "STP는 브리지 ID가 가장 작은 스위치를 루트로 뽑는다. 우선순위를 4096으로 낮춰 루트를 정하면 남는 길은 포트 막음으로 끊긴다.",
      mentions: ["STP", "루트", "4096", "포트 막음"],
    },
    {
      label: "묶음",
      title: "두 선을 다 쓰려면 묶는다",
      subtitle: "흐름마다 선 하나",
      diagram: { nodes: [REQ("해시로 선 선택"), SW("묶음으로 받음"), N("l0", "선 0", "10G", C[0], R[1], "accent"), N("l1", "선 1", "10G", C[1], R[1])], edges: [{ from: "req", to: "l0" }, { from: "req", to: "l1" }, { from: "l1", to: "sw" }], pulses: [{ from: "req", to: "l0", kind: "request" }], zoom: ZOOM, highlight: ["l0", "l1"] },
      takeaway: "**요청 하나**의 흐름은 **선 0** 하나만 탄다",
      narration: "LACP로 묶어도 요청 하나의 흐름은 해시가 고른 선 0에만 실린다. 선 1은 다른 흐름의 몫이라 흐름 하나는 10G를 넘지 못한다.",
      mentions: ["요청 하나", "선 0", "선 1", "10G"],
    },
    {
      label: "접근",
      title: "몇 대인지 세고 누구인지 묻는다",
      subtitle: "포트 보안과 802.1X",
      diagram: { nodes: [REQ("기기가 꽂힘"), SW("포트를 지킴"), N("sec", "포트 보안", "MAC 최대 1개", C[0], R[1]), N("rad", "인증 서버", "802.1X", C[1], R[1], "store")], edges: [IN, { from: "sw", to: "rad" }, { from: "req", to: "sec", dir: "none" }], pulses: [{ from: "sw", to: "rad", kind: "request" }], zoom: ZOOM, highlight: ["sec", "rad"] },
      takeaway: "**포트 보안**은 수를, **인증 서버**는 신원을 가린다",
      narration: "포트 보안은 한 포트의 MAC 수를 제한한다. 802.1X를 켠 스위치는 인증 서버가 허락하기 전에는 인증 프레임만 지나게 한다.",
      mentions: ["포트 보안", "MAC", "인증 서버", "802.1X", "스위치"],
    },
    {
      label: "좁히기",
      title: "표 한 줄이 고장 자리를 가른다",
      subtitle: "싼 확인부터",
      diagram: { nodes: [REQ("다시 추적"), SW("링크 → VLAN"), B("안 닿음", "warn"), TABLE("VLAN 1에 보임", "warn")], edges: [IN, { from: "sw", to: "table" }, { from: "sw", to: "b", dashed: true }], zoom: ZOOM, highlight: ["table"] },
      takeaway: "**서버 B**가 **VLAN 1에 보임**이면 포트 설정이다",
      narration: "링크, VLAN, MAC 테이블 순으로 본다. 서버 B의 MAC이 VLAN 1에 보임 상태라면 포트 설정이 빠진 것이다.",
      mentions: ["링크", "MAC 테이블", "서버 B", "VLAN 1에 보임"],
    },
    {
      label: "한계",
      title: "예시와 표준 사이의 선을 긋는다",
      subtitle: "장비 설명서로 확인",
      diagram: { nodes: [REQ("다음 망으로"), SW("계열마다 다름"), N("std", "IEEE 표준", "원문 미대조", C[0], R[1], "warn"), N("vx", "VXLAN", "24비트 번호", C[1], R[1], "muted")], edges: [IN], zoom: ZOOM, highlight: ["std", "vx"] },
      takeaway: "**IEEE 표준** 원문은 대조하지 못했다",
      narration: "명령은 계열마다 다르고 IEEE 표준 원문은 미대조다. VLAN 번호가 모자라면 VXLAN처럼 24비트 번호를 쓰는 방식이 있다.",
      mentions: ["IEEE 표준", "VXLAN", "24비트"],
    },
  ],
};
