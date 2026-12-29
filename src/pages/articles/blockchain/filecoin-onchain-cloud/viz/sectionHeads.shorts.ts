import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

function diagram(nodes: ShortNode[], pairs: [string, string][], highlight: string[]): ShortDiagram {
  const ids = new Set(nodes.map((node) => node.id));
  const edges = pairs.filter(([from, to]) => ids.has(from) && ids.has(to)).map(([from, to]) => ({ from, to }));
  return { nodes, edges, highlight, pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "request" as const })) };
}

/* ── #dataset-service ── */
const file: ShortNode = { id: "file", label: "앱의 파일", role: "1 GiB", x: C[0], y: R[0], tone: "accent" };
const stored: ShortNode = { id: "stored", label: "store 응답", role: "받았다", x: C[1], y: R[1] };
const add: ShortNode = { id: "add", label: "addPieces", role: "체인에 등록", x: C[0], y: R[2] };
const record: ShortNode = { id: "record", label: "dataset 42", role: "주문 명세서", x: C[1], y: R[2], tone: "store" };
const pieces: ShortNode = { id: "pieces", label: "piece A·B", role: "순서와 크기", x: C[1], y: R[3] };
const datasetPairs: [string, string][] = [["file", "stored"], ["stored", "add"], ["add", "record"], ["record", "pieces"]];

export const DATASET_HEAD: ShortExplainerSpec = {
  id: "foc-dataset",
  tag: "dataset 기록",
  question: "누가 무엇을 맡겼을까?",
  scenes: [
    {
      label: "전송", title: "파일을 받았다는 응답부터", subtitle: "체인 밖에서 끝나는 일",
      diagram: diagram([file, stored], datasetPairs, ["stored"]),
      takeaway: "**store 응답**은 bytes를 받았다는 뜻까지다.",
      narration: "앱의 파일을 제공자에게 보내면 store 응답이 온다. 아직 체인은 이 파일을 모른다.",
      mentions: ["앱의 파일", "store 응답"],
    },
    {
      label: "등록", title: "받은 piece를 체인에 올린다", subtitle: "별도의 transaction",
      diagram: diagram([file, stored, add], datasetPairs, ["add"]),
      takeaway: "**addPieces**가 실패하면 저장만 되고 등록은 없다.",
      narration: "addPieces는 이미 보낸 piece를 dataset 목록에 넣는 transaction이다.",
      mentions: ["addPieces"],
    },
    {
      label: "명세서", title: "주문을 다시 찾을 이름표", subtitle: "client·provider·dataset ID",
      diagram: diagram([file, stored, add, record], datasetPairs, ["record"]),
      takeaway: "**dataset 42**가 누가 누구에게 맡겼는지를 고정한다.",
      narration: "dataset 42에는 client, provider, 수취 계정 같은 식별 필드가 따로 적힌다.",
      mentions: ["dataset 42"],
    },
    {
      label: "목록", title: "순서와 크기까지 적는 이유", subtitle: "좌표가 가리키는 piece",
      diagram: diagram([file, stored, add, record, pieces], datasetPairs, ["pieces"]),
      takeaway: "**piece A·B**의 순서가 바뀌면 좌표의 뜻이 바뀐다.",
      narration: "piece A·B는 순서대로 적고 크기와 leaf 수를 함께 남긴다.",
      mentions: ["piece A·B"],
    },
  ],
};

/* ── #payment-rail ── */
const deposit: ShortNode = { id: "deposit", label: "deposit", role: "맡긴 잔액", x: C[0], y: R[0], tone: "accent" };
const allow: ShortNode = { id: "allow", label: "allowance", role: "대신할 한도", x: C[1], y: R[1] };
const lockup: ShortNode = { id: "lockup", label: "lockup", role: "미리 묶은 돈", x: C[0], y: R[2] };
const rate: ShortNode = { id: "rate", label: "rate", role: "epoch당 지급", x: C[1], y: R[2] };
const cursor: ShortNode = { id: "cursor", label: "settledUpTo", role: "정산한 위치", x: C[1], y: R[3], tone: "store" };
const railPairs: [string, string][] = [["deposit", "allow"], ["allow", "lockup"], ["lockup", "rate"], ["rate", "cursor"]];

