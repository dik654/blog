// 장면 1 overview, 장면 2 signal-case-pipeline, 장면 3 rules-model-chain, 장면 4 fds-release
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../record-path.ts";

const drawHanulAlertReview = recordPath([
  ["비교", "거래 목적", "달라진 점"],
  ["시간", "송금 기록", "다섯 건"],
  ["대조", "경보 내역", "확인할 곳"],
  ["검토", "필요한 자료", "검토할 건"],
], {
  path: ["2권 거래 검토", "7장 경보", "경보 확인"], origin: { x: 222, y: 99 },
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hanul-alert-review", tag: "경보 확인", question: "한울무역의 송금 중 어떤 건을 담당자가 살펴야 할까?",
  scenes: [
    {
      label: "비교", title: "지난달에는 한 곳에만 보냈다",
      subtitle: "이번 달에는 세 곳에 대금을 보냈다",
      diagram: drawHanulAlertReview(1, ["매입 대금을 받은 곳", "지난달", "한 곳", "이번 달", "세 곳"]),
      takeaway: "**이번 달**에는 지난달보다 두 곳이 늘었다.",
      narration: "한울무역은 매입 대금을 보냈다고 했다. 지난달과 비교하면 돈을 받은 거래처가 한 곳에서 세 곳으로 늘었다. 경보가 무엇을 가리키는지부터 확인한다.",
      mentions: ["이번 달"],
    },
    {
      label: "시간", title: "정오에 도착해 있던 기록을 센다",
      subtitle: "보낸 시각과 도착한 시각을 함께 본다",
      diagram: drawHanulAlertReview(2, ["정오까지의 송금", "이미 수집", "다섯 건", "뒤늦게 수집", "한 건"]),
      takeaway: "**다섯 건**이 정오 당시의 계산에 쓰였다.",
      narration: "거래처 수와 송금한 횟수는 다르다. 하루 사이에 여러 번 송금했다. 정오까지 도착한 다섯 건으로 계산한 뒤 늦게 도착한 건은 따로 표시한다.",
      mentions: ["다섯 건"],
    },
    {
      label: "대조", title: "경보를 원래 송금 내역과 연결한다",
      subtitle: "청구서가 없는 한 곳을 찾는다",
      diagram: drawHanulAlertReview(3, ["거래처별 확인", "근거 확인", "두 곳", "추가 자료", "한 곳"]),
      takeaway: "추가로 살펴볼 **한 곳**이 남았다.",
      narration: "경보는 앞선 달과 달라졌다는 사실을 알려 준다. 담당자는 거래처마다 청구서와 송금 기록을 대조하고 더 확인할 점을 남긴다.",
      mentions: ["한 곳"],
    },
    {
      label: "검토", title: "같은 거래의 자료를 한 건으로 모은다",
      subtitle: "담당자에게 근거와 남은 질문을 전한다",
      diagram: drawHanulAlertReview(4, ["담당자에게 전달", "정오에 본 자료", "청구서 두 장", "남은 질문", "세 번째 대금"]),
      takeaway: "**검토할 건**에는 당시의 자료와 남아 있는 질문이 함께 들어간다.",
      narration: "어떤 기록을 언제 볼 수 있었는지와 확인할 일이 무엇인지 적는다. 이후에 도착한 청구서와 대조해 보고가 필요한 근거가 있는지 살핀다.",
      mentions: ["검토할 건"],
    },
  ],
};
