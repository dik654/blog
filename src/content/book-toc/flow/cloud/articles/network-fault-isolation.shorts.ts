import type { ShortEdge, ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * cloud/network-fault-isolation 글 머리 큰 그림. 장 흐름의 「고장 좁히기」 칸(C0·R2)을 확대한다.
 * 장면 1 overview, 장면 2 scope, 장면 3 small-case, 장면 4 reach-split, 장면 5 ping-limits, 장면 6 port-up,
 * 장면 7 syn-rst, 장면 8 mtu, 장면 9 capture, 장면 10 traceroute, 장면 11 incident-record, 장면 12 limits.
 * 숫자는 모두 글에 있는 값이다. 계약: .ops-logs/flow_cloud_servers-into-operation_contract.md
 */
const ZOOM = { path: ["Cloud", "서버 올리기", "고장 좁히기"], origin: { x: 66, y: 173 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "muted"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "muted") => N("req", "요청 하나", role, C[0], R[0], tone);
const SCOPE = (role: string, tone: Tone = "muted") => N("scope", "범위", role, C[1], R[0], tone);
const LADDER = (role: string, tone: Tone = "muted") => N("ladder", "여섯 칸", role, C[0], R[1], tone);
const CURL = (role: string, tone: Tone = "muted") => N("curl", "curl", role, C[1], R[1], tone);
const SPLIT = (role: string, tone: Tone = "muted") => N("split", "되는 경계", role, C[0], R[2], tone);
const PING = (role: string, tone: Tone = "muted") => N("ping", "ping 성공", role, C[1], R[2], tone);
const PORT = (role: string, tone: Tone = "muted") => N("port", "링크 Up", role, C[0], R[3], tone);
const SYN = (role: string, tone: Tone = "muted") => N("syn", "첫 SYN", role, C[1], R[3], tone);
const MTU = (role: string, tone: Tone = "muted") => N("mtu", "길 MTU", role, C[1], R[2], tone);
const CAP = (role: string, tone: Tone = "muted") => N("cap", "tcpdump", role, C[0], R[3], tone);
const TRACE = (role: string, tone: Tone = "muted") => N("trace", "traceroute", role, C[1], R[3], tone);
const REC = (role: string, tone: Tone = "muted") => N("rec", "일곱 칸", role, C[0], R[2], tone);
const LIM = (role: string, tone: Tone = "muted") => N("lim", "안 맞는 때", role, C[0], R[3], tone);

const E = (from: string, to: string): ShortEdge => ({ from, to });
const scene = (s: ShortScene): ShortScene => s;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "cl-a-netfault",
  tag: "망 고장 좁히기",
  question: "어디서 막혔을까?",
  scenes: [
    scene({
      label: "신고",
      title: "\"인터넷이 안 돼요\" 한 줄이 들어온다",
      subtitle: "순서 없이 열면 20분이 지나간다",
      diagram: { nodes: [REQ("안 된다", "accent"), LADDER("아래부터")], edges: [E("req", "ladder")], pulses: [{ from: "req", to: "ladder", kind: "request" }], zoom: ZOOM, highlight: ["req"] },
      takeaway: "**요청 하나**의 고장은 **여섯 칸**을 아래부터 좁힌다",
      narration: "\"인터넷이 안 돼요\"라는 신고는 요청 하나가 어딘가에서 막혔다는 뜻이다. 여섯 칸을 아래부터 보고 처음 실패한 칸에서 멈춘다.",
      mentions: ["요청 하나", "여섯 칸", "아래부터"],
    }),
    scene({
      label: "범위",
      title: "장비보다 먼저 누가, 무엇이, 언제부터",
      subtitle: "(가정) 09:10, 3층",
      diagram: { nodes: [REQ("안 된다"), SCOPE("3층·09:10", "accent"), LADDER("아래부터")], edges: [E("req", "scope"), E("req", "ladder")], pulses: [{ from: "req", to: "scope", kind: "request" }], zoom: ZOOM, highlight: ["scope"] },
      takeaway: "**범위**가 정해지면 볼 장비가 줄어든다",
      narration: "범위를 먼저 묻는다. (가정) 3층·09:10처럼 누가, 언제부터인지 적고, 무엇이 안 되는지와 직전에 바뀐 것까지 확인한다.",
      mentions: ["범위", "3층·09:10"],
    }),
    scene({
      label: "내려가기",
      title: "①~⑤는 통과하고 마지막 요청이 멈춘다",
      subtitle: "(예시) 10.0.10.25에서 app.example.com으로",
      diagram: { nodes: [REQ("안 된다"), SCOPE("3층·09:10"), LADDER("①~⑤ 통과"), CURL("인사 뒤 멈춤", "warn")], edges: [E("req", "scope"), E("req", "ladder"), E("ladder", "curl")], pulses: [{ from: "ladder", to: "curl", kind: "request" }], zoom: ZOOM, highlight: ["curl"] },
      takeaway: "**curl**은 암호화 **인사 뒤 멈춤**",
      narration: "주소 하나를 정해 명령으로 내려가면 ①~⑤ 통과인데, curl만 암호화 인사 뒤 멈춤 상태가 된다.",
      mentions: ["①~⑤ 통과", "curl", "인사 뒤 멈춤"],
    }),
    scene({
      label: "경계",
      title: "어디까지 되는지가 남은 후보를 정한다",
      subtitle: "문 너머의 문제인가, 이름의 문제인가",
      diagram: { nodes: [REQ("안 된다"), SCOPE("3층·09:10"), LADDER("①~⑤ 통과"), CURL("인사 뒤 멈춤"), SPLIT("문 너머·이름", "accent")], edges: [E("req", "scope"), E("req", "ladder"), E("ladder", "curl"), E("ladder", "split")], pulses: [{ from: "ladder", to: "split", kind: "request" }], zoom: ZOOM, highlight: ["split"] },
      takeaway: "**되는 경계** 안쪽은 볼 필요가 없다",
      narration: "되는 경계를 그으면 후보가 갈린다. 문까지만 되면 그 너머를 보고, 숫자 주소는 되는데 이름이 안 되면 해석을 본다. 문 너머·이름이라는 두 갈래다.",
      mentions: ["되는 경계", "문 너머·이름"],
    }),
    scene({
      label: "ping",
      title: "ping 성공은 작은 ICMP의 왕복뿐이다",
      subtitle: "서비스 포트와 큰 패킷은 모른다",
      diagram: { nodes: [REQ("안 된다"), SCOPE("3층·09:10"), LADDER("①~⑤ 통과"), CURL("인사 뒤 멈춤"), SPLIT("문 너머·이름"), PING("작은 것만", "warn")], edges: [E("req", "scope"), E("req", "ladder"), E("ladder", "curl"), E("ladder", "split"), E("split", "ping")], pulses: [{ from: "split", to: "ping", kind: "request" }], zoom: ZOOM, highlight: ["ping"] },
      takeaway: "**ping 성공**은 **작은 것만** 지났다는 뜻이다",
      narration: "ping 성공은 작은 것만 오갔다는 뜻이다. TCP 443 포트, 큰 패킷, 일부 선의 고장과 낮은 손실은 남아 있다.",
      mentions: ["ping 성공", "작은 것만"],
    }),
    scene({
      label: "링크",
      title: "링크 불이 켜져도 통신은 안 될 수 있다",
      subtitle: "VLAN부터 CRC·duplex까지 차례로",
      diagram: { nodes: [REQ("안 된다"), SCOPE("3층·09:10"), LADDER("①~⑤ 통과"), CURL("인사 뒤 멈춤"), SPLIT("문 너머·이름"), PING("작은 것만"), PORT("일곱 점검", "accent")], edges: [E("req", "scope"), E("req", "ladder"), E("ladder", "curl"), E("ladder", "split"), E("split", "ping"), E("split", "port")], pulses: [{ from: "split", to: "port", kind: "request" }], zoom: ZOOM, highlight: ["port"] },
      takeaway: "**링크 Up** 뒤에는 **일곱 점검**이 남는다",
      narration: "링크 Up은 신호가 온다는 뜻뿐이다. VLAN, MAC 테이블, ARP처럼 앞의 것이 뒤의 전제가 되는 일곱 점검을 순서대로 한다.",
      mentions: ["링크 Up", "일곱 점검"],
    }),
    scene({
      label: "SYN",
      title: "거절은 바로 오고 침묵은 한참 걸린다",
      subtitle: "refused와 timed out",
      diagram: { nodes: [REQ("안 된다"), SCOPE("3층·09:10"), LADDER("①~⑤ 통과"), CURL("인사 뒤 멈춤"), SPLIT("문 너머·이름"), PING("작은 것만"), PORT("일곱 점검"), SYN("거절·침묵", "accent")], edges: [E("req", "scope"), E("req", "ladder"), E("ladder", "curl"), E("ladder", "split"), E("split", "ping"), E("split", "port"), E("port", "syn")], pulses: [{ from: "port", to: "syn", kind: "request" }], zoom: ZOOM, highlight: ["syn"] },
      takeaway: "**첫 SYN**의 운명이 **거절·침묵**을 가른다",
      narration: "첫 SYN에 RST가 오면 즉시 refused이고, 답이 없으면 Linux 기본값으로 약 127초 뒤 timed out이다. 이 거절·침묵이 볼 곳을 가른다.",
      mentions: ["첫 SYN", "거절·침묵"],
    }),
    scene({
      label: "크기",
      title: "작은 것은 오가고 꽉 찬 패킷만 사라진다",
      subtitle: "(가정) 새 회선의 상한이 1400",
      diagram: { nodes: [REQ("안 된다"), SCOPE("3층·09:10"), LADDER("①~⑤ 통과"), CURL("MSS 1360", "store"), SPLIT("문 너머·이름"), MTU("1400(가정)", "warn"), PORT("일곱 점검"), SYN("거절·침묵")], edges: [E("req", "scope"), E("req", "ladder"), E("ladder", "curl"), E("ladder", "split"), E("split", "port"), E("port", "syn"), E("curl", "mtu")], pulses: [{ from: "curl", to: "mtu", kind: "payload" }], zoom: ZOOM, highlight: ["mtu"] },
      takeaway: "**길 MTU** 1400에 맞춰 **MSS 1360**으로 고친다",
      narration: "길 MTU가 1400(가정)인데 알림 ICMP가 막혀 1500 패킷이 사라진다. 경계 장비에서 MSS 1360으로 고쳐 쓰면 멈추던 curl 요청이 끝까지 온다.",
      mentions: ["길 MTU", "1400(가정)", "MSS 1360", "curl"],
    }),
    scene({
      label: "캡처",
      title: "어디까지 갔는지 양 끝에서 잡아 본다",
      subtitle: "앞에 있고 뒤에 없으면 그 장비",
      diagram: { nodes: [REQ("안 된다"), SCOPE("3층·09:10"), LADDER("①~⑤ 통과"), CURL("MSS 1360"), SPLIT("문 너머·이름"), MTU("1400(가정)"), CAP("양 끝·앞뒤", "accent"), SYN("거절·침묵")], edges: [E("req", "scope"), E("req", "ladder"), E("ladder", "curl"), E("ladder", "split"), E("split", "cap"), E("cap", "syn"), E("curl", "mtu")], pulses: [{ from: "cap", to: "syn", kind: "request" }], zoom: ZOOM, highlight: ["cap"] },
      takeaway: "**tcpdump**는 **양 끝·앞뒤**에 걸어 반씩 가른다",
      narration: "tcpdump를 양 끝·앞뒤에 걸면 보낸 패킷이 어느 장비에서 사라졌는지 반씩 좁혀진다.",
      mentions: ["tcpdump", "양 끝·앞뒤"],
    }),
    scene({
      label: "추적",
      title: "남의 장비는 TTL로 밖에서 더듬는다",
      subtitle: "마지막 줄부터 읽는다",
      diagram: { nodes: [REQ("안 된다"), SCOPE("3층·09:10"), LADDER("①~⑤ 통과"), CURL("MSS 1360"), SPLIT("문 너머·이름"), MTU("1400(가정)"), CAP("양 끝·앞뒤"), TRACE("TTL 1, 2, 3", "accent")], edges: [E("req", "scope"), E("req", "ladder"), E("ladder", "curl"), E("ladder", "split"), E("split", "cap"), E("cap", "trace"), E("curl", "mtu")], pulses: [{ from: "cap", to: "trace", kind: "request" }], zoom: ZOOM, highlight: ["trace"] },
      takeaway: "**traceroute**는 **TTL 1, 2, 3**으로 경로를 그린다",
      narration: "traceroute는 TTL 1, 2, 3으로 늘려 가며 길 위의 장비를 찾는다. 중간 줄의 손실보다 목적지인 마지막 줄을 먼저 본다.",
      mentions: ["traceroute", "TTL 1, 2, 3"],
    }),
    scene({
      label: "기록",
      title: "고친 뒤에는 일곱 칸으로 적는다",
      subtitle: "(가정) 55분, 약 40명",
      diagram: { nodes: [REQ("끝까지 옴", "store"), SCOPE("3층·09:10"), LADDER("①~⑤ 통과"), CURL("MSS 1360"), REC("55분·40명", "accent"), MTU("1400(가정)"), CAP("양 끝·앞뒤"), TRACE("TTL 1, 2, 3")], edges: [E("req", "scope"), E("req", "ladder"), E("ladder", "curl"), E("ladder", "rec"), E("rec", "cap"), E("cap", "trace"), E("curl", "mtu")], pulses: [{ from: "ladder", to: "rec", kind: "payload" }], zoom: ZOOM, highlight: ["rec"] },
      takeaway: "**일곱 칸** 기록이 다음 사람의 시간을 줄인다",
      narration: "고친 뒤 요청 하나의 응답이 끝까지 옴을 확인했으면 상황, 영향, 분석, 원인, 조치, 결과, 예방의 일곱 칸을 적는다. (가정) 55분·40명처럼 숫자를 쓴다.",
      mentions: ["일곱 칸", "55분·40명", "요청 하나", "끝까지 옴"],
    }),
    scene({
      label: "한계",
      title: "간헐 고장과 느림은 순서만으로 안 잡힌다",
      subtitle: "시각 기록과 숫자 비교가 필요하다",
      diagram: { nodes: [REQ("끝까지 옴"), SCOPE("3층·09:10"), LADDER("①~⑤ 통과"), CURL("MSS 1360"), REC("55분·40명"), MTU("1400(가정)"), LIM("간헐·느림", "warn"), TRACE("TTL 1, 2, 3")], edges: [E("req", "scope"), E("req", "ladder"), E("ladder", "curl"), E("ladder", "rec"), E("rec", "lim"), E("lim", "trace"), E("curl", "mtu")], pulses: [{ from: "rec", to: "lim", kind: "request" }], zoom: ZOOM, highlight: ["lim"] },
      takeaway: "**안 맞는 때**는 **간헐·느림**이다",
      narration: "이 순서가 안 맞는 때는 간헐·느림 고장이다. 확인하는 순간에는 모두 통과하므로 시각별 기록과 숫자 비교가 따로 필요하다.",
      mentions: ["안 맞는 때", "간헐·느림"],
    }),
  ],
};