export const RAIL_HEAD: ShortExplainerSpec = {
  id: "foc-rail",
  tag: "payment rail",
  question: "어디까지 지급했을까?",
  scenes: [
    {
      label: "잔액", title: "맡긴 돈에서 출발한다", subtitle: "대신 움직일 수 있는 범위",
      diagram: diagram([deposit, allow], railPairs, ["deposit", "allow"]),
      takeaway: "**allowance**는 **deposit**을 다룰 권한의 상한이다.",
      narration: "payer가 deposit을 맡기고 service가 대신 쓸 수 있는 allowance를 정한다.",
      mentions: ["deposit", "allowance"],
    },
    {
      label: "예약", title: "앞으로 낼 돈을 묶어 둔다", subtitle: "아직 지급한 돈은 아니다",
      diagram: diagram([deposit, allow, lockup], railPairs, ["lockup"]),
      takeaway: "**lockup**은 예약이지 지급 확정이 아니다.",
      narration: "지급 속도와 lifecycle 비용에 필요한 몫을 lockup으로 미리 예약한다.",
      mentions: ["lockup"],
    },
    {
      label: "속도", title: "검증된 시간만큼 쌓인다", subtitle: "epoch 하나마다",
      diagram: diagram([deposit, allow, lockup, rate], railPairs, ["rate"]),
      takeaway: "**rate**는 증명된 epoch마다 늘어나는 지급 속도다.",
      narration: "검증된 epoch가 하나 늘 때 누적 지급액은 rate만큼 늘어난다.",
      mentions: ["rate"],
    },
    {
      label: "위치", title: "이미 끝낸 곳을 기억한다", subtitle: "두 번 지급하지 않기",
      diagram: diagram([deposit, allow, lockup, rate, cursor], railPairs, ["cursor"]),
      takeaway: "**settledUpTo** 다음 epoch부터 새로 계산한다.",
      narration: "settledUpTo는 어느 epoch까지 정산을 끝냈는지 가리킨다.",
      mentions: ["settledUpTo"],
    },
  ],
};

/* ── #release-gate ── */
const upload: ShortNode = { id: "upload", label: "upload", role: "bytes 수신", x: C[0], y: R[0], tone: "accent" };
const order: ShortNode = { id: "order", label: "dataset", role: "주문 식별", x: C[1], y: R[1] };
const verdict: ShortNode = { id: "verdict", label: "period", role: "보관 판정", x: C[0], y: R[2] };
const pay: ShortNode = { id: "pay", label: "rail", role: "지급 위치", x: C[1], y: R[2] };
const get: ShortNode = { id: "get", label: "retrieval", role: "CID 대조", x: C[1], y: R[3] };
const done: ShortNode = { id: "done", label: "운영 완료", role: "모두 통과", x: C[0], y: R[3], tone: "store" };
const gatePairs: [string, string][] = [["upload", "order"], ["order", "verdict"], ["verdict", "pay"], ["pay", "get"], ["get", "done"]];

export const GATE_HEAD: ShortExplainerSpec = {
  id: "foc-gate",
  tag: "완료 조건",
  question: "언제 완료라고 적을까?",
  scenes: [
    {
      label: "주문", title: "받은 것과 등록한 것", subtitle: "두 기록을 나눠 본다",
      diagram: diagram([upload, order], gatePairs, ["upload", "order"]),
      takeaway: "**upload** 성공이 **dataset** 등록을 대신하지 않는다.",
      narration: "upload 기록과 dataset 기록이 같은 파일과 상대를 가리키는지 본다.",
      mentions: ["upload", "dataset"],
    },
    {
      label: "보관", title: "기간마다 판정을 확인한다", subtitle: "제출과 판정은 다르다",
      diagram: diagram([upload, order, verdict], gatePairs, ["verdict"]),
      takeaway: "**period** 판정은 체인에 확정된 값으로 읽는다.",
      narration: "요구한 period의 판정이 정책에 맞는지 확인한다.",
      mentions: ["period"],
    },
    {
      label: "지급", title: "지급 위치를 맞춰 본다", subtitle: "판정과 어긋나지 않게",
      diagram: diagram([upload, order, verdict, pay], gatePairs, ["pay"]),
      takeaway: "**rail**의 지급 위치가 판정 결과와 맞아야 한다.",
      narration: "rail의 rate, lockup, settledUpTo를 판정 결과와 대조한다.",
      mentions: ["rail"],
    },
    {
      label: "조회", title: "실제로 다시 꺼내 본다", subtitle: "기록만으로는 모자란다",
      diagram: diagram([upload, order, verdict, pay, get], gatePairs, ["get"]),
      takeaway: "**retrieval**로 받은 bytes를 CID로 검사한다.",
      narration: "증명과 지급이 맞아도 retrieval 표본이 실패하면 완료가 아니다.",
      mentions: ["retrieval", "CID"],
    },
    {
      label: "완료", title: "모두 통과한 뒤에 표시한다", subtitle: "복구 준비까지",
      diagram: diagram([upload, order, verdict, pay, get, done], gatePairs, ["done"]),
      takeaway: "**운영 완료**는 조건 하나라도 빠지면 적지 않는다.",
      narration: "재시도 담당과 경보, 되돌릴 설정까지 준비되면 운영 완료로 표시한다.",
      mentions: ["운영 완료"],
    },
  ],
};
