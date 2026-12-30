// 장면 1 overview, 2 hand, 3 real, 4 trend, 5 outside, 6 asym, 7 scores
import { chain } from "./branch-chain.ts";

/** 글 머리 큰 그림: 17장 '효율 지도' 칸에서 갈라지는 곁가지. 총량과 활성량이 서로 다른 것을 센다. */
export const ARTICLE_FLOW_SPEC = {
  id: "flow-tva",
  ...chain({
    tag: "총량 대 활성량",
    question: "전체 매개변수 중 토큰 하나를 처리할 때 쓰는 몫은 얼마일까?",
    zoom: { path: ["1권 이론", "늘리고 바꾸기", "효율과 생각"], origin: { x: 222, y: 25 } },
    branch: true,
    nodes: [
      ["from", "효율 지도", "17장의 칸"],
      ["two", "장부 둘", "671B·37B"],
      ["hand", "작은 셈", "8개/64개"],
      ["cfg", "설정 검산", "670.9B"],
      ["trend", "총량 비율", "1.4~16.7%"],
      ["table", "조회 표", "가속기 밖"],
      ["asym", "입출력", "8B·16B"],
      ["score", "점수·비용", "총량의 값"],
    ],
    scenes: [
      { label: "갈림", title: "모델 카드의 숫자 둘은 다른 것을 센다", subtitle: "17장 효율 지도 칸의 곁가지", show: 3, on: ["two"],
        takeaway: "**장부 둘**은 메모리와 계산이다",
        narration: "17장의 효율 지도 칸에서 갈라진다. 총 671B는 올려 둘 메모리를, 활성 37B는 토큰의 계산을 말하는 장부 둘이다.", mentions: ["효율 지도", "장부 둘"] },
      { label: "손계산", title: "64개 중 8개로 먼저 센다", subtitle: "2절 · 가정한 작은 층", show: 3, on: ["hand"],
        takeaway: "**작은 셈**에서 계산은 12.5%다",
        narration: "작은 셈으로 보면 메모리는 64개분, 계산은 8개분이다.", mentions: ["작은 셈"] },
      { label: "검산", title: "설정 파일로 카드 숫자를 다시 만든다", subtitle: "3절 · DeepSeek-V3", show: 4, on: ["cfg"],
        takeaway: "**설정 검산**은 670.9B와 36.5B를 낸다",
        narration: "설정 검산에서 활성량 중 약 13.5B는 전문가가 아닌 몫이다.", mentions: ["설정 검산"] },
      { label: "비율", title: "전문가는 드물어져도 비율은 흩어진다", subtitle: "4절 · 여러 모델", show: 5, on: ["trend"],
        takeaway: "**총량 비율**은 항상 쓰는 몫에 묶인다",
        narration: "전문가 비율은 내려가도 총량 비율은 1.4%에서 16.7%까지 흩어져 있다.", mentions: ["총량 비율"] },
      { label: "표", title: "행렬 곱 없는 표는 밖에 둔다", subtitle: "5절 · 조회 표", show: 6, on: ["table"],
        takeaway: "**조회 표**는 총량을 늘려도 계산은 거의 그대로다",
        narration: "조회 표는 주소가 입력 토큰으로 정해져 가속기 밖에서 미리 읽을 수 있다.", mentions: ["조회 표"] },
      { label: "비대칭", title: "읽을 때 8B, 쓸 때 16B", subtitle: "6절 · 카드 한 곳의 구조", show: 7, on: ["asym"],
        takeaway: "**입출력**의 활성량을 나눈다",
        narration: "입출력이 다르게 켜진다. 입력 10만·출력 1,000토큰 가정에서 활성 × 토큰 수의 합이 50.5%다.", mentions: ["입출력"] },
      { label: "점수", title: "매개변수가 더 많으면 점수와 서빙 비용은 어떻게 달라질까?", subtitle: "7절 · 점수와 서빙 비용", show: 8, on: ["score"],
        takeaway: "**점수·비용**은 따로 확인해야 한다",
        narration: "모델 세 종을 비교하니 사실을 묻는 SimpleQA 점수는 총량이 클수록 높았다. 코드 점수는 순서가 달랐다. 토큰마다 일부만 계산해도 전체 가중치를 저장하고 장치 사이에서 데이터를 주고받는 비용은 남는다.", mentions: ["점수·비용"] },
    ],
  }),
};
