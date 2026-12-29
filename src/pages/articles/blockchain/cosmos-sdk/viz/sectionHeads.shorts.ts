/** 절 머리 흐름 그림. 본문 대응: #module-architecture(COSMOS_ROUTE), #state-management(COSMOS_COMMIT). */
import { SHORT_COL as C, SHORT_ROW as R, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const box = (id: string, column: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, x: C[column], y: R[row], label, role, tone });

const msg = box("msg", 0, 0, "MsgSend", "송금 10 요청");
const router = box("router", 0, 1, "Router", "처리기 찾기");
const server = box("server", 0, 2, "MsgServer", "송금 규칙 검사");
const keeper = box("keeper", 0, 3, "bank keeper", "잔액 key 수정");
const start = box("balance", 1, 3, "두 잔액", "A 99 · B 20", "store");
const moved = box("balance", 1, 3, "두 잔액", "A 89 · B 30", "store");

export const COSMOS_ROUTE = {
  id: "cosmos-route",
  tag: "모듈 권한",
  question: "송금 요청은 누가 처리할까?",
  scenes: [
    {
      label: "찾기",
      title: "요청의 종류로 처리기를 찾는다",
      subtitle: "ante를 지난 뒤 두 잔액은 99와 20이다.",
      diagram: { nodes: [msg, router, start], edges: [{ from: "msg", to: "router" }], pulses: [{ from: "msg", to: "router", kind: "request" }], highlight: ["router"] },
      takeaway: "**Router**가 요청의 type URL을 보고 처리기를 고른다.",
      narration: "MsgSend에 담긴 송금 10 요청을 Router가 받아 type URL에 맞는 처리기로 넘긴다.",
      mentions: ["MsgSend", "Router"],
    },
    {
      label: "검사",
      title: "송금해도 되는지 먼저 확인한다",
      subtitle: "서명 확인과는 별개의 단계다.",
      diagram: { nodes: [msg, router, server, start], edges: [{ from: "msg", to: "router" }, { from: "router", to: "server" }], pulses: [{ from: "router", to: "server", kind: "request" }], highlight: ["server"] },
      takeaway: "**MsgServer**가 주소와 금액, 송금 정책을 확인한다.",
      narration: "bank MsgServer는 주소, 금액, 화폐별 송금 허용 여부, 받을 수 없는 수신자인지를 차례로 본다.",
      mentions: ["MsgServer"],
    },
    {
      label: "호출",
      title: "검사를 통과하면 keeper를 부른다",
      subtitle: "저장소에 닿는 길은 keeper 쪽에 모은다.",
      diagram: { nodes: [msg, router, server, keeper, start], edges: [{ from: "msg", to: "router" }, { from: "router", to: "server" }, { from: "server", to: "keeper" }], pulses: [{ from: "server", to: "keeper", kind: "request" }], highlight: ["keeper"] },
      takeaway: "**bank keeper**의 SendCoins가 잔액 변경을 맡는다.",
      narration: "MsgServer가 bank keeper의 SendCoins를 부른다. 다른 모듈에는 꼭 필요한 interface만 건넨다.",
      mentions: ["MsgServer", "bank keeper"],
    },
    {
      label: "잔액",
      title: "두 계정의 값이 함께 바뀐다",
      subtitle: "이 변경은 아직 임시 사본 안에 있다.",
      diagram: { nodes: [msg, router, server, keeper, moved], edges: [{ from: "msg", to: "router" }, { from: "router", to: "server" }, { from: "server", to: "keeper" }, { from: "keeper", to: "balance" }], pulses: [{ from: "keeper", to: "balance", kind: "payload" }], highlight: ["balance"] },
      takeaway: "**두 잔액**은 A 89 · B 30이 된다.",
      narration: "keeper가 두 잔액을 고친다. A는 Alice, B는 Bob이며 10이 옮겨 간다.",
      mentions: ["두 잔액", "keeper", "A 89 · B 30"],
    },
  ],
} satisfies ShortExplainerSpec;

const child = box("child", 0, 0, "message child", "A 89 · B 30", "accent");
const parent = box("parent", 0, 1, "블록 사본", "Write로 합침");
const hash = box("hash", 0, 2, "AppHash", "다음 값 계산");
const commit = box("commit", 0, 3, "root Commit", "디스크에 저장");
const old = box("root", 1, 3, "저장 root", "아직 v40", "store");
const next = box("root", 1, 3, "저장 root", "v41", "store");

export const COSMOS_COMMIT = {
  id: "cosmos-commit",
  tag: "저장 경계",
  question: "언제 저장이 끝날까?",
  scenes: [
    {
      label: "임시",
      title: "송금 결과는 하위 사본에 있다",
      subtitle: "Alice 89, Bob 30까지 계산한 상태다.",
      diagram: { nodes: [child, old], highlight: ["child"] },
      takeaway: "**message child**의 값은 아직 임시다.",
      narration: "message child에는 A 89 · B 30이 적혀 있지만 저장 root는 아직 v40이다.",
      mentions: ["message child", "A 89 · B 30", "저장 root"],
    },
    {
      label: "합치기",
      title: "성공한 변경을 상위에 합친다",
      subtitle: "Write()는 디스크 저장이 아니다.",
      diagram: { nodes: [child, parent, old], edges: [{ from: "child", to: "parent" }], pulses: [{ from: "child", to: "parent", kind: "payload" }], highlight: ["parent"] },
      takeaway: "**Write**는 하위의 변경을 블록 사본에 합친다.",
      narration: "Write로 합침 단계를 지나면 message child의 변경이 블록 사본에 들어간다.",
      mentions: ["Write로 합침", "블록 사본"],
    },
    {
      label: "해시",
      title: "다음 AppHash를 계산한다",
      subtitle: "블록 사본을 root에 쓴 뒤의 값이다.",
      diagram: { nodes: [child, parent, hash, old], edges: [{ from: "child", to: "parent" }, { from: "parent", to: "hash" }], pulses: [{ from: "parent", to: "hash", kind: "payload" }], highlight: ["hash"] },
      takeaway: "**AppHash**가 나와도 Commit은 아직 남았다.",
      narration: "workingHash가 블록 사본을 root multistore에 쓰고 AppHash를 계산한다.",
      mentions: ["블록 사본", "AppHash"],
    },
    {
      label: "저장",
      title: "Commit이 새 version을 남긴다",
      subtitle: "그 뒤 조회는 version 41을 읽는다.",
      diagram: { nodes: [child, parent, hash, commit, next], edges: [{ from: "child", to: "parent" }, { from: "parent", to: "hash" }, { from: "hash", to: "commit" }, { from: "commit", to: "root" }], pulses: [{ from: "commit", to: "root", kind: "payload" }], highlight: ["root"] },
      takeaway: "**root Commit**이 끝나야 v41이 저장된다.",
      narration: "root Commit이 저장을 마치면 저장 root는 v41이 되고 조회가 읽는 값이 바뀐다.",
      mentions: ["root Commit", "저장 root", "v41"],
    },
  ],
} satisfies ShortExplainerSpec;
