import { SHORT_COL as C, SHORT_ROW as R, type ShortExplainerSpec, type ShortNode, type ShortScene } from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [label: string, role: string, column: 0 | 1, row: 0 | 1 | 2 | 3, from?: number];
interface Step {
  label: string;
  title: string;
  subtitle: string;
  add: readonly Box[];
  takeaway: string;
  narration: string;
  mentions: readonly string[];
}

// 장면마다 상자를 더한다. from은 앞서 놓은 상자의 번호이고, 그 상자에서 선을 잇는다.
function steps(list: readonly Step[]): ShortScene[] {
  const boxes: Box[] = [];
  return list.map(({ add, ...scene }) => {
    const first = boxes.length;
    boxes.push(...add);
    const nodes = boxes.map(([label, role, column, row], i): ShortNode => ({
      id: "n" + i, label, role, x: C[column], y: R[row],
      tone: i === 0 ? "accent" : i >= first ? "store" : "base",
    }));
    const edges = boxes.flatMap(([, , , , from], i) => (from === undefined ? [] : [{ from: "n" + from, to: "n" + i }]));
    return { ...scene, diagram: { nodes, edges, highlight: nodes.slice(first).map((node) => node.id) } };
  });
}

// 본문 대응: #peer-discovery
export const DISCOVERY_HEAD: ShortExplainerSpec = {
  id: "bc136-discovery", tag: "후보 찾기", question: "받은 안내문을 다 믿어도 될까?",
  scenes: steps([
    { label: "안내문", title: "서명된 안내문을 받는다", subtitle: "ENR에 담긴 주소", add: [["후보 N42", "seq 12", 0, 0], ["ENR", "서명된 안내문", 0, 1, 0]], takeaway: "**ENR**의 서명은 누가 광고했는지만 알려 준다", narration: "후보 N42의 ENR에는 주소와 fork 정보가 있다. 그 주소가 지금 열려 있는지는 아직 모른다.", mentions: ["후보 N42", "ENR"] },
    { label: "거르기", title: "다섯 조건으로 거른다", subtitle: "filterPeer", add: [["후보 필터", "다섯 조건", 1, 1, 1]], takeaway: "**후보 필터**를 통과해야 dial 후보로 남는다", narration: "후보 필터는 주소, bad 상태, 중복 연결, backoff, fork digest를 확인한다.", mentions: ["후보 필터"] },
    { label: "기억", title: "남은 후보는 기억만 해 둔다", subtitle: "socket은 아직 닫혀 있다", add: [["peer store", "아직 연결 전", 1, 2, 2]], takeaway: "**peer store**에 더해도 socket은 열리지 않았다", narration: "통과한 후보의 ENR, PeerId, 주소를 peer store에 더한다. 연결은 다음 일이다.", mentions: ["peer store"] },
  ]),
};

// 본문 대응: #peer-scoring
export const SCORING_HEAD: ShortExplainerSpec = {
  id: "bc136-scoring", tag: "행동 기록", question: "연결한 이웃을 계속 둘까?",
  scenes: steps([
    { label: "기록", title: "연결한 뒤의 행동이 쌓인다", subtitle: "네 하위 점수", add: [["이웃 N42", "Connected", 0, 0], ["행동 기록", "네 가지", 0, 1, 0]], takeaway: "**행동 기록**은 네 하위 점수로 나뉜다", narration: "이웃 N42가 Connected가 되면 bad response, block provider, peer status, gossip 행동 기록이 쌓인다.", mentions: ["이웃 N42", "행동 기록", "Connected"] },
    { label: "합계", title: "가중치를 곱해 더한다", subtitle: "0.3 · 0.0 · 0.3 · 0.4", add: [["점수 합계", "예시 −1.53", 1, 1, 1]], takeaway: "**점수 합계**는 운영에 쓰는 신호다", narration: "예시 값을 넣으면 점수 합계는 −1.53이다. 합의 투표의 가중치는 아니다.", mentions: ["점수 합계", "−1.53"] },
    { label: "따로", title: "치명적인 오류는 따로 본다", subtitle: "IsBadPeer", add: [["bad 판정", "IsBadPeer", 0, 2, 1]], takeaway: "**bad 판정**은 좋은 합계로 상쇄되지 않는다", narration: "bad 판정은 합계를 읽지 않고 행동 기록의 오류와 기준값을 따로 확인한다.", mentions: ["bad 판정", "행동 기록"] },
  ]),
};
