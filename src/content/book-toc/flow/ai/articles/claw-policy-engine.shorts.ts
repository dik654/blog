// 장면 1 overview, 장면 2 rules, 장면 3 lane-context, 장면 4 green-contract, 장면 5 release-gate. 3권 14장 흐름의 "실행 계약" 칸에서 갈라진다.
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "실행 계약", "갈라짐"], origin: { x: 222, y: 25 } } as const;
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

const ARTICLE_FLOW_SPEC_ITEMS = [["요청 하나", "401 고쳐 줘"], ["실행 계약", "14장의 흐름"], ["lane-17", "green=2"], ["규칙 평가", "P10·P20"], ["입력 근거", "SHA·리뷰"], ["green 계약", "AND 조건"], ["배포 관문", "같은 fixture"]] as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-policy",
  tag: "14장 갈라짐 · 정책",
  question: "다음 행동은 누가 정하나?",
  scenes: [
    {
      label: "갈라짐",
      title: "실행 계약에서 갈라져 규칙 엔진을 본다",
      subtitle: "1절 · 작업 상태를 규칙에 넣는다",
      diagram: draw(ARTICLE_FLOW_SPEC_ITEMS, 3, 2),
      takeaway: "**lane-17**의 상태를 규칙에 대입해 action 후보를 만든다",
      narration: "요청 하나가 실행 계약까지 왔다. 여기서 갈라져 lane-17이라는 401 수정 작업의 상태를 규칙에 대입하는 policy engine을 본다.",
      mentions: ["요청 하나", "실행 계약", "lane-17"],
    },
    {
      label: "규칙",
      title: "맞는 action은 모두 모은다",
      subtitle: "2절 · priority는 순서만 정한다",
      diagram: draw(ARTICLE_FLOW_SPEC_ITEMS, 4, 3),
      takeaway: "**규칙 평가**는 P10 뒤에 P20 두 개를 함께 남긴다",
      narration: "규칙 평가 P10·P20에서는 P10의 Retry가 먼저 맞아도 P20의 MergeToDev와 Notify가 사라지지 않는다. priority는 순서만 정한다.",
      mentions: ["규칙 평가", "P10·P20"],
    },
    {
      label: "근거",
      title: "값이 있다고 근거가 있는 것은 아니다",
      subtitle: "3절 · 어느 revision의 값인가",
      diagram: draw(ARTICLE_FLOW_SPEC_ITEMS, 5, 4),
      takeaway: "**입력 근거**에 SHA와 리뷰 대상을 묶어야 한다",
      narration: "입력 근거를 보면 review approved가 true여도 어느 revision을 본 것인지 모른다. SHA와 리뷰 대상을 함께 묶는다. 곧 SHA·리뷰 대상이다.",
      mentions: ["입력 근거", "SHA·리뷰"],
    },
    {
      label: "green",
      title: "green은 증거를 모두 요구한다",
      subtitle: "4절 · 평균이 아니라 AND",
      diagram: draw(ARTICLE_FLOW_SPEC_ITEMS, 6, 5),
      takeaway: "**green 계약**은 하나만 빠져도 만족되지 않는다",
      narration: "green 계약은 level, test command, base, recovery, flake 조건을 AND 조건으로 묶는다. 하나라도 빠지면 0이다.",
      mentions: ["green 계약", "AND 조건"],
    },
    {
      label: "배포",
      title: "규칙 검사와 실제 실행을 잇는다",
      subtitle: "5절 · 같은 fixture로 확인",
      diagram: draw(ARTICLE_FLOW_SPEC_ITEMS, 7, 6),
      takeaway: "**배포 관문**은 실제 effect까지 비교한다",
      narration: "배포 관문은 같은 fixture에 stale base와 위조 exit 0 같은 장애를 넣고 규칙 결과와 실제 effect를 비교한다.",
      mentions: ["배포 관문", "같은 fixture"],
    },
  ],
};
