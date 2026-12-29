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

export const READ: ShortExplainerSpec = {
  id: "q01-sread",
  tag: "한 비트",
  question: "두 숫자를 다 읽을까?",
  scenes: [
    {
      label: "대응",
      title: "진폭을 결과에 하나씩 붙인다",
      subtitle: "상태 A를 사용한다",
      diagram: trace([["준비 상태", "A"], ["첫째 진폭", "0에 대응"], ["둘째 진폭", "1에 대응"], ["두 크기", "같음"]]),
      takeaway: "**두 크기**가 같으니 바로 재면 어느 쪽도 더 자주 나올 이유가 없다",
      narration: "준비 상태 A에서 첫째 진폭은 0에, 둘째 진폭은 1에 대응한다. 두 크기가 모두 1÷√2다.",
      mentions: ["준비 상태", "첫째 진폭", "둘째 진폭", "두 크기"],
    },
    {
      label: "측정",
      title: "한 번 재서 0을 얻었다고 하자",
      subtitle: "가능한 결과 하나를 가정한다",
      diagram: trace([["준비 상태", "A"], ["측정 장치", "북남 축"], ["읽은 값", "0"], ["기록 길이", "한 비트"]]),
      takeaway: "**읽은 값** 하나만으로 0이 나올 확률까지 알 수는 없다",
      narration: "준비 상태를 측정 장치에 보냈다. 읽은 값이 0일 때 기록 길이는 한 비트다. 진폭 두 개가 얼마였는지는 알 수 없다.",
      mentions: ["준비 상태", "측정 장치", "읽은 값", "기록 길이"],
    },
    {
      label: "반복",
      title: "같은 상태를 매번 새로 준비한다",
      subtitle: "설명을 위해 100번 측정한다",
      diagram: trace([["매회 준비", "A"], ["측정 횟수", "100번"], ["0의 횟수", "50번 안팎"], ["결과 비율", "약 50%"]]),
      takeaway: "**매회 준비**한 뒤 재야 같은 상태의 확률을 어림할 수 있다",
      narration: "매회 준비한 상태가 A일 때 측정 횟수를 100번으로 늘린다. 0의 횟수가 50번 안팎이면 결과 비율도 약 50%다.",
      mentions: ["매회 준비", "측정 횟수", "0의 횟수", "결과 비율"],
    },
  ],
};

export const SIGN: ShortExplainerSpec = {
  id: "q01-ssign",
  tag: "부호 비교",
  question: "부호가 확률을 언제 바꿀까?",
  scenes: [
    {
      label: "처음",
      title: "바로 재면 0일 확률은 같다",
      subtitle: "둘째 진폭의 부호만 바꾼다",
      diagram: trace([["첫째 진폭", "둘 다 0.6"], ["둘째 진폭", "0.8 또는 −0.8"], ["제곱한 값", "0.36과 0.64"], ["0의 확률", "두 경우 36%"]]),
      takeaway: "**둘째 진폭**의 부호가 달라도 크기는 같다",
      narration: "첫째 진폭과 둘째 진폭의 크기를 각각 제곱한다. 제곱한 값은 두 경우 모두 0.36과 0.64라서 0의 확률은 36%다.",
      mentions: ["첫째 진폭", "둘째 진폭", "제곱한 값", "0의 확률"],
    },
    {
      label: "양수",
      title: "0.6과 0.8의 합을 쓴다",
      subtitle: "H 뒤 0이 나올 가능성",
      diagram: trace([["두 진폭", "0.6과 0.8"], ["진폭의 합", "1.4"], ["√2로 나눔", "약 0.990"], ["0의 확률", "98%"]]),
      takeaway: "두 진폭의 부호가 같아 **진폭의 합**이 커진다",
      narration: "두 진폭을 더하면 진폭의 합은 1.4다. 이 수를 √2로 나눈 뒤 제곱하면 0의 확률은 98%다.",
      mentions: ["두 진폭", "진폭의 합", "0의 확률"],
    },
    {
      label: "음수",
      title: "0.6과 −0.8의 합을 쓴다",
      subtitle: "결과가 96%포인트 달라진다",
      diagram: trace([["두 진폭", "0.6과 −0.8"], ["진폭의 합", "−0.2"], ["√2로 나눔", "약 −0.141"], ["0의 확률", "2%"]]),
      takeaway: "**진폭의 합**이 작아지면 H 뒤 0이 나올 확률도 작아진다",
      narration: "두 진폭의 방향이 반대다. 진폭의 합을 √2로 나눈 뒤 크기를 제곱하면 0의 확률은 2%다.",
      mentions: ["두 진폭", "진폭의 합", "0의 확률"],
    },
  ],
};

