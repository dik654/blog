import { compareRecords } from "../../../../../../components/viz/compare-records.ts";

export const SWAPTION_CHECK = {
  id: "example-rate-two-parts",
  ...compareRecords("가격의 두 항", "선도금리가 행사가보다 낮은데 가격이 왜 양수일까?", [
    {
      label: "입력", left: ["선도와 행사", "−10bp"], right: ["석 달 변동", "35bp"],
      title: "출발점은 낮고 만기까지 석 달이 남았다",
      takeaway: "선도금리에서 행사가를 빼면 **−10bp**다.",
      narration: "4.00%에서 4.10%를 뺀다. 오른쪽에는 연간 70bp에 0.25의 제곱근을 곱해 얻은 석 달 표준편차를 놓는다.",
      mentions: ["−10bp"],
    },
    {
      label: "비중", left: ["누적확률", "약 0.3875"], right: ["확률밀도", "약 0.3830"],
      title: "같은 위치에서 서로 다른 두 값을 읽는다",
      takeaway: "왼쪽에는 **누적확률**을 곱하고 오른쪽에는 확률밀도를 곱한다.",
      narration: "두 금리의 차이를 표준편차로 나눈 값은 약 −0.2857이다. 표준정규분포에서 그 위치까지의 넓이와 그 위치의 높이를 읽는다.",
      mentions: ["누적확률"],
    },
    {
      label: "합계", left: ["차이의 몫", "약 −3.88bp"], right: ["변동의 몫", "약 13.40bp"],
      title: "두 항을 합친 뒤 원으로 바꾼다",
      takeaway: "**변동의 몫**이 더 커서 반올림 전 두 항의 합은 약 9.53bp다.",
      narration: "계산 도중에는 더 많은 자릿수를 쓴다. 합을 1만으로 나누고 명목원금 1억 원과 연금계수 8.5를 곱하면 약 81만 원이다.",
      mentions: ["변동의 몫"],
    },
  ]),
};
