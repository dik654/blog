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
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const INTRO: ShortExplainerSpec = {
  id: "q03-sintro",
  tag: "중계기",
  question: "중간에서 읽고 다시 보내면?",
  scenes: [
    {
      label: "비트",
      title: "0 하나를 받아 다시 보낸다",
      subtitle: "광섬유를 오래 지날수록 빛이 약해진다",
      diagram: trace([["보낸 값", "0"], ["중계기", "0을 읽음"], ["새 신호", "0을 실어 보냄"]]),
      takeaway: "**중계기**는 읽은 비트를 새 신호에 담는다",
      narration: "보낸 값이 0이라면 중계기는 0을 읽고 새 신호에 0을 실어 보낸다. 받은 비트를 그대로 복사할 수 있다.",
      mentions: ["보낸 값", "중계기", "새 신호"],
    },
    {
      label: "중첩",
      title: "두 진폭이 같은 큐비트를 보낸다",
      subtitle: "0과 1이 반반으로 나오는 상태",
      diagram: trace([["보낸 상태", "0과 1의 중첩"], ["중간 측정", "이번에는 0"], ["새 신호", "0만 보냄"]]),
      takeaway: "**중간 측정**으로 읽은 0을 다시 보내면 중첩이 사라진다",
      narration: "보낸 상태는 0과 1의 중첩이다. 중간 측정에서 0이 나왔다고 하자. 새 신호에 0만 담으면 받는 쪽은 원래 중첩을 얻을 수 없다.",
      mentions: ["보낸 상태", "중간 측정", "새 신호"],
    },
    {
      label: "비교",
      title: "기대했던 반반과 실제 결과를 비교한다",
      subtitle: "중계기가 0을 읽은 경우만 모은다",
      diagram: trace([["중계 기록", "0"], ["다시 보낸 값", "0"], ["받은 결과", "항상 0"], ["원래 확률", "0과 1이 반반"]]),
      takeaway: "**받은 결과**는 중계기가 읽은 값만 따른다",
      narration: "중계 기록이 0이면 다시 보낸 값도 0이다. 받은 결과는 항상 0이다. 처음에 기대한 원래 확률은 반반이었다. 읽지 않고 두 큐비트를 함께 다루면 어떻게 될까?",
      mentions: ["중계 기록", "다시 보낸 값", "받은 결과", "원래 확률"],
    },
  ],
};

export const COUNT: ShortExplainerSpec = {
  id: "q03-scount",
  tag: "진폭 개수",
  question: "진폭 네 개를 다 읽을까?",
  scenes: [
    {
      label: "하나",
      title: "큐비트 하나에 진폭 두 개를 적는다",
      subtitle: "0과 1로 표시한 두 칸",
      diagram: trace([["가능한 값", "0과 1"], ["진폭 수", "2개"], ["측정 결과", "1비트"]]),
      takeaway: "**측정 결과**는 0 또는 1이다",
      narration: "큐비트 하나에서 가능한 값은 0과 1이다. 진폭 수는 2개다. 한 번 재면 측정 결과는 1비트다.",
      mentions: ["가능한 값", "진폭 수", "측정 결과"],
    },
    {
      label: "둘",
      title: "각 값 뒤에 0이나 1을 붙인다",
      subtitle: "두 번째 큐비트를 더한다",
      diagram: trace([["0 뒤에", "00과 01"], ["1 뒤에", "10과 11"], ["진폭 수", "4개"], ["측정 결과", "2비트"]]),
      takeaway: "두 개가 되면 **진폭 수**는 네 개로 늘어난다",
      narration: "0 뒤에 한 자리를 붙이면 00과 01이 된다. 1 뒤에는 10과 11이 가능하다. 진폭 수는 4개지만 측정 결과는 그중 하나인 2비트다.",
      mentions: ["0 뒤에", "1 뒤에", "진폭 수", "측정 결과"],
    },
    {
      label: "셋",
      title: "네 칸에 한 자리를 더 붙인다",
      subtitle: "다시 두 배로 늘어난다",
      diagram: trace([["두 큐비트", "4칸"], ["한 개 추가", "4×2"], ["세 큐비트", "8칸"], ["측정 결과", "3비트"]]),
      takeaway: "**세 큐비트**의 진폭은 여덟 칸을 차지한다",
      narration: "두 큐비트의 표에 한 개 추가하면 네 칸마다 두 가지가 가능하다. 세 큐비트의 표는 여덟 칸이지만 측정 결과는 3비트다.",
      mentions: ["두 큐비트", "한 개 추가", "세 큐비트", "측정 결과"],
    },
  ],
};

