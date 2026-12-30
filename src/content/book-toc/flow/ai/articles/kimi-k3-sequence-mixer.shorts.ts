// 장면 1 overview, 장면 2 decay, 장면 3 hybrid, 장면 4 position
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../../../../pages/articles/ai/shared/branchShortSteps.ts";

/**
 * 곁가지 글 머리 큰 그림: ai/kimi-k3-sequence-mixer. 19장 흐름(flow-model-arch)의 "Kimi K3" 칸(C1·R0)에서 갈라진다.
 * 주인공은 장 흐름과 같은 "토큰 하나"다. 숫자는 모두 글에 있는 값이다.
 */
const ZOOM = { path: ["1권 이론", "최신 모델 구조", "Kimi K3"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-kimi-seq",
  tag: "K3 수열 축",
  question: "과거를 어떻게 남길까?",
  scenes: branchSteps(
    [
      {
        label: "고정 기억",
        title: "Kimi K3 칸에서 갈라져 과거를 읽는 축만 확대한다",
        subtitle: "00절 · 19장의 곁가지",
        add: [
          ["req", "토큰 하나", "value 4", 0, 0],
          ["kimi", "Kimi K3", "19장의 칸", 1, 0, "muted"],
          ["state", "고정 state", "2에서 1.5로", 1, 1, "store"],
        ],
        link: [["kimi", "state", "dashed"]],
        focus: ["state"],
        takeaway: "**고정 state**는 틀린 만큼만 고쳐 쓴다",
        narration: "19장의 Kimi K3 칸에서 갈라진 곁가지다. 토큰 하나가 오면 KDA는 token 목록을 늘리는 대신 고정 state를 고친다. 예시에서는 이전 상태 2의 절반을 남긴다. 새 값 4와 이전 예측 2의 차이에서 4분의 1만 더하므로 새 상태는 1 + 0.25 × (4 − 2) = 1.5다.",
      },
      {
        label: "남기는 비율",
        title: "한 step의 하한이 있어도 곱이 쌓이면 작아진다",
        subtitle: "01절 · 100번 곱한 값",
        add: [["decay", "남기는 비율", "0.9를 100번", 0, 1]],
        link: [["state", "decay"]],
        focus: ["decay"],
        takeaway: "**남기는 비율**의 하한은 장기 기억을 보장하지 않는다",
        narration: "토큰 하나를 읽을 때마다 고정 state에 남기는 비율을 곱한다. 0.9를 남겨도 100번 뒤에는 약 0.000027만 남는다.",
      },
      {
        label: "원문 조회",
        title: "세 KDA 층마다 MLA 한 층이 token 기억을 직접 읽는다",
        subtitle: "02절 · 69층과 24층",
        add: [["mla", "MLA 보강", "MLA 24층", 0, 2]],
        link: [["decay", "mla"]],
        focus: ["mla"],
        takeaway: "**MLA 보강**이 state의 충돌을 보강한다",
        narration: "고정 state에는 서로 다른 과거가 겹칠 수 있다. 그래서 KDA 세 층마다 MLA 한 층을 두는 MLA 보강을 섞고, 끝에 MLA 한 층을 더해 모두 93층을 만든다.",
      },
      {
        label: "순서",
        title: "위치 embedding이 없어도 쓰는 순서가 state에 남는다",
        subtitle: "03절 · NoPE",
        add: [["order", "순서 신호", "A→B≠B→A", 1, 2]],
        link: [["mla", "order"]],
        focus: ["order"],
        takeaway: "**순서 신호**는 갱신 순서와 causal mask에서 나온다",
        narration: "토큰 하나가 먼저 오느냐 나중에 오느냐에 따라 고정 state가 달라지고, MLA는 미래를 가린다. 이 순서 신호가 있어도 정확한 거리 추정까지 보장하지는 않는다.",
      },
    ],
    ZOOM,
  ),
};
