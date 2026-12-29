import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [0, 1], [1, 1], [1, 2], [0, 2], [0, 3]] as const;

// 왼쪽 위에서 시작해 아래와 옆으로 이어 간다. 마지막 칸이 이번 장면에서 더한 것이다.
function trace(...cells: Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === cells.length - 1 ? "accent" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id, dashed: true }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ from: edge.from, to: edge.to, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const BERA_ROLES: ShortExplainerSpec = {
  id: "bc-bera-roles",
  tag: "세 역할",
  question: "무엇이 어떤 일을 할까?",
  scenes: [
    {
      label: "stake",
      title: "BERA는 블록 생산에 참여한다",
      subtitle: "active validator와 제안 확률",
      diagram: trace(["BERA stake", "제안 확률"], ["validator", "active set"]),
      takeaway: "**BERA stake**는 블록을 제안할 확률에 관여한다.",
      narration: "BERA stake는 active validator와 블록 제안 확률에 참여한다.",
      mentions: ["BERA stake"],
    },
    {
      label: "보상",
      title: "지급하는 token은 WBERA다",
      subtitle: "2026-07-08 BGT deprecated",
      diagram: trace(["BERA stake", "제안 확률"], ["validator", "active set"], ["WBERA", "보상 지급"]),
      takeaway: "새 Reward Vault emission은 **WBERA**다.",
      narration: "WBERA는 validator operator와 Reward Vault에 지급된다. BGT는 과거 allowance를 정리하는 경로에만 남는다.",
      mentions: ["WBERA"],
    },
    {
      label: "지분",
      title: "사용자 몫은 receipt token이 정한다",
      subtitle: "Alice 100 / 전체 1,000 (설명용)",
      diagram: trace(["BERA stake", "제안 확률"], ["validator", "active set"], ["WBERA", "보상 지급"], ["receipt", "vault 지분"]),
      takeaway: "**receipt** token이 vault 보상을 나눌 지분이다.",
      narration: "Reward Vault의 receipt token은 사용자가 vault 보상을 나눌 지분을 나타낸다.",
      mentions: ["receipt"],
    },
  ],
};

export const BERA_COMMIT: ShortExplainerSpec = {
  id: "bc-bera-commit",
  tag: "H42 확정",
  question: "합의는 무엇까지 정할까?",
  scenes: [
    {
      label: "제안",
      title: "V가 H42를 제안한다",
      subtitle: "BeaconKit → Bera-Reth",
      diagram: trace(["제안자 V", "H42 제안"], ["payload", "실행 자료"]),
      takeaway: "**제안자 V**의 블록은 아직 확정 전이다.",
      narration: "CometBFT round가 제안자 V를 정하면 BeaconKit이 Bera-Reth에 payload를 요청한다.",
      mentions: ["제안자 V", "payload"],
    },
    {
      label: "공급",
      title: "첫 withdrawal은 inflation이다",
      subtitle: "예상값과 같은지 검사",
      diagram: trace(["제안자 V", "H42 제안"], ["payload", "실행 자료"], ["inflation", "첫 withdrawal"]),
      takeaway: "**inflation** 잔액은 Alice에게 바로 가지 않는다.",
      narration: "매 블록의 첫 withdrawal은 inflation이다. PoL 계약이 쓸 native balance를 공급한다.",
      mentions: ["inflation", "withdrawal"],
    },
    {
      label: "확정",
      title: "2/3를 넘으면 commit한다",
      subtitle: "timeout이면 다음 round",
      diagram: trace(["제안자 V", "H42 제안"], ["payload", "실행 자료"], ["inflation", "첫 withdrawal"], ["commit", "2/3 초과"]),
      takeaway: "**commit**이 확정하는 것은 순서·상태·제안자다.",
      narration: "2/3 초과의 precommit이 모이면 commit된다. 보상 배분과 Alice의 적립액은 다른 상태다.",
      mentions: ["2/3 초과", "commit"],
    },
  ],
};