export const TABLE: ShortExplainerSpec = {
  id: "q03-stable",
  tag: "곱 상태",
  question: "00과 10만 남는 이유는?",
  scenes: [
    {
      label: "첫째",
      title: "두 행에 같은 진폭을 놓는다",
      subtitle: "0.71은 1÷√2의 반올림",
      diagram: trace([["첫째", "0과 1이 반반"], ["0인 행", "진폭 0.71"], ["1인 행", "진폭 0.71"]]),
      takeaway: "**첫째**가 반반인 상태를 두 행에 나눠 적는다",
      narration: "첫째가 0인 행의 진폭을 0.71로 적는다. 1인 행도 같은 0.71이다. 두 값은 반올림해서 표시했다.",
      mentions: ["첫째", "0인 행", "1인 행"],
    },
    {
      label: "둘째",
      title: "둘째를 0으로 고정한다",
      subtitle: "첫째와 따로 준비한다",
      diagram: trace([["둘째", "항상 0"], ["0인 열", "진폭 1"], ["1인 열", "진폭 0"]]),
      takeaway: "**1인 열**은 어디에 곱해도 0이 된다",
      narration: "둘째는 항상 0이므로 0인 열에 진폭 1을 넣고 1인 열에는 진폭 0을 넣는다. 이제 각 행의 진폭을 두 값에 곱한다.",
      mentions: ["둘째", "0인 열", "1인 열"],
    },
    {
      label: "네 칸",
      title: "행과 열을 곱해 표를 채운다",
      subtitle: "행마다 0.71에 1과 0을 곱한다",
      diagram: trace([["00과 01", "0.71과 0"], ["10과 11", "0.71과 0"], ["남은 칸", "00과 10"]]),
      takeaway: "**남은 칸**에서는 뒷자리가 항상 0이다",
      narration: "00과 01에 들어갈 진폭은 0.71과 0이다. 10과 11에서도 같다. 진폭이 남은 칸은 00과 10뿐이므로 앞자리는 반반이고 뒷자리는 0이다.",
      mentions: ["00과 01", "10과 11", "남은 칸"],
    },
  ],
};

export const MATCH: ShortExplainerSpec = {
  id: "q03-smatch",
  tag: "방향 바꾸기",
  question: "양쪽에 H를 걸어도 같을까?",
  scenes: [
    {
      label: "한 방향",
      title: "00과 11만 남은 벨 쌍을 잰다",
      subtitle: "두 진폭은 1÷√2로 같다",
      diagram: trace([["벨 쌍", "00과 11"], ["각각의 확률", "½과 ½"], ["일치 확률", "100%"]]),
      takeaway: "이 **벨 쌍**에서는 두 값이 반드시 같다",
      narration: "벨 쌍에서 00과 11을 읽을 각각의 확률은 ½이다. 어느 쪽도 두 값이 같으므로 일치 확률은 100%다.",
      mentions: ["벨 쌍", "각각의 확률", "일치 확률"],
    },
    {
      label: "두 방향",
      title: "새 쌍에 H를 양쪽 모두 건다",
      subtitle: "앞에서 측정한 쌍은 쓰지 않는다",
      diagram: trace([["처음 상태", "(00+11)÷√2"], ["양쪽에 H", "같은 상태로"], ["일치 확률", "여전히 100%"]]),
      takeaway: "**양쪽에 H**를 걸어도 두 값은 여전히 일치한다",
      narration: "처음 상태를 새로 준비하고 양쪽에 H를 걸면 같은 상태로 돌아온다. 이 방향으로 두 큐비트를 재도 일치 확률은 100%다.",
      mentions: ["처음 상태", "양쪽에 H", "일치 확률"],
    },
    {
      label: "봉투",
      title: "같은 값만 적어 둔 봉투와 비교한다",
      subtitle: "다른 방향에선 두 사람이 독립적으로 고른다",
      diagram: trace([["봉투 모형", "각자 반반"], ["네 결과", "각각 ¼"], ["일치", "00과 11"], ["합계", "50%"]]),
      takeaway: "이 **봉투 모형**은 두 번째 실험을 설명하지 못한다",
      narration: "봉투 모형에서 방향을 바꾸면 두 사람이 독립적으로 뽑는다고 가정한다. 네 결과 중 두 값이 일치하는 경우는 00과 11뿐이다. 확률의 합계는 50%다.",
      mentions: ["봉투 모형", "네 결과", "일치", "합계"],
    },
  ],
};