export const GLOBAL: ShortExplainerSpec = {
  id: "q01-sglobal",
  tag: "전역 위상",
  question: "두 부호를 모두 바꾸면?",
  scenes: [
    {
      label: "기준",
      title: "두 진폭이 모두 양수인 A를 잰다",
      subtitle: "H 게이트를 먼저 거친다",
      diagram: trace([["상태 A", "두 부호 +"], ["사이각", "0도"], ["H 뒤 진폭", "1과 0"], ["0의 확률", "100%"]]),
      takeaway: "**사이각**이 0도라서 두 진폭이 같은 방향으로 더해진다",
      narration: "상태 A에서는 사이각이 0도다. H 뒤 진폭이 1과 0이므로 0의 확률은 100%다.",
      mentions: ["상태 A", "사이각", "H 뒤 진폭", "0의 확률"],
    },
    {
      label: "둘 다",
      title: "두 진폭에 −1을 곱한다",
      subtitle: "두 화살표를 180도씩 돌린다",
      diagram: trace([["공통 부호", "둘 다 −"], ["사이각", "0도 유지"], ["H 뒤 진폭", "−1과 0"], ["0의 확률", "100%"]]),
      takeaway: "**공통 부호**만 바꾸면 0의 확률은 그대로다",
      narration: "공통 부호를 바꿔도 사이각은 같다. H 뒤 진폭은 −1과 0이 되고 0의 확률은 100%다.",
      mentions: ["공통 부호", "사이각", "H 뒤 진폭", "0의 확률"],
    },
    {
      label: "한쪽만",
      title: "둘째 부호만 바꾸면 B가 된다",
      subtitle: "첫째는 양수로 둔다",
      diagram: trace([["상태 B", "두 부호 +와 −"], ["사이각", "180도"], ["H 뒤 진폭", "0과 1"], ["0의 확률", "0%"]]),
      takeaway: "한쪽만 돌리면 **사이각**이 달라져 측정 결과가 바뀐다",
      narration: "상태 B에서는 사이각이 180도여서 합이 0이다. H 뒤 진폭이 0과 1이므로 0의 확률은 0%다.",
      mentions: ["상태 B", "사이각", "H 뒤 진폭", "0의 확률"],
    },
  ],
};

export const AXIS: ShortExplainerSpec = {
  id: "q01-saxis",
  tag: "기저 선택",
  question: "어느 방향을 읽을까?",
  scenes: [
    {
      label: "높이",
      title: "북남 축에 비친 높이를 잰다",
      subtitle: "북극에서 내려온 각도 θ가 60도",
      diagram: trace([["북극", "높이 1"], ["상태의 점", "60도 아래"], ["북남 축", "점의 높이 0.5"], ["확률 계산", "높이를 사용"]]),
      takeaway: "**북남 축**을 고르면 그 축 위의 높이로 확률을 계산한다",
      narration: "북극에서 60도 내려온 곳에 상태의 점이 있다. 북남 축에 비친 높이는 cos 60도인 0.5다. 확률 계산에 이 값을 쓴다.",
      mentions: ["북극", "상태의 점", "북남 축", "확률 계산"],
    },
    {
      label: "계산",
      title: "높이 0.5를 확률로 바꾼다",
      subtitle: "0 쪽 결과를 볼 확률",
      diagram: trace([["높이 z", "0.5"], ["1을 더함", "1.5"], ["둘로 나눔", "0.75"], ["0의 확률", "75%"]]),
      takeaway: "**높이 z**에 1을 더하고 2로 나눈 값이 0의 확률이다",
      narration: "높이 z가 0.5이면 1을 더한 뒤 2로 나눈 값은 0.75다. 0의 확률은 75%가 된다.",
      mentions: ["높이 z", "0의 확률"],
    },
    {
      label: "어림",
      title: "100번 준비해 재면 얼마나 흔들릴까?",
      subtitle: "같은 상태를 거듭 만든다",
      diagram: trace([["0의 확률", "0.75"], ["준비 횟수", "100번"], ["비율의 표준편차", "약 0.043"], ["0의 횟수", "75번 안팎"]]),
      takeaway: "**0의 횟수**가 매번 75번으로 고정되지는 않는다",
      narration: "0의 확률이 0.75이고 준비 횟수가 100번이면 비율의 표준편차는 약 0.043이다. 0의 횟수는 75번 안팎에서 달라진다.",
      mentions: ["0의 확률", "준비 횟수", "비율의 표준편차", "0의 횟수"],
    },
  ],
};

