import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_CHANGE_LEADER = {
  id: "bc-nav-change-leader", tag: "3장 제안과 투표", question: "새 제안자가 이전의 결정을 어떻게 이어받을까?",
  scenes: follow([
    {
      target: null, node: ["제안과 투표", "이전 제안", "다음 제안"],
      title: "제안자가 바뀌는 순간", subtitle: "이전 제안 → 다음 제안",
      takeaway: "제안자가 바뀌어도 **이전 제안**에 모인 표가 다음 선택에 영향을 준다.",
      narration: "같은 장애를 놓고 다음 제안자가 인수하는 표와 이미 결정한 내용을 비교한다.",
      mentions: ["이전 제안"],
    },
    {
      target: "blockchain/pbft-deep", node: ["PBFT", "거래 제안", "준비와 확정"],
      title: "한 참여자가 다른 말을 했다면?", subtitle: "거래 제안 → 준비와 확정",
      takeaway: "**PBFT**에서 준비를 알리는 표와 최종 결정을 위한 표를 구분한다.",
      narration: "같은 거래를 본 복제본들이 어떤 메시지를 모아야 다음 단계로 넘어가는지 순서대로 따라간다.",
      mentions: ["PBFT"],
    },
    {
      target: "blockchain/tendermint-bft", node: ["Tendermint", "이전 제안", "이어받은 판단"],
      title: "다음 제안자가 다른 블록을 골랐다면?", subtitle: "이전 제안 → 이어받은 판단",
      takeaway: "**이전 제안**에 모인 표가 다음 라운드의 선택에 영향을 준다.",
      narration: "제안자가 바뀌기 직전에 검증자가 어떤 표를 봤는지 표시한다. 그 표가 다음 제안을 검토할 때 어떤 역할을 하는지 확인한다.",
      mentions: ["이전 제안"],
    },
    {
      target: "blockchain/hotstuff-deep", node: ["HotStuff", "모아 둔 표", "연결한 증서"],
      title: "여러 표를 한 번에 넘길 수 있을까?", subtitle: "모아 둔 표 → 연결한 증서",
      takeaway: "**모아 둔 표**로 만든 증서는 제안의 앞뒤를 연결한다.",
      narration: "새 제안자가 넘겨받은 증서를 이전 블록까지 따라가 보자. 지금 제안하는 블록과 이미 결정한 블록이 왜 다른지 보인다.",
      mentions: ["모아 둔 표"],
    },
    {
      target: "blockchain/hotstuff2", node: ["두 단계", "이어진 제안", "필요한 응답"],
      title: "단계를 줄이면 어디에서 더 기다릴까?", subtitle: "이어진 제안 → 필요한 응답",
      takeaway: "**두 단계**로 바뀌면 제안자가 교체될 때 살필 응답도 달라진다.",
      narration: "HotStuff와 HotStuff-2의 정상 진행과 제안자 교체를 나눠 본다. 메시지를 한 번 덜 주고받는 일이 어떤 조건을 전제로 하는지 살핀다.",
      mentions: ["두 단계"],
    },
    {
      target: "blockchain/jolteon-ditto", node: ["응답 지연", "멈춘 라운드", "재개할 경로"],
      title: "제안자가 연달아 답하지 않는다면?", subtitle: "멈춘 라운드 → 재개할 경로",
      takeaway: "**응답 지연**이 이어질 때 쓸 대안이 두 방식에서 다르다.",
      narration: "Jolteon과 Ditto가 정상적인 진행을 기대할 수 없을 때 남겨 둔 선택을 대조한다. 언제 다시 같은 기록을 따라가는지 확인한다.",
      mentions: ["응답 지연"],
    },
  ], fromParent(["1권 합의", "2부 의견 모으기", "3장 제안과 투표"], 1)),
} satisfies ShortExplainerSpec;
