// 장면 1 overview, 장면 2 cost, 장면 3 runtime, 장면 4 paper-mobilenet.
// 27장 비전 흐름(chapter-vision)의 "합성곱" 칸에서 갈라지는 곁가지 글이다.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { chain } from "./branch-chain.ts";

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-cnn-dws",
  ...chain({
    tag: "분리 합성곱",
    question: "나누면 얼마나 줄까?",
    zoom: { path: ["1권 이론", "필요할 때 읽는 주제", "비전"], origin: { x: 66, y: 173 } },
    branch: true,
    nodes: [["cnn", "합성곱", "본 흐름"], ["space", "공간 거르기", "channel별"], ["mix", "channel 섞기", "1×1"], ["mac", "곱셈 덧셈", "18,432"], ["run", "장치 시간", "따로 잼"], ["paper", "논문 근거", "MobileNet"]],
    scenes: [
      { label: "곁가지", title: "합성곱 칸에서 ‘두 일을 나누면?’이 갈라진다", subtitle: "1절 · 공간과 channel", show: 3, on: ["space", "mix"], takeaway: "**공간 거르기**와 **channel 섞기**를 따로 한다", narration: "27장 합성곱 칸에서 갈라지는 곁가지다. 한 kernel의 일을 공간 거르기와 channel 섞기로 나눈다.", mentions: ["합성곱", "공간 거르기", "channel 섞기"] },
      { label: "셈", title: "18,432번이 2,336번이 된다", subtitle: "2절 · 출력 위치 하나", show: 4, on: ["mac"], set: { mac: "18,432→2,336" }, takeaway: "**곱셈 덧셈**이 약 0.127배로 준다", narration: "출력 위치 하나에서 곱셈 덧셈 한 쌍을 1 MAC으로 센다. 일반 합성곱에 필요한 18,432 MAC이 분리 합성곱에서는 2,336 MAC으로 줄어든다.", mentions: ["곱셈 덧셈", "18,432", "2,336"] },
      { label: "시간", title: "시간은 같은 비율로 줄지 않을 수 있다", subtitle: "3절 · 장치에서 확인", show: 5, on: ["run"], takeaway: "**장치 시간**은 따로 잰다", narration: "실행이 둘로 늘고 중간값을 주고받아 장치 시간은 재 봐야 안다.", mentions: ["장치 시간"] },
      { label: "근거", title: "MobileNet은 맞바꿈의 근거다", subtitle: "4절 · 주장 범위", show: 6, on: ["paper"], takeaway: "**논문 근거**는 정확도와 자원의 맞바꿈까지다", narration: "논문 근거는 모든 가속기의 지연 감소까지 말하지 않는다.", mentions: ["논문 근거"] },
    ],
  }),
};
