// 장면 1 overview, 장면 2 why-monopoly, 장면 3 protection-or-predation, 장면 4 legitimacy, 장면 5 state-capacity, 장면 6 boundary
import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: polity/state-and-legitimacy(1권 1장 1.2 "국가의 힘" 칸을 확대).
 * 장 그림과 같이 대표 칸 "공동 결정"에서 출발한 분홍 원이 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래로 돈다.
 * 맨 아래 두 칸은 같은 질문에 답하는 두 경우를 나란히 둔 비교다.
 * 숫자: 인구 1천만 명·강제 비용 1·가용 자원 50만·최소 95%는 글의 값이고, 96%와 25만은 글의 국가 능력 그림에 있는 가정이다.
 */
type Roles = readonly [state: string, judge: string, force: string, accept: string];
type Pair = readonly [axis: string, left: string, leftRole: string, right: string, rightRole: string];

const SLOTS = [
  { id: "state", label: "공동 결정", x: C[0], y: R[0] },
  { id: "judge", label: "최종 판정", x: C[1], y: R[0] },
  { id: "force", label: "몰린 힘", x: C[1], y: R[1] },
  { id: "accept", label: "자발적 순응", x: C[0], y: R[1] },
] as const;
const PATH = [
  ["state", "judge"],
  ["judge", "force"],
  ["force", "accept"],
  ["accept", "left"],
  ["accept", "state"],
] as const;

