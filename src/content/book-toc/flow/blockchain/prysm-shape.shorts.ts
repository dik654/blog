import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_PRYSM_SHAPE = {
  id: "bc-nav-prysm-shape", tag: "1장 자료 읽기", question: "검증자들이 같은 내용을 보고 있는지 어떻게 알까?",
  scenes: follow([
    {
      target: null, node: ["자료 읽기", "블록의 값", "비교할 상태"],
      title: "자료를 읽는 기준", subtitle: "블록의 값 → 비교할 상태",
      takeaway: "**블록의 값**과 그 값에 대해 누가 어떤 응답을 남겼는지 짝짓는다.",
      narration: "블록에 들어가는 자료의 표현을 읽고 서명을 확인하는 곳과 상태를 보관하는 곳을 구별한다.",
      mentions: ["블록의 값"],
    },
    {
      target: "blockchain/prysm", node: ["합의 프로그램", "받은 블록", "할 일의 목록"],
      title: "Prysm 안에서는 누가 무슨 일을 맡을까?", subtitle: "받은 블록 → 할 일의 목록",
      takeaway: "**합의 프로그램**이 받은 블록을 검증자가 할 일과 연결한다.",
      narration: "다른 컴퓨터가 보낸 블록 한 개를 따라간다. 이 블록을 보관하는 부분과 다음에 할 일을 정하는 부분이 언제 만나는지 살핀다.",
      mentions: ["합의 프로그램"],
    },
    {
      target: "blockchain/prysm-ssz", node: ["자료의 모양", "예제의 값", "값의 표현"],
      title: "같은 값을 몇 가지 모습으로 볼 수 있을까?", subtitle: "예제의 값 → 값의 표현",
      takeaway: "**예제의 값**이 통신 기록과 상태 표에서 어떻게 보이는지 대조한다.",
      narration: "설명에 나온 항목 하나를 고른다. 실제로 보낸 자료와 그 자료를 가리키는 표시를 나누어 각 이름을 붙인다.",
      mentions: ["예제의 값"],
    },
    {
      target: "blockchain/prysm-bls", node: ["서명 표시", "표시할 대상", "참여 기록"],
      title: "여러 사람이 같은 내용에 서명했을까?", subtitle: "표시할 대상 → 참여 기록",
      takeaway: "**참여 기록**에서 서명한 사람과 서명한 대상을 짝짓는다.",
      narration: "한 사람이 남긴 표시와 여러 사람이 참여한 뒤 보이는 표시를 비교한다. 어떤 자료에 대한 응답인지 제목과 대상을 확인한다.",
      mentions: ["참여 기록"],
    },
    {
      target: "blockchain/prysm-beacon-state", node: ["상태 사본", "원래 상태", "갱신한 사본"],
      title: "상태를 복사한 뒤 어느 쪽이 바뀔까?", subtitle: "원래 상태 → 갱신한 사본",
      takeaway: "**원래 상태**와 사본에서 달라진 항목을 표시한다.",
      narration: "같은 블록을 기준으로 만든 두 사본을 두고 한쪽만 갱신한다. 프로그램이 나중에 읽은 상태가 어느 시점에 생겼는지 확인한다.",
      mentions: ["원래 상태"],
    },
  ], fromParent(["4권 합의 노드", "1부 시간과 상태", "1장 자료 읽기"], 1)),
} satisfies ShortExplainerSpec;
