// overview → mconnection → switch → reactor
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const node = (id: string, col: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, x: C[col], y: R[row], label, role, tone });

function draw(nodes: ShortNode[], links: readonly (readonly [string, string])[], highlight: string[]): ShortDiagram {
  const edges = links.map(([from, to]) => ({ from, to }));
  return {
    nodes, edges, highlight,
    zoom: { path: ["5권 앱과 합의", "1부 블록 전달", "2장 제안 과정"], origin: { x: 222, y: 25 } },
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const sender = node("a", 0, 0, "보낼 거래", "alice→bob 10");
const local = node("q", 1, 0, "송신 대기열", "0x30", "store");
const net = node("wire", 1, 1, "소켓 전송", "패킷 조각");
const remote = node("b", 0, 1, "이웃의 메시지", "한 건 조립");
const end = node("end", 1, 3, "접수 검사", "CheckTx", "accent");
const first = [sender, local, net, remote];
const route = [["a", "q"], ["q", "wire"], ["wire", "b"]] as const;
const detail = [
  node("table", 0, 2, "채널 표", "0x30 조회"),
  node("owner", 1, 2, "받을 담당자", "거래 처리기"),
];
const expanded = [...route, ["b", "table"], ["table", "owner"]] as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-cometbft-p2p",
  tag: "자료 전달",
  question: "보냈다면 이웃도 받았을까?",
  scenes: [
    {
      label: "거래 한 건", title: "같은 거래에 성공 기록이 여럿이다",
      subtitle: "보내는 쪽에서 받는 쪽까지",
      diagram: draw(first, route, ["a", "b"]),
      takeaway: "내 쪽에 **보낼 거래**가 있어도 이웃의 메시지는 아직 조립 중일 수 있다.",
      narration: "앨리스가 밥에게 10을 보낸다. 보낼 거래가 송신 대기열을 거쳐 소켓 전송을 마치면 이웃의 메시지 한 건으로 조립된다.",
      mentions: ["보낼 거래", "송신 대기열", "소켓 전송", "이웃의 메시지"],
    },
    {
      label: "보내기", title: "Send가 성공하는 지점은 여기다",
      subtitle: "줄에 넣은 뒤 전송할 차례를 기다린다",
      diagram: draw([...first, node("sent", 1, 2, "전송 차례", "600 ÷ 5")], [...route, ["sent", "wire"]], ["q", "sent"]),
      takeaway: "Send가 성공해도 **송신 대기열**에서 전송 차례를 기다릴 수 있다.",
      narration: "송신 대기열에 넣은 뒤 최근 전송량을 우선순위로 나눈다. 이 예에서 거래 채널의 값은 120이다. 전송 차례가 와야 소켓 전송이 시작된다.",
      mentions: ["송신 대기열", "전송 차례", "소켓 전송"],
    },
    {
      label: "담당자", title: "0x30을 보고 거래 처리기를 찾는다",
      subtitle: "패킷을 합친 뒤 채널 번호를 읽는다",
      diagram: draw([...first, ...detail], expanded, ["table", "owner"]),
      takeaway: "한 번호에 **받을 담당자**를 하나만 등록한다.",
      narration: "이웃의 메시지를 조립한 쪽은 채널 표에서 0x30을 찾는다. 이 번호의 받을 담당자는 거래 처리기다.",
      mentions: ["이웃의 메시지", "채널 표", "0x30", "받을 담당자", "거래 처리기"],
    },
    {
      label: "접수", title: "메시지를 받은 다음 거래를 검사한다",
      subtitle: "블록에 실릴지는 아직 모른다",
      diagram: draw([...first, ...detail, end], [...expanded, ["owner", "end"]], ["end"]),
      takeaway: "거래별 **접수 검사**는 메시지를 전달한 뒤에 시작한다.",
      narration: "거래 처리기가 거래마다 CheckTx를 부른다. 접수 검사를 통과해도 이웃이 자기 대기열에 넣을 수 있다는 뜻까지다.",
      mentions: ["거래 처리기", "CheckTx", "접수 검사"],
    },
  ],
};
