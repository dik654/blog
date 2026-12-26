// 장면 1 problem, 장면 2 rubric, 장면 3 position-bias, 장면 4 verbosity-self-preference, 장면 5 calibration. 3권 15장 흐름의 "결과 검증" 칸에서 갈라진다.
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "결과 검증", "갈라짐"], origin: { x: 222, y: 25 } } as const;
const CELLS = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

/** 앞에서부터 shown개 상자를 뱀 모양으로 놓고 이웃끼리 잇는다. hot은 이번 장면에서 켜는 상자다. */
function draw(items: readonly (readonly [string, string])[], shown: number, hot: number, role?: string) {
  const nodes = items.slice(0, shown).map(([label, base], i): ShortNode => ({
    id: `n${i}`,
    label,
    role: i === hot && role ? role : base,
    x: C[CELLS[i][0]],
    y: R[CELLS[i][1]],
    tone: i === hot ? "accent" : "base",
  }));
  const edges: ShortEdge[] = nodes.slice(1).map((node, i) => ({ from: `n${i}`, to: node.id, ...(i === 1 ? { label: "갈라짐", dashed: true } : {}) }));
  const last = edges[hot - 1];
  return { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], highlight: [`n${hot}`], zoom: ZOOM };
}

const ARTICLE_FLOW_SPEC_ITEMS = [["요청 하나", "답 A와 B"], ["결과 검증", "15장의 흐름"], ["judge 판정", "순서로 갈림"], ["rubric", "기준·척도"], ["위치 편향", "일치 65.0%"], ["길이·출처", "91.3%"], ["사람 대조", "85% 일치"]] as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-judge",
  tag: "15장 갈라짐 · 판정",
  question: "judge를 믿어도 되나?",
  scenes: [
    {
      label: "갈라짐",
      title: "결과 검증에서 갈라져 판정자를 본다",
      subtitle: "1절 · 순서만 바꿨는데 뒤집힌다",
      diagram: draw(ARTICLE_FLOW_SPEC_ITEMS, 3, 2),
      takeaway: "**judge 판정**이 배치 위치에 흔들릴 수 있다",
      narration: "요청 하나의 결과 검증에서 갈라져, 답 A와 B를 judge 판정에 맡긴다. 순서를 바꾸면 승자가 뒤집힐 수 있다.",
      mentions: ["요청 하나", "결과 검증", "judge 판정", "답 A와 B"],
    },
    {
      label: "기준",
      title: "볼 기준을 먼저 적어 준다",
      subtitle: "2절 · rubric",
      diagram: draw(ARTICLE_FLOW_SPEC_ITEMS, 4, 3),
      takeaway: "**rubric**을 줘도 따른다는 보장은 없다",
      narration: "rubric은 judge가 볼 기준·척도·순서를 미리 적은 지시문이다.",
      mentions: ["rubric", "기준·척도"],
    },
    {
      label: "위치",
      title: "두 순서로 물어 확인한다",
      subtitle: "3절 · position bias",
      diagram: draw(ARTICLE_FLOW_SPEC_ITEMS, 5, 4),
      takeaway: "**위치 편향**은 순서 교환으로 잰다",
      narration: "위치 편향을 재려고 순서를 바꿔 두 번 물으면 GPT-4는 일치 65.0%였다.",
      mentions: ["위치 편향", "일치 65.0%"],
    },
    {
      label: "길이",
      title: "분량과 출처도 판정을 기울인다",
      subtitle: "4절 · verbosity·self-preference",
      diagram: draw(ARTICLE_FLOW_SPEC_ITEMS, 6, 5),
      takeaway: "**길이·출처** 신호가 품질 대신 쓰인다",
      narration: "길이·출처 편향에서는 반복 목록 공격에 GPT-3.5와 Claude-v1이 91.3%의 경우 장황한 답을 높게 쳤다.",
      mentions: ["길이·출처", "91.3%"],
    },
    {
      label: "대조",
      title: "사람 판정과 맞는지 다시 잰다",
      subtitle: "5절 · calibration",
      diagram: draw(ARTICLE_FLOW_SPEC_ITEMS, 7, 6),
      takeaway: "**사람 대조** 없이는 judge를 믿을 근거가 없다",
      narration: "사람 대조에서 GPT-4 judge는 MT-Bench에서 사람과 85% 일치했다. 다른 task에서는 다시 재야 한다.",
      mentions: ["사람 대조", "85% 일치"],
    },
  ],
};
