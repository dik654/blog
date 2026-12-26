/**
 * 절 머리 흐름 그림(본문 대응: 각 export 이름의 절). 숫자는 본문에 있는 값만 쓴다.
 */
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const CELLS = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

/** 상자를 뱀 모양으로 놓고 앞에서부터 shown개를 잇는다. 아직 안 온 칸은 흐리다. hot은 이번 장면에서 켜는 상자다. */
function draw(items: readonly (readonly [string, string])[], shown: number, hot: number, role?: string) {
  const nodes = items.map(([label, base], i): ShortNode => ({
    id: `n${i}`,
    label,
    role: i === hot && role ? role : base,
    x: C[CELLS[i][0]],
    y: R[CELLS[i][1]],
    tone: i === hot ? "accent" : i < shown ? "base" : "muted",
  }));
  const edges: ShortEdge[] = nodes.slice(1, shown).map((node, i) => ({ from: `n${i}`, to: node.id }));
  const last = edges[hot - 1];
  return { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], highlight: [`n${hot}`] };
}

const RUBRIC_HEAD_SHORT_ITEMS = [["답 A·B", "채점 대상"], ["rubric", "기준·척도"], ["단계 질문", "양식 채점"], ["사람 대조", "0.514"]] as const;

export const RUBRIC_HEAD_SHORT: ShortExplainerSpec = {
  id: "judge-rubric",
  tag: "채점 지시",
  question: "judge에게 무엇을 주나?",
  scenes: [
    {
      label: "대상",
      title: "견줄 답 두 개가 있다",
      subtitle: "그냥 물으면 겉모습",
      diagram: draw(RUBRIC_HEAD_SHORT_ITEMS, 1, 0),
      takeaway: "**답 A·B**만 주면 길이에 기댄다",
      narration: "답 A·B를 기준 없이 물으면 길이나 어조 같은 표면에 기대기 쉽다. 이 답들이 채점 대상이다.",
      mentions: ["답 A·B", "채점 대상"],
    },
    {
      label: "기준",
      title: "볼 것과 척도를 적는다",
      subtitle: "rubric",
      diagram: draw(RUBRIC_HEAD_SHORT_ITEMS, 2, 1),
      takeaway: "**rubric**이 기준을 고정한다",
      narration: "rubric은 정확성·관련성 같은 기준·척도와 순서를 적는다.",
      mentions: ["rubric", "기준·척도"],
    },
    {
      label: "절차",
      title: "생각을 적고 양식을 채운다",
      subtitle: "G-Eval",
      diagram: draw(RUBRIC_HEAD_SHORT_ITEMS, 3, 2),
      takeaway: "**단계 질문**이 G-Eval의 방식이다",
      narration: "단계 질문에 따라 생각을 적고 양식 채점을 한다.",
      mentions: ["단계 질문", "양식 채점"],
    },
    {
      label: "결과",
      title: "요약 평가에서 사람과의 상관",
      subtitle: "저자 보고",
      diagram: draw(RUBRIC_HEAD_SHORT_ITEMS, 4, 3),
      takeaway: "**사람 대조** 상관은 Spearman 0.514였다",
      narration: "사람 대조에서 Spearman 상관은 0.514였다. 다른 task에서 같다는 뜻은 아니다.",
      mentions: ["사람 대조", "0.514"],
    },
  ],
};

const BIAS_HEAD_SHORT_ITEMS = [["judge", "rubric 있음"], ["긴 답", "91.3% 선호"], ["자기 계열", "+10%p"], ["한계", "표본 적음"]] as const;

export const BIAS_HEAD_SHORT: ShortExplainerSpec = {
  id: "judge-bias",
  tag: "겉모습 편향",
  question: "품질 말고 뭘 보나?",
  scenes: [
    {
      label: "판정자",
      title: "rubric이 있어도 남는다",
      subtitle: "두 가지 편향",
      diagram: draw(BIAS_HEAD_SHORT_ITEMS, 1, 0),
      takeaway: "**judge**는 겉모습에 흔들릴 수 있다",
      narration: "judge는 rubric 있음, 곧 기준을 받은 상태에서도 편향을 보였다.",
      mentions: ["judge", "rubric 있음"],
    },
    {
      label: "길이",
      title: "장황한 답을 높게 친다",
      subtitle: "verbosity",
      diagram: draw(BIAS_HEAD_SHORT_ITEMS, 2, 1),
      takeaway: "**긴 답**에 속는 비율이 크다",
      narration: "긴 답은 GPT-3.5와 Claude-v1에서 91.3% 선호됐다.",
      mentions: ["긴 답", "91.3% 선호"],
    },
    {
      label: "출처",
      title: "제 계열의 답을 더 고른다",
      subtitle: "self-preference",
      diagram: draw(BIAS_HEAD_SHORT_ITEMS, 3, 2),
      takeaway: "**자기 계열** 승률이 높았다",
      narration: "자기 계열 답을 GPT-4 judge는 +10%p, Claude-v1 judge는 25%p 높게 골랐다.",
      mentions: ["자기 계열", "+10%p"],
    },
    {
      label: "주의",
      title: "확정된 결론은 아니다",
      subtitle: "저자의 한계",
      diagram: draw(BIAS_HEAD_SHORT_ITEMS, 4, 3),
      takeaway: "**한계**는 표본 부족이다",
      narration: "한계는 표본 적음이다. 저자도 통계적으로 확정하지 못한다고 밝혔다.",
      mentions: ["한계", "표본 적음"],
    },
  ],
};

const CALIB_HEAD_SHORT_ITEMS = [["사람끼리", "81% 일치"], ["GPT-4", "85% 일치"], ["세 조각", "순서 교환"], ["재확인", "주기적으로"]] as const;

export const CALIB_HEAD_SHORT: ShortExplainerSpec = {
  id: "judge-calib",
  tag: "사람과 대조",
  question: "judge를 언제 믿나?",
  scenes: [
    {
      label: "상한",
      title: "사람끼리도 다 맞지 않는다",
      subtitle: "MT-Bench",
      diagram: draw(CALIB_HEAD_SHORT_ITEMS, 1, 0),
      takeaway: "**사람끼리** 일치율은 81%다",
      narration: "사람끼리는 MT-Bench에서 81% 일치였다.",
      mentions: ["사람끼리", "81% 일치"],
    },
    {
      label: "판정자",
      title: "judge의 일치율을 잰다",
      subtitle: "agreement rate",
      diagram: draw(CALIB_HEAD_SHORT_ITEMS, 2, 1),
      takeaway: "**GPT-4** judge는 85%였다",
      narration: "GPT-4 judge는 같은 조건에서 사람과 85% 일치를 보였다.",
      mentions: ["GPT-4", "85% 일치"],
    },
    {
      label: "조합",
      title: "rubric과 순서 교환을 함께 쓴다",
      subtitle: "rubric 고정",
      diagram: draw(CALIB_HEAD_SHORT_ITEMS, 3, 2),
      takeaway: "**세 조각**을 같이 써야 한다",
      narration: "세 조각은 rubric 고정, 순서 교환, 사람 label 대조다.",
      mentions: ["세 조각", "순서 교환"],
    },
    {
      label: "유지",
      title: "한 번 잰 값을 계속 믿지 않는다",
      subtitle: "task가 바뀌면 다시",
      diagram: draw(CALIB_HEAD_SHORT_ITEMS, 4, 3),
      takeaway: "**재확인**이 필요하다",
      narration: "재확인은 주기적으로 한다. 다른 task·model에서도 유지된다고 가정하지 않는다.",
      mentions: ["재확인", "주기적으로"],
    },
  ],
};