function diagram(step: number, roles: Roles, [axis, left, leftRole, right, rightRole]: Pair): ShortDiagram {
  const current = step === 0 ? "state" : PATH[step - 1][1];
  const move = step ? PATH[step - 1] : undefined;
  // 마지막 장면은 대표 칸으로 돌아가므로, 아래 비교 칸으로 갔던 선은 지운다.
  const drawn = PATH.slice(0, Math.min(step, 3)).concat(move && step > 3 ? [move] : []);
  return {
    nodes: [
      ...SLOTS.map((slot, i) => ({
        ...slot,
        role: roles[i],
        tone: slot.id === current ? ("accent" as const) : i <= step ? ("base" as const) : ("muted" as const),
      })),
      { id: "left", x: C[0], y: R[2], label: left, role: leftRole, tone: "store" },
      { id: "right", x: C[1], y: R[2], label: right, role: rightRole, tone: "store" },
    ],
    marks: [{ x: 144, y: R[2] - 14, text: axis }],
    edges: drawn.map(([from, to], i) => ({ from, to, dashed: i < drawn.length - 1 })),
    pulses: move ? [{ from: move[0], to: move[1], kind: "request" }] : [],
    highlight: [current],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pl-state-legit",
  tag: "국가와 정당성",
  question: "몰린 힘은 폭력과 뭐가 다를까?",
  scenes: [
    {
      label: "출발",
      title: "그 힘을 누가 쥘까",
      subtitle: "인구 1천만 명 (가정)",
      diagram: {
        ...diagram(0, ["인구 1천만 명", "누가 정하나", "어디에 쓰나", "왜 따르나"], [
          "몰린 힘의 두 쓰임", "보호", "공공재", "약탈", "빼앗기",
        ]),
        zoom: { path: ["1권 공동 결정", "국가와 정당성", "국가의 힘"], origin: { x: 222, y: 99 } },
      },
      takeaway: "같은 힘이 **보호**에도 **약탈**에도 쓰인다.",
      narration: "내지 않는 사람에게서도 걷으려면 힘이 필요하다. 인구 1천만 명의 공동 결정에서 그 힘을 누가 쥐는지, 보호에 쓰는 것과 약탈에 쓰는 것을 무엇이 가르는지 따라가 보자.",
      mentions: ["인구 1천만 명", "보호", "약탈"],
    },
    {
      label: "한 곳",
      title: "끝낼 자리가 필요하다",
      subtitle: "강제 집단이 셋인 지역 (가정)",
      diagram: diagram(1, ["인구 1천만 명", "한 곳에서 끝", "어디에 쓰나", "왜 따르나"], [
        "강제하는 곳의 수", "셋", "세 번 걷힘", "하나", "다툼이 끝남",
      ]),
      takeaway: "**최종 판정**하는 곳이 있어야 다툼이 끝난다.",
      narration: "강제하는 집단이 셋이면 같은 주민이 세 번 걷히고, 규칙이 부딪쳐도 정할 곳이 없다. 최종 판정을 내리는 자리는 좋아서가 아니라 어딘가에서 멈춰야 해서 생긴다.",
      mentions: ["최종 판정", "세 번"],
    },
    {
      label: "두 얼굴",
      title: "머무느냐 떠나느냐",
      subtitle: "시간지평이 다른 두 경우",
      diagram: diagram(2, ["인구 1천만 명", "한 곳에서 끝", "보호와 약탈", "왜 따르나"], [
        "얼마나 머무나", "머문다", "덜 걷는다", "떠난다", "다 가져간다",
      ]),
      takeaway: "**머문다**면 다 빼앗지 않는 편이 이득이다.",
      narration: "몰린 힘은 지켜 주기도 하고 빼앗기도 한다. 계속 머문다면 내년에 걷을 것을 남기고, 떠난다면 오늘 다 가져갈 수 있다. 국가의 기원을 설명하는 여러 이야기의 한 갈래일 뿐, 국가가 좋다는 증명은 아니다.",
      mentions: ["몰린 힘", "머문다", "떠난다"],
    },
    {
      label: "순응",
      title: "따를수록 덜 강제한다",
      subtitle: "강제 비용 1·자원 50만 (가정)",
      diagram: diagram(3, ["인구 1천만 명", "한 곳에서 끝", "보호와 약탈", "강제가 준다"], [
        "인구 1천만 명", "가용 자원", "50만", "최소 순응률", "95%",
      ]),
      takeaway: "이 가정에서 **최소 순응률**은 95%다.",
      narration: "자발적 순응이 흔하면 강제할 사람이 줄어든다. 한 사람에 드는 비용이 1이고 가용 자원이 50만이면 최소 순응률은 95%다. 체제가 버티는 조건일 뿐이라 동의였는지 공포였는지는 가리지 못한다.",
      mentions: ["자발적 순응", "가용 자원", "최소 순응률", "95%"],
    },
    {
      label: "능력",
      title: "할 수 없으면 종이에 남는다",
      subtitle: "순응률 96% (가정)",
      diagram: diagram(4, ["인구 1천만 명", "한 곳에서 끝", "보호와 약탈", "강제가 준다"], [
        "순응 96% · 필요 40만", "가용 50만", "감당된다", "가용 25만", "모자란다",
      ]),
      takeaway: "같은 순응률도 **가용 25만**이면 모자란다.",
      narration: "정보·징세·집행 역량이 맞물려 실제로 쓸 수 있는 자원을 만든다. 순응률 96%라면 40만이 필요해 가용 50만으로는 감당되지만, 가용 25만이면 모자란다. 96%와 25만은 설명용 가정이다.",
      mentions: ["96%", "40만", "가용 50만", "가용 25만"],
    },
    {
      label: "한계",
      title: "작동해도 옳은 것은 아니다",
      subtitle: "다음 질문으로",
      diagram: diagram(5, ["어떻게 묶나", "한 곳에서 끝", "보호와 약탈", "강제가 준다"], [
        "이 글이 말하는 범위", "유지 조건", "설명했다", "옳은 체제", "말 안 했다",
      ]),
      takeaway: "**유지 조건**을 설명했을 뿐, 옳다고 말하지 않았다.",
      narration: "부등식은 폭정에서도 똑같이 성립한다. 유지 조건을 안다고 옳은 체제가 되지는 않는다. 그래서 공동 결정의 다음 질문은 힘이 함부로 쓰이지 못하게 미리 묶을 수 있느냐다.",
      mentions: ["유지 조건", "옳은 체제", "공동 결정"],
    },
  ],
};
