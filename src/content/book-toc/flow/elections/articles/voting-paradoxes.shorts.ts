// 장면 1 overview, 장면 2 cycle, 장면 3 agenda, 장면 4 other-rules, 장면 5 conditions, 장면 6 arrow, 장면 7 median-voter, 장면 8 boundary
import {
  SHORT_COL as C,
  SHORT_ROW as R,
  type ShortDiagram,
  type ShortExplainerSpec,
  type ShortNode,
} from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];

const SLOTS = [
  ["ballot", 0, 0],
  ["method", 1, 0],
  ["a", 0, 1],
  ["b", 1, 1],
  ["c", 0, 2],
  ["d", 1, 2],
] as const;

/** 왼쪽 위는 늘 같은 선호표다. 오른쪽 위에서 넣는 방식을 바꾸면 아래 네 칸의 결과가 달라진다. */
function board(boxes: readonly Box[], edges: readonly string[], fresh: readonly string[]): ShortDiagram {
  const list = edges.map((edge) => {
    const [from, to] = edge.split(">");
    return { from, to };
  });
  return {
    nodes: boxes.map(([label, role, tone], i) => {
      const [id, col, row] = SLOTS[i];
      return { id, label, role, x: C[col], y: R[row], tone: tone ?? "base" };
    }),
    edges: list,
    pulses: list.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.25 })),
    highlight: fresh,
  };
}

