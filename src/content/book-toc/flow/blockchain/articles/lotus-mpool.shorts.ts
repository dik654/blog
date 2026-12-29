// 장면 1 overview, 장면 2 admission, 장면 3 nonce-packages, 장면 4 gas-estimate, 장면 5 release-gate
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const node = (id: string, col: number, row: number, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, x: C[col], y: R[row], label, role, tone });

const sent = node("sent", 0, 0, "보낸 메시지", "Alice의 M9", "accent");
const wait = node("wait", 1, 0, "요청 대기", "M7·M8 없음", "store");
const head = node("head", 1, 1, "head H", "actor nonce 7");
const filled = node("filled", 0, 1, "M7·M8 도착", "빈 번호 채움");
const order = node("order", 0, 2, "처리할 순서", "7 → 8 → 9", "store");
const fee = node("fee", 1, 2, "남는 폭", "M7: 12−10=2");
const next = node("next", 1, 3, "새 head H′", "M7·M8 적용");
const left = node("left", 0, 3, "남은 대기", "M9", "accent");

const links = [
  ["sent", "wait"], ["head", "wait"], ["filled", "order"], ["head", "filled"],
  ["order", "fee"], ["fee", "next"], ["next", "left"],
] as const;

function diagram(nodes: ShortNode[], highlight: string[]): ShortDiagram {
  const ids = new Set(nodes.map(item => item.id));
  const edges = links.filter(([from, to]) => ids.has(from) && ids.has(to)).map(([from, to]) => ({ from, to }));
  return {
    zoom: { path: ["6권 파일 보관", "1부 보관 약속", "2장 상태 변경"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight,
    pulses: edges.slice(-1).map(edge => ({ ...edge, kind: "request" as const })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc107",
  tag: "요청 대기",
  question: "9번이 먼저 오면?",
  scenes: [
    {
      label: "도착", title: "보낸 메시지가 먼저 대기 목록에 든다", subtitle: "nonce 9가 먼저 왔다",
      diagram: { ...diagram([sent, wait], ["sent", "wait"]), marks: [{ x: 144, y: 100, text: "앞 번호 7·8은 아직 없다", anchor: "middle", tone: "muted" }] },
      takeaway: "**요청 대기**에 들었다고 바로 실행되지는 않는다.",
      narration: "Alice가 보낸 메시지 M9가 먼저 도착한다. M7·M8이 없어 요청 대기에 머문다.",
      mentions: ["보낸 메시지", "M9", "M7·M8", "요청 대기"],
    },
    {
      label: "접수", title: "어느 head에서 검사했는지가 남는다", subtitle: "nonce·잔액·정책을 함께 본다",
      diagram: diagram([sent, wait, head], ["head"]),
      takeaway: "접수 판단은 **head H**의 상태에 매인다.",
      narration: "노드는 head H에서 actor nonce 7과 잔액, 정책을 읽어 검사한다. head H가 바뀌면 판단도 달라질 수 있다.",
      mentions: ["head H", "actor nonce 7"],
    },
    {
      label: "순서", title: "빈 번호가 채워지면 순서가 생긴다", subtitle: "7부터 끊김 없이",
      diagram: diagram([sent, wait, head, filled, order], ["filled", "order"]),
      takeaway: "**처리할 순서**는 7, 8, 9로 이어진다.",
      narration: "M7·M8 도착으로 빈 번호가 채워진다. 처리할 순서는 nonce 7부터 9까지 끊기지 않는다.",
      mentions: ["M7·M8 도착", "빈 번호", "처리할 순서"],
    },
    {
      label: "수수료", title: "적어 낸 값이 다 쓰이지는 않는다", subtitle: "예제 M7의 gas 가격",
      diagram: diagram([sent, wait, head, filled, order, fee], ["fee"]),
      takeaway: "premium 3이어도 **남는 폭**은 2다.",
      narration: "예제 M7은 premium 3, fee cap 12이고 base fee는 10이다. 남는 폭이 2라서 실제 몫도 2다.",
      mentions: ["M7", "남는 폭"],
    },
    {
      label: "변경", title: "head가 바뀌면 대기 목록을 다시 만든다", subtitle: "M7·M8이 적용된 경우",
      diagram: diagram([sent, wait, head, filled, order, fee, next, left], ["next", "left"]),
      takeaway: "적용된 둘을 빼면 **남은 대기**는 M9다.",
      narration: "새 head H′에 M7·M8이 적용되면 둘을 대기에서 빼고 M9를 남긴다. 그 head가 취소되면 둘을 돌려놓고 다시 검사한다.",
      mentions: ["새 head H′", "M9"],
    },
  ],
};
