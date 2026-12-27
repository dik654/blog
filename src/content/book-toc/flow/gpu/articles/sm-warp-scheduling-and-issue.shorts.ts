// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 trace, 장면 8 sm-structure, 장면 9 issue-scoreboard, 장면 10 profiler-states, 장면 11 latency-hiding, 장면 12 memory-and-bubbles, 장면 13 divergence, 장면 14 thread-scheduling, 장면 15 evidence, 장면 16 limits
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

const zoom = { path: ["2권 GPU 실행", "명령과 메모리", "명령 발행"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp14-main", tag: "명령 발행", question: "활성 워프가 넷인데 왜 쉬고 있을까?",
  scenes: [
    {
      label: "빈자리", title: "다섯째에는 A가 다시 낸다", subtitle: "네 묶음 중 누가 준비됐을까?",
      diagram: { ...draw([["실행 중", "네 묶음"], ["첫 네 번", "A B C D"], ["다섯째", "A 재선택"], ["여섯째", "모두 대기"]]), zoom },
      takeaway: "여섯째에는 네 묶음이 모두 기다린다",
      narration: "첫 네 번은 A부터 D까지 한 번씩 명령을 낸다. 여섯째에는 가장 빠른 결과도 아직 한 눈금 뒤에 온다.",
      mentions: ["네 묶음", "첫 네 번", "여섯째"],
    },
    {
      label: "선택", title: "필요한 값이 왔는지 살핀다", subtitle: "어떤 묶음을 고를까?",
      diagram: { ...draw([["실행 중", "여러 묶음"], ["각 묶음", "다음 명령"], ["필요한 값", "도착 여부"], ["처리 장치", "받을 여유"]]), zoom },
      takeaway: "처리 장치도 여유가 있어야 한다",
      narration: "각 묶음에 다음 명령이 있는지 본다. 처리 장치도 준비됐다면 명령 하나를 낸다. 아무도 준비되지 않으면 쉰다.",
      mentions: ["각 묶음", "다음 명령", "처리 장치"],
    },
    {
      label: "지연", title: "A 결과는 5에 온다", subtitle: "A와 B의 첫 결과는 언제 올까?",
      diagram: { ...draw([["실행 중", "첫 명령"], ["A 발행", "눈금 1"], ["A 결과", "1 + 4 = 5"], ["B 읽기", "눈금 2"], ["B 결과", "2 + 8 = 10"]]), zoom },
      takeaway: "B 결과는 10에 온다",
      narration: "눈금 1에 A가 첫 계산을 시작한다. B 결과는 눈금 2에서 여덟 눈금 뒤인 10에 온다.",
      mentions: ["눈금 1", "눈금 2", "B 결과"],
    },
    {
      label: "변경", title: "변경 후에는 4눈금을 기다린다", subtitle: "B가 네 눈금만 기다린다면?",
      diagram: { ...draw([["실행 중", "네 묶음"], ["처음 대기", "8눈금"], ["변경 후", "4눈금"], ["B 준비", "2 + 4 = 6"]]), zoom },
      takeaway: "B 준비 시점이 6으로 당겨진다",
      narration: "처음 대기가 8눈금이면 B가 10에야 준비된다. B 준비 시점이 6이 되면 같은 네 묶음으로 빈자리를 채운다.",
      mentions: ["네 묶음", "처음 대기", "8눈금", "B 준비"],
    },
    {
      label: "조건", title: "입력값이 모두 도착해야 한다", subtitle: "값이 오면 바로 시작할 수 있을까?",
      diagram: { ...draw([["실행 중", "다음 명령"], ["명령 해석", "완료"], ["입력값", "모두 도착"], ["처리 경로", "사용 가능"]]), zoom },
      takeaway: "처리 경로에도 여유가 있어야 한다",
      narration: "명령 해석이 끝나야 다음에 할 일을 안다. 처리 경로에 여유가 있어야 세 조건이 맞는다.",
      mentions: ["명령 해석", "처리 경로"],
    },
    {
      label: "세 상태", title: "발행 후보는 A 하나다", subtitle: "활성 워프 네 개가 모두 후보일까?",
      diagram: { ...draw([["실행 중", "클록 5"], ["활성 워프", "4개"], ["발행 후보", "A 하나"], ["선택한 워프", "A"]]), zoom },
      takeaway: "선택한 워프가 명령을 낸다",
      narration: "클록 5에 활성 워프는 A, B, C, D 네 개다. 선택한 워프 A가 두 번째 명령을 낸다.",
      mentions: ["클록 5", "활성 워프", "선택한 워프", "A"],
    },
    {
      label: "시간표", title: "C와 D 중 C가 먼저 준비된다", subtitle: "클록 6에 누가 먼저 준비될까?",
      diagram: { ...draw([["실행 중", "클록 6"], ["A와 B", "9와 10"], ["C와 D", "7과 8"], ["가장 이른 때", "클록 7"], ["발행 가능", "0개"]]), zoom },
      takeaway: "클록 6에 발행 가능한 워프는 0개다",
      narration: "A와 B는 각각 클록 9와 10에 준비된다. C의 결과도 7에 오므로 클록 6에는 발행 가능한 워프가 없다.",
      mentions: ["클록 6", "A와 B", "9와 10", "발행 가능", "0개"],
    },
    {
      label: "상한", title: "SM 하나에 스케줄러가 네 개다", subtitle: "SM 132개가 몇 명령을 낼까?",
      diagram: { ...draw([["실행 중", "H100 SXM5"], ["스케줄러당", "클록당 1개"], ["SM 하나", "최대 4개"], ["전체 상한", "132 × 4"]]), zoom },
      takeaway: "전체 상한은 클록당 528개다",
      narration: "스케줄러당 클록마다 명령 하나를 낸다고 하자. 모든 구역이 발행하면 전체 상한은 클록당 워프 명령 528개다.",
      mentions: ["스케줄러당", "전체 상한"],
    },
    {
      label: "후보", title: "클록 5에는 A를 고른다", subtitle: "클록 5와 6의 차이는 무엇일까?",
      diagram: { ...draw([["실행 중", "워프 4개"], ["A의 입력", "5에 도착"], ["클록 5", "후보 1개"], ["클록 6", "후보 0개"]]), zoom },
      takeaway: "클록 6에는 보낼 명령이 없다",
      narration: "A의 입력이 5에 온다. 다른 조건도 갖췄다고 하자. 클록 6에는 네 워프가 모두 값을 기다린다.",
      mentions: ["A의 입력", "클록 6"],
    },
    {
      label: "대기 이유", title: "클록 2에는 B가 읽기를 낸다", subtitle: "준비됐는데도 왜 발행이 안 될까?",
      diagram: { ...draw([["실행 중", "B의 상태"], ["첫 클록", "A 선택"], ["클록 2", "B 발행"], ["클록 6", "값을 기다림"]]), zoom },
      takeaway: "클록 6에는 다음 값이 필요하다",
      narration: "첫 클록에 B는 준비됐으나 A가 선택된다. 클록 6에 B는 다음 입력이 없어 막힌다. 처음처럼 선택에서 밀린 경우와 구분한다.",
      mentions: ["첫 클록", "클록 6"],
    },
    {
      label: "독립성", title: "한 개씩 맡으면 네 워프가 필요하다", subtitle: "지연 4클록을 어떻게 가릴까?",
      diagram: { ...draw([["실행 중", "클록당 1개"], ["필요한 일", "4 × 1 = 4"], ["한 개씩", "워프 4개"], ["두 개씩", "워프 2개"]]), zoom },
      takeaway: "두 개씩 맡으면 하한은 두 워프다",
      narration: "지연이 4클록이면 평균적으로 필요한 일은 네 개다. 두 개씩 맡아도 겹쳐 실행할 자원이 있어야 한다.",
      mentions: ["필요한 일", "두 개씩"],
    },
    {
      label: "읽기", title: "워프당 평균은 31.25개다", subtitle: "읽기 지연이 500클록이라면?",
      diagram: { ...draw([["실행 중", "클록당 1개"], ["총 요청", "500개"], ["워프당 평균", "500 ÷ 16"], ["같은 용량", "32칸씩"]]), zoom },
      takeaway: "같은 용량이면 32칸씩 필요하다",
      narration: "지연이 500클록이면 평균 500개가 진행 중이어야 한다. 16개 워프에 같은 용량을 정수로 배정한다면 32칸씩 있어야 한다.",
      mentions: ["500개", "같은 용량", "32칸씩"],
    },
    {
      label: "분기", title: "짧은 경로에서는 310개를 수행한다", subtitle: "예외 레인 하나에 얼마나 들까?",
      diagram: { ...draw([["실행 중", "32개 레인"], ["긴 경로", "1 × 30"], ["짧은 경로", "31 × 10"], ["유효 비율", "340/1,280"]]), zoom },
      takeaway: "유효 비율은 26.5625%다",
      narration: "긴 경로에서 레인 하나가 명령 30개를 실행한다. 분기와 합류를 빼면 40슬롯에서 유효 비율은 340 ÷ 1,280이다.",
      mentions: ["긴 경로", "유효 비율"],
    },
    {
      label: "동기화", title: "세 레인만 호출하면 하나가 빠진다", subtitle: "네 레인이 함께 기다리려면?",
      diagram: { ...draw([["실행 중", "네 자리 예"], ["참여 표시", "1 1 1 1"], ["세 레인", "한 레인 미도착"], ["네 레인", "같은 마스크"]]), zoom },
      takeaway: "네 레인이 같은 마스크로 호출한다",
      narration: "종료하지 않은 네 레인의 참여 표시를 모두 1로 둔다. 각자 자신의 비트를 포함한 같은 마스크로 대응하는 호출을 해야 한다.",
      mentions: ["참여 표시", "네 레인", "같은 마스크"],
    },
    {
      label: "근거", title: "최대 처리량에는 전제가 있다", subtitle: "4클록은 어디서 나온 값일까?",
      diagram: { ...draw([["실행 중", "지연 수치"], ["문서의 조건", "CC 7.x"], ["최대 처리량", "4 × 4 = 16"], ["설명용 지연", "8과 500"]]), zoom },
      takeaway: "8과 500은 모형에서 정한 값이다",
      narration: "CC 7.x의 일반적인 산술 명령 지연은 4클록이다. 읽기 지연 8과 500은 예로 둔 수치다. H100의 실측값으로 쓸 수 없다.",
      mentions: ["CC 7.x", "8과 500"],
    },
    {
      label: "검증", title: "B 지연 단축으로 빈자리를 채운다", subtitle: "빈자리를 채우면 빨라질까?",
      diagram: { ...draw([["실행 중", "첫 6클록"], ["변경 전", "5회 발행"], ["B 지연 단축", "8에서 4로"], ["변경 뒤", "6회 발행"], ["전체 시간", "동일 조건"]]), zoom },
      takeaway: "전체 시간을 같은 조건에서 잰다",
      narration: "변경 전에는 여섯 번 중 한 번 쉰다. 실제 성능은 같은 조건에서 전체 시간을 재서 판단한다.",
      mentions: ["변경 전", "전체 시간"],
    },
  ],
};
