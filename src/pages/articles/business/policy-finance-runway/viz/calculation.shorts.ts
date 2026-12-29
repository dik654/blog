import { compareRecords } from "../../../../../components/viz/compare-records.ts";

export const TRANSFER_CHECK = {
  id: "example-runway-payee",
  ...compareRecords("대금의 행방", "지분 거래가 끝나면 회사의 현금은 얼마나 늘까?", [
    {
      label: "거래", left: ["새 주식", "회사가 발행"], right: ["기존 주식", "주주가 보유"],
      title: "거래 대상인 주식이 어디에서 왔는지 본다",
      takeaway: "**새 주식**을 발행한 경우와 보유한 주식을 넘긴 경우를 나눈다.",
      narration: "같은 투자자가 돈을 내고 주식을 받더라도 대금이 누구에게 들어가는지에 따라 회사의 현금은 달라진다.",
      mentions: ["새 주식"],
    },
    {
      label: "입금", left: ["신주 대금", "회사 통장"], right: ["구주 대금", "기존 주주"],
      title: "입금 내역의 예금주를 확인한다",
      takeaway: "**회사 통장**에 들어온 몫만 회사가 쓸 수 있다.",
      narration: "회사에서 새로 발행한 주식의 대금은 회사로 간다. 기존 주주가 보유한 주식을 팔고 받은 대금은 그 주주에게 간다.",
      mentions: ["회사 통장"],
    },
    {
      label: "판단", left: ["신주 대금", "현금 증가"], right: ["구주 대금", "증가분 0원"],
      title: "두 거래를 섞었다면 금액도 나눠 쓴다",
      takeaway: "기존 주식만 넘기면 **증가분 0원**이다.",
      narration: "주주가 바뀌어도 회사를 운영할 현금이 늘었다고 볼 수는 없다. 앞에서 구한 현금 잔액에 더할 수 있는 금액을 골라낸다.",
      mentions: ["증가분 0원"],
    },
  ]),
};
