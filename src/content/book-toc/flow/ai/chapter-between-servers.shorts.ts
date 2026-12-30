import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 층(2권 2부 8장 between-servers, 서버 사이의 길) 흐름. 부 층의 8장 칸(C0·R2)의 확대다: zoom.origin (66, 173).
 * 장면 i ↔ 본문 절: 8.1 hw-network, 8.2 rdma-roce, 8.3 roce-congestion-host-vs-switch, 8.4 gpu-collective-network
 * (맨 앞 장면은 도입, target null). 사례 글(혼잡 신호, ECMP, 이더넷 사례, B300 무스위치)은 주 흐름에 넣지 않았다.
 * 숫자는 해당 글의 값이며 "(가정)" 사례와 그 계산이다. 절마다 사례가 달라 주인공은 "메시지 하나"로 묶는다.
 */
const ZOOM = { path: ["2권 추론", "GPU 여러 장", "서버 사이"], origin: { x: 66, y: 173 } } as const;

/** 칸 = 본문 절 글 하나. 자리는 모든 장면에서 같고(글 큰 그림이 확대하는 무대 틀), 역할 문구만 켜진 장면에서 바뀐다. */
const CELLS = [
  { id: "c1", label: "망 기초", role: "보낼 양", x: C[1], y: R[0] },
  { id: "c2", label: "RDMA·RoCE", role: "메모리를 직접", x: C[1], y: R[1] },
  { id: "c3", label: "혼잡 제어", role: "멈춤·감속", x: C[1], y: R[2] },
  { id: "c4", label: "집합 통신", role: "모두 기다림", x: C[0], y: R[2] },
] as const;

/** 주인공은 위 층의 요청과 같은 자리(C0·R0)다. active는 켜진 칸 번호(0부터), value는 그 칸의 값. */
function diagram(label: string, role: string, active: number | null, value?: string): ShortScene["diagram"] {
  const req: ShortNode = { id: "req", label, role, x: C[0], y: R[0], tone: "accent" };
  const cells: ShortNode[] = CELLS.map((cell, i) => ({ ...cell, role: i === active && value ? value : cell.role, tone: i === active ? "accent" : "muted" }));
  if (active === null) return { nodes: [req, ...cells], zoom: ZOOM, highlight: ["req"] };
  // 마지막 장면의 2.2초는 혼잡으로 늘어난 전송 시간이 아니라 한 참여자의 준비 시간이다.
  const to = CELLS[active].id;
  const edges = [{ from: "req", to: "c1" }];
  if (active >= 1) edges.push({ from: "c1", to: "c2" });
  if (active >= 2) edges.push({ from: "c2", to });
  return { nodes: [req, ...cells], edges, pulses: edges.map((edge) => ({ ...edge, kind: "request" })), zoom: ZOOM, highlight: [to] };
}

export const BETWEEN_SERVERS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-between-srv",
  tag: "8장 서버 사이",
  question: "서버를 넘으면 무엇이 느려질까?",
  scenes: ([
    {
      label: "출발",
      title: "한 서버를 넘으면 요청의 값이 망을 건넌다",
      subtitle: "장의 흐름: 서버 사이의 길",
      diagram: diagram("요청 하나", "서버를 넘음", null),
      takeaway: "**요청 하나**가 서버를 넘으면 망의 조건이 붙는다",
      narration: "모델과 KV가 한 서버 안에서 끝나지 않으면 요청 하나의 계산에 쓰는 값이 서버 사이를 건넌다. 보낼 양을 세는 데서 시작해 메모리를 직접 옮기는 방식, 몰릴 때 늦추는 방법, 여럿이 함께 합치는 일까지 본다.",
      mentions: ["요청 하나", "서버"],
    },
    {
      label: "망 기초",
      title: "누가 누구에게 얼마를 보내는지부터 세고 링크를 고른다",
      subtitle: "8.1절 · Workload · Goodput",
      diagram: diagram("메시지 하나", "서버 밖으로", 0, "400Gb/s=50GB/s"),
      takeaway: "**망 기초**는 선로 표기값과 실제로 옮긴 양을 가른다",
      narration: "메시지 하나를 보내려면 상대와 크기, 동시에 몰리는 흐름부터 적는다. 400Gb/s 링크는 8로 나눠 50GB/s지만 헤더와 흐름 제어, 다른 트래픽을 빼기 전의 값이다. 망 기초에서 잡은 이 상한 안에서 다음 칸의 전송 방식을 고른다.",
      mentions: ["메시지 하나", "망 기초", "400Gb/s", "50GB/s"],
    },
    {
      label: "RDMA·RoCE",
      title: "메모리를 등록하고 주소를 맞춰야 NIC가 직접 옮긴다",
      subtitle: "8.2절 · RDMA와 RoCE v2",
      diagram: diagram("메시지 하나", "메모리에서", 1, "GID 틀리면 0"),
      takeaway: "**RDMA·RoCE**는 연결이 켜져 있어도 주소가 틀리면 못 보낸다",
      narration: "메시지 하나가 든 메모리를 등록해 키를 얻으면 NIC가 직접 옮기고, RoCE v2는 그 전송을 Ethernet 위에 싣는다. 링크가 400Gb/s로 올라와도 고른 GID가 틀려 연결에 실패하면 보낸 양은 0이다(가정).",
      mentions: ["메시지 하나", "RDMA·RoCE", "GID", "0"],
    },
    {
      label: "혼잡 제어",
      title: "여럿이 한곳에 보내면 스위치 큐가 차고 누군가 늦춰야 한다",
      subtitle: "8.3절 · RoCE 혼잡 제어",
      diagram: diagram("메시지 하나", "넷이 한곳에", 2, "80µs면 가득"),
      takeaway: "**혼잡 제어**로 앞 링크를 잠시 멈추거나 송신 속도를 낮춘다",
      narration: "서버 넷이 같은 수신자에게 메시지 하나씩을 동시에 보낸다. 들어오는 속도가 나가는 속도보다 300Gbps 빠르면 빈 3MB 큐가 80µs 만에 찬다(가정). 혼잡 제어에는 앞 링크에서 해당 우선순위의 전송을 멈추는 방법과 수신자의 통보를 받은 송신자가 속도를 줄이는 방법이 있다.",
      mentions: ["메시지 하나", "혼잡 제어", "80µs"],
    },
    {
      label: "집합 통신",
      title: "모든 rank가 조각을 주고받고 가장 늦은 곳이 끝을 정한다",
      subtitle: "8.4절 · Rank · Fabric · NCCL",
      diagram: diagram("메시지 하나", "16개 rank", 3, "최소 2.2초"),
      takeaway: "**집합 통신**은 마지막 rank가 준비되기 전에 끝날 수 없다",
      narration: "이번에는 서버 사이로 데이터를 주고받는 16개 rank가 각자 낸 조각을 합쳐 메시지 하나를 만든다. 15개가 0.2초에 준비해도 rank 13이 2.2초 걸리면 단계는 2.2초 전에 끝나지 않는다(가정). 그래서 집합 통신은 노드 안과 밖의 길을 함께 잰다.",
      mentions: ["메시지 하나", "집합 통신", "16개 rank", "2.2초"],
    },
  ] satisfies ShortScene[]).map(withBranches("between-servers")),
};
