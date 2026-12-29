// 장면 1 overview, 장면 2 participation, 장면 3 contribution, 장면 4 light-client-verification
// V37·position 261·slot 100/101·R100은 본문이 설명용으로 둔 값이다.
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode, type ShortTone } from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [id: string, column: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone?: ShortTone];

// 장 그림의 대상 헤더(왼쪽 위)와 참여한 위원(오른쪽 아래)은 모든 장면에서 같은 자리를 지킨다.
function map(boxes: readonly Box[], links: readonly (readonly [string, string])[]): ShortDiagram {
  const nodes: ShortNode[] = boxes.map(([id, column, row, label, role, tone]) => ({
    id, x: C[column], y: R[row], label, role, tone: tone ?? "base",
  }));
  const edges = links.map(([from, to]) => ({ from, to }));
  return {
    nodes,
    edges,
    highlight: boxes.filter(([, , , , , tone]) => tone === "accent").map(([id]) => id),
    pulses: edges.map((edge, i) => ({ ...edge, kind: "payload" as const, delay: i * 0.18 })),
  };
}

const first = map(
  [
    ["head", 0, 0, "대상 헤더", "R100"],
    ["reply", 1, 0, "위원회 응답", "V37의 서명", "accent"],
    ["who", 1, 3, "참여한 위원", "블록에 기록", "store"],
  ],
  [["head", "reply"], ["reply", "who"]],
);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc135",
  tag: "위원회 응답",
  question: "서명 하나는 어디까지 갈까?",
  scenes: [
    {
      label: "한 표",
      title: "서명 하나는 finality의 재료일 뿐이다",
      subtitle: "대상 헤더 → 참여한 위원",
      diagram: { ...first, zoom: { path: ["4권 합의 노드", "2부 제안과 표", "3장 검증자 업무"], origin: { x: 66, y: 173 } } },
      takeaway: "**위원회 응답** 하나로는 finality가 되지 않는다",
      narration: "V37이 대상 헤더 R100에 남긴 위원회 응답은 뒤에 블록의 참여한 위원 기록으로 모인다.",
      mentions: ["대상 헤더", "위원회 응답", "참여한 위원"],
    },
    {
      label: "위원회",
      title: "기간 위원회의 자리가 먼저 정해진다",
      subtitle: "512자리, 256 epochs",
      diagram: map(
        [
          ["head", 0, 0, "대상 헤더", "R100"],
          ["reply", 1, 0, "위원회 응답", "V37의 서명"],
          ["seat", 1, 1, "위원회 자리", "512자리", "accent"],
          ["who", 1, 3, "참여한 위원", "블록에 기록", "store"],
        ],
        [["head", "reply"], ["seat", "reply"]],
      ),
      takeaway: "**위원회 자리**에 앉은 검증자가 head root에 서명한다",
      narration: "mainnet은 위원회 자리 512개를 256 epochs 동안 쓰고, 그 자리를 가진 검증자가 slot마다 대상 헤더에 위원회 응답을 보낸다.",
      mentions: ["위원회 자리", "대상 헤더", "위원회 응답"],
    },
    {
      label: "모으기",
      title: "subnet에서 모으고 다음 블록에 합친다",
      subtitle: "128자리 네 묶음 → 512 bits",
      diagram: map(
        [
          ["head", 0, 0, "대상 헤더", "R100"],
          ["reply", 1, 0, "위원회 응답", "V37의 서명"],
          ["group", 1, 1, "subnet 묶음", "4개로 나눔", "accent"],
          ["who", 1, 3, "참여한 위원", "512 bits", "store"],
        ],
        [["head", "reply"], ["reply", "group"], ["group", "who"]],
      ),
      takeaway: "**참여한 위원**은 자리 순서의 bits로 남는다",
      narration: "slot 100의 위원회 응답을 subnet 묶음별로 모은 뒤, block 101 제안자가 합쳐 참여한 위원을 512 bits로 적는다.",
      mentions: ["위원회 응답", "subnet 묶음", "참여한 위원"],
    },
    {
      label: "확인",
      title: "믿는 root에서 위원회를 확인하고 본다",
      subtitle: "light client의 검사",
      diagram: map(
        [
          ["head", 0, 0, "대상 헤더", "R100"],
          ["root", 0, 1, "신뢰한 root", "위원회 출처", "accent"],
          ["who", 1, 3, "참여한 위원", "서명 검사", "store"],
          ["update", 0, 3, "헤더 갱신", "조건 통과 뒤", "accent"],
        ],
        [["head", "root"], ["root", "update"], ["who", "update"]],
      ),
      takeaway: "**헤더 갱신**은 출처·서명·참여 조건을 함께 본다",
      narration: "light client는 신뢰한 root에서 위원회를 확인한 뒤 참여한 위원의 서명을 검사하고, 조건을 통과해야 헤더 갱신을 한다.",
      mentions: ["신뢰한 root", "참여한 위원", "헤더 갱신"],
    },
  ],
};