export const BERA_SYSTEM_TX: ShortExplainerSpec = {
  id: "bc-bera-systx",
  tag: "H43 호출",
  question: "보상 호출은 누가 만들까?",
  scenes: [
    {
      label: "합성",
      title: "protocol이 transaction을 만든다",
      subtitle: "사용자 서명 요청이 아니다",
      diagram: trace(["V의 pubkey", "H42 제안자"], ["index 0", "H43 첫 자리"]),
      takeaway: "**index 0**의 호출은 블록 유효 조건이다.",
      narration: "Bera-Reth가 V의 pubkey로 transaction을 합성해 H43의 index 0에 둔다.",
      mentions: ["V의 pubkey", "index 0"],
    },
    {
      label: "계산",
      title: "Distributor가 보상을 계산한다",
      subtitle: "operator 0.4 · vault 1.305 WBERA",
      diagram: trace(["V의 pubkey", "H42 제안자"], ["index 0", "H43 첫 자리"], ["Distributor", "0.4·1.305"]),
      takeaway: "**Distributor**는 operator와 vault 몫을 나눈다.",
      narration: "Distributor가 BlockRewardController를 불러 operator 0.4, vault 1.305 WBERA 경로를 처리한다.",
      mentions: ["Distributor", "1.305"],
    },
    {
      label: "배분",
      title: "DES를 떼고 weight를 적용한다",
      subtitle: "DES는 선택 항목",
      diagram: trace(["V의 pubkey", "H42 제안자"], ["index 0", "H43 첫 자리"], ["Distributor", "0.4·1.305"], ["DES", "먼저 계산"], ["allocation", "V의 weight"]),
      takeaway: "남은 금액에 V의 **allocation**을 적용한다.",
      narration: "선택적 DES 몫을 먼저 계산하고 남은 금액을 V의 allocation대로 나눈다.",
      mentions: ["DES", "allocation"],
    },
  ],
};

export const BERA_FALLBACK: ShortExplainerSpec = {
  id: "bc-bera-fallback",
  tag: "예외 처리",
  question: "어느 값이 0이 될까?",
  scenes: [
    {
      label: "timeout",
      title: "H42 제안이 시간 초과된 경우",
      subtitle: "같은 height의 다음 round",
      diagram: trace(["timeout", "H42 미확정"], ["V 보상", "근거 없음"]),
      takeaway: "**timeout**된 제안은 보상 근거가 아니다.",
      narration: "timeout되면 V의 제안은 보상 근거가 되지 않는다.",
      mentions: ["timeout"],
    },
    {
      label: "누락",
      title: "H43의 PoL 호출이 빠진 경우",
      subtitle: "H42 확정은 그대로",
      diagram: trace(["timeout", "H42 미확정"], ["V 보상", "근거 없음"], ["호출 누락", "후보 거절"]),
      takeaway: "**호출 누락** 블록은 유효하지 않다.",
      narration: "호출 누락이 있는 H43 후보 블록은 검증에서 거절된다.",
      mentions: ["호출 누락"],
    },
    {
      label: "미준비",
      title: "BeraChef가 준비되지 않은 경우",
      subtitle: "operator 몫은 별도",
      diagram: trace(["timeout", "H42 미확정"], ["V 보상", "근거 없음"], ["호출 누락", "후보 거절"], ["BeraChef", "vault 몫 0"]),
      takeaway: "**BeraChef** 미준비는 vault 몫만 0으로 만든다.",
      narration: "BeraChef가 준비되지 않으면 system call은 있어도 vault emission은 0이다.",
      mentions: ["BeraChef"],
    },
    {
      label: "stake 0",
      title: "vault에 stake가 없는 경우",
      subtitle: "첫 stake 뒤 rate 설정 가능",
      diagram: trace(["timeout", "H42 미확정"], ["V 보상", "근거 없음"], ["호출 누락", "후보 거절"], ["BeraChef", "vault 몫 0"], ["미분배", "vault 보관"]),
      takeaway: "받은 reward는 **미분배** 상태로 남는다.",
      narration: "stake가 하나도 없으면 notify된 reward는 사라지지 않고 미분배 상태로 남는다.",
      mentions: ["미분배"],
    },
  ],
};