const overview = board(
  [["선호표", "세 사람", "accent"], ["둘씩 표결", "세 번"], ["1번", "가>나>다"], ["2번", "나>다>가"], ["3번", "다>가>나"], ["마지막 승자", "아직 모름", "muted"]],
  ["ballot>method"],
  ["ballot", "method"],
);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pl-vote-cycle",
  tag: "다수결 순환",
  question: "마지막 승자는 누구일까?",
  scenes: [
    {
      label: "세 표",
      title: "세 번 모두 2대 1인데 답이 없을 수 있다",
      subtitle: "입구 · 세 사람의 선호표 (가정)",
      diagram: {
        ...overview,
        zoom: { path: ["2권 대표와 집행", "선거와 대표", "다수결 순환"], origin: { x: 222, y: 99 } },
      },
      takeaway: "같은 **선호표**를 둘씩 표결해 마지막 승자를 찾는다.",
      narration: "세 사람이 가·나·다 세 안의 순서를 적었다. 이 선호표를 둘씩 표결하면 매번 2대 1이 나온다. 그런데도 마지막 승자는 저절로 정해지지 않는다.",
      mentions: ["선호표", "마지막 승자"],
    },
    {
      label: "순환",
      title: "이긴 안을 따라가면 출발점이다",
      subtitle: "1절 · 순환",
      diagram: board(
        [["선호표", "세 사람", "accent"], ["둘씩 표결", "세 번"], ["가 대 나", "가 2대 1"], ["나 대 다", "나 2대 1"], ["다 대 가", "다 2대 1"], ["승패 고리", "가→나→다→가", "warn"]],
        ["a>b", "b>c", "c>d"],
        ["d"],
      ),
      takeaway: "각자의 순서는 일관돼도 집단에는 **승패 고리**가 생긴다.",
      narration: "가 대 나는 가, 나 대 다는 나, 다 대 가는 다가 2대 1로 이긴다. 세 결과를 이으면 승패 고리가 된다.",
      mentions: ["승패 고리", "2대 1"],
    },
    {
      label: "표결 순서",
      title: "먼저 붙일 쌍이 승자를 바꾼다",
      subtitle: "2절 · 의사일정",
      diagram: board(
        [["선호표", "그대로", "accent"], ["표결 순서", "첫 쌍을 고름", "accent"], ["가·나 먼저", "다 우승"], ["나·다 먼저", "가 우승"], ["가·다 먼저", "나 우승"]],
        ["ballot>method"],
        ["method"],
      ),
      takeaway: "표는 그대로인데 **표결 순서**에 따라 승자가 달라진다.",
      narration: "표결 순서만 바꿔 보자. 가·나 먼저면 다 우승, 나·다 먼저면 가 우승, 가·다 먼저면 나 우승이다.",
      mentions: ["표결 순서", "다 우승"],
    },
    {
      label: "규칙 교체",
      title: "다른 규칙에는 다른 결함이 있다",
      subtitle: "3절 · 별도의 두 사례 (가정)",
      diagram: board(
        [["선호표", "새 사례", "accent"], ["규칙 교체", "점수와 결선"], ["점수제 5명", "나 7, 가 6"], ["다만 내림", "가 8, 나 7", "warn"], ["결선 100명", "가 69%"], ["가 지지 +4", "가 44%, 패배", "warn"]],
        ["a>b", "c>d"],
        ["b", "d"],
      ),
      takeaway: "점수제와 결선의 두 사례에서 **규칙 교체**의 대가가 보인다.",
      narration: "규칙 교체를 해도 문제는 남는다. 점수제 5명 사례에서는 다만 내림으로 승자가 바뀌고, 결선 100명 사례에서는 가 지지 +4 뒤에 가가 진다.",
      mentions: ["규칙 교체", "다만 내림"],
    },
    {
      label: "다섯 조건",
      title: "좋은 규칙의 조건부터 적는다",
      subtitle: "4절 · 입력·판단·출력",
      diagram: board(
        [["선호표", "세 사람", "accent"], ["다섯 조건", "한꺼번에 요구"], ["선호 제한 없음", "입력"], ["전원일치 존중", "판단"], ["독립·비독재", "판단"], ["사회적 순서", "출력"]],
        ["a>b", "c>d"],
        ["method", "d"],
      ),
      takeaway: "**다섯 조건**은 입력, 판단, 출력에 나눠 걸린다.",
      narration: "다섯 조건을 적어 보자. 선호 제한 없음은 입력에, 전원일치 존중과 독립·비독재는 판단에, 사회적 순서는 출력에 걸린다.",
      mentions: ["다섯 조건", "사회적 순서"],
    },
    {
      label: "애로우",
      title: "다섯 조건을 함께 지킬 수는 없다",
      subtitle: "5절 · 유권자 유한, 안 셋 이상",
      diagram: board(
        [["선호표", "어떤 조합도", "accent"], ["애로우 정리", "다섯 조건"], ["전체 집단", "결정할 힘"], ["최소 집단", "둘로 나눔"], ["한 사람", "독재자", "warn"], ["동시 충족", "불가능", "warn"]],
        ["a>b", "b>c", "c>d"],
        ["c", "d"],
      ),
      takeaway: "안이 셋 이상이면 다섯 조건의 **동시 충족**은 불가능하다.",
      narration: "애로우 정리의 증명은 전체 집단에서 최소 집단을 잡아 둘로 나눈다. 나머지 네 조건을 지키면 한 사람이 남으므로 동시 충족은 불가능하다.",
      mentions: ["최소 집단", "동시 충족"],
    },
    {
      label: "한 축",
      title: "3번의 한 줄만 고쳐 본다",
      subtitle: "6절 · 단일정점 선호",
      diagram: board(
        [["선호표", "3번만 수정", "accent"], ["한 축", "가—나—다"], ["3번", "다>나>가"], ["나 대 가", "나 2대 1"], ["나 대 다", "나 2대 1"], ["중위 안", "나 승리", "store"]],
        ["ballot>method", "c>d"],
        ["a", "d"],
      ),
      takeaway: "선호가 단일정점이면 가운데의 **중위 안**이 이긴다.",
      narration: "한 축 위에서 3번의 순서를 다>나>가로 고친다. 나 대 가와 나 대 다에서 모두 2대 1이 나와 중위 안인 나가 승리한다.",
      mentions: ["중위 안", "한 축"],
    },
    {
      label: "판단",
      title: "실제 판단에서는 둘을 함께 본다",
      subtitle: "7절 · 규칙과 선호 구조",
      diagram: board(
        [["선호표", "모양 확인", "accent"], ["실제 판단", "확인할 네 가지"], ["승패표", "고리가 있나"], ["순서 권한", "누가 정하나"], ["규칙의 조건", "무엇을 포기"], ["선호 모양", "한 축 한 봉우리"]],
        ["ballot>method"],
        ["method"],
      ),
      takeaway: "규칙 이름만 보지 말고 **선호 모양**까지 확인한다.",
      narration: "실제 판단에서는 승패표의 고리와 순서 권한을 먼저 본다. 이어 규칙의 조건과 선호 모양을 확인한다.",
      mentions: ["실제 판단", "선호 모양"],
    },
  ],
};
