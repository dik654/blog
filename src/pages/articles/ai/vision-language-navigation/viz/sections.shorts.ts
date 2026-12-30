import { chain } from "../../../../../content/book-toc/flow/ai/articles/branch-chain.ts";

/** 절 머리 그림: slam(3절), comparison(6절). 다른 절은 각 절의 장면형 그림이 맡는다. */
const decision = chain({
  tag: "역할 나누기", question: "언제 다시 생각할까?",
  nodes: [["obs", "새 관측", "지금 시야"], ["fork", "재판단?", "갈림길·새 표지물"], ["vlm", "VLM 추론", "목표 갱신"], ["slam", "SLAM 제어", "모터 명령"]],
  scenes: [
    { label: "확인", title: "관측이 판단할 지점인지 먼저 본다", subtitle: "분기점·새 landmark", show: 3, on: ["fork"], takeaway: "**새 관측**을 보고 목표를 바꿀지 정한다", narration: "‘재판단?’ 칸에서는 갈림길이나 새 표지물이 보이는지 살핀다.", mentions: ["새 관측", "재판단?"] },
    { label: "추론", title: "필요한 곳에서만 목표를 다시 정한다", subtitle: "chain-of-thought", show: 3, on: ["vlm"], takeaway: "**VLM 추론**은 비싸서 가끔 한다", narration: "재판단이 필요하면 VLM 추론으로 다음 목표를 정한다. 필요 없으면 이전 목표를 유지한다.", mentions: ["VLM 추론"] },
    { label: "이동", title: "제어기는 정해진 목표까지 이동을 맡는다", subtitle: "위치 추정·지도·장애물", show: 4, on: ["slam"], takeaway: "**SLAM 제어**가 항상 이동을 맡는다", narration: "어느 쪽을 택해도 이동은 SLAM 제어가 맡는다. 점선은 이전 목표를 유지하는 경우다.", mentions: ["SLAM 제어"] },
  ],
});

export const VLN_SLAM_SHORT = {
  id: "vln-slam",
  ...decision,
  scenes: decision.scenes.map((scene) => {
    if (!scene.diagram.nodes.some(({ id }) => id === "slam")) return scene;
    const keep = { from: "fork", to: "slam", dashed: true };
    return {
      ...scene,
      diagram: { ...scene.diagram, edges: [...(scene.diagram.edges ?? []), keep] },
    };
  }),
};

export const VLN_LAYERS_SHORT = {
  id: "vln-layers",
  ...chain({
    tag: "네 층", question: "무엇이 무엇을 막나?",
    nodes: [["act", "행동 공간", "갈 수 있는 폭"], ["ctl", "제어·추론", "비용"], ["mem", "기억", "맴돌기"], ["rew", "두 보상", "우회 감지"]],
    scenes: [
      { label: "이동", title: "표현력과 실행 책임은 따로다", subtitle: "행동 공간과 controller", show: 3, on: ["ctl"], takeaway: "**행동 공간**이 넓어도 **제어·추론**이 필요하다", narration: "행동 공간의 표현력과 제어·추론의 비용은 다른 문제다.", mentions: ["행동 공간", "제어·추론"] },
      { label: "기억", title: "기억이 없으면 같은 곳을 맴돈다", subtitle: "anchor 압축", show: 3, on: ["mem"], takeaway: "**기억**이 반복 방문을 걸러 낸다", narration: "기억은 지나온 곳을 알아봐 맴돌기를 막는다.", mentions: ["기억", "맴돌기"] },
      { label: "보상", title: "결과만 보면 우회가 강화된다", subtitle: "outcome·process", show: 4, on: ["rew"], takeaway: "**두 보상**은 도착과 가는 길을 따로 본다", narration: "두 보상으로 도착 여부와 가는 길을 나눠 채점해야 원인 층이 보인다.", mentions: ["두 보상"] },
    ],
  }),
};
