// 장면 1 warp-specialization, 장면 2 async-copy, 장면 3 warpgroup-wgmma, 장면 4 stage-pipeline, 장면 5 mbarrier-handshake, 장면 6 software-pipelining, 장면 7 evidence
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

const zoom = { path: ["2권 GPU 실행", "행렬곱 분담", "복사와 계산"], origin: { x: 66, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp25-main", tag: "복사와 계산", question: "입력을 기다리는 동안 어떻게 계산을 이어 갈까?",
  scenes: [
    {
      label: "역할", title: "복사 뒤 계산하면 시간이 더 든다", subtitle: "한 벌에 걸리는 시간은?",
      diagram: { ...draw([["행과 열", "입력 한 벌"], ["복사", "1.2µs"], ["계산", "0.3µs"], ["차례로 처리", "1.5µs"]]), zoom },
      takeaway: "차례로 처리하면 한 벌에 1.5µs다",
      narration: "입력을 복사하는 데 1.2µs가 걸린다고 하자. 도착한 뒤 0.3µs 동안 계산하면 한 벌에 1.5µs다.",
      mentions: ["복사", "1.2µs", "계산", "0.3µs", "차례로 처리", "1.5µs"],
    },
    {
      label: "전송", title: "두 입력을 한 번씩 가져온다", subtitle: "32KiB를 몇 번에 옮길까?",
      diagram: { ...draw([["행과 열", "128 × 64"], ["A 조각", "16KiB"], ["두 입력", "A와 B"], ["TMA", "두 번에 32KiB"]]), zoom },
      takeaway: "TMA 두 번에 한 칸이 찬다",
      narration: "A 조각은 BF16 값 8,192개로 16KiB다. 같은 크기의 B도 받아 TMA 두 번으로 32KiB를 채운다.",
      mentions: ["A 조각", "16KiB", "TMA"],
    },
    {
      label: "누산", title: "한 그룹이 8,192개를 맡는다", subtitle: "한 스레드의 몫은 몇 개일까?",
      diagram: { ...draw([["행과 열", "128 × 128"], ["절반씩", "64행 128열"], ["한 그룹", "8192개"], ["스레드", "각자 64개"]]), zoom },
      takeaway: "스레드마다 64개를 담는다",
      narration: "두 그룹이 출력을 절반씩 맡으면 한 그룹에 64행 128열이 돌아간다. 스레드 128개가 8,192개를 나누면 각자 64개다.",
      mentions: ["절반씩", "64행 128열", "한 그룹", "스레드", "각자 64개"],
    },
    {
      label: "버퍼", title: "읽는 칸 하나를 더 센다", subtitle: "미리 받을 칸은 몇 개일까?",
      diagram: { ...draw([["행과 열", "칸당 32KiB"], ["전송 중", "1.2 ÷ 0.3"], ["읽는 칸", "한 칸 추가"], ["다섯 칸", "160KiB"]]), zoom },
      takeaway: "다섯 칸에 160KiB를 쓴다",
      narration: "0.3µs마다 요청하면 1.2µs 동안 네 벌이 전송 중이다. 읽는 칸을 더하면 다섯 칸이고 입력을 두는 데 160KiB가 필요하다.",
      mentions: ["전송 중", "읽는 칸", "다섯 칸", "160KiB"],
    },
    {
      label: "신호", title: "첫 조각이 오면 절반이 남는다", subtitle: "언제 읽기 시작할까?",
      diagram: { ...draw([["행과 열", "한 칸 도착 대기"], ["전송 예정", "32768B"], ["첫 조각", "16384B 남음"], ["둘째 조각", "0B 남음"]]), zoom },
      takeaway: "둘째 조각까지 오면 차례가 바뀐다",
      narration: "대표가 도착을 알리고 전송 예정량 32,768바이트를 적는다. 둘째 조각까지 오면 남은 양이 0이 돼 차례가 바뀐다.",
      mentions: ["전송 예정", "둘째 조각"],
    },
    {
      label: "겹치기", title: "첫 도착 뒤부터 이어서 계산한다", subtitle: "64벌을 처리하면 얼마나 걸릴까?",
      diagram: { ...draw([["행과 열", "64벌 연속"], ["직렬", "96µs"], ["첫 도착", "1.2µs 대기"], ["제때 공급", "20.4µs"]]), zoom },
      takeaway: "제때 공급하면 20.4µs가 든다",
      narration: "직렬로 64벌을 처리하면 96µs다. 처음 1.2µs 뒤부터 0.3µs마다 한 벌씩 제때 공급하면 20.4µs가 든다.",
      mentions: ["직렬", "96µs", "제때 공급", "20.4µs"],
    },
    {
      label: "근거", title: "사양 추정으로는 다섯 벌이다", subtitle: "칸 수가 달라지는 이유는?",
      diagram: { ...draw([["행과 열", "같은 1.2µs"], ["예제 가정", "0.3µs씩"], ["사양 추정", "약 0.28µs씩"], ["한 칸 더", "5칸 또는 6칸"]]), zoom },
      takeaway: "한 칸 더 세면 5칸 또는 6칸이다",
      narration: "예제 가정에서는 1.2를 0.3으로 나눠 옮기는 중인 네 벌을 센다. 현재 읽는 자리를 한 칸 더 세면 각각 5칸 또는 6칸이다. 두 시간 모두 실측값은 아니다.",
      mentions: ["예제 가정", "한 칸 더", "5칸 또는 6칸"],
    },
  ],
};
