// 장면 1 overview, 장면 2 qc-chain, 장면 3 pacemaker, 장면 4 release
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
    zoom: { path: ["1권 합의", "2부 의견 모으기", "3장 제안과 투표"], origin: { x: 66, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc87",
  tag: "HotStuff",
  question: "B10은 언제 확정될까?",
  scenes: [
    {
      label: "증서",
      title: "Alice의 송금을 B10에 담았다",
      subtitle: "뷰 10 · 복제본 4대 중 최대 1대가 고장",
      diagram: trace([["모아 둔 표", "같은 뷰와 블록"], ["B10 인증", "R0·R1·R2"], ["QC10", "세 표의 증거"], ["B11", "부모 B10 인증"], ["B12", "B10에 잠김"], ["B13", "B10 확정"]]),
      takeaway: "**QC10**은 B10에 표가 충분히 모였음을 보여 준다. 확정은 B13까지 기다린다",
      narration: "Alice가 Bob에게 10을 보내는 요청을 B10에 담았다. 모아 둔 표 세 개로 QC10을 만든 뒤 B11에서 B13까지 각 증서가 바로 앞 부모를 가리키면 B10을 확정한다.",
      mentions: ["모아 둔 표", "QC10", "B13"],
    },
    {
      label: "투표",
      title: "B11을 지키는 복제본은 어디에 투표할까?",
      subtitle: "별도 사례 · 잠금의 근거는 뷰 11",
      diagram: trace([["잠긴 B11", "근거는 QC11"], ["같은 가지", "B12로 연장 가능"], ["다른 가지", "C12와 C13"], ["C12의 QC10", "기존 뷰보다 낮음"], ["C13의 QC12", "기존 뷰보다 높음"], ["투표 가능", "검증한 C13"]]),
      takeaway: "**C12의 QC10**은 근거가 부족하지만 C13의 QC12는 더 높은 뷰를 증명한다",
      narration: "이제 잠긴 B11을 연장하지 않는 제안 둘을 비교한다. C12의 QC10은 뷰 11보다 낮다. C13의 QC12는 더 높은 뷰의 증서이므로 서명과 조상 관계 등을 검증하면 C13에 투표할 수 있다.",
      mentions: ["잠긴 B11", "C12의 QC10", "C13의 QC12"],
    },
    {
      label: "교체",
      title: "뷰 13에서 주 노드가 멈췄다",
      subtitle: "앞선 B10 이야기에서 B13이 안 온 경우",
      diagram: trace([["제안 중단", "시간 초과"], ["뷰 14", "새 주 노드"], ["보고 세 개", "최고 QC 비교"], ["QC12 선택", "B12를 인증"], ["새 제안", "B13′로 연장"]]),
      takeaway: "**보고 세 개**에서 가장 높은 QC를 골라 새 제안을 만든다",
      narration: "뷰 14의 주 노드는 먼저 받은 유효한 보고 세 개에서 가장 높은 QC12를 고른다. 새 제안 B13′은 QC12가 인증한 B12를 연장한다. 복제본은 잠금 규칙을 지키며 투표한다.",
      mentions: ["뷰 14", "보고 세 개", "새 제안"],
    },
    {
      label: "복구",
      title: "재시작한 복제본에 QC만 남았다",
      subtitle: "본문과 부모 가지가 빠진 경우",
      diagram: trace([["연결한 증서", "보관한 QC 확인"], ["실행 위치", "마지막 기록"], ["블록 본문", "해시로 요청"], ["부모 가지", "조상 관계 검증"], ["순서대로 실행", "확정 요청만"]]),
      takeaway: "**블록 본문**과 부모 가지를 복구하고 검증해야 요청을 실행할 수 있다",
      narration: "실행 위치와 잠금의 근거를 읽은 뒤 빠진 블록 본문과 부모 가지를 받는다. QC 서명과 뷰, 블록 해시와 조상 관계를 확인하고 이미 확정한 요청을 순서대로 실행한다.",
      mentions: ["블록 본문", "부모 가지"],
    },
  ],
};
