// 장면 1 overview, 장면 2 sealing-jobs, 장면 3 proof-duties, 장면 4 scheduler, 장면 5 release-gate
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const ALL: readonly ShortNode[] = [
  { id: "file", x: C[0], y: R[0], label: "받은 파일", role: "pieces", tone: "accent" },
  { id: "sector", x: C[0], y: R[1], label: "배정한 구역", role: "sector 42", tone: "store" },
  { id: "seal", x: C[0], y: R[2], label: "계산 결과", role: "PC1·PC2" },
  { id: "active", x: C[0], y: R[3], label: "체인 활성", role: "ProveCommit", tone: "store" },
  { id: "window", x: C[1], y: R[2], label: "WindowPoSt", role: "보관 확인" },
  { id: "winning", x: C[1], y: R[3], label: "WinningPoSt", role: "block 후보" },
  { id: "slack", x: C[1], y: R[1], label: "남은 여유", role: "35분 예시" },
  { id: "gate", x: C[1], y: R[0], label: "배포 점검", role: "네 실패", tone: "warn" },
];
const EDGES = [
  { from: "file", to: "sector" },
  { from: "sector", to: "seal" },
  { from: "seal", to: "active" },
  { from: "active", to: "winning" },
  { from: "window", to: "slack" },
  { from: "slack", to: "gate" },
] as const;

function upTo(ids: readonly string[], added: readonly string[]): ShortDiagram {
  return {
    zoom: { path: ["6권 파일 보관", "1부 보관 약속", "1장 파일과 계약"], origin: { x: 66, y: 173 } },
    nodes: ALL.filter((node) => ids.includes(node.id)),
    edges: EDGES.filter((edge) => ids.includes(edge.from) && ids.includes(edge.to)),
    highlight: added,
  };
}

const S1 = ["file", "sector"];
const S2 = [...S1, "seal", "active"];
const S3 = [...S2, "window", "winning"];
const S4 = [...S3, "slack"];
const S5 = [...S4, "gate"];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc105",
  tag: "저장 공간",
  question: "받은 파일은 언제 끝날까?",
  scenes: [
    {
      label: "구역", title: "받은 파일을 구역에 배정한다", subtitle: "계산이 끝난 것과 맡은 일이 끝난 것은 다르다",
      diagram: upTo(S1, S1),
      takeaway: "**받은 파일**이 sector 42에 들어간다.",
      narration: "받은 파일 조각을 sector 42에 배치한다. 이 구역을 두고 하는 작업은 종류마다 끝나는 곳이 다르다.",
      mentions: ["받은 파일", "sector 42"],
    },
    {
      label: "활성", title: "산출물이 생겨도 아직 활성이 아니다", subtitle: "계산 뒤에 체인 기록이 남는다",
      diagram: upTo(S2, ["seal", "active"]),
      takeaway: "**체인 활성**까지 가야 sealing이 끝난다.",
      narration: "PC1과 PC2가 계산 결과를 만든다. ProveCommit이 체인 상태에 반영돼야 체인 활성이다.",
      mentions: ["계산 결과", "체인 활성", "ProveCommit"],
    },
    {
      label: "두 PoSt", title: "활성 뒤의 proof 작업은 둘이다", subtitle: "목적과 도착점이 서로 다르다",
      diagram: upTo(S3, ["window", "winning"]),
      takeaway: "**WindowPoSt**는 보관, **WinningPoSt**는 block 생산에 쓴다.",
      narration: "WindowPoSt는 deadline의 sector들이 보관돼 있음을 확인한다. WinningPoSt는 한 epoch의 block 후보에 넣는 입력이다.",
      mentions: ["WindowPoSt", "WinningPoSt", "block 후보"],
    },
    {
      label: "여유", title: "마감까지 남는 시간을 센다", subtitle: "120분에서 85분을 뺀 산술 예시",
      diagram: upTo(S4, ["slack"]),
      takeaway: "예시에서 **남은 여유**는 35분이다.",
      narration: "대기, 읽기, 증명, 제출, 확인, 장애 대비를 모두 빼고 남은 여유를 본다. 숫자는 설명용이다.",
      mentions: ["남은 여유"],
    },
    {
      label: "점검", title: "실패를 견디는지 보고 채택한다", subtitle: "canary에서 일부러 어긋나게 한다",
      diagram: upTo(S5, ["gate"]),
      takeaway: "**배포 점검**에서 네 실패가 보이면 되돌린다.",
      narration: "배포 점검은 중복 message, 낡은 산출물, 여유 부족, 재시작 불일치를 확인한다.",
      mentions: ["배포 점검"],
    },
  ],
};
