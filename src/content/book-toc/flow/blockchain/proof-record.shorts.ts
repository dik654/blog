import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_PROOF_RECORD = {
  id: "bc-nav-proof-record", tag: "8장 기록 대조", question: "증명을 확인한 뒤 지갑과 계약의 기록은 어떻게 달라질까?",
  scenes: follow([
    {
      target: null, node: ["기록 대조", "확인할 문장", "서비스 기록"],
      title: "증명과 서비스의 상태", subtitle: "확인할 문장 → 서비스 기록",
      takeaway: "**확인할 문장**을 먼저 정하고 지갑과 계약에 실제로 남은 기록을 읽는다.",
      narration: "증명 시스템의 설명에서 프로그램이 확인한 범위를 읽고 이를 지갑과 계약에 남은 결과와 대조한다.",
      mentions: ["확인할 문장"],
    },
    {
      target: "blockchain/impl-groth16", node: ["확인 대상", "공개한 내용", "확인한 문장"],
      title: "첫 번째 예제에서 무엇을 확인했을까?", subtitle: "공개한 내용 → 확인한 문장",
      takeaway: "**공개한 내용**과 확인 결과가 뜻하는 범위를 나란히 본다.",
      narration: "Groth16 예제의 설명에서 독자가 볼 수 있는 항목을 찾는다. 결과 화면에 나온 한 줄이 답해 주는 질문을 적어 본다.",
      mentions: ["공개한 내용"],
    },
    {
      target: "blockchain/impl-plonk", node: ["결과 읽기", "두 번째 예제", "결과의 범위"],
      title: "다른 예제에서도 같은 질문에 답할까?", subtitle: "두 번째 예제 → 결과의 범위",
      takeaway: "**두 번째 예제**가 확인한 내용을 첫 예제의 설명과 비교한다.",
      narration: "PLONK 예제에 붙은 설명에서 공개한 자료의 이름을 짚는다. 그 자료에 관한 확인 결과와 서비스가 처리한 결과를 구별한다.",
      mentions: ["두 번째 예제"],
    },
    {
      target: "blockchain/railgun", node: ["지갑의 기록", "송금 요청", "계약의 기록"],
      title: "송금한 뒤 지갑과 계약에는 각각 무엇이 남을까?", subtitle: "송금 요청 → 계약의 기록",
      takeaway: "같은 **송금 요청**을 지갑과 계약의 관점에서 살핀다.",
      narration: "사용자에게 보이는 내역을 먼저 적고 계약이 처리한 시점의 기록을 그 옆에 놓는다. 양쪽에 붙은 이름이 각각 무엇을 가리키는지 읽는다.",
      mentions: ["송금 요청"],
    },
    {
      target: "blockchain/railgun-validation", node: ["변경 대조", "변경한 항목", "세 곳의 기록"],
      title: "서비스를 바꾼 뒤 어느 기록을 대조할까?", subtitle: "변경한 항목 → 세 곳의 기록",
      takeaway: "**세 곳의 기록**에서 같은 요청을 처리한 결과를 찾는다.",
      narration: "하나의 요청을 정해 지갑의 표시와 프로그램의 확인 결과, 계약의 기록을 모은다. 각 기록이 언제 남았고 어떤 조건에 해당하는지 구분한다.",
      mentions: ["세 곳의 기록"],
    },
  ], fromParent(["2권 이더리움", "3부 증명 읽기", "8장 기록 대조"], 2)),
} satisfies ShortExplainerSpec;
