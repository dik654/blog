// 장면 1 overview, 장면 2 equivariance, 장면 3 counterexamples, 장면 4 release.
// 27장 비전 흐름(chapter-vision)의 "합성곱" 칸에서 갈라지는 곁가지 글이다.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { chain } from "./branch-chain.ts";

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-cnn-equiv",
  ...chain({
    tag: "이동 관계",
    question: "한 칸 옮기면 반응도?",
    zoom: { path: ["1권 이론", "필요할 때 읽는 주제", "비전"], origin: { x: 66, y: 173 } },
    branch: true,
    nodes: [["cnn", "합성곱", "본 흐름"], ["shift", "한 칸 이동", "x=1→2"], ["peak", "반응 위치", "y=1→2"], ["share", "같은 kernel", "stride 1"], ["brk", "깨지는 곳", "stride·경계"], ["test", "이동 시험", "되돌려 비교"]],
    scenes: [
      { label: "곁가지", title: "합성곱 칸에서 ‘무늬가 옮겨지면?’이 갈라진다", subtitle: "1절 · 좌표 두 개를 함께 본다", show: 3, on: ["peak"], takeaway: "**반응 위치**가 입력을 따라 움직인다", narration: "27장 합성곱 칸에서 갈라지는 곁가지다. 입력의 무늬를 한 칸 이동시키면 반응 위치도 y=1에서 2로 간다.", mentions: ["합성곱", "반응 위치"] },
      { label: "공유", title: "모든 자리에 같은 kernel을 써서 생긴다", subtitle: "2절 · 식으로 확인", show: 4, on: ["share"], takeaway: "**같은 kernel**이 이동을 출력에 넘긴다", narration: "stride가 1이고 이미지 경계의 영향을 받지 않는 곳에서는 같은 kernel을 쓰면 입력을 옮긴 만큼 출력도 옮겨진다.", mentions: ["같은 kernel"] },
      { label: "반례", title: "stride 2와 경계에서는 등식이 깨진다", subtitle: "3절 · 칸마다 맞춰 보기", show: 5, on: ["brk"], takeaway: "**깨지는 곳**은 sampling과 경계다", narration: "stride 2는 읽는 자리의 짝·홀을 바꾸고 경계는 pixel 구성을 바꿔, 여기가 깨지는 곳이 된다.", mentions: ["깨지는 곳"] },
      { label: "시험", title: "옮긴 결과를 되돌려 차이를 잰다", subtitle: "4절 · 위치와 이동량 분리", show: 6, on: ["test"], takeaway: "**이동 시험**은 위치와 이동량을 나눠 잰다", narration: "특징 지도를 되돌려 비교하는 이동 시험으로 어느 연산이 관계를 깼는지 찾는다.", mentions: ["이동 시험"] },
    ],
  }),
};
