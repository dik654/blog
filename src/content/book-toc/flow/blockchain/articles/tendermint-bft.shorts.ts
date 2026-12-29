// 장면 1 overview, 장면 2 protocol, 장면 3 locking, 장면 4 comparison
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Step = readonly [label: string, role: string];
const path = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(steps: readonly Step[]): ShortDiagram {
  const nodes: ShortNode[] = steps.map(([label, role], i) => ({
    id: "s" + i, label, role, x: C[path[i][0]], y: R[path[i][1]],
    tone: i === 0 ? "accent" : i === steps.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["1권 합의", "2부 의견 모으기", "3장 제안과 투표"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc86",
  tag: "Tendermint",
  question: "언제 잠금을 바꿀까?",
  scenes: [
    {
      label: "제안",
      title: "높이 120에 블록 X를 놓을 수 있을까?",
      subtitle: "0라운드 · 전체 투표권 100",
      diagram: trace([["이전 제안", "잠금 여부 확인"], ["블록 X", "세 명이 수신"], ["1차 투표", "40+30+20"], ["잠금 근거", "90으로 충분"], ["2차 투표", "다시 90"], ["높이 120", "X로 결정"]]),
      takeaway: "**1차 투표**로 잠금 근거를 얻고 2차 투표로 X를 결정한다",
      narration: "이전 제안에 잠기지 않은 검증자 셋이 유효한 블록 X를 받았다. 셋이 보낸 1차 투표의 합은 90이다. 셋이 다시 2차 투표를 보내 90을 모으면 높이 120에 X를 놓는다.",
      mentions: ["블록 X", "1차 투표", "2차 투표"],
    },
    {
      label: "기준",
      title: "66과 67은 어디서 갈릴까?",
      subtitle: "같은 표에 서명한 투표권 합",
      diagram: trace([["전체 100", "두 배는 200"], ["투표권 66", "세 배는 198"], ["기준 미달", "198은 더 작다"], ["투표권 67", "세 배는 201"], ["정족수 충족", "201은 더 크다"]]),
      takeaway: "**투표권 67**부터 전체의 3분의 2를 넘는다",
      narration: "전체 100에 2를 곱한 200과 서명한 투표권에 3을 곱한 값을 비교한다. 투표권 66이면 198이라 부족하다. 투표권 67이면 201이라 정족수를 채운다.",
      mentions: ["투표권 66", "투표권 67"],
    },
    {
      label: "잠금",
      title: "A를 지키던 검증자는 언제 B로 옮길까?",
      subtitle: "다른 경우 · A를 아직 확정하지 못했다",
      diagram: trace([["0라운드", "A에 잠김"], ["1라운드", "B의 표를 놓침"], ["기존 잠금", "A를 지킴"], ["2라운드", "B가 다시 옴"], ["이전 증거", "1라운드의 표"], ["새 1차 투표", "B에 다시 잠김"]]),
      takeaway: "**이전 증거**로 A의 잠금을 풀고 새 1차 투표를 확인해 B에 잠긴다",
      narration: "0라운드에 A에 잠겼다면 1라운드가 끝나도 기존 잠금은 남는다. 2라운드에 B의 이전 증거가 도착했다. 1라운드의 정족수를 확인해 A의 잠금을 풀고 이번에도 B가 정족수를 채우면 B에 잠긴다.",
      mentions: ["기존 잠금", "이전 증거"],
    },
    {
      label: "정지",
      title: "통신이 끊겨도 블록을 정할 수 있을까?",
      subtitle: "전체 투표권 중 3분의 1 이상이 오프라인",
      diagram: trace([["제안 지연", "대기 시간 경과"], ["남은 투표권", "3분의 2 이하"], ["결정 보류", "정족수 미달"], ["다음 라운드", "잠금 유지"], ["이어받은 판단", "충돌 방지"]]),
      takeaway: "**남은 투표권**이 부족하면 다음 라운드에서도 진행이 멈출 수 있다",
      narration: "남은 투표권이 3분의 2 이하면 모두 찬성해도 부족하다. 다음 라운드로 넘어가도 이전 잠금을 지킨다. 통신이 회복되고 정직한 투표권이 충분하면 제때 도착한 유효한 제안으로 투표를 다시 진행할 수 있다.",
      mentions: ["남은 투표권", "다음 라운드"],
    },
  ],
};
