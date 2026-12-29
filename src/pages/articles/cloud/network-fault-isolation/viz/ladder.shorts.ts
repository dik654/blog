import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수와 도우미는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/**
 * 본문 대응: small-case(여섯 칸을 명령으로) → limits(이 순서가 맞지 않는 고장). 값과 명령은 절 본문에 있는 것만 쓴다.
 */

// ── 주소 하나로 여섯 칸 ──────────────────────────────────────────
const LD_NODES: readonly ShortNode[] = [
  { id: "phy", label: "① 물리", role: "ip -br link", x: C[0], y: R[0] },
  { id: "addr", label: "② 주소", role: "10.0.10.25/24", x: C[0], y: R[1] },
  { id: "nei", label: "③ 이웃", role: "ip neigh", x: C[0], y: R[2] },
  { id: "gw", label: "④ 문과 경로", role: "10.0.10.1", x: C[0], y: R[3] },
  { id: "ext", label: "⑤ 경계 너머", role: "nc 443 성공", x: C[1], y: R[3] },
  { id: "app", label: "⑥ 이름과 앱", role: "dig · curl -v", x: C[1], y: R[2] },
  { id: "stop", label: "멈춘 자리", role: "Client hello", x: C[1], y: R[1], tone: "warn" },
];
const LD_EDGES: readonly ShortEdge[] = [
  { from: "phy", to: "addr" },
  { from: "addr", to: "nei" },
  { from: "nei", to: "gw" },
  { from: "gw", to: "ext" },
  { from: "ext", to: "app" },
  { from: "app", to: "stop" },
];

export const LADDER_SHORT: ShortExplainerSpec = {
  id: "netfault-six-steps",
  tag: "주소 하나로 여섯 칸",
  question: "어느 명령이 어느 칸을 확인할까?",
  scenes: [
    {
      label: "선과 주소",
      title: "먼저 선과 내 주소를 본다",
      subtitle: "모두 예시 출력이다",
      diagram: grow(LD_NODES, LD_EDGES, 2),
      takeaway: "**① 물리**와 **② 주소**: 선이 살아 있고 주소를 받았다",
      narration: "① 물리에서는 ip -br link로 선을 보고, ② 주소에서는 10.0.10.25/24를 받았는지 확인한다.",
      mentions: ["① 물리", "ip -br link", "② 주소", "10.0.10.25/24"],
    },
    {
      label: "문까지",
      title: "이웃을 알아내고 문을 두드린다",
      subtitle: "밖으로 갈 때 고를 문도 본다",
      diagram: grow(LD_NODES, LD_EDGES, 4),
      takeaway: "**③ 이웃**에 이어 **④ 문과 경로**: 10.0.10.1에 닿는다",
      narration: "③ 이웃에서 ip neigh로 문의 하드웨어 주소를 확인하고, ④ 문과 경로에서는 10.0.10.1에 ping을 보낸 뒤 ip route get으로 고를 문을 본다.",
      mentions: ["③ 이웃", "ip neigh", "④ 문과 경로", "10.0.10.1"],
    },
    {
      label: "문 너머",
      title: "숫자 주소 연결과 이름을 확인한다",
      subtitle: "쓰는 포트 그대로 두드린다",
      diagram: grow(LD_NODES, LD_EDGES, 6),
      takeaway: "**⑤ 경계 너머**의 연결은 성공하고 **⑥ 이름과 앱**으로 간다",
      narration: "⑤ 경계 너머는 nc 443 성공으로 통과다. ⑥ 이름과 앱에서는 dig로 이름을 풀고 curl -v로 응답을 끝까지 받아 본다.",
      mentions: ["⑤ 경계 너머", "nc 443 성공", "⑥ 이름과 앱", "curl -v"],
    },
    {
      label: "멈춤",
      title: "마지막 요청이 암호화 인사 뒤에 멈춘다",
      subtitle: "작은 것은 오갔는데 큰 것이 오지 않는다",
      diagram: grow(LD_NODES, LD_EDGES, 7),
      takeaway: "**멈춘 자리**는 Client hello를 보낸 뒤다",
      narration: "①부터 ⑤까지 통과하고 이름 해석도 맞는데 curl이 Client hello를 보낸 뒤 더 나아가지 않는다. 멈춘 자리의 답은 8절에서 나온다.",
      mentions: ["멈춘 자리", "Client hello"],
    },
  ],
};

