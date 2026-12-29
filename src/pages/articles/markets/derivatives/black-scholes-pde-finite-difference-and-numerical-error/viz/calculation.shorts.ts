import { compareRecords } from "../../../../../../components/viz/compare-records.ts";

export const GRID_CHECK = {
  id: "example-grid-two-spots",
  ...compareRecords("시간 간격", "주가가 한 칸 올라가면 같은 시간 간격을 써도 될까?", [
    {
      label: "지점", left: ["주가 100", "칸 너비 10"], right: ["주가 110", "칸 너비 10"],
      title: "주가만 바꾼 두 지점을 나란히 놓는다",
      takeaway: "**칸 너비 10**과 변동성 20%는 두 지점에서 같다.",
      narration: "금리 항을 뺀 이 예에서 바로 옆 주가 칸으로 간다. 주가 차이는 10이고 두 지점에서 시간 간격을 제한하는 값은 달라진다.",
      mentions: ["칸 너비 10"],
    },
    {
      label: "분모", left: ["20의 제곱", "400"], right: ["22의 제곱", "484"],
      title: "같은 비율로 움직여도 가격 차이는 커진다",
      takeaway: "주가 110에서 분모는 **484**로 커진다.",
      narration: "주가에 변동성 0.2를 곱하면 각각 20과 22다. 이를 제곱한 값으로 칸 너비의 제곱 100을 나눈다.",
      mentions: ["484"],
    },
    {
      label: "상한", left: ["첫 지점", "0.25년"], right: ["이웃 지점", "약 0.207년"],
      title: "주가가 높은 쪽에서 상한이 낮아진다",
      takeaway: "**0.25년**을 두 지점에 그대로 적용하면 오른쪽 한도를 넘긴다.",
      narration: "본문에서 사용한 0.01년은 두 상한보다 작다. 다른 지점까지 계산할 때에는 그쪽에서 허용하는 시간 간격도 살핀다.",
      mentions: ["0.25년"],
    },
  ]),
};
