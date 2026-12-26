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

const METRIC_HEAD_SHORT_ITEMS = [["잴 성질", "정확성"], ["계산법", "exact·F1"], ["exact match", "0.85"], ["F1", "부분 점수"]] as const;

export const METRIC_HEAD_SHORT: ShortExplainerSpec = {
  id: "eval-metric",
  tag: "기준과 계산",
  question: "점수는 왜 달라지나?",
  scenes: [
    {
      label: "성질",
      title: "먼저 무엇을 잴지 정한다",
      subtitle: "criteria",
      diagram: draw(METRIC_HEAD_SHORT_ITEMS, 1, 0),
      takeaway: "**잴 성질**만으로는 점수가 없다",
      narration: "잴 성질은 criteria다. 여기서는 정확성을 잰다.",
      mentions: ["잴 성질", "정확성"],
    },
    {
      label: "계산",
      title: "같은 성질에 계산법이 여럿이다",
      subtitle: "metric",
      diagram: draw(METRIC_HEAD_SHORT_ITEMS, 2, 1),
      takeaway: "**계산법**을 골라야 값이 나온다",
      narration: "계산법은 exact match와 F1처럼 여러 가지다. 그림의 exact·F1이 이것이다.",
      mentions: ["계산법", "exact·F1"],
    },
    {
      label: "완전 일치",
      title: "정확히 같아야 센다",
      subtitle: "1,000개 중 850개",
      diagram: draw(METRIC_HEAD_SHORT_ITEMS, 3, 2),
      takeaway: "**exact match**는 0.85다",
      narration: "exact match는 1,000개 중 850개가 정답과 똑같으면 0.85다.",
      mentions: ["exact match", "0.85"],
    },
    {
      label: "부분",
      title: "겹치는 단어에 점수를 준다",
      subtitle: "같은 출력, 다른 값",
      diagram: draw(METRIC_HEAD_SHORT_ITEMS, 4, 3),
      takeaway: "**F1**은 더 높게 나오기도 한다",
      narration: "F1은 표현이 달라도 핵심 단어가 겹치면 부분 점수를 준다.",
      mentions: ["F1", "부분 점수"],
    },
  ],
};

const FUNC_HEAD_SHORT_ITEMS = [["출력", "코드 한 편"], ["실행 판정", "unit test"], ["pass@k", "28.8→70.2%"], ["의미 거리", "BERTScore"]] as const;

export const FUNC_HEAD_SHORT: ShortExplainerSpec = {
  id: "eval-func",
  tag: "실행과 거리",
  question: "맞았는지 어떻게 보나?",
  scenes: [
    {
      label: "출력",
      title: "같은 출력을 두 방식으로 본다",
      subtitle: "정확성의 두 얼굴",
      diagram: draw(FUNC_HEAD_SHORT_ITEMS, 1, 0),
      takeaway: "**출력** 하나를 놓고 시작한다",
      narration: "출력은 코드 한 편이다.",
      mentions: ["출력", "코드 한 편"],
    },
    {
      label: "실행",
      title: "돌려 보고 통과·실패를 정한다",
      subtitle: "functional correctness",
      diagram: draw(FUNC_HEAD_SHORT_ITEMS, 2, 1),
      takeaway: "**실행 판정**은 동작만 본다",
      narration: "실행 판정은 unit test를 통과하면 성공이다.",
      mentions: ["실행 판정", "unit test"],
    },
    {
      label: "여러 번",
      title: "k개 중 하나라도 되면 성공",
      subtitle: "pass@1과 pass@100",
      diagram: draw(FUNC_HEAD_SHORT_ITEMS, 3, 2),
      takeaway: "**pass@k**는 k에 따라 크게 오른다",
      narration: "pass@k는 Codex 12B에서 pass@1 28.8%, pass@100 70.2%였다. 곧 28.8→70.2%다.",
      mentions: ["pass@k", "28.8→70.2%"],
    },
    {
      label: "거리",
      title: "참조 답과 얼마나 가까운지 잰다",
      subtitle: "semantic similarity",
      diagram: draw(FUNC_HEAD_SHORT_ITEMS, 4, 3),
      takeaway: "**의미 거리**는 동작을 모른다",
      narration: "의미 거리의 대표가 BERTScore다. 문장이 비슷하면 점수가 높고 동작은 확인하지 않는다.",
      mentions: ["의미 거리", "BERTScore"],
    },
  ],
};

