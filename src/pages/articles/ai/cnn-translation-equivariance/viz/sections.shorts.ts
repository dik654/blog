import { chain } from "../../../../../content/book-toc/flow/ai/articles/branch-chain.ts";

/** 절 머리 그림: equivariance(2절), release(4절). overview·counterexamples는 각 절의 장면형 그림이 맡는다. */
export const EQV_PROOF_SHORT = {
  id: "eqv-proof",
  ...chain({
    tag: "이동 증명", question: "왜 함께 옮겨질까?",
    nodes: [["move", "옮긴 입력", "x[r−a]"], ["sum", "같은 합", "w 공유"], ["index", "번호 바꿈", "index 묶기"], ["out", "옮긴 출력", "f(x)[p−a]"]],
    scenes: [
      { label: "대입", title: "옮긴 입력을 같은 합에 넣는다", subtitle: "stride 1 · 경계는 일관(가정)", show: 3, on: ["sum"], takeaway: "**같은 합**의 weight는 위치에 따라 바뀌지 않는다", narration: "옮긴 입력 x[r−a]를 원래와 같은 합에 그대로 넣는다.", mentions: ["옮긴 입력", "같은 합"] },
      { label: "번호", title: "합 안의 번호를 다시 묶는다", subtitle: "p와 a를 한데 모은다", show: 3, on: ["index"], takeaway: "**번호 바꿈**만으로 p−a가 드러난다", narration: "합 안의 p+u−a를 (p−a)+u로 묶는 번호 바꿈이다.", mentions: ["번호 바꿈"] },
      { label: "결과", title: "원래 출력을 a만큼 옮긴 값이 남는다", subtitle: "equivariance", show: 4, on: ["out"], takeaway: "**옮긴 출력**은 f(x)[p−a]다", narration: "남은 식은 원래 출력을 a만큼 옮긴 출력이다. class score가 같다는 주장은 아니다.", mentions: ["옮긴 출력"] },
    ],
  }),
};

export const EQV_TEST_SHORT = {
  id: "eqv-test",
  ...chain({
    tag: "이동 시험", question: "무엇을 나눠 잴까?",
    nodes: [["input", "입력 이동", "정수 칸"], ["map", "특징 지도", "같은 모델"], ["back", "되돌리기", "역방향 이동"], ["diff", "차이 기록", "가운데·경계"]],
    scenes: [
      { label: "이동", title: "같은 image와 checkpoint에서 입력만 옮긴다", subtitle: "보간 없는 정수 이동", show: 3, on: ["map"], takeaway: "**입력 이동**만 바꾸고 나머지는 둔다", narration: "입력 이동 뒤 같은 모델의 특징 지도를 다시 뽑는다.", mentions: ["입력 이동", "특징 지도"] },
      { label: "비교", title: "특징 지도를 거꾸로 옮겨 원본과 겹친다", subtitle: "inverse-shift", show: 3, on: ["back"], takeaway: "**되돌리기** 뒤에 남는 차이를 잰다", narration: "이동한 만큼 되돌리기를 해야 같은 좌표끼리 비교된다.", mentions: ["되돌리기"] },
      { label: "기록", title: "위치와 이동량을 따로 적는다", subtitle: "1 pixel과 stride 배수", show: 4, on: ["diff"], takeaway: "**차이 기록**을 나눠야 깬 연산을 찾는다", narration: "가운데와 경계, 1 pixel과 stride 배수를 나눈 차이 기록이 있어야 원인 연산을 짚는다.", mentions: ["차이 기록"] },
    ],
  }),
};
