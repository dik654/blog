// 장면 1 overview, 장면 2 depth-attention, 장면 3 block-bound, 장면 4 evidence
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../../../../pages/articles/ai/shared/branchShortSteps.ts";

/**
 * 곁가지 글 머리 큰 그림: ai/kimi-k3-depth-routing. 19장 흐름의 "Kimi K3" 칸(C1·R0)에서 갈라진다.
 * 주인공은 장 흐름과 같은 "토큰 하나"다. 숫자는 모두 글에 있는 값이다.
 */
const ZOOM = { path: ["1권 이론", "최신 모델 구조", "Kimi K3"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-kimi-depth",
  tag: "K3 깊이 축",
  question: "어느 층을 읽을까?",
  scenes: branchSteps(
    [
      {
        label: "직전 통로",
        title: "Kimi K3 칸에서 갈라져 층을 건너는 축만 확대한다",
        subtitle: "00절 · 19장의 곁가지",
        add: [
          ["req", "토큰 하나", "층을 지남", 0, 0],
          ["kimi", "Kimi K3", "19장의 칸", 1, 0, "muted"],
          ["res", "직전 상태", "더하는 통로", 1, 1],
        ],
        link: [["kimi", "res", "dashed"]],
        focus: ["res"],
        takeaway: "보통의 residual은 **직전 상태**에 변화를 더한다",
        narration: "19장의 Kimi K3 칸에서 갈라진 곁가지다. 토큰 하나가 층을 오를 때 보통의 residual은 직전 상태에 이번 층이 만든 변화를 더해 넘긴다.",
      },
      {
        label: "층 고르기",
        title: "현재 층의 query가 앞선 층을 골라 섞는다",
        subtitle: "01절 · 0.5, 0.3, 0.2",
        add: [["pick", "층 고르기", "5·3·2 비율", 0, 1]],
        link: [["res", "pick"]],
        focus: ["pick"],
        takeaway: "**층 고르기**는 앞선 표현의 가중합이다",
        narration: "토큰 하나의 현재 층 query가 앞선 층의 key와 비교해 비율을 정한다. 층 고르기 결과가 0.5, 0.3, 0.2이면 세 value를 그 비율로 섞는다.",
      },
      {
        label: "block 묶기",
        title: "93층을 12층씩 묶으면 오래 두는 source가 9개다",
        subtitle: "02절 · 8 block과 embedding",
        add: [["block", "block 묶기", "source 9개", 0, 2]],
        link: [["pick", "block"]],
        focus: ["block"],
        takeaway: "**block 묶기**는 source 수를 9개로 제한한다",
        narration: "층마다 source를 두면 93층 내내 쌓인다. block 묶기는 최대 12층을 source 하나로 만들어, 토큰 하나의 장기 source를 block 8개와 embedding 1개로 줄인다.",
      },
      {
        label: "비용 경계",
        title: "세밀하게 고를 자유와 저장 비용을 함께 적는다",
        subtitle: "03절 · 93d 대 9d",
        add: [["cost", "비용 경계", "93d 대 9d", 1, 2, "warn"]],
        link: [["block", "cost"]],
        focus: ["cost"],
        takeaway: "**비용 경계**: 93d 대 9d는 전체 메모리 비율이 아니다",
        narration: "block 묶기를 쓰면 block 안의 층을 따로 고를 수 없다. 비용 경계도 분명하다. 93d 대 9d는 depth source 저장의 차수만 비교한 값이고 토큰 하나를 처리하는 전체 메모리가 그만큼 줄지는 않는다.",
      },
    ],
    ZOOM,
  ),
};