const REF_HEAD_SHORT_ITEMS = [["출력", "답 하나"], ["정답 비교", "reference"], ["정답 없음", "규칙·판정자"], ["unit test", "중간 자리"]] as const;

export const REF_HEAD_SHORT: ShortExplainerSpec = {
  id: "eval-ref",
  tag: "정답 유무",
  question: "정답 문장이 필요한가?",
  scenes: [
    {
      label: "출력",
      title: "채점할 답 하나에서 시작한다",
      subtitle: "두 갈래로 나눈다",
      diagram: draw(REF_HEAD_SHORT_ITEMS, 1, 0),
      takeaway: "**출력**을 무엇에 견줄까",
      narration: "출력은 채점할 답 하나다.",
      mentions: ["출력", "답 하나"],
    },
    {
      label: "있음",
      title: "정답과 맞대어 점수를 낸다",
      subtitle: "reference-based",
      diagram: draw(REF_HEAD_SHORT_ITEMS, 2, 1),
      takeaway: "**정답 비교**에는 정답 확보 비용이 든다",
      narration: "정답 비교는 reference를 만들어 두고 exact match나 BERTScore로 잰다.",
      mentions: ["정답 비교", "reference"],
    },
    {
      label: "없음",
      title: "규칙이나 판정자에게 맡긴다",
      subtitle: "reference-free",
      diagram: draw(REF_HEAD_SHORT_ITEMS, 3, 2),
      takeaway: "**정답 없음**에서는 판정자를 검증해야 한다",
      narration: "정답 없음이면 input과 규칙·판정자만으로 본다.",
      mentions: ["정답 없음", "규칙·판정자"],
    },
    {
      label: "경계",
      title: "test는 있고 정답 문장은 없다",
      subtitle: "애매한 자리",
      diagram: draw(REF_HEAD_SHORT_ITEMS, 4, 3),
      takeaway: "**unit test**는 reference-free에 가깝다",
      narration: "unit test는 참조 사양이지만 정답 문자열이 아니라 중간 자리에 있다.",
      mentions: ["unit test", "중간 자리"],
    },
  ],
};

const RANK_HEAD_SHORT_ITEMS = [["하나씩", "평균 4.2/5"], ["둘씩", "승률 0.62"], ["여럿", "전체 순서"], ["순환", "A>B>C>A"]] as const;

export const RANK_HEAD_SHORT: ShortExplainerSpec = {
  id: "eval-rank",
  tag: "비교 단위",
  question: "몇 개씩 견줄까?",
  scenes: [
    {
      label: "점수",
      title: "하나에 절대 점수를 준다",
      subtitle: "pointwise",
      diagram: draw(RANK_HEAD_SHORT_ITEMS, 1, 0),
      takeaway: "**하나씩** 매기면 척도가 흔들린다",
      narration: "하나씩 점수를 매겨 평균 4.2/5처럼 요약한다.",
      mentions: ["하나씩", "평균 4.2/5"],
    },
    {
      label: "승패",
      title: "둘을 맞대 승자만 정한다",
      subtitle: "pairwise",
      diagram: draw(RANK_HEAD_SHORT_ITEMS, 2, 1),
      takeaway: "**둘씩** 비교하면 상대 우열이 나온다",
      narration: "둘씩 100번 비교해 62번 이기면 승률 0.62다.",
      mentions: ["둘씩", "승률 0.62"],
    },
    {
      label: "순위",
      title: "여럿을 한 번에 줄 세운다",
      subtitle: "ranking",
      diagram: draw(RANK_HEAD_SHORT_ITEMS, 3, 2),
      takeaway: "**여럿**을 한 번에 정렬한다",
      narration: "여럿을 승수나 judge의 답으로 전체 순서로 만든다.",
      mentions: ["여럿", "전체 순서"],
    },
    {
      label: "한계",
      title: "돌고 도는 승패는 순서가 안 된다",
      subtitle: "순환 확인",
      diagram: draw(RANK_HEAD_SHORT_ITEMS, 4, 3),
      takeaway: "**순환**이 있으면 순위를 세우지 못한다",
      narration: "순환 A>B>C>A가 있으면 하나의 전체 순서가 나오지 않는다.",
      mentions: ["순환", "A>B>C>A"],
    },
  ],
};
