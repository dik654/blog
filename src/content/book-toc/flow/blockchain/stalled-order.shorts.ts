import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_STALLED_ORDER = {
  id: "bc-nav-stalled-order", tag: "5장 대기와 재개", question: "결정이 늦어지는 동안 어디까지 진행할 수 있을까?",
  scenes: follow([
    {
      target: null, node: ["대기와 재개", "밀린 거래", "재개한 기록"],
      title: "응답이 늦어지는 동안 쌓인 거래", subtitle: "밀린 거래 → 재개한 기록",
      takeaway: "**밀린 거래**에 어떤 자료가 빠졌는지 살펴야 처리할 곳을 다시 정할 수 있다.",
      narration: "한 번의 지연을 기준으로 자료를 보내는 일과 다음 순서를 결정하는 일을 언제 다시 시작하는지 비교한다.",
      mentions: ["밀린 거래"],
    },
    {
      target: "blockchain/autobahn-deep", node: ["밀린 거래", "멈춘 결정", "따라잡을 범위"],
      title: "순서를 못 정해도 보낼 수 있을까?", subtitle: "멈춘 결정 → 따라잡을 범위",
      takeaway: "Autobahn은 **밀린 거래**를 전달한 기록과 결정한 순서를 구분한다.",
      narration: "결정이 멈춘 사이에 각 참여자가 보낸 묶음을 세어 본다. 다시 진행할 때 그중 어디까지 포함할 수 있는지 확인한다.",
      mentions: ["밀린 거래"],
    },
    {
      target: "blockchain/gossipbft", node: ["메시지 수신", "받은 응답", "판단한 단계"],
      title: "응답이 하나 더 오면 무슨 일이 생길까?", subtitle: "받은 응답 → 판단한 단계",
      takeaway: "GossiPBFT의 **메시지 수신** 기록을 결정 단계와 맞춰 본다.",
      narration: "한 노드에서 메시지가 도착한 차례를 따라가면서 아직 기다려야 할 때와 결정할 수 있는 때를 표시한다.",
      mentions: ["메시지 수신"],
    },
    {
      target: "blockchain/bft-comparison", node: ["같은 장애", "지연된 제안", "방식별 차이"],
      title: "같은 지연을 세 방식에 넣으면?", subtitle: "지연된 제안 → 방식별 차이",
      takeaway: "**같은 장애**를 놓고 PBFT와 HotStuff, Autobahn을 비교한다.",
      narration: "거래 내용과 지연이 시작된 시점을 고정한다. 세 방식에서 멈춘 작업과 계속 진행할 수 있었던 작업을 나눈다.",
      mentions: ["같은 장애"],
    },
    {
      target: "blockchain/consensus-comparison", node: ["비교 기준", "송금액 10", "완료 근거"],
      title: "같은 금액 10을 보냈다면 무엇을 확인할까?", subtitle: "송금액 10 → 완료 근거",
      takeaway: "**송금액 10**을 처리한 네 방식이 각각 어떤 기록을 완료 근거로 삼는지 본다.",
      narration: "사용자가 10을 보내고 응답을 기다린다. 네 방식의 완료 근거를 먼저 확인한 뒤 사용자가 실제로 기다린 시간과 통신이 돌아온 뒤의 기록을 비교한다.",
      mentions: ["송금액 10", "완료 근거"],
    },
  ], fromParent(["1권 합의", "2부 의견 모으기", "5장 대기와 재개"], 3)),
} satisfies ShortExplainerSpec;
