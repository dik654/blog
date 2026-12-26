import { chain } from "../../../../../content/book-toc/flow/ai/articles/branch-chain.ts";

/** 절 머리 그림: pcs-task(2절). 다른 절은 각 절의 장면형 그림이 맡는다. */
export const PCS_TASK_SHORT = {
  id: "sam3-pcs",
  ...chain({
    tag: "과제와 채점", question: "무엇을 채점할까?",
    nodes: [["pair", "사진+이름", "한 문항"], ["mask", "마스크들", "0개도 정답"], ["loc", "위치 지표", "pmF1"], ["has", "존재 지표", "IL_MCC"], ["mul", "두 값 곱", "cgF1"]],
    scenes: [
      { label: "문항", title: "사진과 명사구 한 쌍이 한 문항이다", subtitle: "정답 마스크는 0개 이상", show: 3, on: ["mask"], takeaway: "**사진+이름**마다 **마스크들**이 답이다", narration: "사진+이름 한 쌍에 마스크들을 답하며, 없는 개념이면 0개가 정답이다.", mentions: ["사진+이름", "마스크들"] },
      { label: "두 잣대", title: "어디인지와 있는지를 따로 잰다", subtitle: "지표 두 개", show: 4, on: ["loc", "has"], takeaway: "**위치 지표**와 **존재 지표**는 다른 능력이다", narration: "위치 지표는 정답이 있는 문항만 보고, 존재 지표는 있음·없음 판정을 본다.", mentions: ["위치 지표", "존재 지표"] },
      { label: "곱", title: "두 지표를 곱해 벌충을 막는다", subtitle: "cgF1 = 100×pmF1×IL_MCC", show: 5, on: ["mul"], takeaway: "**두 값 곱**은 한쪽이 0이면 0이다", narration: "두 값 곱이라 한쪽을 포기하고 다른 쪽으로 벌충할 수 없다.", mentions: ["두 값 곱"] },
    ],
  }),
};
