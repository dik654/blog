import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_VERIFY_MESSAGE = {
  id: "bc-nav-verify-message", tag: "3부 증명 읽기", question: "확인을 마쳤다는 표시에서 무엇을 알 수 있을까?",
  scenes: follow([
    {
      target: null, node: ["증명 읽기", "검증할 내용", "확인한 범위"],
      title: "정보를 밝히는 범위와 확인할 기록", subtitle: "검증할 내용 → 확인한 범위",
      takeaway: "**확인한 범위**를 알아야 결과를 지갑에 표시한 내용과 대조할 수 있다.",
      narration: "직접 볼 수 있는 값과 증명으로 확인하는 내용을 구별하고 서로 다른 프로그램이 같은 자료를 읽는지 본다.",
      mentions: ["확인한 범위"],
    },
    {
      target: "named-values", node: ["값의 표현", "자료의 표현", "값의 역할"],
      title: "서로 다른 글에서 같은 기호가 무엇을 가리킬까?", subtitle: "구현 글에서 쓰는 값의 종류",
      takeaway: "같은 그림에서 쓰인 기호도 **값의 역할**에 따라 읽는 법이 달라진다.",
      narration: "Rust 예제에서 숫자와 점, 자료를 가리키는 값이 어디에 쓰이는지 구별한다.",
      mentions: ["값의 역할"],
    },
    {
      target: "proof-record", node: ["기록 대조", "확인할 문장", "서비스 기록"],
      title: "증명을 확인한 뒤 지갑과 계약의 기록은 어떻게 달라질까?", subtitle: "증명과 서비스의 상태",
      takeaway: "**확인할 문장**을 먼저 정하고 지갑과 계약에 실제로 남은 기록을 읽는다.",
      narration: "증명 시스템의 설명에서 프로그램이 확인한 범위를 읽고 이를 지갑과 계약에 남은 결과와 대조한다.",
      mentions: ["확인할 문장"],
    },
  ], fromParent(["2권 이더리움", "3부 증명 읽기"], 3), "지갑에 보이는 표시 한 건"),
} satisfies ShortExplainerSpec;
