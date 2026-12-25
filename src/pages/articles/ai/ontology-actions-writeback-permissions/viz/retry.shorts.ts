import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: order(5절)의 ②와 ③. 외부 요청은 성공했는데 온톨로지 쓰기가 실패한 뒤 다시 누르면 멱등 키가 있고 없고에 따라 요청이 한 번 또는 두 번 나간다.
 * REQ-0001·REQ-0002와 키 SO-1042/2|PO-7731|S-311은 본문 실행 확인(가짜 시스템)의 값이다.
 */
const PERSON: ShortNode = { id: "person", label: "구매 담당", role: "단추를 누름", x: C[0], y: R[0] };
const EXT = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "ext", label: "구매 시스템", role, x: C[1], y: R[0], tone });
const ONTO: ShortNode = { id: "onto", label: "온톨로지", role: "쓰기 실패", x: C[1], y: R[1], tone: "warn" };
const AGAIN: ShortNode = { id: "again", label: "다시 누름", role: "실패인 줄 앎", x: C[0], y: R[2] };
const DUP = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "dup", label: "두 번째 호출", role, x: C[1], y: R[2], tone });
const KEY: ShortNode = { id: "key", label: "멱등 키", role: "지시마다 같은 키", x: C[0], y: R[3], tone: "store" };

export const IDEMPOTENT_RETRY_SHORT: ShortExplainerSpec = {
  id: "ontology-idempotent-retry",
  tag: "되쓰기 · 재시도",
  question: "온톨로지 쓰기가 실패한 뒤 다시 누르면 요청은 몇 번 나갈까?",
  scenes: [
    {
      label: "호출",
      title: "구매 시스템이 요청을 받아 번호를 줍니다",
      subtitle: "요청 번호는 REQ-0001입니다",
      diagram: { nodes: [PERSON, EXT("REQ-0001")], edges: [{ from: "person", to: "ext", label: "요청" }], pulses: [{ from: "person", to: "ext", kind: "request" }], marks: [{ x: 144, y: 130, text: "외부에는 요청이 남음", anchor: "middle" }], highlight: ["ext"] },
      takeaway: "외부에는 요청이 **생겼습니다**",
      narration: "구매 담당이 단추를 누르면 행위가 구매 시스템을 먼저 불러 REQ-0001이라는 요청 번호를 받습니다.",
      mentions: ["구매 담당", "구매 시스템", "REQ-0001"],
    },
    {
      label: "내부 실패",
      title: "그런데 온톨로지 쓰기가 실패합니다",
      subtitle: "PO-7731은 여전히 OPEN입니다",
      diagram: { nodes: [PERSON, EXT("REQ-0001"), ONTO], edges: [{ from: "person", to: "ext", dir: "none" }, { from: "ext", to: "onto", dir: "none", dashed: true }], highlight: ["onto"] },
      takeaway: "두 곳이 **어긋납니다**",
      narration: "구매 시스템에는 REQ-0001이 있는데 온톨로지의 PO-7731은 아직 OPEN이고 새 발주도 없습니다.",
      mentions: ["온톨로지", "REQ-0001"],
      textOnly: ["PO-7731"],
    },
    {
      label: "재시도",
      title: "담당자는 실패한 줄 알고 다시 누릅니다",
      subtitle: "키가 매번 다르면 새 요청으로 받아들입니다",
      diagram: { nodes: [PERSON, EXT("REQ-0001"), ONTO, AGAIN, DUP("REQ-0002", "warn")], edges: [{ from: "person", to: "ext", dir: "none" }, { from: "ext", to: "onto", dir: "none", dashed: true }, { from: "again", to: "dup" }], pulses: [{ from: "again", to: "dup", kind: "request" }], highlight: ["again", "dup"] },
      takeaway: "요청이 **두 번** 나갑니다",
      narration: "화면에는 새 발주가 없으니 담당자가 다시 누름으로 재시도하고, 호출마다 키가 다르면 두 번째 호출이 REQ-0002라는 새 요청을 만듭니다.",
      mentions: ["다시 누름", "두 번째 호출", "REQ-0002"],
    },
    {
      label: "멱등 키",
      title: "지시마다 같은 키를 실어 보냅니다",
      subtitle: "SO-1042/2|PO-7731|S-311 같은 문자열입니다",
      diagram: { nodes: [PERSON, EXT("REQ-0001"), ONTO, AGAIN, DUP("REQ-0002", "warn"), KEY], edges: [{ from: "person", to: "ext", dir: "none" }, { from: "ext", to: "onto", dir: "none", dashed: true }, { from: "again", to: "dup", dir: "none" }, { from: "key", to: "again", label: "함께" }], highlight: ["key"] },
      takeaway: "같은 지시는 늘 **같은 키**입니다",
      narration: "같은 지시가 늘 같은 문자열이 되도록 멱등 키를 만들어, 다시 누름까지 모든 호출에 실어 보냅니다.",
      mentions: ["멱등 키", "다시 누름"],
      textOnly: ["SO-1042/2|PO-7731|S-311"],
    },
    {
      label: "같은 번호",
      title: "다시 불러도 같은 요청 번호가 돌아옵니다",
      subtitle: "온톨로지 쪽만 적용하면 됩니다",
      diagram: { nodes: [PERSON, EXT("REQ-0001"), ONTO, AGAIN, DUP("같은 번호", "accent"), KEY], edges: [{ from: "person", to: "ext", dir: "none" }, { from: "ext", to: "onto", dir: "none", dashed: true }, { from: "again", to: "dup", dir: "none" }, { from: "key", to: "again", dir: "none" }], pulses: [{ from: "dup", to: "again", kind: "payload" }], highlight: ["dup"] },
      takeaway: "요청은 **하나**로 남습니다",
      narration: "구매 시스템이 같은 키의 두 번째 호출에 처음 응답을 그대로 돌려주니 REQ-0001만 남고, 온톨로지 쪽 변경만 다시 적용하면 됩니다.",
      mentions: ["두 번째 호출", "REQ-0001", "온톨로지"],
    },
  ],
};
