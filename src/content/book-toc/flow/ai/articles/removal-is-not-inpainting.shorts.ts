// 장면 1 overview, 장면 2 absence-not-drawable, 장면 3 propagation, 장면 4 tool-contract, 장면 5 two-stage-rejected, 장면 6 remove-gate
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../../../../pages/articles/ai/shared/branchShortSteps.ts";

/**
 * 곁가지 글 머리 큰 그림: ai/removal-is-not-inpainting. 26장 흐름(flow-img-adapt)의 "IC-LoRA" 칸(C0·R1, 조건 넣기)에서 갈라진다.
 * 주인공은 가방을 지워 달라는 요청 하나다.
 */
const ZOOM = { path: ["1권 이론", "고쳐 쓰기", "IC-LoRA"], origin: { x: 222, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-removal",
  tag: "26장 곁가지",
  question: "지워 달라면 왜 생길까?",
  scenes: branchSteps(
    [
      {
        label: "갈림",
        title: "조건 넣기 칸에서 갈라져 지우기를 본다",
        subtitle: "1절 · 26장의 곁가지",
        add: [
          ["site", "IC-LoRA", "조건 넣기", 0, 0, "muted"],
          ["req", "지우기 요청", "가방 마스크", 1, 1],
        ],
        link: [["site", "req"]],
        focus: ["req"],
        takeaway: "**지우기 요청**에 다른 가방이 생기곤 한다",
        narration: "26장의 조건 넣기(IC-LoRA) 칸에서 갈라진 곁가지다. 가방을 지워 달라는 지우기 요청을 그리는 모델에 보내면 다른 가방이 나타나는 일이 흔하다.",
      },
      {
        label: "채우기",
        title: "디노이저는 마스크 안에 무언가를 그린다",
        subtitle: "2절 · 없음은 못 그린다",
        add: [["fill", "확산 모델", "채우는 도구", 1, 0, "warn"]],
        link: [["req", "fill"]],
        focus: ["fill"],
        takeaway: "**확산 모델**은 비워 둔 채 끝나지 않는다",
        narration: "확산 모델은 잡음을 걷어 내며 마스크 안을 새로 채운다. 배경을 그려 달라고 해도 그 자리에 다른 물체가 나타날 수 있다.",
      },
      {
        label: "잇기",
        title: "주변을 이어 채우는 도구를 쓴다",
        subtitle: "3절 · 세기 훑기",
        add: [["lama", "제거 모델", "이어 채우기", 0, 1]],
        link: [["req", "lama"]],
        focus: ["lama"],
        takeaway: "**제거 모델**은 지어낼 통로가 없다",
        narration: "LaMa 같은 제거 모델은 문구를 받지 않고 주변 구조를 이어 간다. 확산의 세기에는 깨끗한 구간이 없을 수도 있어 훑어서 확인한다.",
      },
      {
        label: "계약",
        title: "설명 칸을 없애고 확장은 0으로 둔다",
        subtitle: "4절 · 못 하는 것은 말한다",
        add: [["tool", "도구 계약", "칸 없음·0", 0, 2, "store"]],
        link: [["lama", "tool"]],
        focus: ["tool"],
        takeaway: "**도구 계약**이 지우기를 지킨다",
        narration: "도구 계약은 프롬프트를 받지 않고 마스크 확장 기본값을 0으로 둔다.",
      },
      {
        label: "두 관문",
        title: "지우고 다듬는 조합은 게이트 셋으로 거른다",
        subtitle: "5절 · 밖·안·이음새",
        add: [["two", "정제 조합", "세 게이트", 1, 2]],
        link: [["tool", "two"]],
        focus: ["two"],
        takeaway: "**정제 조합**은 단독보다 낫지 않으면 뺀다",
        narration: "정제 조합은 마스크 밖, 마스크 안, 이음새의 세 게이트를 지나야 남는다.",
      },
      {
        label: "점검",
        title: "모델보다 도구의 종류를 먼저 의심한다",
        subtitle: "6절 · 세 가지 점검",
        add: [["kind", "도구 종류", "먼저 확인", 1, 3]],
        link: [["two", "kind", "dashed"]],
        focus: ["kind"],
        takeaway: "**도구 종류**가 틀리면 손잡이는 소용없다",
        narration: "설명 칸, 같은 모양의 실패, 깨끗한 구간을 차례로 보고 도구 종류를 바꿀지 정한다.",
      },
    ],
    ZOOM,
  ),
};
