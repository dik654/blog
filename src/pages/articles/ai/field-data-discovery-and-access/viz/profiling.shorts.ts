import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(1절). 낯선 표 하나를 열었을 때 보는 순서: 낟알 → 키 → 일치율 → 열 분포 → 담당자 대조 → 믿을 열.
 * 숫자는 ../../field-data-discovery-and-access.tsx 머리 주석의 공유 숫자(설명용 가정, 파이썬·SQLite로 센 값).
 */
const TABLE: ShortNode = { id: "table", label: "표 파일", role: "발주 1,500행", x: C[0], y: R[0], tone: "store" };
const GRAIN: ShortNode = { id: "grain", label: "낟알", role: "한 행은 무엇", x: C[1], y: R[0] };
const KEY: ShortNode = { id: "key", label: "키 후보", role: "유일한가", x: C[1], y: R[1] };
const MATCH: ShortNode = { id: "match", label: "일치율", role: "방향을 붙임", x: C[0], y: R[1] };
const DIST: ShortNode = { id: "dist", label: "열 분포", role: "양 끝 보기", x: C[0], y: R[2] };
const ASK: ShortNode = { id: "ask", label: "서 대리", role: "아는 다섯 건", x: C[1], y: R[2], tone: "warn" };
const TRUST: ShortNode = { id: "trust", label: "믿을 열", role: "판정표", x: C[1], y: R[3], tone: "accent" };

export const FIELD_PROFILING_SHORT: ShortExplainerSpec = {
  id: "field-profiling-order",
  tag: "낯선 표 · 읽는 순서",
  question: "낯선 표를 열면 무엇을 어떤 순서로 볼까?",
  scenes: [
    {
      label: "표 하나",
      title: "표 파일 하나가 월요일에 도착합니다",
      subtitle: "구매 시스템의 발주 1,500행",
      diagram: { nodes: [{ ...TABLE, w: 284 }], marks: [{ x: 144, y: 110, text: "po_id · eta · state · so_ref", anchor: "middle" }], highlight: ["table"] },
      takeaway: "열 이름만으로는 **한 행이 무엇인지** 알 수 없습니다",
      narration: "계정은 아직 없지만 구매 담당자가 내려준 표 파일이 월요일에 도착했습니다. 열 이름만 봐서는 한 행이 발주 하나인지 아닌지 알 수 없으니 먼저 센 숫자부터 확인합니다.",
      mentions: ["표 파일"],
    },
    {
      label: "낟알",
      title: "행 수와 번호 수를 나란히 셉니다",
      subtitle: "1,500행인데 발주 번호는 1,476개",
      diagram: { nodes: [TABLE, GRAIN], edges: [{ from: "table", to: "grain", label: "세기" }], pulses: [{ from: "table", to: "grain", kind: "payload" }], marks: [{ x: 144, y: 110, text: "번호 1,476개 · 24개 겹침", anchor: "middle" }], highlight: ["grain"] },
      takeaway: "한 행은 발주가 아니라 **상태 변경 기록**이었습니다",
      narration: "한 행이 무엇인지를 낟알이라고 부릅니다. 행이 1,500개인데 발주 번호는 1,476개뿐이라 24개 번호가 두 번 나오고, 열어 보면 상태와 갱신 시각만 다른 기록이어서 한 행은 발주 하나가 아니라 변경 기록입니다.",
      mentions: ["낟알", "1,476"],
    },
    {
      label: "키",
      title: "키 후보가 유일한지 봅니다",
      subtitle: "주문 쪽은 8행이 완전히 겹칩니다",
      diagram: { nodes: [TABLE, GRAIN, KEY], edges: [{ from: "table", to: "grain", dir: "none" }, { from: "grain", to: "key", label: "유일?" }], pulses: [{ from: "grain", to: "key", kind: "request" }], marks: [{ x: 144, y: 160, text: "1,998행 중 키 1,990개", anchor: "middle" }], highlight: ["key"] },
      takeaway: "겹친 행은 **모든 열이 같을 때만** 지웁니다",
      narration: "키 후보가 유일한지 보려고 주문 라인 표를 세면 1,998행인데 키로 센 값은 1,990개입니다. 겹친 8개를 열어 모든 열이 같은지 확인한 뒤에야 중복으로 지울 수 있습니다.",
      mentions: ["키 후보", "1,990"],
    },
    {
      label: "일치율",
      title: "일치율은 방향을 붙여 적습니다",
      subtitle: "발주 쪽 93.8%, 주문 라인 쪽 49.1%",
      diagram: { nodes: [TABLE, GRAIN, KEY, MATCH], edges: [{ from: "table", to: "grain", dir: "none" }, { from: "grain", to: "key", dir: "none" }, { from: "key", to: "match", label: "비교" }], pulses: [{ from: "key", to: "match", kind: "payload" }], marks: [{ x: 144, y: 190, text: "93.8% 와 49.1%", anchor: "middle" }], highlight: ["match"] },
      takeaway: "분모가 다르면 숫자도 다릅니다. **이유별로** 가릅니다",
      narration: "일치율은 방향을 붙여 적습니다. 발주의 값 가운데 주문 라인에 있는 것은 93.8%이고 반대로 주문 라인 가운데 발주가 붙은 것은 49.1%입니다. 재고에서 바로 나가는 라인은 발주가 없는 것이 정상이라 둘은 모순이 아닙니다.",
      mentions: ["일치율", "93.8%", "49.1%"],
    },
    {
      label: "열 분포",
      title: "열마다 빈 비율과 양 끝을 봅니다",
      subtitle: "입고 예정일 가장 흔한 값이 9999-12-31",
      diagram: { nodes: [TABLE, GRAIN, KEY, MATCH, DIST], edges: [{ from: "match", to: "dist", label: "열별" }], pulses: [{ from: "match", to: "dist", kind: "payload" }], marks: [{ x: 222, y: 175, text: "9999-12-31", anchor: "middle", tone: "warn" }], highlight: ["dist"] },
      takeaway: "자리표시 날짜는 **지연이 아니라 날짜 없음**입니다",
      narration: "열 분포는 열마다 빈 비율과 서로 다른 값의 수와 최솟값 최댓값을 봅니다. 입고 예정일에서 가장 흔한 값이 9999-12-31(83행)이라서, 그대로 비교하면 그 라인이 전부 지연으로 나옵니다.",
      mentions: ["열 분포", "9999-12-31"],
    },
    {
      label: "대조",
      title: "담당자가 아는 다섯 건과 맞춰 봅니다",
      subtitle: "넷은 맞고 하나는 전화로 바뀐 날짜",
      diagram: { nodes: [TABLE, GRAIN, KEY, MATCH, DIST, ASK, TRUST], edges: [{ from: "dist", to: "ask", label: "대조" }, { from: "ask", to: "trust", label: "판정" }], pulses: [{ from: "ask", to: "trust", kind: "payload" }], marks: [{ x: 70, y: 247, text: "4 / 5 일치", anchor: "middle" }], highlight: ["ask", "trust"] },
      takeaway: "어긋난 한 건이 **믿지 않을 열**을 알려 줍니다",
      narration: "서 대리가 답을 아는 다섯 건을 표와 대조하면 넷은 맞고, 한 건은 공급사가 전화로 바꾼 날짜가 시스템에 없어서 어긋납니다. 이 한 건 덕분에 입고 예정일을 믿을 열에서 뺄 수 있습니다.",
      mentions: ["서 대리", "믿을 열", "대조"],
    },
  ],
};
