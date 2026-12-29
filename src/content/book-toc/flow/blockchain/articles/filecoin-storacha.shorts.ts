// 장면 1 overview, 장면 2 space-authorization, 장면 3 blob-upload, 장면 4 index-retrieval, 장면 5 release-gate
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

const ALL: readonly ShortNode[] = [
  { id: "file", x: C[0], y: R[0], label: "올린 파일", role: "Alice의 것", tone: "accent" },
  { id: "path", x: C[1], y: R[0], label: "업로드 경로", role: "영수증 사슬" },
  { id: "space", x: C[1], y: R[1], label: "Space 권한", role: "위임 확인" },
  { id: "accept", x: C[0], y: R[1], label: "접수 영수증", role: "blob/accept", tone: "store" },
  { id: "index", x: C[0], y: R[2], label: "위치 색인", role: "shard·범위" },
  { id: "back", x: C[1], y: R[2], label: "찾아온 파일", role: "CID 대조" },
  { id: "ready", x: C[1], y: R[3], label: "준비 판정", role: "조건 모두", tone: "store" },
  { id: "deal", x: C[0], y: R[3], label: "Filecoin", role: "offer 뒤" },
];
const EDGES = [["file", "path"], ["path", "space"], ["space", "accept"], ["accept", "index"], ["index", "back"], ["back", "ready"], ["deal", "ready"]] as const;

function upto(count: number, highlight: readonly string[]): ShortDiagram {
  const nodes = ALL.slice(0, count);
  const shown = new Set(nodes.map((node) => node.id));
  const edges = EDGES.filter(([from, to]) => shown.has(from) && shown.has(to)).map(([from, to]) => ({ from, to }));
  return {
    zoom: { path: ["6권 파일 보관", "3부 자료 이용", "6장 자료 복원"], origin: { x: 66, y: 99 } },
    nodes,
    edges,
    highlight,
    pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "request" as const })),
  };
}

/** 첫 장면: 셋째 상자는 이 장면에서만 보이고 다음 장면부터 그 자리에 Space 권한이 온다. */
function opening(): ShortDiagram {
  const base = upto(2, ["path"]);
  return {
    ...base,
    nodes: [...base.nodes, { id: "put", x: C[1], y: R[1], label: "PUT 응답", role: "하나론 부족", tone: "warn" }],
    edges: [...(base.edges ?? []), { from: "path", to: "put", dashed: true, dir: "none" }],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc114",
  tag: "업로드 영수증",
  question: "올린 파일은 언제 준비될까?",
  scenes: [
    {
      label: "영수증",
      title: "응답 하나로 저장 완료라 하지 않는다",
      subtitle: "Alice의 파일 한 건을 따라간다.",
      diagram: opening(),
      takeaway: "**업로드 경로**는 영수증 여러 장으로 이어진다.",
      narration: "PUT 응답 하나로는 부족해서, 올린 파일이 거치는 업로드 경로에 서로 다른 물음에 답하는 영수증이 차례로 남는다.",
      mentions: ["업로드 경로", "올린 파일", "PUT 응답"],
    },
    {
      label: "권한",
      title: "누가 어느 Space에 올릴 수 있나",
      subtitle: "파일보다 권한을 먼저 본다.",
      diagram: upto(3, ["space"]),
      takeaway: "**Space 권한**은 위임 범위 안에서만 통한다.",
      narration: "파일을 보내기 전에 Space 권한이 서명한 위임 사슬로 이어지는지 확인한다.",
      mentions: ["Space 권한"],
    },
    {
      label: "접수",
      title: "보냈다고 접수된 것은 아니다",
      subtitle: "allocate, put 다음에 accept다.",
      diagram: upto(4, ["accept"]),
      takeaway: "**접수 영수증**이 있어야 blob 업로드가 끝난다.",
      narration: "자리를 예약하고 바이트를 보낸 뒤 접수 영수증까지 남아야 blob 단계가 끝난다.",
      mentions: ["접수 영수증"],
    },
    {
      label: "검색",
      title: "색인이 가리킨 범위를 읽어 대조한다",
      subtitle: "root CID만으로는 위치를 모른다.",
      diagram: upto(6, ["index", "back"]),
      takeaway: "**찾아온 파일**은 CID를 다시 계산해 확인한다.",
      narration: "위치 색인으로 shard와 byte 범위를 찾고, 읽은 내용으로 찾아온 파일이 맞는지 대조한다.",
      mentions: ["찾아온 파일", "위치 색인"],
    },
    {
      label: "준비",
      title: "Filecoin 단계는 따로 이어진다",
      subtitle: "offer 영수증은 deal 완료가 아니다.",
      diagram: upto(8, ["ready", "deal"]),
      takeaway: "**준비 판정**은 조건을 모두 채워야 내린다.",
      narration: "Filecoin의 비동기 단계를 따로 확인하고, 상품이 요구한 조건이 모두 맞을 때 준비 판정을 내린다.",
      mentions: ["준비 판정", "Filecoin"],
    },
  ],
};
