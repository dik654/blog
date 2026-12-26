// 장면 1 overview, 장면 2 dynamic-schema-cache, 장면 3 sequence-state, 장면 4 semantic-policy
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const zoom = { path: ["1권 이론", "출력 형식을 강제한다", "요청별 검사"], origin: { x: 222, y: 173 } } as const;
type Cell = readonly [string, string, ShortNode["tone"]?];
type Pair = [Cell, Cell];

// 왼쪽의 A와 오른쪽의 B를 각각 위에서 아래로 읽는다. 마지막 장면은 B의 결제 요청을 따라간다.
function compare(rows: Pair[]): ShortDiagram {
  const nodes: ShortNode[] = [];
  const edges: { from: string; to: string }[] = [];
  rows.forEach((row, i) => {
    row.forEach(([label, role, tone], j) => {
      const id = `c${j}r${i}`;
      nodes.push({ id, x: C[j], y: R[i], label, role, tone });
      if (i > 0) edges.push({ from: `c${j}r${i - 1}`, to: id });
    });
  });
  return {
    zoom, nodes, edges,
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request", delay: Math.floor(i / 2) * 0.45 })),
    highlight: nodes.slice(-2).map(n => n.id),
  };
}

const requests: Pair = [["요청 A", "날씨와 검색", "accent"], ["요청 B", "결제와 환불", "accent"]];
const grammars: Pair = [["문법 G₁", "weather/search", "store"], ["문법 G₂", "payment/refund", "store"]];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-grammar-serving",
  tag: "구조화 생성",
  question: "요청마다 허용할 토큰도, 실행 권한도 다르면 어떻게 처리할까?",
  scenes: [
    {
      label: "두 요청",
      title: "날씨를 묻는 A와 결제하려는 B가 함께 들어온다",
      subtitle: "1절 · 요청마다 허용하는 도구가 다르다",
      diagram: compare([requests, grammars]),
      takeaway: "**요청 A**에 결제 도구를 허용하면 안 된다.",
      narration: "요청 A는 날씨와 검색, 요청 B는 결제와 환불만 허용한다(가정). A의 문법 G₁과 B의 문법 G₂는 허용하는 도구 이름부터 다르다.",
      mentions: ["요청 A", "요청 B", "문법 G₁", "문법 G₂"],
    },
    {
      label: "표 재사용",
      title: "같은 17번이 다른 글자를 뜻할 때",
      subtitle: "2절 · B의 도구 이름을 쓸 자리 (가정)",
      diagram: compare([
        [["기존 표", "토크나이저 T₁"], ["새 요청", "토크나이저 T₂", "accent"]],
        [["17번", "큰따옴표"], ["17번", "닫는 중괄호", "warn"]],
        [["기존 표 유지", "17번 허용"], ["표 다시 만들기", "42번 허용", "store"]],
      ]),
      takeaway: "T₂에서는 **17번**을 막고 큰따옴표인 **42번**을 허용해야 한다.",
      narration: "B의 도구 이름 앞에 큰따옴표가 필요하다고 하자(가정). T₁의 17번은 큰따옴표지만 T₂의 17번은 닫는 중괄호다. 기존 표를 쓸 수 없으므로 T₂에 맞춰 42번을 허용한다.",
      mentions: ["기존 표", "17번", "42번", "큰따옴표"],
    },
    {
      label: "각자의 위치",
      title: "A는 도구 이름, B는 금액을 쓴다",
      subtitle: "3절 · 같은 묶음에서도 마스크는 따로",
      diagram: compare([
        requests, grammars,
        [["A의 상태", "도구 이름"], ["B의 상태", "amount 값"]],
        [["A의 마스크", "A에만 적용", "accent"], ["B의 마스크", "B에만 적용", "accent"]],
      ]),
      takeaway: "**A의 마스크**를 금액을 쓰는 B에 적용하면 후보가 틀린다.",
      narration: "A의 상태는 도구 이름을 쓰는 중이고 B의 상태는 amount 값을 쓰는 중이다. 토큰 하나를 고를 때마다 A의 마스크는 A에, B의 마스크는 B에만 적용한다.",
      mentions: ["A의 상태", "B의 상태", "A의 마스크", "B의 마스크"],
    },
    {
      label: "실행 판단",
      title: "B가 999999를 써도 결제 승인은 아직이다",
      subtitle: "4절 · 형식을 확인한 뒤 실제 조건을 본다",
      diagram: {
        zoom,
        nodes: [
          { id: "c0r0", x: C[0], y: R[0], label: "요청 B", role: "결제 인자", tone: "accent" },
          { id: "c1r0", x: C[1], y: R[0], label: "형식 검사", role: "통과 (가정)" },
          { id: "c0r1", x: C[0], y: R[1], label: "user_id", role: "123" },
          { id: "c1r1", x: C[1], y: R[1], label: "amount", role: "999999" },
          { id: "c0r2", x: C[0], y: R[2], label: "사용자 확인", role: "존재와 권한" },
          { id: "c1r2", x: C[1], y: R[2], label: "금액 확인", role: "잔액과 한도" },
          { id: "decision", x: 80, y: R[3], label: "실행 판단", role: "정책까지 확인", tone: "warn" },
        ],
        edges: [
          { from: "c0r0", to: "c1r0" },
          { from: "c1r0", to: "c0r1" }, { from: "c1r0", to: "c1r1" },
          { from: "c0r1", to: "c0r2" }, { from: "c1r1", to: "c1r2" },
          { from: "c0r2", to: "decision" }, { from: "c1r2", to: "decision" },
        ],
        pulses: [
          { from: "c0r0", to: "c1r0", kind: "request" },
          { from: "c0r2", to: "decision", kind: "request", delay: 0.5 },
          { from: "c1r2", to: "decision", kind: "request", delay: 0.5 },
        ],
        highlight: ["decision"],
      },
      takeaway: "**형식 검사**를 통과한 값도 실행 전에 권한과 정책을 확인한다.",
      narration: "요청 B의 사용자 번호 123과 금액 999999가 형식 검사를 통과했다고 하자(가정). 사용자 123이 실제로 있는지, 요청자에게 결제 권한이 있는지 확인한다. 잔액과 한도가 충분한지, 부정 거래 방지 정책에 맞는지도 살핀다.",
      mentions: ["요청 B", "123", "999999", "형식 검사", "잔액과 한도"],
    },
  ],
};