// ── 이 순서가 잘 맞지 않는 경우 ──────────────────────────────────
const LM_NODES: readonly ShortNode[] = [
  { id: "keep", label: "계속 안 됨", role: "칸에서 멈춤", x: C[0], y: R[0], tone: "store" },
  { id: "flap", label: "됐다 안 됐다", role: "볼 때는 통과", x: C[0], y: R[1], tone: "warn" },
  { id: "time", label: "안 된 시각", role: "모아 적음", x: C[1], y: R[1] },
  { id: "log", label: "카운터·로그", role: "같은 시각 대조", x: C[1], y: R[2] },
  { id: "slow", label: "느리다", role: "여섯 칸 통과", x: C[0], y: R[2], tone: "warn" },
  { id: "num", label: "숫자로 가름", role: "손실·지연", x: C[0], y: R[3] },
  { id: "more", label: "나머지 둘", role: "좁은 구간·서버", x: C[1], y: R[3] },
];
const LM_EDGES: readonly ShortEdge[] = [
  { from: "flap", to: "time" },
  { from: "time", to: "log" },
  { from: "slow", to: "num" },
  { from: "num", to: "more", dir: "none", dashed: true },
];

export const LIMITS_SHORT: ShortExplainerSpec = {
  id: "netfault-limits",
  tag: "순서의 한계",
  question: "어떤 고장에는 잘 맞지 않을까?",
  scenes: [
    {
      label: "간헐",
      title: "계속 안 되는 고장에 가장 잘 맞는다",
      subtitle: "간헐 고장은 확인할 때 통과해 버린다",
      diagram: grow(LM_NODES, LM_EDGES, 2),
      takeaway: "**됐다 안 됐다** 하는 고장은 순서만으로 잡히지 않는다",
      narration: "계속 안 됨 상태라면 아래 칸부터 올라가다 멈추면 된다. 됐다 안 됐다 하면 확인하는 순간에는 모든 칸이 통과해 버린다.",
      mentions: ["계속 안 됨", "됐다 안 됐다", "통과"],
    },
    {
      label: "기록",
      title: "안 되는 순간을 모아 맞춰 본다",
      subtitle: "순서보다 기록이 필요하다",
      diagram: grow(LM_NODES, LM_EDGES, 4),
      takeaway: "**안 된 시각**의 **카운터·로그**를 맞춰 본다",
      narration: "안 된 시각을 모아 적고, 장비 카운터·로그를 같은 시각 대조 방식으로 맞춰 본다.",
      mentions: ["안 된 시각", "카운터·로그", "같은 시각 대조"],
    },
    {
      label: "느림",
      title: "여섯 칸이 통과한 채로 느릴 수 있다",
      subtitle: "느림은 따로 갈라야 한다",
      diagram: grow(LM_NODES, LM_EDGES, 5),
      takeaway: "**느리다**는 신고는 여섯 칸 통과만으로 좁혀지지 않는다",
      narration: "느리다는 신고는 여섯 칸 통과 상태에서도 나온다. 순서만으로는 원인이 좁혀지지 않는다.",
      mentions: ["느리다", "여섯 칸 통과"],
    },
    {
      label: "네 갈래",
      title: "느림은 네 가지 가운데 어느 것인지부터",
      subtitle: "서버 쪽은 서버 장애 지도의 순서로",
      diagram: grow(LM_NODES, LM_EDGES, 7),
      takeaway: "**숫자로 가름**: 손실·지연·좁은 구간·서버 처리 시간",
      narration: "느림은 숫자로 가름부터 한다. 후보는 넷인데, 둘은 손실·지연이고 나머지 둘은 좁은 구간·서버 자신의 처리 시간이다.",
      mentions: ["숫자로 가름", "손실·지연", "나머지 둘", "좁은 구간·서버"],
    },
  ],
};
