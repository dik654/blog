// 장면 1 problem, 장면 2 global-scheduling, 장면 3 task-loop, 장면 4 resource-sharing, 장면 5 code-footprint, 장면 6 graph-vs-megakernel, 장면 7 evidence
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

const zoom = { path: ["2권 GPU 실행", "커널의 수명", "호출 비용"], origin: { x: 222, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp30-main", tag: "호출 비용", question: "커널을 백 번 부르는 대신 한 번에 합치면 얼마나 아낄까?",
  scenes: [
    {
      label: "호출", title: "호출 시간만 약 210µs다", subtitle: "토큰 하나에 몇 번 부를까?",
      diagram: { ...draw([["커널 구성", "순전파 1회"], ["약 100회", "한 번 2.1µs"], ["호출 시간", "약 210µs"], ["전체 1ms", "약 21%"]]), zoom },
      takeaway: "전체 1ms라면 약 21%다",
      narration: "Llama-1B의 순전파에서 약 100회를 호출한다고 하자. 한 번에 2.1µs씩 잡으면 전체 1ms의 약 21%가 호출에 든다는 추정이다.",
      mentions: ["약 100회", "전체 1ms", "약 21%"],
    },
    {
      label: "배정", title: "배정할 SM 네 개를 떼어 둔다", subtitle: "작업을 어떻게 나눠 맡길까?",
      diagram: { ...draw([["대기열", "연산 293개"], ["작업 분할", "13,867개"], ["배정할 SM", "4개"], ["실행할 SM", "128개"]]), zoom },
      takeaway: "실행할 SM마다 대기열을 둔다",
      narration: "MPK는 Qwen3-8B의 연산 293개를 작업 13,867개로 나눈다. 나머지 128개는 각자 대기열을 비운다. 앞 연산이 끝나 가면 다음 일로 빈자리를 채운다.",
      mentions: ["대기열", "연산 293개", "13,867개", "실행할 SM", "128개"],
    },
    {
      label: "신호", title: "완료 횟수 하나를 기다린다", subtitle: "결과가 다 나올 때까지 기다릴까?",
      diagram: { ...draw([["대기열", "B4를 꺼냄"], ["SM2", "20µs"], ["완료 횟수", "0에서 1로"], ["B4 시작", "24µs"]]), zoom },
      takeaway: "24µs에 B4 시작",
      narration: "20µs에 SM2가 B4를 꺼내지만 필요한 A4가 덜 끝났다. A4가 끝나는 24µs까지 4µs가 든다. 다른 SM은 준비된 일을 한다.",
      mentions: ["SM2", "20µs", "B4 시작", "24µs"],
    },
    {
      label: "자원", title: "곱셈 합치기로 128개씩 잡는다", subtitle: "가벼운 작업에 몇 워프가 남을까?",
      diagram: { ...draw([["커널 구성", "정규화"], ["40개씩", "최대 51워프"], ["곱셈 합치기", "128개씩"], ["워프 상한", "16개"]]), zoom },
      takeaway: "워프 상한이 16개로 준다",
      narration: "정규화만 할 때는 레지스터를 40개씩 잡아 최대 51워프가 들어간다. 128개씩 잡으면 워프 상한이 16개가 돼 대기를 가리기 어려울 수 있다.",
      mentions: ["정규화", "40개씩", "최대 51워프", "128개씩", "워프 상한", "16개"],
    },
    {
      label: "코드", title: "코드 전체가 2만 개로 늘어난다", subtitle: "반복을 풀면 캐시에 다 들어갈까?",
      diagram: { ...draw([["커널 구성", "연산 10개"], ["반복문", "2,000개"], ["코드 전체", "2만 개"], ["L1 한도", "8,192개"]]), zoom },
      takeaway: "L1 한도도 넘는다",
      narration: "반복문 하나를 풀어 명령어가 2,000개가 되면 볼타 L0의 약 768개를 넘는다. 열 개를 합치면 L1 한도인 8,192개도 넘는다. 작업을 자주 바꾸면 다시 읽는 명령어가 늘 수 있다.",
      mentions: ["반복문", "2,000개", "L1 한도", "8,192개"],
    },
    {
      label: "분리", title: "추가 비용과 절약량을 비교한다", subtitle: "정규화 앞에 경계를 남기면?",
      diagram: { ...draw([["커널 구성", "한 커널"], ["정규화 분리", "경계 한 곳"], ["추가 비용", "호출과 대기"], ["다시 51개", "워프 상한"]]), zoom },
      takeaway: "워프 상한은 다시 51개다",
      narration: "정규화 분리로 커널 호출 한 번과 마지막 블록 대기가 더 든다. 정규화에서는 워프 상한이 다시 51개다. 합쳤을 때보다 시간도 줄어드는지 잰다.",
      mentions: ["정규화 분리", "다시 51개", "워프 상한"],
    },
    {
      label: "근거", title: "같은 장치에서 MPK는 12.5ms다", subtitle: "지연 시간은 어느 장치에서 쟀을까?",
      diagram: { ...draw([["커널 구성", "조건 대조"], ["A100", "14.5ms"], ["같은 장치", "12.5ms"], ["차이", "2ms"]]), zoom },
      takeaway: "저자들이 보고한 차이는 2ms다",
      narration: "MPK 논문에서 A100의 Qwen3-8B 비교 기준은 토큰당 14.5ms다. 두 시간의 차이는 2ms다. H100의 배정 예나 볼타의 캐시 용량에서 계산한 값으로 볼 수 없다.",
      mentions: ["A100", "14.5ms", "차이", "2ms"],
    },
  ],
};
