// 장면 1 overview, 장면 2 two-numbers, 장면 3 procedure, 장면 4 what-was-counted, 장면 5 where-it-slips, 장면 6 handoff
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: record-numbers/how-the-army-was-counted (역사 1권 1부 2장 2.1).
 * 장 그림의 "세는 절차" 칸(222, 25)을 확대한다. 주인공은 "기록 한 줄"(C0·R0)이다.
 * 숫자는 모두 글에 있는 값이고, "차이 100명"은 글이 든 예라 그림에도 "예"로 적는다.
 */
const ZOOM = { path: ["1권 사료 읽기", "숫자의 출처", "세는 절차"], origin: { x: 222, y: 25 } } as const;

const record = (role: string): ShortNode => ({ id: "record", label: "기록 한 줄", role, x: C[0], y: R[0], tone: "accent" });
const box = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2, tone: ShortNode["tone"] = "base"): ShortNode => ({
  id, label, role, x: C[col], y: R[row], tone,
});

function draw(nodes: readonly ShortNode[], edges: ShortDiagram["edges"], highlight: readonly string[]): ShortDiagram {
  const last = edges?.[edges.length - 1];
  return {
    nodes,
    edges,
    pulses: last ? [{ from: last.from, to: last.to, kind: "request" }] : [],
    highlight,
    zoom: ZOOM,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-army-head",
  tag: "세는 절차",
  question: "170만은 무엇을 센 수일까?",
  scenes: [
    {
      label: "다음 줄",
      title: "170만 다음 줄에 세는 방법이 있다",
      subtitle: "1절 · 수와 방법",
      diagram: draw(
        [record("육군 전체"), box("total", "전체 수", "170만 명", 1, 0), box("how", "그다음 줄", "세는 방법", 1, 1, "store")],
        [{ from: "record", to: "total" }, { from: "total", to: "how" }],
        ["how"],
      ),
      takeaway: "**170만 명**이라는 수 곁에 얻은 방법이 적혔다",
      narration: "헤로도토스는 육군 전체 수를 170만 명이라고 적었다. 그다음 줄에는 세는 방법이 이어진다.",
      mentions: ["170만 명", "그다음 줄"],
    },
    {
      label: "두 숫자",
      title: "한 문장에서 두 수의 처지가 갈린다",
      subtitle: "2절 · 보고와 절차",
      diagram: draw(
        [record("같은 문장"), box("total", "전체 수", "절차 있음", 1, 0), box("ethnic", "민족별 수", "보고 없음", 0, 1, "warn")],
        [{ from: "record", to: "ethnic", dashed: true }, { from: "record", to: "total" }],
        ["ethnic"],
      ),
      takeaway: "**민족별 수**는 못 적고 **전체 수**는 적었다",
      narration: "민족별 수는 보고한 사람이 없어 적지 못했다. 전체 수는 절차가 있어 적었다.",
      mentions: ["민족별 수", "전체 수"],
    },
    {
      label: "담",
      title: "1만 명의 자리를 담으로 남긴다",
      subtitle: "3절 · 적힌 절차",
      diagram: draw(
        [record("적힌 절차"), box("unit", "1만 명", "담을 두름", 1, 0), box("fill", "담 채우기", "되풀이", 1, 1, "store")],
        [{ from: "record", to: "unit" }, { from: "unit", to: "fill" }],
        ["unit", "fill"],
      ),
      takeaway: "**1만 명**이 선 자리가 다음 무리를 재는 틀이 된다",
      narration: "1만 명을 빽빽이 세워 원을 두르고 담을 쌓은 뒤, 다른 사람들로 담 채우기를 되풀이했다.",
      mentions: ["1만 명", "담 채우기"],
    },
    {
      label: "170개",
      title: "170만은 1만 단위 170개로 된 수다",
      subtitle: "4절 · 센 대상",
      diagram: draw(
        [record("170만"), box("unit", "눈금 하나", "1만 명", 1, 0), box("count", "170개", "1만 단위의 수", 1, 1, "store"), box("each", "한 명씩", "세지 않음", 0, 1, "muted")],
        [{ from: "record", to: "unit" }, { from: "unit", to: "count" }, { from: "record", to: "each", dashed: true }],
        ["count", "each"],
      ),
      takeaway: "170개는 **눈금 하나**로 나눈 이 글의 계산이다",
      narration: "한 명씩 헤아리는 단계는 없다. 170만은 1만 명이라는 눈금 하나의 170개 분량이다.",
      mentions: ["눈금 하나", "170개", "한 명씩"],
    },
    {
      label: "어긋남",
      title: "작은 차이도 되풀이되면 1만을 넘는다",
      subtitle: "5절 · 쌓이는 오차",
      diagram: draw(
        [record("170만"), box("per", "채움마다", "100명 차이(예)", 1, 0, "warn"), box("gap", "170개 몫", "1만 7천 명", 1, 1), box("mark", "눈금 1만", "상한 아님", 0, 1, "muted")],
        [{ from: "record", to: "per" }, { from: "per", to: "gap" }, { from: "gap", to: "mark" }],
        ["per", "gap"],
      ),
      takeaway: "**눈금 1만**은 총오차의 상한이 아니다",
      narration: "채움마다 100명씩 같은 쪽으로 어긋난다고 하면 170개 몫에서 1만 7천 명이 된다. 눈금 1만보다 크다.",
      mentions: ["채움마다", "170개", "눈금 1만"],
    },
    {
      label: "다음",
      title: "세지 않고 정해 둔 숫자도 있다",
      subtitle: "6절 · 다음 질문",
      diagram: draw(
        [record("170만"), box("counted", "센 절차", "틀릴 곳 따짐", 1, 0), box("order", "정한 숫자", "시키는 값", 1, 1, "store")],
        [{ from: "record", to: "counted" }, { from: "record", to: "order", dashed: true }],
        ["order"],
      ),
      takeaway: "**정한 숫자**는 잰 수와 다르게 읽는다",
      narration: "센 절차가 있는 수는 틀릴 곳을 따질 수 있다. 정한 숫자는 무엇을 해야 하는지를 말한다.",
      mentions: ["센 절차", "정한 숫자"],
    },
  ],
};
