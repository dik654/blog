// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/cloud-networking-request-path(1장 1.4절). 장 흐름의 "요청 경로" 칸(C0·R2)을 확대한 그림이다.
 * 주인공은 요청 하나(C0·R0)이고 관문은 이름 조회 → 경로표 → 허용 규칙 → 앞문 → 앱 → 데이터베이스 순으로 뱀 모양으로 놓는다.
 * 숫자(443, 5초, 128개, 10.0.0.0/24, 0.0.0.0/0)는 모두 글에 있는 값이다. 계약: .ops-logs/flow_cloud_ch1_contract.md
 */
const ZOOM = { path: ["Cloud", "책임과 경로", "요청 경로"], origin: { x: 66, y: 173 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "요청 하나", role, C[0], R[0], tone);
const DNS = (role: string, tone: Tone = "base", label = "이름 조회") => N("dns", label, role, C[1], R[0], tone);
const ROUTE = (role: string, tone: Tone = "base") => N("route", "경로표", role, C[1], R[1], tone);
const ALLOW = (role: string, tone: Tone = "base") => N("allow", "허용 규칙", role, C[0], R[1], tone);
const FRONT = (role: string, tone: Tone = "base") => N("front", "앞문", role, C[0], R[2], tone);
const APP = (role: string, tone: Tone = "base") => N("app", "앱 서버", role, C[1], R[2], tone);
const DB = (role: string, tone: Tone = "store") => N("db", "데이터베이스", role, C[1], R[3], tone);
const RELAY = (role: string, tone: Tone = "base") => N("relay", "출구 중계", role, C[0], R[3], tone);

const CHAIN: readonly ShortEdge[] = [
  { from: "req", to: "dns" },
  { from: "dns", to: "route" },
  { from: "route", to: "allow" },
  { from: "allow", to: "front" },
  { from: "front", to: "app" },
  { from: "app", to: "db" },
];
const OUT: ShortEdge = { from: "app", to: "relay", dashed: true };
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-cnet-path",
  tag: "1.4 요청 경로",
  question: "443 요청은 어디서 멈췄나?",
  scenes: [
    {
      label: "증상",
      title: "서버는 정상인데 요청은 5초 뒤 timeout",
      subtitle: "1절 · 증상",
      diagram: {
        nodes: [REQ("443 timeout", "warn"), ALLOW("443이 보임"), APP("상태 정상")],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**요청 하나**의 첫 실패 지점은 서버 상태만으로 알 수 없다",
      narration: "(가정) 요청 하나가 5초 뒤 timeout이 난다. 앱 서버는 정상이고 허용 규칙에 443도 보이지만, 어느 관문에서 처음 막혔는지는 아직 모른다.",
      mentions: ["요청 하나", "앱 서버", "허용 규칙", "443"],
    },
    {
      label: "네 관문",
      title: "이름·길·문지기·목적지를 차례로 본다",
      subtitle: "2절 · 네 관문",
      diagram: {
        nodes: [REQ("443 요청"), DNS("주소 찾기", "accent"), ROUTE("길 고르기", "accent"), ALLOW("문지기"), APP("목적지")],
        edges: [{ from: "req", to: "dns" }, { from: "dns", to: "route" }, { from: "route", to: "allow" }],
        pulses: [ask("req", "dns")],
        zoom: ZOOM,
        highlight: ["dns", "route"],
      },
      takeaway: "**이름 조회** 뒤에 **경로표**와 문지기를 거쳐 목적지로 간다",
      narration: "이름 조회가 주소를 돌려주면 경로표가 그 주소에 가장 잘 맞는 길을 고른다. 허용 규칙은 포트와 출발지를 검사한다.",
      mentions: ["이름 조회", "경로표", "허용 규칙"],
    },
    {
      label: "두 구역",
      title: "256개 주소를 앞 128개와 뒤 128개로 나눈다",
      subtitle: "3절 · 작은 사례(가정)",
      diagram: {
        nodes: [REQ("앞문으로만"), DNS("주소 찾기"), ROUTE("10.0.0.0/24"), ALLOW("문지기"), FRONT("앞 128개", "accent"), APP("뒤 128개"), DB("뒤 128개")],
        edges: [{ from: "req", to: "dns" }, { from: "dns", to: "route" }, { from: "route", to: "allow" }, { from: "allow", to: "front" }, { from: "front", to: "app" }, { from: "app", to: "db" }],
        pulses: [ask("front", "app")],
        zoom: ZOOM,
        highlight: ["front", "db"],
      },
      takeaway: "밖에서는 **앞문**으로만 들어오고 뒤 구역은 직접 못 닿는다",
      narration: "(가정) 앞 128개에는 앞문과 중계 장치를, 뒤 128개에는 앱 서버와 데이터베이스를 둔다. 바깥 사용자는 뒤쪽 주소로 바로 들어오지 못한다.",
      mentions: ["앞문", "128개", "앱 서버", "데이터베이스"],
    },
    {
      label: "두 방향",
      title: "들어오는 길과 나가는 길은 서로 다르다",
      subtitle: "4절 · 양방향",
      diagram: {
        nodes: [REQ("들어오는 길"), DNS("주소 찾기"), ROUTE("10.0.0.0/24"), ALLOW("문지기"), FRONT("들어오는 입구"), APP("정해진 포트"), DB("앱만 받음"), RELAY("나가기 전용", "accent")],
        edges: [...CHAIN, OUT],
        pulses: [ask("app", "relay")],
        zoom: ZOOM,
        highlight: ["relay"],
      },
      takeaway: "**출구 중계**로 나갈 수 있어도 밖에서 들어오지는 못한다",
      narration: "사설 앱 서버가 업데이트를 받으러 나갈 때는 출구 중계를 쓸 수 있다. 바깥에서 먼저 시작한 연결을 안으로 넘기는 앞문과는 역할이 다르다.",
      mentions: ["앱 서버", "출구 중계", "앞문"],
    },
    {
      label: "응답",
      title: "응답을 기억하는 규칙과 따로 보는 규칙",
      subtitle: "5절 · 상태",
      diagram: {
        nodes: [REQ("443 열림"), DNS("주소 찾기"), ROUTE("10.0.0.0/24"), ALLOW("응답 기억?", "accent"), FRONT("들어오는 입구"), APP("정해진 포트"), DB("앱만 받음"), RELAY("나가기 전용")],
        edges: [...CHAIN, OUT],
        pulses: [ask("front", "allow")],
        zoom: ZOOM,
        highlight: ["allow"],
      },
      takeaway: "**허용 규칙**은 방향과 상태 기억 여부까지 적어야 한다",
      narration: "어떤 허용 규칙은 연결을 기억해 응답을 돌려보내지만, 다른 규칙은 들어오는 쪽과 나가는 쪽을 따로 검사한다. 443을 열었다는 말만으로는 모자란다.",
      mentions: ["허용 규칙", "443"],
    },
    {
      label: "이름",
      title: "네 관문과 주소 공간에 이름을 붙인다",
      subtitle: "6절 · 이름",
      diagram: {
        nodes: [REQ("VPC·VNet 안"), DNS("DNS"), ROUTE("Route Table"), ALLOW("SG·NACL·NSG"), FRONT("Load Balancer", "accent"), APP("서브넷 안"), DB("서브넷 안"), RELAY("나가기 전용")],
        edges: [...CHAIN, OUT],
        zoom: ZOOM,
        highlight: ["route", "front"],
      },
      takeaway: "**VPC·VNet** 안에서 **서브넷**과 규칙의 이름이 정해진다",
      narration: "격리된 주소 공간은 VPC·VNet이고 그 안의 구획이 서브넷이다. 이름은 DNS가 주소로 바꾸고, 요청을 나누는 앞문은 Load Balancer다.",
      mentions: ["VPC·VNet", "서브넷", "DNS", "Load Balancer"],
    },
    {
      label: "진단",
      title: "DNS부터 응답까지 첫 막힌 관문을 찾는다",
      subtitle: "7절 · 추적",
      diagram: {
        nodes: [REQ("443 요청"), DNS("① 주소"), ROUTE("② 길"), ALLOW("③ 443 허용"), FRONT("④ 상태 검사"), APP("⑤ 사설 포트"), DB("⑥ 응답 확인"), RELAY("나가기 전용", "muted")],
        edges: [...CHAIN, OUT],
        pulses: [ask("req", "dns"), { ...ask("dns", "route"), delay: 0.4 }, { ...ask("route", "allow"), delay: 0.8 }, { ...ask("allow", "front"), delay: 1.2 }],
        zoom: ZOOM,
        highlight: ["dns", "front"],
      },
      takeaway: "규칙을 다 열지 말고 **첫 실패** 관문만 고친다",
      narration: "주소 확인에서 시작해 길과 443 허용, 상태 검사, 사설 포트, 응답 순서로 보고 첫 실패가 나온 곳에서 멈춘다.",
      mentions: ["443", "상태 검사", "사설 포트", "응답"],
    },
    {
      label: "AWS",
      title: "AWS에서는 경로표와 두 방화벽 층을 나눈다",
      subtitle: "8절 · AWS",
      diagram: {
        nodes: [REQ("443 요청"), DNS("주소 찾기"), ROUTE("VPC 경로표", "accent"), ALLOW("SG·NACL", "accent"), FRONT("들어오는 입구"), APP("SG 경계"), DB("서브넷 NACL"), RELAY("NAT Gateway")],
        edges: [...CHAIN, OUT],
        pulses: [ask("route", "allow")],
        zoom: ZOOM,
        highlight: ["route", "allow"],
      },
      takeaway: "**SG**는 연결을 기억하고 **NACL**은 서브넷의 양방향을 따로 본다",
      narration: "VPC 경로표가 다음 대상을 고르고, SG는 인터페이스 경계에서 연결 상태를 기억한다. NACL은 서브넷 경계에서 양방향 규칙을 각각 본다. NAT Gateway는 나가는 길이다.",
      mentions: ["VPC 경로표", "SG", "NACL", "NAT Gateway"],
    },
    {
      label: "Azure",
      title: "Azure에서는 계산된 유효 경로와 규칙을 본다",
      subtitle: "9절 · Azure",
      diagram: {
        nodes: [REQ("443 요청"), DNS("이름→사설 주소", "accent", "사설 DNS"), ROUTE("유효 경로", "accent"), ALLOW("NSG 유효 규칙"), FRONT("들어오는 입구"), APP("PaaS 접속"), DB("사설 끝점"), RELAY("나가기 전용", "muted")],
        edges: [...CHAIN, OUT],
        pulses: [ask("req", "dns")],
        zoom: ZOOM,
        highlight: ["dns", "route"],
      },
      takeaway: "사설 주소를 만들어도 **사설 DNS**가 가리켜야 그 길로 간다",
      narration: "NSG는 유효 규칙을, 경로는 사용자 정의와 시스템을 합친 유효 경로를 확인한다. 사설 끝점(Private Endpoint)에는 이름을 사설 주소에 맞추는 사설 DNS가 필요하다.",
      mentions: ["NSG", "유효 규칙", "유효 경로", "사설 끝점", "사설 DNS"],
    },
    {
      label: "한계",
      title: "접속 성공은 안전이나 속도의 증거가 아니다",
      subtitle: "10절 · 남는 판단",
      diagram: {
        nodes: [REQ("접속 성공"), DNS("주소 찾기"), ROUTE("10.0.0.0/24"), ALLOW("0.0.0.0/0", "warn"), FRONT("검사 간격"), APP("지연·처리량"), DB("패킷 손실"), RELAY("나가기 전용", "muted")],
        edges: [...CHAIN, OUT],
        zoom: ZOOM,
        highlight: ["allow", "app"],
      },
      takeaway: "넓힌 **허용 규칙**은 원복하고 성능은 따로 측정한다",
      narration: "0.0.0.0/0으로 모든 포트를 열면 접속은 될 수 있어도 공격면이 커진다. 지연·처리량·패킷 손실·검사 간격은 흐름 로그와 지표로 따로 확인한다.",
      mentions: ["0.0.0.0/0", "지연·처리량", "패킷 손실", "검사 간격"],
    },
  ],
};
