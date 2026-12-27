// 장면 1 overview, 장면 2 two-errors, 장면 3 threshold, 장면 4 burden, 장면 5 how-evidence, 장면 6 boundary
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const path = ["2권 형벌과 분쟁", "형벌과 증명", "증명의 기준"] as const;
type Box = readonly [id: string, col: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone?: ShortNode["tone"]];

// 왼쪽 위의 H 사건은 모든 장면에 남는다. 출입 기록 한 줄이 절을 지나며 다른 물음을 받는다.
function draw(boxes: readonly Box[], links: readonly (readonly [string, string])[], highlight: string[], first = false): ShortDiagram {
  return {
    nodes: boxes.map(([id, col, row, label, role, tone]) => ({ id, label, role, tone, x: C[col], y: R[row] })),
    edges: links.map(([from, to]) => ({ from, to })),
    pulses: links.map(([from, to], i) => ({ from, to, kind: "request", delay: i * 0.3 })),
    highlight,
    zoom: first ? { path, origin: { x: 222, y: 99 }, sourceView: { x: 0, y: -37, w: 288, h: 272 } } : undefined,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pl-proof",
  tag: "증명의 기준",
  question: "H를 벌하려면 얼마나 확실해야?",
  scenes: [
    {
      label: "의심",
      title: "출입 기록이 H를 가리킨다",
      subtitle: "1절 · (가정) H의 가게 사건",
      diagram: draw(
        [["case", 0, 0, "H의 사건", "출입 기록", "accent"], ["a", 1, 0, "H를 의심", "가장 유력?"], ["b", 1, 1, "법의 기준", "증명됐나"]],
        [["case", "a"], ["a", "b"]], ["b"], true),
      takeaway: "**H를 의심**해도 **법의 기준**을 넘은 것은 아니다.",
      narration: "출입 기록이 나와 H를 의심할 수 있어도, 형사재판은 허용되는 증거 전체가 법의 기준까지 증명했는지를 따로 묻는다.",
      mentions: ["출입 기록", "H를 의심", "법의 기준"],
    },
    {
      label: "두 오류",
      title: "틀리는 길은 둘이다",
      subtitle: "2절 · 사실과 판정을 교차한다",
      diagram: draw(
        [["case", 0, 0, "H의 사건", "출입 기록", "accent"], ["b", 0, 1, "판정", "유죄? 무죄?"],
          ["c", 0, 2, "오유죄", "안 했는데", "warn"], ["d", 1, 2, "오무죄", "했는데", "warn"]],
        [["case", "b"], ["b", "c"], ["b", "d"]], ["c", "d"]),
      takeaway: "**오유죄**와 **오무죄**는 서로 다른 피해를 남긴다.",
      narration: "판정은 두 방향으로 틀릴 수 있다. 하지 않은 H를 유죄로 하면 오유죄, 한 H를 무죄로 하면 오무죄다.",
      mentions: ["판정", "오유죄", "오무죄"],
    },
    {
      label: "문턱",
      title: "비용 비가 선을 움직인다",
      subtitle: "3절 · 장난감 모형 (가정)",
      diagram: draw(
        [["case", 0, 0, "H의 사건", "π = 0.92", "accent"], ["c", 0, 1, "비용 비 r", "1·10·100"],
          ["b", 1, 1, "모형 문턱", "50→99%", "store"], ["e", 1, 2, "실제 법", "숫자 없음", "muted"]],
        [["case", "c"], ["c", "b"]], ["b", "e"]),
      takeaway: "**모형 문턱**은 오르지만 **실제 법**은 숫자가 없다.",
      narration: "π=0.92라고 가정하면 비용 비 r이 100일 때만 모형 문턱 약 99.0%를 넘지 못한다. 실제 법은 이런 값을 정하지 않는다.",
      mentions: ["π=0.92", "비용 비 r", "모형 문턱", "실제 법"],
    },
    {
      label: "세 규칙",
      title: "누가, 얼마나 증명하나",
      subtitle: "4절 · 확정 전의 H",
      diagram: draw(
        [["case", 0, 0, "H의 사건", "확정 전", "accent"], ["f", 1, 0, "무죄 추정", "출발 상태", "store"],
          ["g", 1, 1, "증명 책임", "국가"], ["b", 0, 1, "증명 기준", "합리적 의심"]],
        [["f", "g"], ["g", "b"]], ["g", "b"]),
      takeaway: "**무죄 추정**, **증명 책임**, **증명 기준**은 다르다.",
      narration: "H는 무죄 추정에서 출발한다. 증명 책임은 국가에 있고, 증명 기준은 합리적 의심 없는 정도다.",
      mentions: ["무죄 추정", "증명 책임", "증명 기준", "국가", "합리적 의심"],
    },
    {
      label: "증거",
      title: "강한 증거도 문턱을 지난다",
      subtitle: "5절 · 힘과 쓸 자격은 따로",
      diagram: draw(
        [["case", 0, 0, "H의 사건", "보관함 물건", "accent"], ["g", 0, 1, "수집 절차", "쓸 수 있나", "store"],
          ["b", 1, 1, "증거의 힘", "중복 확인"], ["h", 1, 2, "자백 규칙", "따로 본다", "warn"]],
        [["case", "g"], ["g", "b"]], ["g", "h"]),
      takeaway: "**수집 절차**와 **증거의 힘**은 별도 문턱이다.",
      narration: "보관함 물건은 강해 보여도 수집 절차를 먼저 본다. 증거의 힘에서는 중복을 살피고, 강요 여부나 유일한 자백은 자백 규칙으로 따로 확인한다.",
      mentions: ["보관함 물건", "수집 절차", "증거의 힘", "자백 규칙"],
    },
    {
      label: "이유",
      title: "판결에 남기는 것은 이유",
      subtitle: "6절 · 남은 의심을 설명한다",
      diagram: draw(
        [["case", 0, 0, "H의 사건", "남은 증거", "accent"], ["i", 1, 0, "대안 설명", "남이 썼다?"],
          ["b", 1, 1, "판단 이유", "공개한다", "store"], ["j", 0, 1, "항소·재심", "오류 대비", "muted"]],
        [["case", "i"], ["i", "b"], ["b", "j"]], ["b"]),
      takeaway: "숫자가 아니라 **판단 이유**로 남은 의심을 답한다.",
      narration: "남은 증거와 H의 대안 설명을 함께 놓고 판단 이유를 적는다. 판결이 무오류는 아니어서 항소·재심이 중요하다.",
      mentions: ["남은 증거", "대안 설명", "판단 이유", "항소·재심"],
    },
  ],
};
