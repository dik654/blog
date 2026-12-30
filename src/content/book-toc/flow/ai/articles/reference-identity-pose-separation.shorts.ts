// 장면 1 overview, 장면 2 reference-coupling, 장면 3 attention-injection, 장면 4 skeleton-ambiguity, 장면 5 three-signals, 장면 6 separation-gate
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../../../../pages/articles/ai/shared/branchShortSteps.ts";

/**
 * 곁가지 글 머리 큰 그림: ai/reference-identity-pose-separation. 26장 흐름(flow-img-adapt)의 "IC-LoRA" 칸(C0·R1, 조건 넣기)에서 갈라진다.
 * 주인공은 측면을 요청하는 참조 인물 하나다.
 */
const ZOOM = { path: ["1권 이론", "고쳐 쓰기", "IC-LoRA"], origin: { x: 222, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-ref-pose",
  tag: "26장 곁가지",
  question: "누구와 자세를 가를까?",
  scenes: branchSteps(
    [
      {
        label: "갈림",
        title: "조건 넣기 칸에서 갈라져 인물과 자세를 본다",
        subtitle: "1절 · 26장의 곁가지",
        add: [
          ["site", "IC-LoRA", "조건 넣기", 0, 0, "muted"],
          ["req", "측면 요청", "참조 인물", 1, 1],
        ],
        link: [["site", "req"]],
        focus: ["req"],
        takeaway: "**측면 요청**에도 몸이 정면을 향할 수 있다",
        narration: "26장의 조건 넣기(IC-LoRA) 칸에서 갈라진 곁가지다. 참조 얼굴을 붙인 뒤 측면 요청을 해도 몸이 정면에 남는 사례를 신호의 구조로 따져 본다.",
      },
      {
        label: "결합",
        title: "참조 조건에는 자세까지 들어 있다",
        subtitle: "2절 · 신호 하나씩 끄기",
        add: [["ref", "참조 조건", "인물+자세", 0, 1, "warn"]],
        link: [["req", "ref"]],
        focus: ["ref"],
        takeaway: "**참조 조건**을 끄고 켜서 묶임을 잰다",
        narration: "참조 조건은 인물만이 아니라 참조 속 자세도 함께 넣는다. 다른 것은 고정하고 이것만 껐다 켠다.",
      },
      {
        label: "주입",
        title: "정체성은 어텐션 경로로 따로 넣는다",
        subtitle: "3절 · 세기와 구간",
        add: [["att", "어텐션 주입", "정체성만", 0, 2]],
        link: [["ref", "att"]],
        focus: ["att"],
        takeaway: "**어텐션 주입**은 세기와 구간을 훑는다",
        narration: "어텐션 주입은 참조 픽셀을 출발점으로 쓰지 않는다. 편향이 있는지는 세기와 적용 구간을 나눠 훑어 확인한다.",
      },
      {
        label: "깊이",
        title: "2차원 관절은 앞뒤를 못 가릴 수 있다",
        subtitle: "4절 · 가설",
        add: [["skel", "관절 좌표", "앞뒤 모호", 1, 2]],
        link: [["att", "skel"]],
        focus: ["skel"],
        takeaway: "**관절 좌표**의 앞뒤 모호함은 가설이다",
        narration: "관절 좌표에는 깊이가 없어 후면 요청이 정면이 될 수 있다는 것은 가설이고, 두 후보를 따로 꺼서 가린다.",
      },
      {
        label: "분업",
        title: "세 신호에 한 가지씩 맡긴다",
        subtitle: "5절 · 누구·배치·방향",
        add: [["view", "시점 문구", "방향 담당", 1, 3]],
        link: [["skel", "view"]],
        focus: ["att", "skel", "view"],
        takeaway: "어텐션 주입·관절 좌표·**시점 문구**로 나눈다",
        narration: "어텐션 주입으로 인물의 특징을 전달한다. 관절 좌표로 몸의 배치를, 시점 문구로 몸이 향하는 방향을 정한다.",
      },
      {
        label: "점검",
        title: "신호를 하나씩 꺼서 두 역할을 겸하는지 확인한다",
        subtitle: "6절 · 실험 규칙",
        add: [["check", "하나만 끄기", "겸직 확인", 0, 3, "store"]],
        link: [["view", "check"]],
        focus: ["check"],
        takeaway: "**하나만 끄기**로 원인을 가른다",
        narration: "신호를 하나씩 끄고 여러 시드에서 반복한다. 한 신호만 남긴 실험과 실제 조합을 구분하고, 세기를 반대 방향으로 바꾸며 결과도 확인한다.",
      },
    ],
    ZOOM,
  ),
};
