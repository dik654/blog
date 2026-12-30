// 장면 1 overview, 장면 2 model-disposition, 장면 3 hand-hint, 장면 4 mask-polarity, 장면 5 style-scale, 장면 6 routing-gate
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../../../../pages/articles/ai/shared/branchShortSteps.ts";

/**
 * 곁가지 글 머리 큰 그림: ai/masked-edit-verb-routing. 26장 흐름(flow-img-adapt)의 "IC-LoRA" 칸(C0·R1, 조건 넣기)에서 갈라진다.
 * 주인공은 마스크를 씌운 벨트 요청이다. 숫자는 글의 설명용 가정값이다.
 */
const ZOOM = { path: ["1권 이론", "고쳐 쓰기", "IC-LoRA"], origin: { x: 222, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-mask-verb",
  tag: "26장 곁가지",
  question: "어떤 편집을 시키나?",
  scenes: branchSteps(
    [
      {
        label: "갈림",
        title: "조건 넣기 칸에서 갈라져 마스크 편집을 본다",
        subtitle: "1절 · 26장의 곁가지",
        add: [
          ["site", "IC-LoRA", "조건 넣기", 0, 0, "muted"],
          ["req", "벨트 요청", "같은 마스크", 1, 1],
        ],
        link: [["site", "req"]],
        focus: ["req"],
        takeaway: "**벨트 요청**은 마스크가 같아도 일이 다르다",
        narration: "26장의 조건 넣기(IC-LoRA) 칸에서 갈라진 곁가지다. 같은 마스크의 벨트 요청이라도 빨갛게 하기와 지우기는 성공 조건이 다르다.",
      },
      {
        label: "성향",
        title: "일곱 모델과 여섯 동작을 표로 가린다",
        subtitle: "2절 · 마흔두 셀",
        add: [["table", "성향 표", "42 셀", 0, 1]],
        link: [["req", "table"]],
        focus: ["table"],
        takeaway: "**성향 표**의 밖 열은 바닥을 뺀 값이다",
        narration: "성향 표는 같은 입력·마스크·문구·시드로 모델마다 안과 밖의 변화를 적는다.",
      },
      {
        label: "선 힌트",
        title: "선을 받는 입력 통로가 있는지 본다",
        subtitle: "3절 · 대응 비교",
        add: [["hint", "선 힌트", "있음·없음 쌍", 0, 2]],
        link: [["table", "hint"]],
        focus: ["hint"],
        takeaway: "**선 힌트** 효과는 시드 흔들림보다 커야 한다",
        narration: "선을 조건으로 받는 모델인지 먼저 확인한다. 선 힌트를 넣었을 때와 뺐을 때의 차이를 시드만 바꿨을 때의 차이와 비교한다.",
      },
      {
        label: "마스크",
        title: "확장 방향은 동작마다 반대다",
        subtitle: "4절 · w + 2e",
        add: [["mask", "마스크 확장", "삭제는 0", 1, 2, "warn"]],
        link: [["hint", "mask"]],
        focus: ["mask"],
        takeaway: "**마스크 확장**은 동작 표의 한 열이다",
        narration: "교체할 때는 마스크를 넓히면 새 물체가 들어갈 자리가 생긴다. 지울 때는 확장 폭 e가 옆 물체와의 간격 g보다 크면 그 물체까지 지울 수 있다.",
      },
      {
        label: "그림체",
        title: "변화량은 그 그림체의 바닥에 견준다",
        subtitle: "5절 · D / D₀",
        add: [["ratio", "D / D₀", "스타일별", 1, 3]],
        link: [["mask", "ratio"]],
        focus: ["ratio"],
        takeaway: "**D / D₀** 비율의 판정선은 스타일마다 정한다",
        narration: "평평한 색면이 많은 그림은 절대값이 흔들리므로 D / D₀로 읽는다. 표기는 가정이다.",
      },
      {
        label: "라우팅",
        title: "사용자는 동작만 말하고 표가 모델을 고른다",
        subtitle: "6절 · 거절도 설계",
        add: [["route", "라우터", "표로 결정", 0, 3, "store"]],
        link: [["ratio", "route"]],
        focus: ["route"],
        takeaway: "**라우터**가 모델과 마스크 규칙을 정한다",
        narration: "라우터는 동작을 분류해 거절 조건을 보고, 통과하면 표가 가리키는 모델로 보낸다.",
      },
    ],
    ZOOM,
  ),
};
