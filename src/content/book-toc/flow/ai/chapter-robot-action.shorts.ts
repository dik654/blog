import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 6부 30장 ‘로봇과 행동 모델’ 흐름. 부 층 `월드·행동` 칸(C1·R2)의 확대다: zoom.origin이 그 상자 가운데(222, 173)이고 경로는 "1권 이론 › 필요할 때 읽는 주제 › 로봇과 행동 모델"이다.
 * 장면 i ↔ 본문 글: 30.1 vla-embodiment-gap, 30.2 robot-action-representations (맨 앞 장면은 도입, target null). 더 읽기 글(imitation-learning-and-policy-generalization, vision-language-navigation)은 제외했다.
 * 숫자는 글에 있는 값만 썼다: 30.1은 ‘컵을 집어’ 한 요청과 다섯 실행 계약, 30.2는 20cm 범위의 한 축을 256개 bin으로 나눈 값과 +2cm 움직임.
 * 주인공 ‘컵 요청’은 ‘컵을 집어’ 한 문장을 담은 분홍 원 점이다. 의미 인식(30.1)을 지나 로봇이 실행할 행동의 모양을 고르는 데(30.2)까지 간다.
 * 무대 틀: 상자 3개를 시계 방향 한 길로 모두 처음부터 놓는다(컵 요청 C0·R0 → 실행 간극 C1·R0 → 행동 표현 C1·R1). 장면은 도입 1 + 글 2 = 3개로 한도 안이다.
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "로봇과 행동 모델"], origin: { x: 222, y: 173 } } as const;

const SLOTS = [
  { id: "request", label: "컵 요청", x: C[0], y: R[0] },
  { id: "gap", label: "실행 간극", x: C[1], y: R[0] },
  { id: "action", label: "행동 표현", x: C[1], y: R[1] },
] as const;

const ROLES = ["다섯 실행 계약", "어떤 모양으로 낼까"];

/** index번째 칸을 켠다(0이면 도입). activeRole은 켜진 칸의 role과 컵 요청의 role을 바꾼다. */
function scene(index: number, requestRole: string, activeRole?: string) {
  const nodes = SLOTS.map((slot, i): ShortNode => {
    if (i === 0) return { ...slot, role: requestRole, tone: "base" };
    return { ...slot, role: i === index && activeRole ? activeRole : ROLES[i - 1], tone: i === index ? "accent" : "muted" };
  });
  const edges = SLOTS.slice(1, index + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return {
    nodes,
    edges,
    pulses: last ? [{ ...last, kind: "request" as const }] : [],
    zoom: ZOOM,
    highlight: [SLOTS[index].id],
  };
}

export const ROBOT_ACTION_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-robot-action",
  tag: "30장 로봇",
  question: "알아본 컵을 어떻게 집을까?",
  scenes: [
    {
      label: "컵 요청",
      title: "‘컵을 집어’가 움직임이 되기까지를 따라간다",
      subtitle: "장의 흐름: 실행 간극에서 행동 표현까지",
      diagram: scene(0, "‘컵을 집어’"),
      takeaway: "**컵 요청**은 컵을 알아본 뒤에도 갈 길이 남아 있다",
      narration: "이 장은 ‘컵을 집어’라는 한 요청을 따라간다. 이미지에서 컵을 찾았다고 로봇이 바로 움직일 수는 없다. 먼저 의미 인식과 실행 사이에 어떤 간극이 있는지 보고, 그 간극을 건너는 행동의 모양을 고른다.",
      mentions: ["컵 요청"],
    },
    {
      label: "실행 간극",
      title: "컵을 알아보는 일부터 집은 뒤의 확인까지 다섯 조건을 살핀다",
      subtitle: "30.1절 · 의미에서 좌표·행동·제어까지",
      diagram: scene(1, "‘컵을 집어’", "다섯 실행 계약"),
      takeaway: "**실행 간극**은 컵을 알아봐도 집지 못할 수 있는 이유다",
      narration: "‘컵을 집어’라는 지시에서 의미·3D 좌표·행동·제어·재관측의 다섯 실행 계약을 살핀다. 픽셀을 카메라 좌표의 3D 위치로 바꾸고, 로봇이 실행할 행동으로 표현하고, 충돌과 접촉을 견디는 제어기로 내린 뒤, 새 관측으로 성공을 다시 확인한다. 인식이 맞아도 이 가운데 하나가 어긋나면 집지 못한다.",
      mentions: ["실행 간극"],
    },
    {
      label: "행동 표현",
      title: "20cm 범위의 +2cm를 실수나 256개 번호 중 하나로 나타낸다",
      subtitle: "30.2절 · 연속값·토큰·묶음·분포",
      diagram: scene(2, "+2cm 움직임", "어떤 모양으로 낼까"),
      takeaway: "**행동 표현**은 정밀도와 호출 수를 맞바꾸는 선택이다",
      narration: "앞 글이 로봇이 소비할 행동의 단위와 좌표를 고정했다면, 이 글은 그 계약을 채우는 표현을 고른다. 한 축의 20cm 범위에서 양 끝을 포함해 256개 값을 고르게 놓으면 이웃한 값의 간격은 약 0.78mm다. 실수로 그대로 내면 더 세밀하게 표현할 수 있지만 토큰 예측 틀을 그대로 쓰기는 어렵다. 여러 step을 묶는 chunk와 분포에서 표본을 뽑는 head는 이 선택과 함께 쓸 수 있는 별도의 축이다.",
      mentions: ["행동 표현"],
    },
  ].map(withBranches("robot-action")),
};
