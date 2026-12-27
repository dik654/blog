// 장면 1 overview, 장면 2 four-reasons, 장면 3 deterrence, 장면 4 why-severity-fails, 장면 5 legality, 장면 6 boundary
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const path = ["2권 형벌과 분쟁", "형벌과 증명", "형벌의 목적"] as const;
type Box = readonly [id: string, col: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone?: ShortNode["tone"]];

// 왼쪽 위의 H 사건은 모든 장면에 남는다. 분홍 원은 이번 절이 그 사건에 던지는 물음을 따라 움직인다.
function draw(boxes: readonly Box[], links: readonly (readonly [string, string])[], highlight: string[], first = false): ShortDiagram {
  return {
    nodes: boxes.map(([id, col, row, label, role, tone]) => ({ id, label, role, tone, x: C[col], y: R[row] })),
    edges: links.map(([from, to]) => ({ from, to })),
    pulses: links.map(([from, to], i) => ({ from, to, kind: "request", delay: i * 0.3 })),
    highlight,
    zoom: first ? { path, origin: { x: 222, y: 25 }, sourceView: { x: 0, y: -37, w: 288, h: 272 } } : undefined,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pl-crime-purpose",
  tag: "형벌의 목적",
  question: "H를 왜, 어떻게 벌할까?",
  scenes: [
    {
      label: "두 물음",
      title: "물건값을 돌려줘도 남는 일",
      subtitle: "1절 · (가정) H의 가게 사건",
      diagram: draw(
        [["case", 0, 0, "H의 사건", "이익 8", "accent"], ["back", 1, 0, "손실 회복", "물건값 반환"], ["public", 0, 1, "공적 절차", "조사·강제력"]],
        [["case", "back"], ["case", "public"]], ["public"], true),
      takeaway: "**손실 회복**과 **공적 절차**는 서로를 대신하지 않는다.",
      narration: "H가 경보기를 끄고 이익 8이 되는 물건을 가져간 가상 사건이다. 물건값을 돌려주는 손실 회복이 있어도 조사와 강제력을 다루는 공적 절차는 따로 필요하다.",
      mentions: ["손실 회복", "공적 절차", "이익 8"],
    },
    {
      label: "네 목적",
      title: "유죄라면 왜 벌할까?",
      subtitle: "2절 · H의 유죄를 가정한다",
      diagram: draw(
        [["case", 0, 0, "H의 사건", "유죄 (가정)", "accent"], ["public", 0, 1, "형벌의 목적", "대표 네 묶음"],
          ["past", 0, 2, "응보·억제", "책임·예방"], ["future", 1, 2, "무해화·재활", "기회·처우"]],
        [["case", "public"], ["public", "past"], ["public", "future"]], ["past", "future"]),
      takeaway: "**응보·억제**, **무해화·재활**은 묻는 것이 다르다.",
      narration: "H의 유죄가 확정됐다고 가정한다. 형벌의 목적을 대표하는 네 묶음 가운데 응보·억제는 책임과 예방 효과를, 무해화·재활은 재범 기회와 처우를 묻는다.",
      mentions: ["형벌의 목적", "응보·억제", "무해화·재활"],
    },
    {
      label: "억제 계산",
      title: "이익 8과 기대 제재 9",
      subtitle: "3절 · 억제 하나만 계산한다 (가정)",
      diagram: draw(
        [["case", 0, 0, "H의 사건", "이익 8", "accent"], ["public", 0, 1, "제재 확률", "0.30"],
          ["past", 1, 1, "효용 부담", "D(S) = 30"], ["sum", 0, 2, "기대 제재", "0.30×30=9", "store"]],
        [["case", "public"], ["public", "sum"], ["past", "sum"]], ["sum"]),
      takeaway: "**기대 제재** 9가 이익 8보다 커서 기대효용은 -1이다.",
      narration: "적발·신원 확인·유죄·집행을 모두 통과할 제재 확률은 0.30이다. 여기에 효용 부담 30을 곱한 기대 제재는 9이고, 이익 8에서 빼면 -1이 남는다.",
      mentions: ["제재 확률", "효용 부담", "기대 제재", "이익 8"],
    },
    {
      label: "엄벌",
      title: "확률이 5%로 떨어진다면",
      subtitle: "4절 · 곱만 맞추면 될까? (가정)",
      diagram: draw(
        [["case", 0, 0, "H의 사건", "확률 0.05", "accent"], ["public", 0, 1, "부담 200", "0.05×200=10", "warn"],
          ["sum", 0, 2, "남는 비용", "오판·비례", "store"], ["step", 1, 2, "한계 억제", "제재의 차이"]],
        [["case", "public"], ["public", "sum"]], ["sum", "step"]),
      takeaway: "장부상 10을 만들어도 **남는 비용**은 그대로다.",
      narration: "최종 확률이 0.05라면 부담 200으로 장부상 10을 만들 수는 있다. 그래도 오판과 비례 같은 남는 비용이 있고, 덜 무거운 행위에서 멈추게 할 한계 억제도 따져야 한다.",
      mentions: ["부담 200", "남는 비용", "한계 억제"],
    },
    {
      label: "사전 법률",
      title: "법은 행위보다 먼저다",
      subtitle: "5절 · 소급해 벌할 수 없다",
      diagram: draw(
        [["law", 0, 0, "행위 때 법", "미리 정한다", "store"], ["case", 0, 1, "H의 사건", "행위", "accent"],
          ["after", 1, 1, "사후 금지", "소급 처벌 X", "warn"]],
        [["law", "case"]], ["law", "after"]),
      takeaway: "**사후 금지**를 만들어 H에게 거꾸로 적용할 수 없다.",
      narration: "국가는 행위 때 법을 근거로 벌해야 한다. 행동한 뒤에 사후 금지를 만들어 거꾸로 적용할 수 없고, 이 요구는 억제보다 넓은 이유를 가진다.",
      mentions: ["행위 때 법", "사후 금지"],
    },
    {
      label: "남은 문턱",
      title: "목적을 정해도 유죄는 아니다",
      subtitle: "6절 · 증명이 따로 남는다",
      diagram: draw(
        [["law", 0, 0, "행위 때 법", "미리 정한다", "store"], ["proof", 1, 0, "유죄 증명", "행위·책임"],
          ["aim", 1, 1, "형벌의 목적", "유죄 뒤에"], ["case", 0, 1, "H의 사건", "아직 미확정", "accent"]],
        [["law", "proof"], ["proof", "aim"]], ["proof", "case"]),
      takeaway: "**유죄 증명**을 넘은 뒤에야 형벌의 목적이 작동한다.",
      narration: "법이 금지를 미리 정하고 유죄 증명이 H의 행위와 책임을 확인한 뒤에야 형벌의 목적이 형을 이끈다. 어느 정도 확실해야 하는지는 다음 글의 물음이다.",
      mentions: ["유죄 증명", "형벌의 목적"],
    },
  ],
};
