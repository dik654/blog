// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const points = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;

function draw(cells: Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "slot" + i, x: C[points[i][0]], y: R[points[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "request" as const })),
  };
}

const zoom = { path: ["2권 GPU 실행", "일의 단위", "실행 묶음"], origin: { x: 66, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp13-main", tag: "실행 묶음", question: "37번 덧셈은 어느 레인이 맡을까?",
  scenes: [
    {
      label: "이식", title: "32개씩 묶으면 5번 자리에 있다", subtitle: "37번은 어느 묶음에 속할까?",
      diagram: { ...draw([["배열 길이", "64개"], ["작업 번호", "37번"], ["32개씩", "묶음 1의 5번"], ["64개씩", "묶음 0의 37번"]]), zoom },
      takeaway: "64개씩 묶으면 37번 자리에 있다",
      narration: "작업 번호는 0부터 센다. 두 배열에서 37번끼리 더한다. 64개씩 묶으면 첫 번째 묶음의 37번 자리에 놓인다. 답은 같다.",
      mentions: ["64개", "작업 번호", "37번", "64개씩"],
    },
    {
      label: "입출력", title: "덧셈 64번을 요청한다", subtitle: "장치에 무엇을 보낼까?",
      diagram: { ...draw([["배열 길이", "64개"], ["입력", "두 배열"], ["덧셈", "64번"], ["출력", "배열 한 개"]]), zoom },
      takeaway: "출력에 원소 64개가 담긴다",
      narration: "입력으로 길이가 64인 두 배열을 보낸다. 완료를 확인한 뒤 출력 배열을 가져온다.",
      mentions: ["64개", "입력", "두 배열", "출력"],
    },
    {
      label: "전송량", title: "두 입력을 합쳐 512바이트다", subtitle: "몇 바이트를 읽고 쓸까?",
      diagram: { ...draw([["배열 길이", "64개"], ["배열 하나", "256바이트"], ["두 입력", "512바이트"], ["쓰기", "256바이트"]]), zoom },
      takeaway: "쓰기까지 합치면 768바이트다",
      narration: "원소 하나가 4바이트이면 배열 하나는 64 × 4 = 256바이트다. 쓰기까지 더하면 유효 데이터는 768바이트다.",
      mentions: ["배열 하나", "256바이트", "쓰기"],
    },
    {
      label: "참여", title: "표식은 32비트다", subtitle: "어느 비트에 참여를 표시할까?",
      diagram: { ...draw([["배열 길이", "64개"], ["둘째 묶음", "32개씩"], ["표식", "0–31번"], ["한 묶음", "64개씩"]]), zoom },
      takeaway: "한 묶음에 32비트는 모자란다",
      narration: "32개씩 묶으면 37번은 둘째 묶음에서 5번 비트를 쓴다. 64개씩 묶으면 37번 비트가 필요하다. 32비트에는 그 자리가 없다.",
      mentions: ["64개", "둘째 묶음", "32개씩", "한 묶음", "64개씩"],
    },
    {
      label: "공유", title: "개별 값은 레인마다 다르다", subtitle: "37번의 입력도 함께 쓸까?",
      diagram: { ...draw([["배열 길이", "64개"], ["공통 명령", "더하기"], ["개별 값", "37번 입력"], ["재사용", "없음"]]), zoom },
      takeaway: "재사용할 입력이 없다",
      narration: "공통 명령은 묶음 안에서 함께 읽고 해석한다. 입력의 재사용이 없으므로 바로 읽고 쓰는 경로부터 측정한다.",
      mentions: ["공통 명령", "재사용"],
    },
    {
      label: "장치", title: "gfx9에서는 한 묶음이다", subtitle: "장치에서 어떤 값을 읽을까?",
      diagram: { ...draw([["배열 길이", "64개"], ["웨이브프런트", "명령 묶음"], ["gfx9", "64개"], ["gfx10 이상", "32개"]]), zoom },
      takeaway: "gfx10 이상에서는 두 묶음이다",
      narration: "CU가 실행할 명령 묶음의 폭을 장치에서 확인한다. ROCm 7.0의 HIP은 gfx9에서 폭이 64이고 gfx10 이상에서 32다.",
      mentions: ["명령 묶음", "gfx9", "gfx10 이상"],
    },
    {
      label: "주소", title: "위치는 시작점에서 148바이트다", subtitle: "37번의 값을 어디서 읽을까?",
      diagram: { ...draw([["배열 길이", "64개"], ["레인 37", "원소 37"], ["위치", "37 × 4"], ["VGPR", "레인별 값"]]), zoom },
      takeaway: "VGPR에 두 값이 놓인다",
      narration: "CDNA4의 레인 37이 두 배열에서 37번 원소를 읽는다. 레인별 값은 VGPR에 놓인다. 더한 뒤 결과를 쓴다.",
      mentions: ["레인 37", "VGPR", "레인별 값"],
    },
    {
      label: "좌표", title: "세로 좌표가 0인 첫 줄이다", subtitle: "두 좌표로 어떤 식을 쓸까?",
      diagram: { ...draw([["배열 길이", "64개"], ["가로", "x = 37"], ["세로", "y = 0"], ["원소 번호", "0 × 64 + 37"]]), zoom },
      takeaway: "원소 번호는 37이다",
      narration: "AMD 예제의 기준을 64 × 1로 바꾸고 가로 좌표를 37로 잡는다. 원소 번호가 37이므로 b와 c의 37번을 더해 a의 37번에 쓴다.",
      mentions: ["가로", "원소 번호"],
    },
    {
      label: "반환값", title: "함수 결과에 37번이 남는다", subtitle: "37번의 참여가 언제 사라질까?",
      diagram: { ...draw([["배열 길이", "64개"], ["레인 조건", "37번이 참"], ["함수 결과", "64비트"], ["받는 변수", "32비트"]]), zoom },
      takeaway: "받는 변수에서 37번 비트가 사라진다",
      narration: "37번이 참이면 HIP의 투표 함수가 반환한 값에서 해당 비트가 켜진다. 받는 변수가 32비트면 0번부터 31번까지만 남는다.",
      mentions: ["37번이 참", "받는 변수", "32비트"],
    },
    {
      label: "속도", title: "답 대조부터 한다", subtitle: "묶음이 적으면 더 빠를까?",
      diagram: { ...draw([["배열 길이", "64개"], ["묶음 수", "두 개와 한 개"], ["답 대조", "64개 결과"], ["실행 조건", "장치와 버전"], ["완료 시간", "같은 기준"]]), zoom },
      takeaway: "완료 시간을 재야 속도를 안다",
      narration: "묶음 수는 폭이 32면 두 개이고 64면 한 개다. 실행을 마친 시점을 같은 기준으로 정하고 전체 시간을 잰다.",
      mentions: ["묶음 수", "완료 시간", "같은 기준"],
    },
  ],
};
