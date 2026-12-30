// 장면 1 overview, 2 quarterly, 3 same-model, 4 task-ledger, 5 small-beats-large, 6 saturation, 7 horizon, 8 budget
import { chain } from "./branch-chain.ts";

/** 글 머리 큰 그림: 17장 '과제당 비용' 칸에서 갈라지는 곁가지. 가격 추세를 내 예산에 옮기기 전에 확인할 것. */
export const ARTICLE_FLOW_SPEC = {
  id: "flow-cap-price",
  ...chain({
    tag: "가격과 점수",
    question: "같은 성능 기준을 넘긴 모델의 최저 요금이 13분의 1이 되면 내 비용도 그만큼 줄까?",
    zoom: { path: ["1권 이론", "늘리고 바꾸기", "효율과 생각"], origin: { x: 222, y: 173 } },
    branch: true,
    nodes: [
      ["from", "과제당 비용", "17장의 칸"],
      ["trend", "문턱 추세", "연 13배"],
      ["same", "고정 기준", "6.8~40%"],
      ["task", "과제 장부", "2.7배"],
      ["small", "작은 모델", "한 칸 우위"],
      ["flaw", "낡은 점수", "결함 문항"],
      ["len", "과제 길이", "약 50분"],
      ["budget", "내년 예산", "세 해석"],
    ],
    scenes: [
      { label: "갈림", title: "예산 회의의 13분의 1", subtitle: "17장 과제당 비용 칸의 곁가지", show: 3, on: ["trend"],
        takeaway: "**문턱 추세**를 그대로 옮기기 전에 확인한다",
        narration: "17장의 과제당 비용 칸에서 갈라진다. 문턱 추세의 연 13배를 내 예산에 써도 되는지 묻는다.", mentions: ["과제당 비용", "문턱 추세"] },
      { label: "환산", title: "분기마다 47% 내리면 남는 비율 0.53을 네 번 곱한다", subtitle: "2절 · 43~58%면 9.5~32배", show: 3, on: ["trend"], set: { trend: "연 12.7배" },
        takeaway: "**문턱 추세**는 방법에 따라 크게 흔들린다",
        narration: "문턱 추세는 일정 점수를 넘긴 모델 중 가장 싼 요금이 어떻게 바뀌는지 보여 준다. 분기마다 47% 내리면 1년 뒤에는 처음의 약 7.89%가 남는다. 처음 요금을 이 값으로 나누면 약 12.7배다. 하락률을 43~58%로 바꾸면 9.5배에서 32배까지 달라진다.", mentions: ["문턱 추세"] },
      { label: "고정", title: "같은 모델끼리면 훨씬 느리다", subtitle: "3절 · 자연로그 가정", show: 3, on: ["same"],
        takeaway: "**고정 기준**이 다르면 답도 다르다",
        narration: "고정 기준을 같은 모델로 두면 연 6.8퍼센트, 품질 보정 지수는 약 40퍼센트다.", mentions: ["고정 기준"] },
      { label: "과제", title: "단가 5배 인하가 2.7배가 된다", subtitle: "4절 · 토큰 2배 가정", show: 4, on: ["task"],
        takeaway: "**과제 장부**로 다시 세야 한다",
        narration: "과제 장부에서 옛 모델의 출력 토큰은 3,000개, 새 모델은 6,000개다. 두 모델 모두 입력은 2,000토큰이다. 입력비까지 더한 옛 모델의 과제당 비용이 새 모델의 약 2.7배다.", mentions: ["과제 장부"] },
      { label: "소형", title: "1B가 405B를 넘은 조건", subtitle: "5절 · 저자 보고", show: 5, on: ["small"],
        takeaway: "**작은 모델**의 우위는 조건부다",
        narration: "작은 모델이 앞선 것은 쉬운 과제에서 예산을 크게 늘린 한 칸이다.", mentions: ["작은 모델"] },
      { label: "점수", title: "공개 문항 위의 점수는 낡는다", subtitle: "6절 · 감사 결과", show: 6, on: ["flaw"],
        takeaway: "**낡은 점수**는 문턱의 값도 흔든다",
        narration: "낡은 점수에는 공개된 문항과 결함 시험이 섞여 있다.", mentions: ["낡은 점수"] },
      { label: "길이", title: "점수 대신 과제의 길이", subtitle: "7절 · 저자 평가", show: 7, on: ["len"],
        takeaway: "성공률 50%에서 본 **과제 길이**는 당시 약 50분이었다",
        narration: "모델이 절반의 확률로 풀 수 있는 과제 길이를 사람이 푸는 데 걸리는 시간으로 잰다. 보고 당시에는 약 50분이었고, 이 길이가 두 배가 되는 데 약 7개월이 걸렸다. 그 추세가 이어질지는 알 수 없다.", mentions: ["과제 길이"] },
      { label: "예산", title: "같은 숫자에 세 해석을 댄다", subtitle: "8절 · 9,320 ~ 787달러", show: 8, on: ["budget"],
        takeaway: "**내년 예산**은 갈아탈지에 달렸다",
        narration: "내년 예산은 월 9,320달러에서 787달러까지 벌어진다. 가정한 1만 달러 기준이다.", mentions: ["내년 예산"] },
    ],
  }),
};
