import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const node = (id: string, col: number, row: number, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, x: C[col], y: R[row], label, role, tone });

function diagram(links: readonly (readonly [string, string])[], nodes: ShortNode[], highlight: string[]): ShortDiagram {
  const ids = new Set(nodes.map(item => item.id));
  const edges = links.filter(([from, to]) => ids.has(from) && ids.has(to)).map(([from, to]) => ({ from, to }));
  return { nodes, edges, highlight, pulses: edges.slice(-1).map(edge => ({ ...edge, kind: "request" as const })) };
}

// subnet-artifact
const url = node("url", 0, 0, "RPC 주소", "이것만으론 부족", "muted");
const route = node("route", 0, 1, "부모와 경로", "체인 ID 포함", "accent");
const genesis = node("genesis", 1, 1, "시작 상태", "genesis");
const power = node("power", 0, 2, "투표력", "80·10·10", "accent");
const code = node("code", 1, 2, "계약과 설정", "판본과 지문", "store");
const bootLinks = [["url", "route"], ["route", "genesis"], ["route", "power"], ["power", "code"]] as const;

export const SUBNET_HEAD: ShortExplainerSpec = {
  id: "ipc-boot",
  tag: "서브넷 설정",
  question: "같은 망인지 어떻게 알까?",
  scenes: [
    {
      label: "위치", title: "주소만으로는 망을 알 수 없다", subtitle: "부모와 경로부터 적는다",
      diagram: diagram(bootLinks, [url, route], ["route"]),
      takeaway: "**부모와 경로**가 망의 자리를 정한다.",
      narration: "RPC 주소만 적으면 어느 부모 아래 망인지 알 수 없다. 부모와 경로, 체인 ID를 먼저 기록한다.",
      mentions: ["RPC 주소", "부모와 경로", "체인 ID"],
    },
    {
      label: "시작", title: "어떤 상태에서 시작했는지 남긴다", subtitle: "genesis 상태와 app hash",
      diagram: diagram(bootLinks, [url, route, genesis], ["genesis"]),
      takeaway: "**시작 상태**가 다르면 같은 망이 아니다.",
      narration: "genesis에 담은 시작 상태와 app hash, 참여를 허가하는 방식을 함께 적는다.",
      mentions: ["genesis", "시작 상태"],
    },
    {
      label: "투표력", title: "사람 수가 아니라 투표력을 본다", subtitle: "예: 80·10·10",
      diagram: diagram(bootLinks, [url, route, genesis, power], ["power"]),
      takeaway: "세 명이어도 **투표력**은 80·10·10일 수 있다.",
      narration: "검증자 순서와 투표력을 적는다. 80·10·10이면 두 명이라는 수만으로는 정족수를 판단할 수 없다.",
      mentions: ["투표력", "80·10·10"],
    },
    {
      label: "판본", title: "실행한 코드의 판본을 묶는다", subtitle: "계약 commit과 실행 파일 지문",
      diagram: diagram(bootLinks, [url, route, genesis, power, code], ["code"]),
      takeaway: "**계약과 설정**까지 묶어야 다시 띄울 수 있다.",
      narration: "gateway와 subnet actor 주소, 계약 commit, node 실행 파일과 설정의 지문을 계약과 설정 칸에 묶는다.",
      mentions: ["계약과 설정", "지문"],
    },
  ],
};

// bottomup
const child = node("child", 0, 0, "자식 체인", "요청 실행");
const ckpt = node("ckpt", 1, 0, "체크포인트", "상태와 메시지", "store");
const quorum = node("quorum", 1, 1, "정족수", "투표력 합", "accent");
const relay = node("relay", 0, 1, "릴레이어", "운반만 한다");
const gate = node("gate", 0, 2, "부모 게이트웨이", "기록 저장", "store");
const batch = node("batch", 1, 2, "메시지 실행", "별도 경로", "accent");
const upLinks = [["child", "ckpt"], ["ckpt", "quorum"], ["quorum", "relay"], ["relay", "gate"], ["gate", "batch"]] as const;

