// 장면 1 overview, 장면 2 black-box, 장면 3 table, 장면 4 product, 장면 5 bell, 장면 6 measure, 장면 7 nosignal, 장면 8 clone, 장면 9 teleport, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Step = readonly [label: string, role: string];
const path = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(steps: readonly Step[]): ShortDiagram {
  const nodes: ShortNode[] = steps.map(([label, role], i) => ({
    id: "s" + i, label, role, x: C[path[i][0]], y: R[path[i][1]],
    tone: i === 0 ? "accent" : i === steps.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["1권 회로", "1장 측정"], origin: { x: 66, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "q03",
  tag: "얽힘",
  question: "같은 값이 나오면 복사일까?",
  scenes: [
    {
      label: "중계",
      title: "큐비트를 읽고 다시 보내 본다",
      subtitle: "중계기에서 0과 1 중 하나를 읽는다",
      diagram: trace([["회로 비교", "두 가지 중계"], ["고전 비트", "0을 읽고 0 전송"], ["큐비트", "0과 1의 중첩"], ["측정 직후", "0 또는 1"]]),
      takeaway: "중첩을 읽으면 **측정 직후**에 한 값만 남는다",
      narration: "두 가지 중계 방식을 놓고 회로 비교를 해 보자. 고전 비트는 0을 읽고 그대로 보낼 수 있다. 큐비트가 중첩에 있었다면 측정 직후에는 0과 1 중 하나만 남는다.",
      mentions: ["회로 비교", "고전 비트", "큐비트", "측정 직후"],
    },
    {
      label: "두 비트",
      title: "두 큐비트를 한꺼번에 잰다",
      subtitle: "각 결과마다 진폭이 하나씩 있다",
      diagram: trace([["두 큐비트", "네 결과"], ["첫째가 0", "00과 01"], ["첫째가 1", "10과 11"], ["한 번 측정", "한 쌍만 읽음"]]),
      takeaway: "**한 번 측정**하면 네 칸 중 한 칸에 해당하는 두 비트를 얻는다",
      narration: "두 큐비트에서 첫째가 0이면 00과 01, 첫째가 1이면 10과 11이 가능하다. 한 번 측정할 때는 네 결과 중 한 쌍만 읽는다.",
      mentions: ["두 큐비트", "첫째가 0", "첫째가 1", "한 번 측정"],
    },
    {
      label: "네 칸",
      title: "둘째를 0에 고정한 표를 채운다",
      subtitle: "0.71은 1÷√2를 반올림한 값",
      diagram: trace([["첫째", "0.71과 0.71"], ["둘째", "1과 0"], ["첫 행", "0.71과 0"], ["둘째 행", "0.71과 0"]]),
      takeaway: "**둘째**를 0에 두면 00과 10에만 진폭이 남는다",
      narration: "첫째와 둘째의 진폭을 곱해서 표를 채운다. 첫 행은 00과 01, 둘째 행은 10과 11이다. 두 행 모두 0.71과 0이 들어간다.",
      mentions: ["첫째", "둘째", "첫 행", "둘째 행"],
    },
    {
      label: "곱 비교",
      title: "10의 진폭을 11로 옮겨 본다",
      subtitle: "네 칸을 순서대로 a, b, c, d라 부른다",
      diagram: trace([["처음 표", "ad − bc = 0"], ["10에서 11", "진폭 이동"], ["새 대각선", "ad = ½"], ["차이", "½ − 0 = ½"], ["얽힘", "곱으로 못 씀"]]),
      takeaway: "두 대각선의 곱이 다르면 **얽힘**을 알 수 있다",
      narration: "처음 표에서 두 곱은 모두 0이다. 10에서 11로 진폭을 옮기면 새 대각선의 곱은 ½이다. 차이가 0과 달라서 이 상태에 얽힘이 생긴다.",
      mentions: ["처음 표", "10에서 11", "새 대각선", "차이", "얽힘"],
    },
    {
      label: "벨 쌍",
      title: "00에서 시작해 두 연산을 건다",
      subtitle: "표의 변화를 회로로 옮긴다",
      diagram: trace([["시작", "00"], ["H", "00과 10"], ["CNOT", "00과 11"], ["벨 쌍", "같은 값만 나옴"]]),
      takeaway: "**CNOT**이 10을 11로 옮겨 벨 쌍을 만든다",
      narration: "00에서 시작한다. 앞쪽에 H를 걸면 00과 10에 진폭이 남는다. CNOT을 걸어 10의 진폭을 11로 옮기면 벨 쌍이 된다.",
      mentions: ["시작", "H", "CNOT", "벨 쌍"],
    },
    {
      label: "방향",
      title: "양쪽에 H를 한 번씩 더 건다",
      subtitle: "두 값이 같은 횟수를 센다",
      diagram: trace([["벨 쌍", "00 또는 11"], ["양쪽에 H", "같은 벨 쌍"], ["일치 확률", "100%"], ["봉투 모형", "독립 선택 시 50%"]]),
      takeaway: "**양쪽에 H**를 걸어도 이 쌍에서는 두 값이 항상 같다",
      narration: "벨 쌍을 준비한 뒤 양쪽에 H를 걸어도 같은 상태로 돌아와 일치 확률은 100%다. 방향을 바꾸면 각자 독립적으로 고른다는 봉투 모형에서는 50%다.",
      mentions: ["벨 쌍", "양쪽에 H", "일치 확률", "봉투 모형"],
    },
    {
      label: "한쪽 기록",
      title: "밥이 혼자 1,000번 잰다",
      subtitle: "벨 쌍을 매번 새로 준비한다",
      diagram: trace([["앨리스", "방향을 고름"], ["밥", "0과 1 방향"], ["0의 확률", "언제나 ½"], ["1,000번", "0이 500번 안팎"]]),
      takeaway: "**밥**의 기록에 앨리스가 고른 방향은 드러나지 않는다",
      narration: "앨리스가 측정 방향을 바꿔도 밥이 보는 0의 확률은 ½이다. 1,000번 반복하면 0은 500번 안팎이다. 두 사람이 기록을 맞춰 봐야 상관을 알 수 있다.",
      mentions: ["앨리스", "밥", "0의 확률", "1,000번"],
    },
    {
      label: "복사",
      title: "두 벌을 기대하고 CNOT을 건다",
      subtitle: "입력 진폭은 0.71과 0.71",
      diagram: trace([["두 복사본", "네 칸이 모두 ½"], ["실제 출력", "00과 11만"], ["겹침", "약 0.71"], ["제곱", "일치 확률 ½"]]),
      takeaway: "**실제 출력**에서 두 값이 같아도 원래 상태를 복사한 것은 아니다",
      narration: "두 복사본을 따로 놓으면 네 칸이 모두 ½이다. 실제 출력과 비교하면 겹침은 약 0.71이고 반올림 전에 제곱하면 ½이다.",
      mentions: ["두 복사본", "실제 출력", "겹침", "제곱"],
    },
    {
      label: "상태 이동",
      title: "측정 결과 11을 받아 상태를 복원한다",
      subtitle: "벨 쌍을 미리 나눠 갖는다",
      diagram: trace([["원래 진폭", "0.6과 0.8"], ["공동 측정", "11 전송"], ["받는 쪽", "−0.8과 0.6"], ["X 적용", "0.6과 −0.8"], ["Z 적용", "0.6과 0.8"]]),
      takeaway: "**공동 측정**에서 11이 나오면 X와 Z를 차례로 건다",
      narration: "원래 진폭이 0.6과 0.8인 상태를 옮긴다. 공동 측정 결과 11을 받고 나면 받는 쪽은 두 진폭을 바꾼다. X 적용 뒤 두 번째 진폭이 −0.8이 된다. Z 적용 뒤에는 0.8로 돌아온다.",
      mentions: ["원래 진폭", "공동 측정", "X 적용", "Z 적용"],
    },
    {
      label: "확인",
      title: "기록을 합쳐 무엇을 알 수 있는지 본다",
      subtitle: "한쪽의 비율과 양쪽의 일치를 구별한다",
      diagram: trace([["밥 혼자", "0과 1이 반반"], ["기록 대조", "같은 방향"], ["두 값의 관계", "이 쌍은 항상 일치"]]),
      takeaway: "**두 값의 관계**를 알려면 측정 방향과 두 기록이 필요하다",
      narration: "이 쌍을 밥 혼자 재면 0과 1이 반반이다. 같은 방향을 택한 실험끼리 기록 대조를 해 보면 두 값의 관계가 보인다. 두 값이 항상 같다.",
      mentions: ["밥 혼자", "기록 대조", "두 값의 관계"],
    },
  ],
};
