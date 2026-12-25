import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: primary-key(2절)와 crosswalk(4절). 편집·링크·행위 기록이 정본 키 하나에 매달리고, ERP 교체로 원천 키가 바뀌어도 대응표가 같은 객체로 잇는다.
 * 숫자와 키는 ../../ontology-identifiers-time-history.tsx 머리 주석의 공유 값(설명용 가정).
 */
const SRC: ShortNode = { id: "src", label: "원천 행", role: "SO-1042/2", x: C[0], y: R[0], tone: "store" };
const OBJ: ShortNode = { id: "obj", label: "객체", role: "정본 키", x: C[0], y: R[1], tone: "accent" };
const EDIT: ShortNode = { id: "edit", label: "편집", role: "약속일 수정", x: C[1], y: R[0] };
const LINK: ShortNode = { id: "link", label: "링크", role: "할당 발주", x: C[1], y: R[1] };
const LOG: ShortNode = { id: "log", label: "로그", role: "행위 기록", x: C[1], y: R[2] };
const XWALK: ShortNode = { id: "xwalk", label: "대응표", role: "옛 키→정본", x: C[0], y: R[2], tone: "store" };
const NEWKEY: ShortNode = { id: "newkey", label: "새 키", role: "ERP 교체", x: C[0], y: R[3], tone: "warn" };

export const KEY_HANGS_SHORT: ShortExplainerSpec = {
  id: "key-hangs-edits-links-logs",
  tag: "식별자 · 정본 키",
  question: "원천의 키가 바뀌면 편집과 링크와 기록은 어떻게 될까?",
  scenes: [
    {
      label: "객체",
      title: "원천의 행 하나가 객체가 됩니다",
      subtitle: "주문 라인 SO-1042/2입니다",
      diagram: { nodes: [SRC, OBJ], edges: [{ from: "src", to: "obj", label: "적재" }], pulses: [{ from: "src", to: "obj", kind: "payload" }], highlight: ["obj"] },
      takeaway: "객체는 **정본 키** 하나로 구별됩니다",
      narration: "ERP의 원천 행 SO-1042/2가 객체가 됩니다. 이 객체를 다른 객체와 구별하는 것이 정본 키입니다.",
      mentions: ["원천 행", "SO-1042/2", "객체", "정본 키"],
    },
    {
      label: "편집",
      title: "사용자의 편집과 링크가 키에 붙습니다",
      subtitle: "영업이 약속일을 고치고 할당 발주가 이어집니다",
      diagram: { nodes: [SRC, OBJ, EDIT, LINK], edges: [{ from: "src", to: "obj", dir: "none" }, { from: "edit", to: "obj" }, { from: "link", to: "obj", dir: "none" }], pulses: [{ from: "edit", to: "obj", kind: "payload" }], highlight: ["edit", "link"] },
      takeaway: "편집과 링크가 **정본 키**에 매달립니다",
      narration: "영업 담당이 약속일을 고친 편집과 이 라인에 할당된 발주 링크가 정본 키를 기준으로 붙습니다. 원천을 다시 올려도 같은 키라면 편집이 남습니다.",
      mentions: ["편집", "링크", "정본 키"],
    },
    {
      label: "로그",
      title: "행위의 기록도 같은 키를 가리킵니다",
      subtitle: "누가 언제 무엇을 했는지입니다",
      diagram: { nodes: [SRC, OBJ, EDIT, LINK, LOG], edges: [{ from: "src", to: "obj", dir: "none" }, { from: "edit", to: "obj", dir: "none" }, { from: "link", to: "obj", dir: "none" }, { from: "log", to: "obj", dir: "none" }], highlight: ["log"] },
      takeaway: "편집·링크·로그가 모두 **정본 키**를 봅니다",
      narration: "대체 발주 지시 같은 행위의 로그도 같은 정본 키로 이 객체를 가리킵니다. 그래서 키가 흔들리면 셋이 한꺼번에 흔들립니다.",
      mentions: ["로그", "정본 키"],
    },
    {
      label: "새 키",
      title: "ERP를 바꾸자 원천의 키가 달라집니다",
      subtitle: "같은 라인이 2027-A-000781로 옵니다",
      diagram: { nodes: [SRC, OBJ, EDIT, LINK, LOG, NEWKEY], edges: [{ from: "src", to: "obj", dir: "none", dashed: true }, { from: "edit", to: "obj", dir: "none", dashed: true }, { from: "link", to: "obj", dir: "none", dashed: true }, { from: "log", to: "obj", dir: "none", dashed: true }, { from: "newkey", to: "obj", dashed: true }], highlight: ["newkey"] },
      takeaway: "키를 바꾸면 **옛 객체**와 붙은 것이 끊깁니다",
      narration: "ERP를 교체하면 같은 라인이 새 키로 들어오고, 새 키를 그대로 정본 키로 쓰면 새 객체가 생겨 편집과 링크와 로그가 옛 객체에 남습니다.",
      mentions: ["새 키", "편집", "링크", "로그"],
      textOnly: ["옛 객체"], // 끊긴 옛 객체는 위쪽 객체 상자로 대신 그림
    },
    {
      label: "대응표",
      title: "대응표가 새 키를 같은 객체로 잇습니다",
      subtitle: "정본 키는 그대로 두고 옛 키와 새 키를 매답니다",
      diagram: { nodes: [SRC, OBJ, EDIT, LINK, LOG, XWALK, NEWKEY], edges: [{ from: "src", to: "obj", dir: "none" }, { from: "edit", to: "obj", dir: "none" }, { from: "link", to: "obj", dir: "none" }, { from: "log", to: "obj", dir: "none" }, { from: "newkey", to: "xwalk", label: "매핑" }, { from: "xwalk", to: "obj", label: "같은 객체", labelSide: "flip" }], pulses: [{ from: "xwalk", to: "obj", kind: "payload" }], highlight: ["xwalk"] },
      takeaway: "**대응표**가 정본 키를 지켜 줍니다",
      narration: "대응표에 새 키 2027-A-000781이 옛 정본 키 SO-1042/2에 속한다고 적으면 새 키로 오는 행이 같은 객체에 붙습니다. 편집과 링크와 로그는 그대로 남습니다.",
      mentions: ["대응표", "새 키", "정본 키", "편집", "링크", "로그"],
      textOnly: ["2027-A-000781", "SO-1042/2"], // 키 문자열은 본문 표에 있고 그림은 이름만 둠
    },
  ],
};
