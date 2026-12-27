import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_DECIDE = {
  id: "bc-nav-decide", tag: "2부 의견 모으기", question: "응답이 다 오기 전에 결정해도 될까?",
  scenes: follow([
    {
      target: null, node: ["의견 모으기", "각자의 응답", "결정의 근거"],
      title: "결정에 필요한 메시지", subtitle: "각자의 응답 → 결정의 근거",
      takeaway: "어떤 응답을 모았는지 알아야 **결정의 근거**를 확인할 수 있다.",
      narration: "한 참여자가 응답하지 않을 때 다른 참여자들이 모은 표와 남긴 기록을 비교한다.",
      mentions: ["결정의 근거"],
    },
    {
      target: "change-leader", node: ["제안과 투표", "이전 제안", "다음 제안"],
      title: "새 제안자가 이전의 결정을 어떻게 이어받을까?", subtitle: "제안자가 바뀌는 순간",
      takeaway: "제안자가 바뀌어도 **이전 제안**에 모인 표가 다음 선택에 영향을 준다.",
      narration: "같은 장애를 놓고 다음 제안자가 인수하는 표와 이미 결정한 내용을 비교한다.",
      mentions: ["이전 제안"],
    },
    {
      target: "parallel-order", node: ["병렬 전파", "여러 거래 묶음", "실행할 순서"],
      title: "동시에 받은 묶음을 어떻게 한 줄에 놓을까?", subtitle: "여러 갈래로 도착한 거래",
      takeaway: "**여러 거래 묶음**을 동시에 받아도 실제 실행할 순서는 따로 정한다.",
      narration: "거래 묶음들이 서로 가리키는 기록을 그린 뒤 누가 어떤 순서로 처리할지 확인한다.",
      mentions: ["여러 거래 묶음"],
    },
    {
      target: "stalled-order", node: ["대기와 재개", "밀린 거래", "재개한 기록"],
      title: "결정이 늦어지는 동안 어디까지 진행할 수 있을까?", subtitle: "응답이 늦어지는 동안 쌓인 거래",
      takeaway: "**밀린 거래**에 어떤 자료가 빠졌는지 살펴야 처리할 곳을 다시 정할 수 있다.",
      narration: "한 번의 지연을 기준으로 자료를 보내는 일과 다음 순서를 결정하는 일을 언제 다시 시작하는지 비교한다.",
      mentions: ["밀린 거래"],
    },
  ], fromParent(["1권 합의", "2부 의견 모으기"], 2), "한 사람이 표를 보내지 않았다"),
} satisfies ShortExplainerSpec;
