// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/ai-infrastructure-b300-128-blueprint. 장 층(10장 요구사항을 장비 목록으로)의 "설계와 BOM" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(10개, 순서 그대로): 위 주석의 목록과 같다.
 * 주인공 "요청 하나"(분홍 원)는 장 층과 같은 자리(C0·R0)에 있고, 이 글에서는 (가정) GPU 128개 주문 한 줄이 BOM 초안으로 바뀐다.
 */
const ZOOM = { path: ["2권 추론", "장비 목록", "설계와 BOM"], origin: { x: 222, y: 25 } } as const;

type Box = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"]];
function scene(label: string, title: string, subtitle: string, boxes: readonly Box[], flows: readonly string[], highlight: readonly string[], takeaway: string, narration: string, mentions: readonly string[], note?: string) {
  const edges = flows.map((flow) => {
    const [from, to] = flow.split(">");
    return { from, to };
  });
  const last = edges[edges.length - 1];
  const nodes = boxes.map(([id, name, role, col, row, tone]) => ({ id, label: name, role, x: C[col], y: R[row], tone }));
  return { label, title, subtitle, diagram: { nodes, edges, pulses: [{ from: last.from, to: last.to, kind: "request" as const }], zoom: ZOOM, highlight, marks: note ? [{ x: 144, y: 108, text: note, tone: "muted" as const, anchor: "middle" as const }] : [] }, takeaway, narration, mentions };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-b300",
  tag: "B300 128 설계",
  question: "주문이 어떻게 BOM이 될까?",
  scenes: [
    scene(
      "개요",
      "수량만 온 주문에는 성공 조건이 없다",
      "1절 · 가정의 주문",
      [
        ["req", "요청 하나", "GPU 128개 주문", 0, 0, "accent"],
        ["led", "완료 조건", "아직 없음", 1, 0, "warn"],
      ],
      ["req>led"],
      ["req", "led"],
      "**GPU 128개**는 왔고 완료 조건은 아직 없다",
      "(가정) B300 128개를 설치해 달라는 요청 하나에는 GPU 128개라는 수량만 있고 완료 조건이 비어 있다.",
      ["요청 하나", "GPU 128개", "완료 조건"],
      "주문 한 줄에서 출발",
    ),
    scene(
      "원장",
      "숫자가 여섯 설계 원장으로 내려간다",
      "2절 · 입력과 출력",
      [
        ["req", "요청 하나", "목표를 숫자로", 0, 0, "base"],
        ["led", "여섯 원장", "연산부터 검수", 1, 0, "accent"],
      ],
      ["req>led"],
      ["led"],
      "목표 숫자가 **여섯 원장**으로 갈라진다",
      "요청 하나의 목표를 숫자로 적으면 연산, 통신, 데이터 이동, 전력·냉각, 운영 소프트웨어, 구축·검수의 여섯 원장으로 내려간다.",
      ["요청 하나", "여섯 원장"],
      "담당이 서로 다른 설계",
    ),
    scene(
      "노드",
      "128개는 8개짜리 노드 16대다",
      "3절 · 설치 단위",
      [
        ["req", "요청 하나", "GPU 128개 주문", 0, 0, "base"],
        ["led", "여섯 원장", "연산부터 검수", 1, 0, "base"],
        ["node", "연산 노드", "128÷8=16대", 1, 1, "accent"],
      ],
      ["req>led", "led>node"],
      ["node"],
      "**연산 노드** 16대에 HBM 36,864GB가 나뉜다",
      "(가정) GPU 8개짜리 노드로 묶으면 연산 노드는 16대다. HBM 36,864GB는 128개 장치에 나뉜 총량이다.",
      ["연산 노드", "16대"],
    ),
    scene(
      "망",
      "용도에 따라 먼저 볼 망이 다르다",
      "4절 · 학습·추론·혼합",
      [
        ["req", "요청 하나", "GPU 128개 주문", 0, 0, "base"],
        ["led", "여섯 원장", "연산부터 검수", 1, 0, "base"],
        ["node", "연산 노드", "128÷8=16대", 1, 1, "store"],
        ["ew", "동서 망", "학습이면 먼저", 0, 1, "accent"],
        ["ns", "북남·저장", "추론이면 커짐", 0, 2, "accent"],
      ],
      ["req>led", "led>node", "node>ew", "ew>ns"],
      ["ew", "ns"],
      "학습은 **동서 망**, 추론은 북남·저장이 커진다",
      "학습 작업 하나가 16대에 걸치면 동서 망이 먼저다. 독립인 추론 복제본만 놓으면 북남·저장 경로가 더 중요할 수 있고, 섞어 쓰면 공유와 분리를 정해야 한다.",
      ["동서 망", "북남·저장"],
    ),
    scene(
      "결정표",
      "정한 값과 못 정한 값을 가른다",
      "5절 · 값·출처·담당",
      [
        ["req", "요청 하나", "GPU 128개 주문", 0, 0, "base"],
        ["led", "여섯 원장", "연산부터 검수", 1, 0, "base"],
        ["node", "연산 노드", "128÷8=16대", 1, 1, "store"],
        ["ew", "동서 망", "학습이면 먼저", 0, 1, "base"],
        ["ns", "북남·저장", "추론이면 커짐", 0, 2, "base"],
        ["tab", "결정표", "미확정도 적음", 1, 2, "accent"],
      ],
      ["req>led", "led>node", "node>ew", "ew>ns", "node>tab"],
      ["tab"],
      "**결정표**는 모르는 값에 닫을 시험을 붙인다",
      "결정표의 각 행에 값, 출처, 담당자, 결정일, 변경 조건을 둔다. 모르는 값은 미확정으로 남기고 어느 시험으로 닫을지 적는다.",
      ["결정표"],
    ),
    scene(
      "이름",
      "기준 구성과 BOM의 범위를 가른다",
      "6절 · 두 산출물",
      [
        ["req", "요청 하나", "GPU 128개 주문", 0, 0, "base"],
        ["led", "여섯 원장", "연산부터 검수", 1, 0, "base"],
        ["node", "기준 구성", "16대 묶음", 1, 1, "accent"],
        ["ew", "동서 망", "학습이면 먼저", 0, 1, "base"],
        ["ns", "북남·저장", "추론이면 커짐", 0, 2, "base"],
        ["tab", "결정표", "미확정도 적음", 1, 2, "base"],
        ["bom", "BOM 초안", "발주할 행", 1, 3, "accent"],
      ],
      ["req>led", "led>node", "node>ew", "ew>ns", "node>tab", "tab>bom"],
      ["node", "bom"],
      "**기준 구성**은 출발점, BOM 초안은 발주 행이다",
      "기준 구성은 반복해 쓰는 표준 묶음이고, BOM 초안은 장비·수량·부품 번호·케이블·예비품을 발주할 수 있는 행으로 펼친 것이다.",
      ["기준 구성", "BOM 초안"],
    ),
    scene(
      "추적",
      "BOM의 행마다 시험을 잇는다",
      "7절 · 질문에서 납품까지",
      [
        ["req", "요청 하나", "GPU 128개 주문", 0, 0, "base"],
        ["led", "여섯 원장", "연산부터 검수", 1, 0, "base"],
        ["node", "기준 구성", "16대 묶음", 1, 1, "store"],
        ["ew", "동서 망", "학습이면 먼저", 0, 1, "base"],
        ["ns", "북남·저장", "추론이면 커짐", 0, 2, "base"],
        ["tab", "결정표", "미확정도 적음", 1, 2, "base"],
        ["bom", "BOM 초안", "발주할 행", 1, 3, "base"],
        ["test", "검수 항목", "행마다 연결", 0, 3, "accent"],
      ],
      ["req>led", "led>node", "node>ew", "ew>ns", "node>tab", "tab>bom", "bom>test"],
      ["test"],
      "**BOM 초안**의 행마다 요구와 검수 항목을 붙인다",
      "8-GPU 노드 한 대를 실측하고 16대에서 검증한다. BOM 초안의 모든 행을 요구사항과 검수 항목에 잇고, 부품이 늦으면 무엇이 막히는지도 적는다.",
      ["BOM 초안", "검수 항목"],
    ),
    scene(
      "대입",
      "공개 사양을 16배로 펼친다",
      "8절 · HGX와 DGX",
      [
        ["req", "요청 하나", "GPU 128개 주문", 0, 0, "base"],
        ["led", "여섯 원장", "연산부터 검수", 1, 0, "base"],
        ["node", "기준 구성", "CX8 128개", 1, 1, "accent"],
        ["ew", "동서 망", "학습이면 먼저", 0, 1, "base"],
        ["ns", "북남·저장", "추론이면 커짐", 0, 2, "base"],
        ["tab", "결정표", "미확정도 적음", 1, 2, "base"],
        ["bom", "BOM 초안", "DPU 16·32개", 1, 3, "accent"],
        ["test", "검수 항목", "행마다 연결", 0, 3, "base"],
      ],
      ["req>led", "led>node", "node>ew", "ew>ns", "node>tab", "tab>bom", "bom>test"],
      ["node", "bom"],
      "DGX로 사면 DPU가 16개에서 **32개**가 된다",
      "HGX 기준 구성을 16배 하면 ConnectX-8 128개, DPU 16개다. DGX B300 완제품은 노드당 DPU 2장이라 32개가 되어 BOM 초안이 달라진다.",
      ["BOM 초안", "32개"],
    ),
    scene(
      "확장",
      "32노드를 미리 열어 둘까",
      "9절 · GPU 256개",
      [
        ["req", "요청 하나", "GPU 128개 주문", 0, 0, "base"],
        ["led", "여섯 원장", "연산부터 검수", 1, 0, "base"],
        ["node", "기준 구성", "32대로 확장?", 1, 1, "accent"],
        ["ew", "동서 망", "학습이면 먼저", 0, 1, "base"],
        ["ns", "북남·저장", "추론이면 커짐", 0, 2, "base"],
        ["tab", "결정표", "미확정도 적음", 1, 2, "base"],
        ["bom", "BOM 초안", "DPU 16·32개", 1, 3, "base"],
        ["test", "검수 항목", "행마다 연결", 0, 3, "base"],
      ],
      ["req>led", "led>node", "node>ew", "ew>ns", "node>tab", "tab>bom", "bom>test"],
      ["node"],
      "**기준 구성**을 32대로 늘려도 스위치는 따로 센다",
      "GPU 256개는 32노드다. 서버는 두 배지만 스위치는 정확히 두 배가 아닐 수 있다. 랙·배전·냉각수 같은 기반은 여유를 두되 첫날 전부 32노드 크기로 사면 유휴 자본이 생긴다.",
      ["기준 구성"],
    ),
    scene(
      "한계",
      "이것은 벤더 견적이 아니다",
      "10절 · 남는 현장 결정",
      [
        ["req", "요청 하나", "검토안이 됨", 0, 0, "accent"],
        ["led", "여섯 원장", "연산부터 검수", 1, 0, "base"],
        ["node", "기준 구성", "32대로 확장?", 1, 1, "store"],
        ["ew", "동서 망", "학습이면 먼저", 0, 1, "base"],
        ["ns", "북남·저장", "추론이면 커짐", 0, 2, "base"],
        ["tab", "결정표", "미확정도 적음", 1, 2, "base"],
        ["bom", "BOM 초안", "가격·납기 없음", 1, 3, "warn"],
        ["test", "검수 항목", "행마다 연결", 0, 3, "base"],
      ],
      ["req>led", "led>node", "node>ew", "ew>ns", "node>tab", "tab>bom", "bom>test"],
      ["req", "bom"],
      "손에 남는 것은 **BOM 초안**이지 견적이 아니다",
      "요청 하나에서 나온 것은 공개 기준과 가정을 합친 검토안이다. BOM 초안의 부품 번호·가격·납기는 제품, 망, 냉각이 확정돼야 나온다.",
      ["요청 하나", "BOM 초안"],
    ),
  ],
};
