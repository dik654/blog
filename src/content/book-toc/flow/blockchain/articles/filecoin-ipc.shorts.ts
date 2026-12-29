// 장면 1 overview, 장면 2 subnet-artifact, 장면 3 topdown, 장면 4 bottomup, 장면 5 completion-boundary
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const node = (id: string, col: number, row: number, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, x: C[col], y: R[row], label, role, tone });

const conf = node("conf", 1, 0, "고정한 설정", "검증자 투표력", "store");
const req = node("req", 0, 1, "망 안의 요청", "Alice → Bob", "accent");
const sub = node("sub", 1, 1, "하위 망", "자식 체인");
const parent = node("parent", 0, 2, "부모 블록", "높이와 해시");
const record = node("record", 1, 2, "넘겨준 기록", "체크포인트", "store");
const relay = node("relay", 1, 3, "릴레이어", "부모로 운반");
const bob = node("bob", 0, 3, "Bob 반영", "한 번만 실행", "accent");

const links = [
  ["req", "sub"], ["conf", "sub"], ["parent", "sub"], ["sub", "record"],
  ["record", "relay"], ["relay", "bob"],
] as const;

function diagram(nodes: ShortNode[], highlight: string[]): ShortDiagram {
  const ids = new Set(nodes.map(item => item.id));
  const edges = links.filter(([from, to]) => ids.has(from) && ids.has(to)).map(([from, to]) => ({ from, to }));
  return {
    zoom: { path: ["6권 파일 보관", "3부 자료 이용", "7장 앱 실행"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight,
    pulses: edges.slice(-1).map(edge => ({ ...edge, kind: "request" as const })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc117",
  tag: "하위 망",
  question: "요청은 어디서 끝날까?",
  scenes: [
    {
      label: "요청", title: "자식 체인의 성공은 첫 단계다", subtitle: "Alice가 Bob에게 토큰을 돌려보낸다",
      diagram: { ...diagram([req, sub], ["req", "sub"]), marks: [{ x: 144, y: 185, text: "Bob의 잔액은 그대로", anchor: "middle", tone: "muted" }] },
      takeaway: "**하위 망**에서 성공해도 부모 체인 처리는 남는다.",
      narration: "Alice가 망 안의 요청을 낸다. 자식 체인이 실행해도 부모 체인에 있는 Bob의 잔액은 아직 바뀌지 않는다.",
      mentions: ["Alice", "망 안의 요청", "자식 체인", "Bob"],
    },
    {
      label: "설정", title: "어느 망이 합의하는지 먼저 적는다", subtitle: "부모·경로·검증자를 고정한다",
      diagram: diagram([req, sub, conf], ["conf"]),
      takeaway: "주소만이 아니라 **고정한 설정**으로 망을 가린다.",
      narration: "부모 서브넷, 시작 상태, 검증자 투표력, 계약 판본을 고정한 설정으로 남긴다.",
      mentions: ["검증자 투표력", "고정한 설정"],
    },
    {
      label: "부모 확인", title: "부모의 어느 블록을 믿을까", subtitle: "높이와 해시를 대조한다",
      diagram: diagram([req, sub, conf, parent], ["parent"]),
      takeaway: "**부모 블록**은 자식 체인이 합의해야 반영된다.",
      narration: "자식 체인의 검증자는 제안된 부모 블록의 높이와 해시를 자기가 본 값과 대조한 뒤 위에서 온 메시지를 적용한다.",
      mentions: ["부모 블록", "높이와 해시"],
    },
    {
      label: "올려 보냄", title: "기록을 묶어 부모 체인으로 나른다", subtitle: "망 안의 결과 → 넘겨준 기록",
      diagram: diagram([req, sub, conf, parent, record, relay], ["record", "relay"]),
      takeaway: "**릴레이어**는 확정된 기록을 나를 뿐이다.",
      narration: "자식 체인은 상태와 메시지를 체크포인트로 묶어 넘겨준 기록을 만든다. 릴레이어가 이를 부모 체인에 제출한다.",
      mentions: ["체크포인트", "넘겨준 기록", "릴레이어"],
    },
    {
      label: "완료", title: "Bob의 잔액이 바뀌어야 끝이다", subtitle: "단계마다 영수증이 다르다",
      diagram: { ...diagram([req, sub, conf, parent, record, relay, bob], ["bob"]), marks: [{ x: 66, y: 26, text: "영수증 5개", anchor: "middle", tone: "muted" }] },
      takeaway: "**Bob 반영**까지 확인해야 완료다.",
      narration: "부모 체인의 기록만으로는 부족하다. 같은 메시지가 한 번 실행되어 Bob 반영까지 이어졌는지 영수증 5개를 맞춰 본다.",
      mentions: ["Bob 반영", "영수증 5개"],
    },
  ],
};