export const FIRST: ShortExplainerSpec = {
  id: "q01-sfirst",
  tag: "측정 순서",
  question: "H 앞에서 한 번 재면?",
  scenes: [
    {
      label: "바로 H",
      title: "A에서 곧바로 H를 적용한다",
      subtitle: "중간에 재지 않은 경우",
      diagram: trace([["상태 A", "적도 앞"], ["H 게이트", "북극으로"], ["최종 측정", "0"], ["0의 확률", "100%"]]),
      takeaway: "**상태 A**를 H로 돌려 재면 항상 0이다",
      narration: "상태 A는 적도 앞에 있다. H 게이트로 북극에 보냈으니 최종 측정에서 0의 확률은 100%다.",
      mentions: ["상태 A", "H 게이트", "최종 측정", "0의 확률"],
    },
    {
      label: "먼저 0",
      title: "중간에 0이 나온 경우",
      subtitle: "A를 먼저 북남 축으로 측정했다",
      diagram: trace([["중간 측정", "0"], ["남은 상태", "북극"], ["H 게이트", "적도 앞"], ["최종 측정", "0과 1 반반"]]),
      takeaway: "**중간 측정** 직후 북극으로 간 상태는 H를 거쳐 적도 앞으로 간다",
      narration: "중간 측정 뒤 남은 상태는 북극이다. H 게이트를 거치면 적도 앞이므로 최종 측정에서 0과 1이 반반이다.",
      mentions: ["중간 측정", "남은 상태", "H 게이트", "최종 측정"],
    },
    {
      label: "먼저 1",
      title: "중간에 1이 나온 경우",
      subtitle: "다른 결과가 나와도 마지막 비율은 같다",
      diagram: trace([["중간 측정", "1"], ["남은 상태", "남극"], ["H 게이트", "적도 뒤"], ["최종 측정", "0과 1 반반"]]),
      takeaway: "**중간 측정**에서 1을 얻었어도 마지막에는 반반이다",
      narration: "중간 측정 뒤 남은 상태가 남극이면 H 게이트로 적도 뒤에 보낸다. 최종 측정에서는 이번에도 0과 1이 반반이다.",
      mentions: ["중간 측정", "남은 상태", "H 게이트", "최종 측정"],
    },
  ],
};

export const COMPARE: ShortExplainerSpec = {
  id: "q01-scompare",
  tag: "오해 점검",
  question: "같은 비율이면 같은 상태일까?",
  scenes: [
    {
      label: "겉보기",
      title: "A와 B를 같은 방향으로 잰다",
      subtitle: "처음에 100번씩 준비한 예",
      diagram: trace([["측정 방향", "북남 축"], ["A의 결과", "0과 1 반반"], ["B의 결과", "0과 1 반반"], ["구별 가능성", "이 방법은 불가"]]),
      takeaway: "**측정 방향**을 고정하면 서로 다른 두 상태가 같은 비율을 낼 수 있다",
      narration: "측정 방향을 북남 축으로 잡았다. A의 결과와 B의 결과에 모두 0이 50%씩 나온다. 이 비율만으로는 둘을 구별할 수 없다.",
      mentions: ["측정 방향", "A의 결과", "B의 결과"],
    },
    {
      label: "바꾸기",
      title: "같은 두 상태를 다른 방향으로 잰다",
      subtitle: "매번 다시 준비해 H를 적용한다",
      diagram: trace([["측정 방향", "앞뒤 축"], ["A의 결과", "항상 0"], ["B의 결과", "항상 1"], ["구별 가능성", "서로 다름"]]),
      takeaway: "**A의 결과**와 B의 결과가 갈려 처음의 두 상태를 구별한다",
      narration: "측정 방향을 바꾸자 A의 결과는 항상 0, B의 결과는 항상 1이다. 서로 다른 상태였음을 확인할 수 있다.",
      mentions: ["측정 방향", "A의 결과", "B의 결과"],
    },
    {
      label: "판단",
      title: "한 번의 0은 무엇을 뜻할까?",
      subtitle: "처음처럼 북남 축을 고른 경우",
      diagram: trace([["기록 한 개", "결과 0"], ["A에서 0", "확률 50%"], ["B에서 0", "확률 50%"], ["판정", "준비 상태 불명"]]),
      takeaway: "**기록 한 개**로 처음의 진폭을 알아낼 수 없다",
      narration: "북남 축에서 얻은 기록 한 개를 보자. 0이 나와도 A와 B가 모두 가능하다. 처음 상태에 대한 판정을 내릴 근거가 부족하다.",
      mentions: ["기록 한 개", "판정"],
    },
  ],
};
