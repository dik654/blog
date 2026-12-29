import { compareRecords } from "../../../../../../components/viz/compare-records.ts";

export const RATE_CHECK = {
  id: "example-rate-one-day",
  ...compareRecords("하루 금리", "금리가 되돌아가는 폭과 하루 변동 폭을 어떻게 나눌까?", [
    {
      label: "조건", left: ["평균의 방향", "3%에서 4%로"], right: ["무작위 변동", "연 1%"],
      title: "한쪽은 방향이 있고 다른 쪽은 크기를 잰다",
      takeaway: "**평균의 방향**은 현재 금리가 중심보다 낮아서 위쪽이다.",
      narration: "예시의 현재 금리는 3%이고 중심은 4%다. 두 값의 차이에 되돌림 속도 0.5를 곱하면 1년 기준 평균 이동은 0.5%포인트다.",
      mentions: ["평균의 방향"],
    },
    {
      label: "환산", left: ["평균 이동", "252로 나눔"], right: ["표준편차", "√252로 나눔"],
      title: "하루로 바꾸는 계산이 다르다",
      takeaway: "**표준편차**는 252의 제곱근으로 나눈다.",
      narration: "1년을 252일로 둔다. 평균 이동은 50bp를 252로 나누고 무작위 변동의 크기는 100bp를 252의 제곱근으로 나눈다.",
      mentions: ["표준편차"],
    },
    {
      label: "비교", left: ["평균은 위로", "약 0.20bp"], right: ["흩어진 폭", "약 6.30bp"],
      title: "평균이 올라가도 하루 결과는 내려갈 수 있다",
      takeaway: "무작위 변동의 하루 표준편차는 **약 6.30bp**다.",
      narration: "오른쪽 수치로 결과가 평균에서 얼마나 흩어지는지 읽는다. 하루 동안 실제로 금리가 움직인 방향은 평균의 방향과 다를 수 있다.",
      mentions: ["약 6.30bp"],
    },
  ]),
};
