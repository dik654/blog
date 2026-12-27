// 장면 1 overview, 장면 2 cid, 장면 3 merkle-dag, 장면 4 resolution
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

// 왼쪽 위에서 시작해 줄마다 방향을 바꾼다. 마지막 칸에는 이번에 확인한 결과를 둔다.
function trace(...cells: Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["1권 발견과 연결", "소식과 내용", "내용 주소"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pn-content",
  tag: "내용 주소",
  question: "hello를 어떻게 찾을까?",
  scenes: [
    {
      label: "대조",
      title: "같은 요청에 느낌표가 붙어 왔다",
      subtitle: "원문은 줄바꿈 없는 다섯 바이트",
      diagram: trace(
        ["파일 한 조각", "원문 hello"], ["내용 주소", "기댓값 저장"],
        ["제공자 A", "hello"], ["주소와 일치", "수락"],
        ["제공자 B", "hello!"], ["주소와 다름", "거부"]),
      takeaway: "요청한 내용은 **hello**이고 느낌표는 없었다",
      narration: "원문 hello의 내용 주소로 두 응답을 확인한다. 제공자 A가 보낸 hello는 일치한다. 제공자 B가 보낸 hello!는 한 바이트가 더 있어 거부한다.",
      mentions: ["hello", "제공자 A", "제공자 B", "hello!"],
    },
    {
      label: "주소",
      title: "주소 앞의 네 바이트를 읽는다",
      subtitle: "raw 형식의 hello에 붙인 CIDv1",
      diagram: trace(
        ["파일 한 조각", "원문 hello"], ["b", "base32 해제"],
        ["01", "버전 1"], ["55", "raw"],
        ["12", "sha2-256"], ["20", "32바이트"],
        ["해시값", "2cf2…9824"], ["이진 CID", "총 36바이트"]),
      takeaway: "표지 4바이트에 해시값 **32바이트**가 이어진다",
      narration: "b를 보고 base32로 쓴 문자열을 푼다. 01과 55는 버전과 코덱이다. 12와 20은 알고리즘과 길이다. 해시값까지 36바이트다.",
      mentions: ["base32", "01", "55", "12", "20", "해시값"],
    },
    {
      label: "수정",
      title: "lib.rs 한 바이트를 고친다",
      subtitle: "readme와 src를 가리키는 프로젝트 루트",
      diagram: trace(
        ["파일 한 조각", "원문 hello"], ["readme", "그대로 사용"],
        ["다른 파일", "lib.rs 수정"], ["C_lib2", "새 파일 주소"],
        ["C_src2", "링크 교체"], ["C_root2", "새 루트 주소"]),
      takeaway: "루트가 바뀌어도 **readme**는 두 버전이 공유한다",
      narration: "hello를 담은 readme는 그대로 둔다. lib.rs를 고쳐 C_lib2를 얻으면 이 주소를 넣은 폴더에는 C_src2가 붙는다. 루트 주소도 C_root2가 된다.",
      mentions: ["readme", "C_lib2", "C_src2", "C_root2"],
    },
    {
      label: "이름",
      title: "같은 이름으로 새 루트를 찾는다",
      subtitle: "서명과 유효 기간을 통과한 두 후보",
      diagram: trace(
        ["파일 한 조각", "원문 hello"], ["IPNS", "이름 조회"],
        ["seq 7", "C_root1"], ["seq 8", "C_root2"],
        ["높은 순번", "8 선택"], ["최신 루트", "C_root2"],
        ["블록 수신", "CID 대조"], ["readme", "hello 확인"]),
      takeaway: "이름으로 찾은 경로에서도 블록마다 **CID**를 대조한다",
      narration: "IPNS로 찾은 seq 7과 seq 8이 둘 다 유효하다. 순번이 높은 쪽이 가리키는 C_root2를 고른다. 블록을 받아 CID를 대조하면 readme에서 hello를 확인할 수 있다.",
      mentions: ["IPNS", "seq 7", "seq 8", "C_root2", "readme"],
    },
  ],
};
