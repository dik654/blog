// 장면 1 overview, 장면 2 activation, 장면 3 balancing, 장면 4 release
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../../../../pages/articles/ai/shared/branchShortSteps.ts";

/**
 * 곁가지 글 머리 큰 그림: ai/kimi-k3-latent-moe. 19장 흐름의 "Kimi K3" 칸(C1·R0)에서 갈라진다.
 * 주인공은 장 흐름과 같은 "토큰 하나"다. 숫자는 모두 글에 있는 값이다.
 */
const ZOOM = { path: ["1권 이론", "최신 모델 구조", "Kimi K3"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-kimi-width",
  tag: "K3 폭 축",
  question: "전문가를 어떻게 쓸까?",
  scenes: branchSteps(
    [
      {
        label: "좁은 폭",
        title: "Kimi K3 칸에서 갈라져 전문가 폭의 축만 확대한다",
        subtitle: "00절 · 19장의 곁가지",
        add: [
          ["req", "토큰 하나", "폭 7168", 0, 0],
          ["kimi", "Kimi K3", "19장의 칸", 1, 0, "muted"],
          ["narrow", "좁은 폭", "3584로 계산", 1, 1],
        ],
        link: [["kimi", "narrow", "dashed"]],
        focus: ["narrow"],
        takeaway: "고른 전문가만 **좁은 폭**에서 계산한다",
        narration: "19장의 Kimi K3 칸에서 갈라진 곁가지다. 토큰 하나는 7168 폭에서 3584의 좁은 폭으로 내려가 896개 전문가 가운데 16개를 지나고 다시 올라온다. 공유 전문가는 넓은 폭에 남는다.",
      },
      {
        label: "큰 값 누르기",
        title: "곱하기 전에 두 가지를 각각 천장 아래로 누른다",
        subtitle: "01절 · SiTU의 cap 4와 25",
        add: [["cap", "값 누르기", "곱 100 이내", 0, 1]],
        link: [["narrow", "cap"]],
        focus: ["cap"],
        takeaway: "**값 누르기**로 coordinate 곱이 100을 넘지 않는다",
        narration: "토큰 하나가 전문가 안에서 두 값을 곱할 때 큰 값이 겹치면 튄다. 값 누르기는 gate를 4, value를 25 아래로 부드럽게 제한한다. 좌표 하나의 상한이지 전체 안정성 보장은 아니다.",
      },
      {
        label: "부하 맞춤",
        title: "붐비는 전문가의 문턱을 옮겨 다음 step에 나눠 받는다",
        subtitle: "02절 · 목표 q=2 예",
        add: [["load", "부하 맞춤", "다음 step에", 0, 2]],
        link: [["cap", "load"]],
        focus: ["load"],
        takeaway: "**부하 맞춤**의 bias는 다음 step 선택에만 쓴다",
        narration: "토큰 하나마다 전문가를 고르다 보면 몇 곳이 붐빈다. 부하 맞춤은 8개 token, 전문가 4개, 하나씩 고르는 예에서 목표 2번을 향해 다음 step의 선택 문턱을 옮긴다.",
      },
      {
        label: "셋을 함께",
        title: "폭과 값과 부하를 서로 다른 실패로 적어 둔다",
        subtitle: "03절 · 세 장치의 조합",
        add: [["all", "세 장부", "폭·값·부하", 1, 2, "store"]],
        link: [["load", "all"]],
        focus: ["all"],
        takeaway: "**세 장부**가 모두 있어야 안정이라는 말이 뜻을 가진다",
        narration: "좁은 폭만 줄이면 붐비는 전문가와 튀는 값이 남는다. 토큰 하나가 지나는 세 장치를 세 장부로 따로 기록하고, 어느 하나가 전체 확장 효율을 만들었다고 돌리지 않는다.",
      },
    ],
    ZOOM,
  ),
};
