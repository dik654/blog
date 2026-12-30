// 장면 1 overview, 장면 2 body-sidecar, 장면 3 versioned-binding, 장면 4 validation, 장면 5 implementation, 장면 6 paper-eip4844, 장면 7 reth-eip4844-review
import {
  SHORT_COL as C,
  SHORT_ROW as R,
  type ShortDiagram,
  type ShortExplainerSpec,
  type ShortNode,
} from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];

// 두 열은 한 제출에 속한 별도 목록이다. 아래 두 칸에서 같은 순번의 값을 대조한다.
function pair(body: Cell, sidecar: Cell, check: Cell): ShortDiagram {
  const nodes: ShortNode[] = [
    { id: "tx", x: C[0], y: R[0], label: "블롭 거래", role: "유형 3", tone: "accent" },
    { id: "body", x: C[0], y: R[1], label: body[0], role: body[1], tone: "base" },
    { id: "extra", x: C[1], y: R[0], label: "따로 보낸 자료", role: "사이드카 v0", tone: "base" },
    { id: "side", x: C[1], y: R[1], label: sidecar[0], role: sidecar[1], tone: "base" },
    { id: "result", x: 80, y: R[2], label: check[0], role: check[1], tone: "store" },
  ];
  const edges = [
    { from: "tx", to: "body" }, { from: "extra", to: "side" },
    { from: "body", to: "result" }, { from: "side", to: "result" },
  ];
  return {
    zoom: { path: ["3권 실행 노드", "3부 전파와 조립", "8장 블롭"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: ["result"],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "payload" as const, delay: i < 2 ? 0 : 0.4 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc57-main", tag: "거래와 첨부", question: "거래 한 건과 따로 받은 블롭은 어떻게 짝을 맞출까?",
  scenes: [
    {
      label: "블롭 한 개", title: "거래와 원문을 나란히 놓는다", subtitle: "32바이트로 가리킨 원문은 어디에 있을까?",
      diagram: pair(["거래의 참조값", "h₀ · 32바이트"], ["블롭 원문", "131,072바이트"], ["첫 번째 짝", "h₀와 B₀"]),
      takeaway: "**블롭 원문** B₀는 사이드카에 담겨 온다",
      narration: "블롭 거래에 적힌 h₀는 32바이트다. 따로 보낸 자료에서 131,072바이트짜리 원문 B₀를 찾는다. 이제 두 기록이 한 쌍인지 확인해야 한다.",
      mentions: ["블롭 거래", "따로 보낸 자료", "131,072바이트"],
    },
    {
      label: "같은 번호", title: "양쪽 모두 0번부터 읽는다", subtitle: "원문과 함께 온 두 값은 무엇일까?",
      diagram: pair(["본문 0번", "h₀"], ["첨부 0번", "B₀ · C₀ · π₀"], ["같은 순번", "각 목록 1개"]),
      takeaway: "**같은 순번**의 네 값을 모은다",
      narration: "본문 0번에는 h₀가 있다. 첨부 0번을 읽으면 원문 B₀와 검증에 쓰는 두 값 C₀, π₀가 나온다. 네 목록에 각각 한 개씩 들어 있다.",
      mentions: ["본문 0번", "첨부 0번", "같은 순번"],
    },
    {
      label: "참조값", title: "C₀에서 다시 구한 값을 h₀와 대조한다", subtitle: "48바이트를 어떻게 비교할까?",
      diagram: pair(["비교할 값", "h₀ · 32바이트"], ["커밋먼트", "C₀ · 48바이트"], ["다시 구한 값", "첫 바이트 0x01"]),
      takeaway: "두 값이 같으면 **커밋먼트**가 거래와 맞는다",
      narration: "커밋먼트 C₀는 48바이트다. SHA-256으로 얻은 32바이트의 첫 바이트를 0x01로 바꾼다. 다시 구한 값과 거래에 적힌 h₀가 같은지 본다.",
      mentions: ["커밋먼트", "48바이트", "다시 구한 값"],
    },
    {
      label: "세 검사", title: "같은 번호의 자료를 함께 검사한다", subtitle: "h₀가 같으면 검사가 끝날까?",
      diagram: pair(["항목 수", "참조값 1개"], ["검사할 묶음", "B₀ · C₀ · π₀"], ["증명 검사", "결과 true"]),
      takeaway: "**증명 검사**까지 통과해야 한 쌍으로 인정한다",
      narration: "항목 수와 순서가 맞고 C₀에서 계산한 값도 h₀와 같다. 이제 원문 B₀와 C₀, 증명 π₀를 함께 넣어 KZG 검증 결과가 true인지 본다.",
      mentions: ["항목 수", "증명 검사", "true"],
    },
    {
      label: "코드", title: "검증에 성공한 자료를 저장 단계로 넘긴다", subtitle: "검사 결과는 어디로 돌아올까?",
      diagram: pair(["Reth", "v2.8.1"], ["허용한 형식", "이 예에서는 v0"], ["Alloy", "v2.5.0 검증"]),
      takeaway: "**Reth**는 Alloy의 검증 결과를 받아 다음 단계를 정한다",
      narration: "Reth가 포크와 설정에 맞는 형식인지 살핀다. 이 예에서는 v0 자료를 거래와 함께 Alloy에 넘긴다. 검증에 성공하면 Reth가 사이드카를 저장 단계로 보낸다.",
      mentions: ["Reth", "v0", "Alloy"],
    },
    {
      label: "근거", title: "표준과 구현에서 확인할 내용을 가른다", subtitle: "검증을 마치면 자료가 계속 남을까?",
      diagram: pair(["EIP-4844", "거래의 필드"], ["사이드카 형식", "v0의 세 목록"], ["저장 방침", "노드별로 확인"]),
      takeaway: "**저장 방침**은 노드별로 확인한다",
      narration: "EIP-4844에서 거래의 필드와 사이드카 형식, 두 기록을 대조하는 규칙을 읽는다. 이 규칙을 지켰다는 사실만으로 노드가 원문을 얼마나 오래 보관할지는 알 수 없다.",
      mentions: ["EIP-4844", "거래의 필드", "사이드카 형식", "저장 방침"],
    },
    {
      label: "복습", title: "하나의 제출을 두 기록에서 읽는다", subtitle: "다음 글에서 접수할 자료는 무엇일까?",
      diagram: pair(["거래에 남는 값", "h₀와 요금 상한"], ["첨부한 값", "B₀ · C₀ · π₀"], ["대조한 결과", "한 쌍 확인"]),
      takeaway: "두 기록이 한 쌍이어도 거래 접수 절차가 남는다",
      narration: "거래에 남는 값 중 h₀와 요금 상한을 찾았다. 첨부한 값 중 C₀로 h₀를 확인하고 세 값을 함께 검증했다. 이제 거래를 대기열에 등록할 수 있는지 따져야 한다.",
      mentions: ["거래에 남는 값", "첨부한 값", "h₀"],
    },
  ],
};
