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

const zoom = { path: ["2권 GPU 실행", "제출과 측정", "덧셈 제출"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp08-main", tag: "덧셈 제출", question: "64번 더할 때 768바이트는 어디를 거칠까?",
  scenes: [
    {
      label: "덧셈", title: "두 값을 한 번 더한다", subtitle: "한 칸을 채우려면 무엇이 필요할까?",
      diagram: { ...draw([["한 칸", "37번"], ["두 입력", "37번 값 두 개"], ["더하기", "한 번"], ["출력", "37번 칸"]]), zoom },
      takeaway: "출력 한 칸을 채운다",
      narration: "두 입력에서 37번 값을 하나씩 읽는다. 출력의 같은 자리에 합을 적는다. 입력을 보내고 결과를 받는 데도 시간이 든다.",
      mentions: ["한 칸", "37번", "두 입력", "출력"],
    },
    {
      label: "완료", title: "제출한 계산은 아직 진행 중일 수 있다", subtitle: "요청하자마자 답을 읽어도 될까?",
      diagram: { ...draw([["한 칸", "빈 결과 칸"], ["보내기", "배열 두 개"], ["제출", "64개 요청"], ["확인", "계산과 복사"]]), zoom },
      takeaway: "계산과 복사가 끝나야 읽는다",
      narration: "배열 두 개를 계산 장치로 보낸다. 계산과 복사가 모두 끝났는지 확인해야 주 프로그램이 답을 읽을 수 있다.",
      mentions: ["배열 두 개", "확인", "계산과 복사"],
    },
    {
      label: "전송량", title: "합을 쓰는 데 256바이트가 든다", subtitle: "64칸을 채우면 몇 바이트일까?",
      diagram: { ...draw([["한 칸", "4바이트"], ["읽기", "512바이트"], ["쓰기", "256바이트"], ["유효량", "768바이트"]]), zoom },
      takeaway: "덧셈 64번에 768바이트다",
      narration: "읽기는 4바이트짜리 원소 64개를 담은 배열 두 개에서 일어난다. 유효량은 한 칸에 12바이트씩 64칸에 768바이트다. 실제 장치 속도를 잰 값은 아니다.",
      mentions: ["한 칸", "4바이트", "읽기", "유효량", "768바이트"],
    },
    {
      label: "주소", title: "37번은 148바이트 떨어져 있다", subtitle: "37번 값은 어디에 있을까?",
      diagram: { ...draw([["한 칸", "번호 37"], ["간격", "4바이트"], ["37번", "148바이트"], ["38·39번", "152·156"]]), zoom },
      takeaway: "38·39번도 같은 간격으로 이어진다",
      narration: "0번에서 37칸을 가려면 원소 간격 4바이트에 37을 곱한다. 38·39번의 거리는 각각 152바이트와 156바이트다. 가까운 주소는 모아서 요청할 수 있다.",
      mentions: ["간격", "4바이트", "38·39번"],
    },
    {
      label: "재사용", title: "중간 복사에도 시간이 든다", subtitle: "중간에 한 번 더 복사할까?",
      diagram: { ...draw([["한 칸", "한 번 읽기"], ["가까운 곳", "크기 제한"], ["중간 복사", "기다림 추가"], ["다시 읽기", "0회"]]), zoom },
      takeaway: "다시 읽기가 없으면 절약할 양도 없다",
      narration: "연산기에 가까운 곳은 작아서 다시 쓸 값을 골라 둔다. 이번 덧셈은 다시 읽기가 0회다. 한 번 더 옮기는 비용만 생길 수 있다.",
      mentions: ["가까운 곳", "다시 읽기", "0회"],
    },
    {
      label: "묶음", title: "워프 두 개로 나눠 실행한다", subtitle: "64개를 어떻게 나눌까?",
      diagram: { ...draw([["한 칸", "스레드 하나"], ["블록 하나", "64개 포함"], ["워프", "32개씩 둘"], ["레인", "0번부터 31번"]]), zoom },
      takeaway: "레인은 워프 안의 번호다",
      narration: "이 예에서는 블록 하나로 그리드를 이룬다. 레인 번호는 워프마다 0부터 31까지다. 스레드가 특정 연산기에 고정되지는 않는다.",
      mentions: ["블록 하나", "워프", "레인"],
    },
    {
      label: "요청", title: "5번 레인이 37번을 맡는다", subtitle: "37번은 몇 번째 워프에 있을까?",
      diagram: { ...draw([["한 칸", "37번"], ["두 번째 워프", "32"], ["5번 레인", "32 + 5"], ["저장", "C의 148 B"]]), zoom },
      takeaway: "저장 위치도 시작점에서 148바이트다",
      narration: "두 번째 워프의 첫 스레드 번호는 32다. 합을 C의 시작점에서 148바이트 떨어진 칸에 저장한다. 세 배열의 24개 섹터는 정렬된 주소를 기준으로 센 값이다.",
      mentions: ["두 번째 워프", "32", "저장"],
    },
    {
      label: "원본", title: "51행에서 범위를 확인한다", subtitle: "공식 코드에 64를 넣으면?",
      diagram: { ...draw([["한 칸", "스레드 37"], ["49행", "64 × 0 + 37"], ["51행", "37 < 64"], ["52행", "C[37]"]]), zoom },
      takeaway: "52행에서 C[37]을 채운다",
      narration: "49행에 블록 크기 64와 번호 0, 스레드 번호 37을 넣는다. 52행에서 두 값을 더해 C[37]에 쓴다. 원본은 50,000개를 블록당 256개씩 처리한다.",
      mentions: ["49행", "52행", "C[37]"],
    },
    {
      label: "세대", title: "행렬 명령에는 네 워프가 협력한다", subtitle: "GPU가 바뀌면 덧셈도 달라질까?",
      diagram: { ...draw([["한 칸", "덧셈 한 번"], ["실행 단위", "워프 두 개"], ["행렬 명령", "WGMMA"], ["지원 조건", "대상별 확인"]]), zoom },
      takeaway: "지원 조건을 명령별로 확인한다",
      narration: "NVIDIA에서 스레드 64개의 실행 단위는 32개씩 두 워프다. Blackwell의 tcgen05도 지원 조건이 있다. 독립적인 덧셈이 자동으로 행렬 연산이 되지는 않는다.",
      mentions: ["실행 단위", "지원 조건"],
    },
    {
      label: "측정", title: "복사·대기가 더 길 수 있다", subtitle: "커널 시간만 보면 누가 빠를까?",
      diagram: { ...draw([["한 칸", "64개 중 하나"], ["커널만", "0.1 ms"], ["복사·대기", "0.6 ms"], ["전체", "0.7 ms"]]), zoom },
      takeaway: "전체 시간은 CPU의 0.5 ms보다 길다",
      narration: "커널만 재면 입력과 결과를 옮기는 시간이 빠진다. 구간이 겹치지 않으면 전체 시간은 0.7 ms다. 겹치면 시작부터 실제 완료까지 잰다.",
      mentions: ["커널만", "전체", "0.7 ms"],
    },
  ],
};
