// 장면 1 overview, 2 structure, 3 ledger, 4 count, 5 hrm
import { chain } from "./branch-chain.ts";

/** 글 머리 큰 그림: 17장 '생각 토큰' 칸에서 갈라지는 곁가지. 토큰을 더 쓰는 대신 같은 층을 더 돈다. */
export const ARTICLE_FLOW_SPEC = {
  id: "flow-loop",
  ...chain({
    tag: "되풀이 깊이",
    question: "층을 다시 쓰면?",
    zoom: { path: ["1권 이론", "늘리고 바꾸기", "효율과 생각"], origin: { x: 222, y: 99 } },
    branch: true,
    nodes: [
      ["from", "생각 토큰", "17장의 칸"],
      ["cfg", "설정 파일", "78층"],
      ["mid", "되풀이 묶음", "28층×2"],
      ["book", "손 장부", "106번 통과"],
      ["count", "바퀴 수", "누가 정하나"],
      ["audit", "근거 점검", "퍼즐 모델"],
    ],
    scenes: [
      { label: "갈림", title: "층 수와 통과 횟수가 다른 모델", subtitle: "17장 생각 토큰 칸의 곁가지", show: 3, on: ["cfg"],
        takeaway: "**설정 파일**에는 78층이 있고 입력 하나는 106층분의 계산을 거친다",
        narration: "17장의 생각 토큰 칸에서 출발해 이번에는 모델의 같은 층을 반복하는 방법을 본다. 설정 파일에 적힌 78층 중 가운데 28층만 두 번 쓴다. 앞 26층과 뒤 24층을 더하면 26+28×2+24=106이다.", mentions: ["생각 토큰", "설정 파일"] },
      { label: "구조", title: "가운데 묶음을 두 번 돈다", subtitle: "2절 · 앞 26 · 가운데 28 · 뒤 24", show: 3, on: ["mid"],
        takeaway: "**되풀이 묶음**의 가중치를 다시 쓴다",
        narration: "되풀이 묶음의 은닉 상태를 토큰으로 바꾸지 않고 같은 층에 다시 넣는다.", mentions: ["되풀이 묶음"] },
      { label: "장부", title: "저장할 가중치는 78층분이고 계산은 106층분이다", subtitle: "3절 · 층 크기 같다고 가정", show: 4, on: ["book"],
        takeaway: "**손 장부**에서 저장할 층과 실제로 거칠 층을 따로 센다",
        narration: "손 장부에서 저장은 78층분, 계산은 106층분이다.", mentions: ["손 장부"] },
      { label: "바퀴", title: "고정할까, 배우게 할까", subtitle: "4절 · 저자 평가는 초록만", show: 5, on: ["count"],
        takeaway: "**바퀴 수**를 입력마다 고르는 것은 학습이 필요하다",
        narration: "바퀴 수를 입력마다 바꾸려면 멈출 때를 배워야 한다.", mentions: ["바퀴 수"] },
      { label: "점검", title: "뇌를 닮은 계층은 어디까지 맞았나", subtitle: "5절 · 운영 측 재현", show: 6, on: ["audit"],
        takeaway: "**근거 점검**: 반복은 확인, 계층 해석은 약하다",
        narration: "근거 점검에서는 같은 망 반복의 효과가 확인됐고 계층 설명은 근거가 약했다.", mentions: ["근거 점검"] },
    ],
  }),
};
