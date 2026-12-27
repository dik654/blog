// 장면 1 sampling, 장면 2 stall-taxonomy, 장면 3 scoreboard-barrier, 장면 4 eligible-issue-slot, 장면 5 sm-utilization, 장면 6 reading-procedure, 장면 7 evidence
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

const zoom = { path: ["2권 GPU 실행", "대기 원인", "대기 표본"], origin: { x: 66, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp20-main", tag: "대기 표본", question: "읽기 대기가 60%면 메모리를 고칠까?",
  scenes: [
    {
      label: "관측", title: "읽기 대기가 60개다", subtitle: "무엇을 60%라고 부를까?",
      diagram: { ...draw([["보관할 값", "명령 주소"], ["표본 100개", "워프 상태"], ["읽기 대기", "60개"], ["관측 비율", "60%"]]), zoom },
      takeaway: "관측 비율과 시간은 다르다",
      narration: "일정한 간격으로 워프를 뽑아 표본 100개를 모은다. 관측 비율 60%로는 몇 클록을 기다렸는지 알 수 없다.",
      mentions: ["표본 100개", "관측 비율", "60%"],
    },
    {
      label: "분류", title: "한 줄에 20개씩 놓는다", subtitle: "발행 표본 한 개에 몇 개씩 모일까?",
      diagram: { ...draw([["보관할 값", "100개"], ["발행 5개", "다섯 줄"], ["한 줄", "20개"], ["결과 대기", "12개"]]), zoom },
      takeaway: "한 줄에 결과 대기가 12개다",
      narration: "발행 5개를 한 줄에 하나씩 놓고 같은 비율로 표본을 나눈다. 전역 메모리 등을 거친 결과 대기가 한 줄에 12개다.",
      mentions: ["발행 5개", "한 줄", "결과 대기", "12개"],
    },
    {
      label: "동기화", title: "늦은 워프에 100클록이 더 든다", subtitle: "한 워프만 늦으면 얼마나 기다릴까?",
      diagram: { ...draw([["보관할 값", "워프 8개"], ["먼저 도착", "7개"], ["늦은 워프", "100클록"], ["대기 합계", "700워프·클록"]]), zoom },
      takeaway: "대기 합계는 700워프·클록이다",
      narration: "먼저 도착한 워프 7개가 같은 블록의 한 워프를 기다린다. 일곱 워프의 대기 합계는 7에 100클록을 곱한 값이다.",
      mentions: ["먼저 도착", "7개", "100클록", "대기 합계", "700워프·클록"],
    },
    {
      label: "후보", title: "다음 클록에는 후보가 없다", subtitle: "후보가 평균 한 개면 충분할까?",
      diagram: { ...draw([["보관할 값", "두 클록"], ["첫 클록", "후보 2개"], ["다음 클록", "후보 0개"], ["발행률", "50%"]]), zoom },
      takeaway: "평균 한 개여도 발행률은 50%다",
      narration: "첫 클록에는 후보가 둘이지만 명령을 한 번만 낼 수 있다고 하자. 두 클록 중 한 번만 명령을 내므로 발행률은 50%다.",
      mentions: ["두 클록", "첫 클록", "발행률", "50%"],
    },
    {
      label: "이용률", title: "활동 중 80%에서 명령을 낸다", subtitle: "SM에 일감이 절반만 있다면?",
      diagram: { ...draw([["보관할 값", "전체 시간"], ["SM 활동", "50%"], ["활동 중", "80% 발행"], ["전체 기준", "40%"]]), zoom },
      takeaway: "전체 기준으로는 40%다",
      narration: "SM 활동 시간은 전체의 절반이다. 두 비율을 곱하면 전체 기준으로 40%에서 명령을 냈다.",
      mentions: ["SM 활동", "전체 기준", "40%"],
    },
    {
      label: "재측정", title: "명령 하나만 바꿔 본다", subtitle: "읽기를 바꿀지는 언제 정할까?",
      diagram: { ...draw([["보관할 값", "발행 기회"], ["95% 발행", "거의 채움"], ["명령 하나", "변경"], ["실행 시간", "다시 측정"]]), zoom },
      takeaway: "실행 시간으로 효과를 확인한다",
      narration: "95% 발행이면 읽기를 바꾸기 전에 실행 파이프 처리량부터 살핀다. 프로파일러를 끄고 실행 시간이 줄었는지 확인한다.",
      mentions: ["95% 발행", "실행 시간"],
    },
    {
      label: "근거", title: "주소별 집계에는 시각이 없다", subtitle: "어디까지가 문서의 설명일까?",
      diagram: { ...draw([["보관할 값", "측정 조건"], ["장치별 간격", "32클록 예"], ["주소별 집계", "시각 없음"], ["예제 가정", "후보 0.8개"]]), zoom },
      takeaway: "예제 가정과 실측값을 구분한다",
      narration: "장치별 간격으로 문서는 32클록과 2,048클록을 예로 든다. 평균 후보 0.8개는 계산을 위한 예제 가정이다.",
      mentions: ["장치별 간격", "예제 가정", "후보 0.8개"],
    },
  ],
};