export const BOTTOMUP_HEAD: ShortExplainerSpec = {
  id: "ipc-upward",
  tag: "올려 보내기",
  question: "부모에 언제 도착할까?",
  scenes: [
    {
      label: "묶기", title: "자식 체인의 결과를 한 묶음으로", subtitle: "상태 약속·메시지·활동",
      diagram: { ...diagram(upLinks, [child, ckpt], ["child", "ckpt"]), marks: [{ x: 144, y: 110, text: "부모 체인엔 아직 없다", anchor: "middle", tone: "muted" }] },
      takeaway: "**체크포인트**가 결과를 한 묶음으로 담는다.",
      narration: "자식 체인이 요청을 실행하면 상태 약속과 메시지 묶음, 활동 기록을 체크포인트에 담는다.",
      mentions: ["자식 체인", "체크포인트"],
    },
    {
      label: "서명", title: "투표력이 기준을 넘어야 한다", subtitle: "같은 구성의 검증자만 센다",
      diagram: diagram(upLinks, [child, ckpt, quorum], ["quorum"]),
      takeaway: "**정족수**는 자식 체인 검증자가 만든다.",
      narration: "같은 체크포인트와 같은 구성 개정 번호에 서명한 투표력을 더해 정족수를 따진다.",
      mentions: ["체크포인트", "정족수"],
    },
    {
      label: "운반", title: "릴레이어가 부모 체인에 제출한다", subtitle: "부모 게이트웨이가 기록한다",
      diagram: diagram(upLinks, [child, ckpt, quorum, relay, gate], ["relay", "gate"]),
      takeaway: "**릴레이어**가 멈추면 부모 기록이 늦어진다.",
      narration: "릴레이어가 확정된 기록을 부모 게이트웨이로 나른다. 정족수를 새로 만들지는 않는다.",
      mentions: ["릴레이어", "부모 게이트웨이", "정족수"],
    },
    {
      label: "실행", title: "기록과 잔액 변화는 따로 일어난다", subtitle: "execBottomUpMsgBatch 경로",
      diagram: diagram(upLinks, [child, ckpt, quorum, relay, gate, batch], ["batch"]),
      takeaway: "**메시지 실행**이 끝나야 Bob의 잔액이 바뀐다.",
      narration: "체크포인트를 기록해도 실제 메시지 실행은 별도 경로에서 이루어진다. 그 뒤에야 Bob의 잔액이 바뀐다.",
      mentions: ["체크포인트", "메시지 실행"],
      textOnly: ["Bob"],
    },
  ],
};

// completion-boundary
const local = node("local", 0, 0, "L 자식 실행", "큐에 넣음");
const q = node("q", 1, 0, "Q 정족수", "투표력 확인");
const r = node("r", 1, 1, "R 제출", "릴레이어");
const p = node("p", 0, 1, "P 부모 기록", "정식 체인");
const d = node("d", 0, 2, "D 목적지", "잔액 반영", "accent");
const doneLinks = [["local", "q"], ["q", "r"], ["r", "p"], ["p", "d"]] as const;

export const DONE_HEAD: ShortExplainerSpec = {
  id: "ipc-done",
  tag: "완료의 경계",
  question: "어디까지 끝난 걸까?",
  scenes: [
    {
      label: "자식 쪽", title: "자식 체인에서 끝난 두 단계", subtitle: "실행과 정족수",
      diagram: { ...diagram(doneLinks, [local, q], ["local", "q"]), marks: [{ x: 144, y: 110, text: "부모 기록은 아직", anchor: "middle", tone: "muted" }] },
      takeaway: "**Q 정족수**까지는 자식 체인의 일이다.",
      narration: "L 자식 실행과 Q 정족수가 확인돼도 부모 체인에는 아직 아무 기록이 없을 수 있다.",
      mentions: ["L 자식 실행", "Q 정족수"],
    },
    {
      label: "부모 쪽", title: "제출과 정식 기록은 다르다", subtitle: "Q=1이어도 P=0일 수 있다",
      diagram: diagram(doneLinks, [local, q, r, p], ["r", "p"]),
      takeaway: "릴레이어가 멈추면 **P 부모 기록**이 없다.",
      narration: "R 제출 뒤 정식 체인에 남아야 P 부모 기록이 된다. 릴레이어가 멈추면 Q만 남는다.",
      mentions: ["R 제출", "P 부모 기록", "릴레이어"],
    },
    {
      label: "목적지", title: "부모 기록 뒤에도 실패할 수 있다", subtitle: "P=1이어도 D=0",
      diagram: diagram(doneLinks, [local, q, r, p, d], ["d"]),
      takeaway: "**D 목적지**까지 다섯이 모두 있어야 완료다.",
      narration: "메시지 묶음 실행이 실패하면 P는 있고 D 목적지는 없다. 같은 메시지의 다섯 영수증을 모두 확인한다.",
      mentions: ["D 목적지"],
    },
  ],
};
