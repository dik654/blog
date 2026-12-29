import { SHORT_COL as C, SHORT_ROW as R, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

// 장면은 앞 그림에 상자를 더해 간다. 주인공은 글 전체의 10 MiB 파일 하나다.
const file: ShortNode = { id: "fi", x: C[0], y: R[0], label: "파일", role: "10 MiB", tone: "accent" };
const root: ShortNode = { id: "rt", x: C[0], y: R[1], label: "내용 주소", role: "root CID" };
const car: ShortNode = { id: "ca", x: C[0], y: R[2], label: "CAR", role: "묶은 digest" };
const piece: ShortNode = { id: "pc", x: C[0], y: R[3], label: "PieceCID", role: "piece 값" };
const deal: ShortNode = { id: "dl", x: C[1], y: R[3], label: "deal ID", role: "보관 번호" };
const table: ShortNode = { id: "mp", x: C[1], y: R[1], label: "연결표", role: "규칙과 버전", tone: "store" };

// #identity-map
export const IDENTITY_HEAD: ShortExplainerSpec = {
  id: "bc116-id", tag: "여러 ID", question: "한 파일의 ID는 몇 개일까?",
  scenes: [
    {
      label: "주소", title: "파일에서 내용 주소가 나온다", subtitle: "10 MiB 파일 → root CID",
      diagram: { nodes: [file, root], edges: [{ from: "fi", to: "rt" }] },
      takeaway: "**내용 주소**는 파일의 byte와 나누는 규칙에서 나온다.",
      narration: "원본 파일을 UnixFS로 가져오면 여러 block과 root CID가 생긴다. 이것이 내용 주소다.",
      mentions: ["내용 주소"],
    },
    {
      label: "포장", title: "묶고 채우면 값이 또 바뀐다", subtitle: "DAG → CAR → piece",
      diagram: { nodes: [file, root, car, piece], edges: [{ from: "fi", to: "rt" }, { from: "rt", to: "ca" }, { from: "ca", to: "pc" }] },
      takeaway: "**CAR**의 digest와 **PieceCID**는 root CID와 다른 값이다.",
      narration: "DAG를 CAR로 묶고 piece 규칙에 맞춰 padding하면 별도의 PieceCID가 생긴다.",
      mentions: ["CAR", "PieceCID", "root CID"],
    },
    {
      label: "연결", title: "번호를 연결표에 함께 적는다", subtitle: "deal ID까지 잇는다",
      diagram: { nodes: [file, root, car, piece, deal, table], edges: [{ from: "fi", to: "rt" }, { from: "rt", to: "ca" }, { from: "ca", to: "pc" }, { from: "pc", to: "dl" }, { from: "rt", to: "mp", dashed: true, dir: "none" }] },
      takeaway: "**연결표**가 다른 값들을 규칙과 버전까지 묶는다.",
      narration: "deal ID는 piece의 보관 lifecycle을 가리키는 번호다. 연결표에 값과 변환 규칙, 도구 버전을 남긴다.",
      mentions: ["연결표", "deal ID"],
    },
  ],
};

const content: ShortNode = { id: "ct", x: C[0], y: R[0], label: "내용 주소", role: "같은 content", tone: "accent" };
const pin: ShortNode = { id: "pn", x: C[0], y: R[1], label: "pin", role: "내 node 보존" };
const promise: ShortNode = { id: "dl", x: C[1], y: R[1], label: "deal", role: "보관 약속" };
const proof: ShortNode = { id: "pf", x: C[1], y: R[2], label: "PoRep·PoSt", role: "보관 증거", tone: "store" };
const get: ShortNode = { id: "gt", x: C[0], y: R[3], label: "현재 수신", role: "따로 확인", tone: "warn" };

// #retention
export const RETENTION_HEAD: ShortExplainerSpec = {
  id: "bc116-keep", tag: "보관 상태", question: "남아 있다는 말의 범위는?",
  scenes: [
    {
      label: "pin", title: "pin은 내 node 안의 정책이다", subtitle: "garbage collection에서 지우지 않는다",
      diagram: { nodes: [content, pin], edges: [{ from: "ct", to: "pn" }] },
      takeaway: "**pin**은 다른 곳의 복제를 뜻하지 않는다.",
      narration: "Kubo pin은 해당 node의 garbage collection에서 block을 지우지 않게 하는 local 정책이다.",
      mentions: ["pin"],
    },
    {
      label: "약속", title: "Filecoin에는 약속과 증거가 남는다", subtitle: "deal lifecycle과 proof",
      diagram: { nodes: [content, pin, promise, proof], edges: [{ from: "ct", to: "pn" }, { from: "ct", to: "dl" }, { from: "dl", to: "pf" }] },
      takeaway: "**deal**과 **PoRep·PoSt**는 보관의 증거다.",
      narration: "Filecoin deal lifecycle과 PoRep·WindowPoSt는 storage evidence다.",
      mentions: ["deal", "PoRep·PoSt"],
    },
    {
      label: "수신", title: "지금 받는 일은 또 다른 상태다", subtitle: "경로와 속도는 따로 잰다",
      diagram: { nodes: [content, pin, promise, proof, get], edges: [{ from: "ct", to: "pn" }, { from: "ct", to: "dl" }, { from: "dl", to: "pf" }, { from: "pn", to: "gt", dashed: true }] },
      takeaway: "보관 증거가 **현재 수신**까지 증명하지는 않는다.",
      narration: "사용자의 retrieval 경로와 속도는 보관 증거로 알 수 없다. 현재 수신은 따로 확인한다.",
      mentions: ["현재 수신"],
    },
  ],
};

const keptDeal: ShortNode = { id: "kd", x: C[0], y: R[0], label: "보관 증거", role: "있음", tone: "store" };
const noGet: ShortNode = { id: "ng", x: C[0], y: R[2], label: "현재 수신", role: "실패", tone: "warn" };
const cacheGet: ShortNode = { id: "cg", x: C[1], y: R[0], label: "cache 응답", role: "성공", tone: "accent" };
const noDeal: ShortNode = { id: "nd", x: C[1], y: R[2], label: "장기 deal", role: "없음", tone: "warn" };

// #evidence-boundary
export const BOUNDARY_HEAD: ShortExplainerSpec = {
  id: "bc116-bound", tag: "두 반례", question: "한쪽을 보면 다른 쪽도 알까?",
  scenes: [
    {
      label: "보관", title: "증거가 있어도 못 받을 수 있다", subtitle: "접근 가능한 경로가 없는 경우",
      diagram: { nodes: [keptDeal, noGet], edges: [{ from: "kd", to: "ng", dashed: true, dir: "none" }] },
      takeaway: "**보관 증거**만으로 **현재 수신**을 말할 수 없다.",
      narration: "deal과 proof는 확인했지만 접근 가능한 provider가 없어 수신이 실패하는 경우다.",
      mentions: ["보관 증거", "현재 수신"],
    },
    {
      label: "cache", title: "받았어도 약속은 없을 수 있다", subtitle: "local cache만 응답한 경우",
      diagram: { nodes: [keptDeal, noGet, cacheGet, noDeal], edges: [{ from: "kd", to: "ng", dashed: true, dir: "none" }, { from: "cg", to: "nd", dashed: true, dir: "none" }] },
      takeaway: "**cache 응답**이 **장기 deal**을 증명하지 않는다.",
      narration: "local cache가 byte를 돌려줘도 장기 deal은 없을 수 있다.",
      mentions: ["cache 응답", "장기 deal"],
    },
    {
      label: "판정", title: "두 상태를 따로 읽는다", subtitle: "어느 방향도 자동 추론이 아니다",
      diagram: { nodes: [keptDeal, noGet, cacheGet, noDeal], edges: [{ from: "kd", to: "ng", dashed: true, dir: "none" }, { from: "cg", to: "nd", dashed: true, dir: "none" }], marks: [{ x: 144, y: 245, text: "서로 대신 못 함", tone: "accent", anchor: "middle" }] },
      takeaway: "두 방향 모두 **서로 대신 못 함**이 결론이다.",
      narration: "보관 증거와 현재 retrieval은 관측 대상과 실패 원인이 달라서 서로 대신 못 함이 결론이다.",
      mentions: ["서로 대신 못 함"],
    },
  ],
};
