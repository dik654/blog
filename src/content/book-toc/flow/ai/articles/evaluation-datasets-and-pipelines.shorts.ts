// 장면 1 problem, 장면 2 golden-set, 장면 3 edge-case, 장면 4 slice-analysis, 장면 5 pipeline, 장면 6 deployment, 장면 7 pipeline-references. 3권 15장 흐름의 "결과 검증" 칸에서 갈라진다.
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

const ARTICLE_FLOW_SPEC_ITEMS = [["요청 하나", "평가 표본"], ["결과 검증", "15장의 흐름"], ["표본 200개", "전체 90%"], ["coverage", "code 25%"], ["경계 사례", "20개, 10%"], ["실패 slice", "기타 72%"], ["harness", "자동 채점"], ["배포 관문", "shadow·A/B"]] as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-golden",
  tag: "15장 갈라짐 · 표본",
  question: "무엇으로 통과를 정하나?",
  scenes: [
    {
      label: "갈라짐",
      title: "결과 검증에서 갈라져 표본을 본다",
      subtitle: "1절 · 평균 90%의 빈틈",
      diagram: draw(ARTICLE_FLOW_SPEC_ITEMS, 3, 2),
      takeaway: "**표본 200개**가 무엇을 담았는지가 판정을 가른다",
      narration: "요청 하나의 결과 검증에서 갈라져, 표본 200개의 전체 90%가 무엇을 가리는지 본다.",
      mentions: ["요청 하나", "결과 검증", "표본 200개", "전체 90%"],
    },
    {
      label: "구성",
      title: "어떤 범주가 얼마나 들었나",
      subtitle: "2절 · golden set과 coverage",
      diagram: draw(ARTICLE_FLOW_SPEC_ITEMS, 4, 3),
      takeaway: "**coverage**가 낮은 범주의 실패는 보이지 않는다",
      narration: "coverage를 보면 운영 트래픽의 code 비중은 35%인데 표본에는 code 25%만 들어 있다(가정).",
      mentions: ["coverage", "code 25%"],
    },
    {
      label: "경계",
      title: "드문 입력을 일부러 넣는다",
      subtitle: "3절 · edge case와 OOD",
      diagram: draw(ARTICLE_FLOW_SPEC_ITEMS, 5, 4),
      takeaway: "**경계 사례**는 평범한 표본이 놓치는 실패를 드러낸다",
      narration: "경계 사례를 표본의 10%인 20개 넣으면, 평범한 180개만 봤을 때 놓칠 실패가 드러난다(가정). 이 그림의 20개, 10%가 그 값이다.",
      mentions: ["경계 사례", "20개, 10%"],
    },
    {
      label: "분해",
      title: "평균 뒤의 조각을 따로 잰다",
      subtitle: "4절 · failure slice",
      diagram: draw(ARTICLE_FLOW_SPEC_ITEMS, 6, 5),
      takeaway: "**실패 slice**는 전체 평균에 가려진다",
      narration: "실패 slice를 찾으려면 언어별로 나눠 잰다. 자원이 적은 언어 slice는 기타 72%다.",
      mentions: ["실패 slice", "기타 72%"],
    },
    {
      label: "자동화",
      title: "변경마다 같은 채점을 돌린다",
      subtitle: "5절 · harness",
      diagram: draw(ARTICLE_FLOW_SPEC_ITEMS, 7, 6),
      takeaway: "**harness**는 손으로 돌릴 때의 누락을 없앤다",
      narration: "harness는 golden set을 넣고 채점하는 코드다. 코드와 model이 바뀔 때마다 자동 채점을 돌린다.",
      mentions: ["harness", "자동 채점"],
    },
    {
      label: "배포",
      title: "offline 뒤에도 실 트래픽에서 본다",
      subtitle: "6절 · shadow와 A/B",
      diagram: draw(ARTICLE_FLOW_SPEC_ITEMS, 8, 7),
      takeaway: "**배포 관문**을 차례로 통과해야 배포한다",
      narration: "배포 관문은 offline 뒤에 shadow와 A/B를 둔다. shadow는 응답을 버리고 지표만 본다. 순서는 shadow·A/B다.",
      mentions: ["배포 관문", "shadow·A/B"],
    },
    {
      label: "근거",
      title: "숫자와 절차의 출처를 확인한다",
      subtitle: "7절 · 근거 문서",
      diagram: draw(ARTICLE_FLOW_SPEC_ITEMS, 8, 2, "출처 6곳"),
      takeaway: "**표본 200개**는 설명용 가정이다",
      narration: "표본 200개와 비율은 설명용 가정이고, 방법은 HELM, OpenAI Evals, CheckList, WILDS, ML Test Score, Kohavi 자료, 곧 출처 6곳을 근거로 한다.",
      mentions: ["표본 200개", "출처 6곳"],
    },
  ],
};