export const NOSIGNAL: ShortExplainerSpec = {
  id: "q03-snosignal",
  tag: "한쪽의 기록",
  question: "밥은 측정 방향을 알아낼까?",
  scenes: [
    {
      label: "같은 방향",
      title: "두 사람이 모두 0과 1 방향으로 잰다",
      subtitle: "같은 벨 쌍을 하나씩 새로 준비한다",
      diagram: trace([["앨리스", "0 또는 1"], ["밥", "앨리스와 같음"], ["0의 확률", "½"]]),
      takeaway: "**밥**이 0을 읽을 확률은 ½이다",
      narration: "앨리스가 0이면 밥도 0이다. 앨리스가 1이면 밥도 1이다. 앨리스에게서 0과 1이 반반으로 나오므로 밥에게도 0의 확률은 ½이다.",
      mentions: ["앨리스", "밥", "0의 확률"],
    },
    {
      label: "방향 변경",
      title: "앨리스만 H를 걸고 잰다",
      subtitle: "밥의 측정 방향은 그대로 둔다",
      diagram: trace([["앨리스", "H를 걸고 측정"], ["밥", "두 상태 중 하나"], ["0의 확률", "어느 쪽도 ½"]]),
      takeaway: "앨리스가 방향을 바꿔도 **0의 확률**은 같다",
      narration: "앨리스가 H를 걸고 재면 밥의 큐비트는 두 상태 중 하나가 된다. 밥의 방향으로 측정하면 두 상태에서 모두 0의 확률은 ½이다.",
      mentions: ["앨리스", "밥", "0의 확률"],
    },
    {
      label: "미측정",
      title: "앨리스가 아예 재지 않는다",
      subtitle: "00의 진폭은 1÷√2다",
      diagram: trace([["앨리스", "측정 안 함"], ["밥의 0", "00에서만 나옴"], ["확률", "½"], ["1,000번", "평균 500번"]]),
      takeaway: "**1,000번** 재도 어느 경우인지 알 수 없다",
      narration: "앨리스가 재지 않아도 밥의 0은 00에서 나오므로 확률은 ½이다. 독립적으로 1,000번 반복하면 0이 평균 500번 나오고 표준편차는 약 16번이다.",
      mentions: ["앨리스", "밥의 0", "확률", "1,000번"],
    },
  ],
};

export const CHECK: ShortExplainerSpec = {
  id: "q03-scheck",
  tag: "오해 풀기",
  question: "반반이라는 기록으로 충분할까?",
  scenes: [
    {
      label: "한쪽",
      title: "밥의 기록만 펼쳐 본다",
      subtitle: "같은 벨 쌍을 여러 번 준비한다",
      diagram: trace([["밥의 기록", "0과 1"], ["0의 확률", "½"], ["측정 방향", "상대 방향 모름"]]),
      takeaway: "**밥의 기록**은 앨리스가 택한 방향을 알려 주지 않는다",
      narration: "밥의 기록에서 0의 확률은 ½이다. 앨리스가 택한 측정 방향을 바꿔도 이 확률은 변하지 않는다.",
      mentions: ["밥의 기록", "0의 확률", "측정 방향"],
    },
    {
      label: "양쪽",
      title: "두 사람의 기록을 순서대로 맞춘다",
      subtitle: "두 사람 모두 0과 1 방향으로 잰 경우",
      diagram: trace([["두 기록", "같은 시행끼리"], ["가능한 쌍", "00과 11"], ["일치 확률", "100%"]]),
      takeaway: "**두 기록**이 있어야 두 값이 같았음을 알 수 있다",
      narration: "고전 통신으로 두 기록을 모아 같은 시행끼리 맞춰 본다. 이 벨 쌍에서 가능한 쌍은 00과 11이므로 일치 확률은 100%다.",
      mentions: ["두 기록", "가능한 쌍", "일치 확률"],
    },
    {
      label: "이동",
      title: "상태를 옮길 때도 두 비트가 필요하다",
      subtitle: "받는 쪽은 공동 측정 결과를 기다린다",
      diagram: trace([["받기 전", "0이 나올 확률 ½"], ["결과 11", "X 뒤에 Z"], ["받는 쪽", "원래 상태"], ["보내는 쪽", "원본 사라짐"]]),
      takeaway: "**받는 쪽**이 보정을 마쳐도 원본이 두 곳에 남지 않는다",
      narration: "두 비트를 받기 전에는 어느 방향으로 측정해도 반반이다. 결과 11이 오면 받는 쪽은 X와 Z로 상태를 되찾는다. 보내는 쪽의 원본은 이미 공동 측정 때 사라졌다.",
      mentions: ["받기 전", "결과 11", "받는 쪽", "보내는 쪽"],
    },
  ],
};
