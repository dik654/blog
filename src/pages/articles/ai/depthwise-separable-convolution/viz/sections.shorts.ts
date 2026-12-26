import { chain } from "../../../../../content/book-toc/flow/ai/articles/branch-chain.ts";

/** 절 머리 그림: runtime(3절), paper-mobilenet(4절). overview·cost는 각 절의 장면형 그림이 맡는다. */
export const DWS_RUN_SHORT = {
  id: "dws-run",
  ...chain({
    tag: "실측", question: "MAC만큼 빨라질까?",
    nodes: [["mac", "계산량", "0.127배"], ["two", "두 번 실행", "kernel 둘"], ["mid", "중간값", "쓰고 읽기"], ["same", "같은 조건", "shape 등"], ["meas", "장치 측정", "p95·품질"]],
    scenes: [
      { label: "비용", title: "실행이 둘로 늘고 중간값을 주고받는다", subtitle: "계산량 밖의 비용", show: 3, on: ["two", "mid"], takeaway: "**두 번 실행**과 중간값이 시간을 먹는다", narration: "계산량이 0.127배여도 두 번 실행과 중간값 쓰고 읽기가 남는다.", mentions: ["계산량", "두 번 실행", "중간값"] },
      { label: "맞춤", title: "비교 조건부터 똑같이 맞춘다", subtitle: "batch·shape·dtype·layout", show: 4, on: ["same"], takeaway: "**같은 조건**이어야 차이가 구조의 몫이다", narration: "dense와 분리 연산을 같은 조건에 놓는다.", mentions: ["같은 조건"] },
      { label: "측정", title: "시간과 품질을 장치에서 함께 잰다", subtitle: "median·p95·traffic·energy", show: 5, on: ["meas"], takeaway: "**장치 측정**이 채택을 정한다", narration: "장치 측정 결과에 따라 분리 연산을 쓰거나 dense를 남긴다.", mentions: ["장치 측정"] },
    ],
  }),
};

export const DWS_PAPER_SHORT = {
  id: "dws-paper",
  ...chain({
    tag: "논문 범위", question: "어디까지 말할까?",
    nodes: [["paper", "MobileNet", "2017 논문"], ["mult", "배율 둘", "폭·해상도"], ["trade", "맞바꿈", "정확도·자원"], ["limit", "보장 아님", "지연·전력"]],
    scenes: [
      { label: "제안", title: "분리 연산에 배율 두 개를 더한다", subtitle: "mobile vision 대상", show: 3, on: ["mult"], takeaway: "**배율 둘**로 모델 크기를 조절한다", narration: "MobileNet은 분리 연산에 폭과 해상도 배율 둘을 더한다.", mentions: ["MobileNet", "배율 둘"] },
      { label: "범위", title: "보고한 것은 정확도와 자원의 맞바꿈이다", subtitle: "논문의 측정 조건 안", show: 3, on: ["trade"], takeaway: "**맞바꿈**의 범위 안에서 읽는다", narration: "근거가 되는 것은 정확도와 자원의 맞바꿈이다.", mentions: ["맞바꿈"] },
      { label: "한계", title: "모든 가속기의 지연 감소는 아니다", subtitle: "latency·energy", show: 4, on: ["limit"], takeaway: "**보장 아님**: 지연과 전력은 따로 잰다", narration: "MAC 감소가 모든 가속기에서 같은 지연·전력 감소라는 보장 아님을 기억한다.", mentions: ["보장 아님"] },
    ],
  }),
};
