// 장면 1 overview, 장면 2 topics, 장면 3 snappy-encoding, 장면 4 message-validation
import {
  SHORT_COL as C,
  SHORT_ROW as R,
  type ShortDiagram,
  type ShortExplainerSpec,
  type ShortNode,
} from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];

// B352를 같은 자리에 두고, 마지막에는 외부 전파와 노드 내부 처리를 나란히 보인다.
function trace(first: Cell, second: Cell, result: Cell, local?: Cell): ShortDiagram {
  const nodes: ShortNode[] = [
    { id: "input", x: C[0], y: R[0], label: "도착한 알림", role: "P7의 B352", tone: "accent" },
    { id: "first", x: C[1], y: R[0], label: first[0], role: first[1], tone: "base" },
    { id: "second", x: C[1], y: R[1], label: second[0], role: second[1], tone: "base" },
    { id: "out", x: C[0], y: R[1], label: result[0], role: result[1], tone: "store" },
  ];
  const edges = [
    { from: "input", to: "first" }, { from: "first", to: "second" }, { from: "second", to: "out" },
  ];
  if (local) {
    nodes.push({ id: "local", x: C[1], y: R[2], label: local[0], role: local[1], tone: "store" });
    edges.push({ from: "second", to: "local" });
  }
  return {
    zoom: { path: ["4권 합의 노드", "3부 저장과 조회", "5장 동기화"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: local ? ["out", "local"] : ["out"],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "payload" as const, delay: Math.min(i, 2) * 0.2 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc137-main", tag: "주제별 전달", question: "받은 블록 소식을 언제 이웃에게 전해도 될까?",
  scenes: [
    {
      label: "알림 한 건", title: "받은 소식의 주제를 먼저 읽는다", subtitle: "슬롯 352의 블록 소식은 어디로 갈까?",
      diagram: trace(["주제별 전달", "블록 소식"], ["검사 결과", "Accept"], ["전달할 곳", "같은 주제의 이웃"]),
      takeaway: "**전달할 곳**은 블록 소식을 구독하는 이웃이다",
      narration: "이웃 P7에서 도착한 알림 B352는 슬롯 352의 블록 소식이다. 검증자의 표를 전하는 주제와 구별한다. 검사를 통과해 Accept가 나오면 같은 주제를 구독한 이웃에게 전할 수 있다.",
      mentions: ["도착한 알림", "블록 소식", "Accept", "전달할 곳"],
    },
    {
      label: "형식", title: "같은 블록 소식도 포크에 따라 읽는 법이 다르다", subtitle: "주제 이름에서 무엇을 읽을까?",
      diagram: trace(["포크 구분자", "앞 4바이트"], ["메시지 종류", "beacon_block"], ["읽을 형식", "ssz_snappy"]),
      takeaway: "세 부분을 맞춰야 **읽을 형식**을 고를 수 있다",
      narration: "포크 구분자로 블록에 적용할 규칙을 찾는다. 메시지 종류는 beacon_block이고 끝의 ssz_snappy는 SSZ로 기록한 뒤 Snappy로 압축했다는 뜻이다.",
      mentions: ["포크 구분자", "메시지 종류", "beacon_block", "ssz_snappy"],
    },
    {
      label: "크기", title: "압축한 크기와 원문의 크기를 따로 본다", subtitle: "왜 상한이 두 개일까?",
      diagram: trace(["압축 입력 상한", "12,233,418 B"], ["원문 상한", "10 MiB"], ["복원한 블록", "B352"]),
      takeaway: "두 크기가 모두 한도 안에 있어야 **B352**를 읽는다",
      narration: "이 예의 압축 입력 상한은 12,233,418바이트다. 압축을 풀기 전에 예상 크기가 원문 상한 10 MiB 이내인지도 본다. 복원한 블록은 아직 검사할 후보다.",
      mentions: ["압축 입력 상한", "원문 상한", "10 MiB", "복원한 블록"],
    },
    {
      label: "전파 판정", title: "전파 허용과 블록 확정은 시점이 다르다", subtitle: "Accept가 나오면 누가 B352를 받을까?",
      diagram: trace(["블록 검사", "부모·서명 등"], ["전파 판정", "Accept"], ["같은 주제의 이웃", "전파 허용"], ["노드 안의 구독자", "B352 처리"]),
      takeaway: "**Accept**는 이웃에게 전파해도 된다는 뜻이다",
      narration: "블록 검사를 통과한 B352는 같은 주제의 이웃에게 보낼 수 있다. 노드 안의 구독자도 B352를 받아 처리를 이어 간다. 어느 블록을 체인의 끝으로 삼고 언제 확정할지는 이후에 결정된다.",
      mentions: ["블록 검사", "같은 주제의 이웃", "노드 안의 구독자", "Accept"],
    },
  ],
};
