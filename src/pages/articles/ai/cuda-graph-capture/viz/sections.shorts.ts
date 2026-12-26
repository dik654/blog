import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림: 각 절(h2)의 흐름을 본문보다 먼저 보인다. 숫자는 그 절 본문의 값이다. */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const CG_BLACKBOX: ShortExplainerSpec = {
  id: "cg-blackbox",
  tag: "2절 나눠 보기",
  question: "무엇이 저장되고 실행될까?",
  scenes: [
    {
      label: "새 값",
      title: "새 값을 받는 자리가 있다",
      subtitle: "입력",
      diagram: {
        nodes: [
          N("i", "입력 자리", "새 값을 받음", 0, 0, "accent"),
          N("l", "작업 목록", "순서를 보관", 1, 1, "store"),
        ],
        edges: [{ from: "i", to: "l" }],
        pulses: [{ from: "i", to: "l", kind: "payload" }],
        highlight: ["i"],
      },
      takeaway: "**입력 자리**는 목록이 가리키는 곳이다",
      narration: "새 값은 작업 목록이 가리키는 입력 자리에 미리 넣는다.",
      mentions: ["입력 자리", "작업 목록"],
    },
    {
      label: "목록",
      title: "목록을 한 번 지정해 일을 시작한다",
      subtitle: "반복할 때",
      diagram: {
        nodes: [
          N("i", "입력 자리", "새 값을 받음", 0, 0, "base"),
          N("l", "작업 목록", "한 번 지정", 1, 1, "accent"),
          N("g", "계산 장치", "순서대로 실행", 1, 0, "base"),
        ],
        edges: [{ from: "l", to: "g" }],
        pulses: [{ from: "l", to: "g", kind: "payload" }],
        highlight: ["l", "g"],
      },
      takeaway: "**작업 목록**을 건네면 **계산 장치**가 일한다",
      narration: "반복할 때는 하나씩이 아니라 보관한 작업 목록을 한 번 지정하면 계산 장치가 차례로 실행한다.",
      mentions: ["작업 목록", "계산 장치"],
    },
    {
      label: "결과",
      title: "끝나야 결과를 읽는다",
      subtitle: "저장≠완료",
      diagram: {
        nodes: [
          N("i", "입력 자리", "새 값을 받음", 0, 0, "base"),
          N("l", "작업 목록", "한 번 지정", 1, 1, "base"),
          N("g", "계산 장치", "순서대로 실행", 1, 0, "base"),
          N("o", "결과 자리", "끝난 뒤 읽음", 1, 2, "accent"),
        ],
        edges: [{ from: "l", to: "o" }],
        pulses: [{ from: "l", to: "o", kind: "payload" }],
        highlight: ["o"],
      },
      takeaway: "**결과 자리**는 계산 뒤에야 답이 있다",
      narration: "목록을 저장한 것과 계산이 끝난 것은 다른 사건이라, 결과 자리는 마지막 작업 뒤에 읽는다.",
      mentions: ["결과 자리"],
    },
  ],
};

export const CG_CASE: ShortExplainerSpec = {
  id: "cg-case",
  tag: "3절 입력 3",
  question: "네 작업은 언제 끝날까?",
  scenes: [
    {
      label: "값",
      title: "3이 4, 8, 11, 22로 바뀐다",
      subtitle: "+1 ×2 +3 ×2",
      diagram: {
        nodes: [
          N("v", "입력 3", "+1 ×2 +3 ×2", 0, 0, "accent"),
          N("o", "답 22", "네 작업 뒤", 1, 1, "store"),
        ],
        edges: [{ from: "v", to: "o" }],
        pulses: [{ from: "v", to: "o", kind: "payload" }],
        highlight: ["o"],
      },
      takeaway: "**답 22**는 네 작업을 차례로 거쳐야 나온다",
      narration: "(가정) 입력 3에 네 작업을 차례로 적용하면 4, 8, 11을 거쳐 답 22가 된다.",
      mentions: ["답 22", "입력 3"],
    },
    {
      label: "시간",
      title: "전달 3 μs와 계산 2 μs가 겹친다",
      subtitle: "첫 결과 5 μs",
      diagram: {
        nodes: [
          N("v", "입력 3", "+1 ×2 +3 ×2", 0, 0, "base"),
          N("o", "답 22", "네 작업 뒤", 1, 1, "store"),
          N("c", "전달 3 μs", "작업 하나마다", 0, 1, "accent"),
          N("g", "계산 2 μs", "첫 결과 5 μs", 1, 0, "accent"),
        ],
        edges: [{ from: "c", to: "g" }],
        pulses: [{ from: "c", to: "g", kind: "payload" }],
        highlight: ["c", "g"],
      },
      takeaway: "**전달 3 μs**와 **계산 2 μs**는 동시에 간다",
      narration: "첫 작업의 전달 3 μs 뒤 계산 2 μs가 끝나 5 μs에 4가 나오고, 그동안 다음 작업을 전달한다.",
      mentions: ["전달 3 μs", "계산 2 μs", "5 μs"],
    },
    {
      label: "완료",
      title: "마지막 답은 14 μs에 나온다",
      subtitle: "20 μs가 아니다",
      diagram: {
        nodes: [
          N("v", "입력 3", "+1 ×2 +3 ×2", 0, 0, "base"),
          N("o", "답 22", "14 μs", 1, 1, "accent"),
          N("c", "전달 3 μs", "작업 하나마다", 0, 1, "base"),
          N("g", "계산 2 μs", "첫 결과 5 μs", 1, 0, "base"),
        ],
        edges: [{ from: "g", to: "o" }],
        pulses: [{ from: "g", to: "o", kind: "payload" }],
        highlight: ["o"],
      },
      takeaway: "겹침 덕에 **답 22**는 **14 μs**에 나온다",
      narration: "더하면 20 μs지만 준비와 계산이 겹쳐 답 22는 14 μs에 나온다.",
      mentions: ["답 22", "14 μs"],
    },
  ],
};

export const CG_PICTURE: ShortExplainerSpec = {
  id: "cg-picture",
  tag: "4절 빈 시간",
  question: "무엇이 줄어들까?",
  scenes: [
    {
      label: "하나씩",
      title: "계산 장치가 작업 사이에 기다린다",
      subtitle: "빈 시간 6 μs",
      diagram: {
        nodes: [
          N("a", "하나씩 전달", "6 μs·끝 14 μs", 0, 0, "warn"),
          N("g", "계산 8 μs", "네 번", 1, 1, "store"),
        ],
        edges: [{ from: "a", to: "g" }],
        pulses: [{ from: "a", to: "g", kind: "payload" }],
        highlight: ["a"],
      },
      takeaway: "**하나씩 전달**하면 14 μs다",
      narration: "첫 계산 전 3 μs와 사이의 1 μs 세 번에 계산 8 μs를 더해, 하나씩 전달은 14 μs가 된다.",
      mentions: ["하나씩 전달", "계산 8 μs", "14 μs"],
    },
    {
      label: "목록",
      title: "목록을 건네면 처음 2 μs만 남는다",
      subtitle: "전체 10 μs",
      diagram: {
        nodes: [
          N("a", "하나씩 전달", "6 μs·끝 14 μs", 0, 0, "muted"),
          N("g", "계산 8 μs", "네 번", 1, 1, "store"),
          N("l", "목록 전달", "2 μs·끝 10 μs", 1, 0, "accent"),
        ],
        edges: [{ from: "l", to: "g" }],
        pulses: [{ from: "l", to: "g", kind: "payload" }],
        highlight: ["l"],
      },
      takeaway: "**목록 전달**은 10 μs에 끝난다",
      narration: "목록 전달은 처음 2 μs 뒤에 계산 8 μs가 이어져 10 μs에 끝난다.",
      mentions: ["목록 전달", "10 μs", "2 μs"],
    },
    {
      label: "기다리면",
      title: "매번 기다리면 20 μs가 된다",
      subtitle: "직렬",
      diagram: {
        nodes: [
          N("a", "하나씩 전달", "6 μs·끝 14 μs", 0, 0, "muted"),
          N("g", "계산 8 μs", "네 번", 1, 1, "store"),
          N("l", "목록 전달", "2 μs·끝 10 μs", 1, 0, "base"),
          N("w", "매번 대기", "20 μs", 0, 1, "warn"),
        ],
        edges: [{ from: "a", to: "w" }],
        pulses: [{ from: "a", to: "w", kind: "payload" }],
        highlight: ["w"],
      },
      takeaway: "**매번 대기**하면 같은 일도 20 μs다",
      narration: "전달 3 μs와 계산 2 μs를 매번 기다려 직렬로 이으면 매번 대기의 전체는 20 μs다.",
      mentions: ["매번 대기", "20 μs"],
    },
  ],
};

export const CG_WHY: ShortExplainerSpec = {
  id: "cg-why",
  tag: "5절 남기기",
  question: "기록에 무엇이 남아야 할까?",
  scenes: [
    {
      label: "자리",
      title: "읽을 곳과 쓸 곳을 적어 둔다",
      subtitle: "A와 Z",
      diagram: {
        nodes: [
          N("a", "입력 자리 A", "값 3", 0, 0, "store"),
          N("z", "결과 자리 Z", "값 22", 1, 1, "store"),
        ],
        edges: [{ from: "a", to: "z" }],
        pulses: [{ from: "a", to: "z", kind: "payload" }],
        highlight: ["a", "z"],
      },
      takeaway: "**입력 자리 A**와 **결과 자리 Z**가 살아야 한다",
      narration: "기록이 읽는 입력 자리 A와 쓰는 결과 자리 Z가 유효해야 같은 기록을 다시 쓸 수 있다.",
      mentions: ["입력 자리 A", "결과 자리 Z"],
    },
    {
      label: "순서",
      title: "순서를 바꾸면 22가 아니라 20이다",
      subtitle: "앞뒤 관계",
      diagram: {
        nodes: [
          N("a", "입력 자리 A", "값 3", 0, 0, "store"),
          N("z", "결과 자리 Z", "값 22", 1, 1, "store"),
          N("o", "작업 순서", "바꾸면 20", 1, 0, "accent"),
        ],
        edges: [{ from: "o", to: "z" }],
        pulses: [{ from: "o", to: "z", kind: "payload" }],
        highlight: ["o"],
      },
      takeaway: "**작업 순서**까지 남겨야 22를 지킨다",
      narration: "×2를 먼저 하면 3이 20이 되므로, 개수뿐 아니라 작업 순서도 기록해야 한다.",
      mentions: ["작업 순서", "20"],
    },
    {
      label: "덮기",
      title: "5를 A에 덮어써야 30이 된다",
      subtitle: "읽은 뒤에",
      diagram: {
        nodes: [
          N("a", "입력 자리 A", "5를 덮음", 0, 0, "accent"),
          N("z", "결과 자리 Z", "값 30", 1, 1, "store"),
          N("o", "작업 순서", "그대로", 1, 0, "base"),
          N("n", "새 입력 5", "B가 아닌 A에", 0, 1, "base"),
        ],
        edges: [{ from: "n", to: "a" }],
        pulses: [{ from: "n", to: "a", kind: "payload" }],
        highlight: ["n", "a"],
      },
      takeaway: "**새 입력 5**는 **입력 자리 A**에 넣는다",
      narration: "새 입력 5는 앞 실행이 A를 다 읽은 뒤 입력 자리 A에 덮어써야 30을 얻는다.",
      mentions: ["새 입력 5", "입력 자리 A", "30"],
    },
  ],
};

export const CG_NAMES: ShortExplainerSpec = {
  id: "cg-names",
  tag: "6절 이름",
  question: "어떤 이름이 붙을까?",
  scenes: [
    {
      label: "캡처",
      title: "지정 구간의 작업을 기록으로 남긴다",
      subtitle: "capture",
      diagram: {
        nodes: [
          N("c", "캡처", "작업·의존성 기록", 0, 0, "accent"),
          N("g", "CUDA Graph", "묶어 둔 작업", 1, 1, "store"),
        ],
        edges: [{ from: "c", to: "g" }],
        pulses: [{ from: "c", to: "g", kind: "payload" }],
        highlight: ["c"],
      },
      takeaway: "**캡처**는 결과를 만든 것이 아니다",
      narration: "캡처는 구간에서 제출한 작업과 의존성을 CUDA Graph로 남길 뿐 GPU 결과를 만들지 않는다.",
      mentions: ["캡처", "CUDA Graph"],
    },
    {
      label: "구조",
      title: "할 일과 의존 관계를 적는다",
      subtitle: "node와 edge",
      diagram: {
        nodes: [
          N("c", "캡처", "작업·의존성 기록", 0, 0, "base"),
          N("g", "CUDA Graph", "묶어 둔 작업", 1, 1, "store"),
          N("n", "node·edge", "할 일과 관계", 1, 0, "accent"),
        ],
        edges: [{ from: "g", to: "n" }],
        pulses: [{ from: "g", to: "n", kind: "payload" }],
        highlight: ["n"],
      },
      takeaway: "**node·edge**가 네 작업과 세 연결이다",
      narration: "node·edge 가운데 node는 할 일, edge는 앞뒤 조건이며 네 계산은 세 연결로 표현된다.",
      mentions: ["node·edge"],
    },
    {
      label: "재생",
      title: "준비한 기록으로 다시 제출한다",
      subtitle: "replay",
      diagram: {
        nodes: [
          N("c", "캡처", "작업·의존성 기록", 0, 0, "base"),
          N("g", "CUDA Graph", "묶어 둔 작업", 1, 1, "store"),
          N("n", "node·edge", "할 일과 관계", 1, 0, "base"),
          N("r", "재생", "같은 A를 읽음", 0, 1, "accent"),
        ],
        edges: [{ from: "c", to: "r" }],
        pulses: [{ from: "c", to: "r", kind: "payload" }],
        highlight: ["r"],
      },
      takeaway: "**재생**은 Python 함수를 다시 부르지 않는다",
      narration: "재생은 준비한 기록으로 GPU 작업을 다시 제출해 같은 A를 읽으며, 원래 함수를 다시 호출하는 것과 다르다.",
      mentions: ["재생"],
    },
  ],
};

export const CG_TRACE: ShortExplainerSpec = {
  id: "cg-trace",
  tag: "7절 추적",
  question: "값은 언제 나올까?",
  scenes: [
    {
      label: "일반",
      title: "하나씩이면 5 μs에 첫 값이 나온다",
      subtitle: "끝 14 μs",
      diagram: {
        nodes: [
          N("n", "일반 제출", "kernel마다", 0, 0, "accent"),
          N("o", "22", "14 μs", 1, 1, "store"),
        ],
        edges: [{ from: "n", to: "o" }],
        pulses: [{ from: "n", to: "o", kind: "payload" }],
        highlight: ["n"],
      },
      takeaway: "**일반 제출**은 14 μs에 22를 낸다",
      narration: "일반 제출은 5 μs에 4, 8 μs에 8을 만들고 마지막 22는 14 μs다.",
      mentions: ["일반 제출", "14 μs", "22"],
    },
    {
      label: "재생",
      title: "graph면 4·6·8·10 μs다",
      subtitle: "끝 10 μs",
      diagram: {
        nodes: [
          N("n", "일반 제출", "kernel마다", 0, 0, "muted"),
          N("o", "22", "10 μs", 1, 1, "store"),
          N("r", "graph 재생", "2 μs에 제출", 0, 1, "accent"),
        ],
        edges: [{ from: "r", to: "o" }],
        pulses: [{ from: "r", to: "o", kind: "payload" }],
        highlight: ["r"],
      },
      takeaway: "**graph 재생**도 kernel 네 번은 같다",
      narration: "graph 재생은 2 μs에 한 번 제출하고 같은 의존성을 따라 22를 10 μs에 만든다.",
      mentions: ["graph 재생", "10 μs", "22"],
    },
    {
      label: "동기화",
      title: "매번 기다리면 20 μs에 끝난다",
      subtitle: "기다리는 위치",
      diagram: {
        nodes: [
          N("n", "일반 제출", "kernel마다", 0, 0, "muted"),
          N("o", "22", "10 μs", 1, 1, "store"),
          N("r", "graph 재생", "2 μs에 제출", 0, 1, "base"),
          N("w", "매번 동기화", "5·10·15·20 μs", 1, 0, "warn"),
        ],
        edges: [{ from: "r", to: "w" }],
        pulses: [{ from: "r", to: "w", kind: "payload" }],
        highlight: ["w"],
      },
      takeaway: "**매번 동기화**의 차이는 graph가 아니다",
      narration: "매번 동기화하면 결과가 5·10·15·20 μs에 나온다. 입력과 기다리는 지점을 고정하고 비교해야 한다.",
      mentions: ["매번 동기화"],
    },
  ],
};

export const CG_COMPAT: ShortExplainerSpec = {
  id: "cg-compat",
  tag: "15절 제약",
  question: "어디까지 고정될까?",
  scenes: [
    {
      label: "정적",
      title: "주소, 크기, 작업 구조가 유지돼야 한다",
      subtitle: "일반 재생",
      diagram: {
        nodes: [
          N("s", "정적 재생", "주소·크기 고정", 0, 0, "accent"),
          N("p", "Python 분기", "다시 안 돌아감", 1, 1, "warn"),
        ],
        edges: [{ from: "s", to: "p" }],
        pulses: [{ from: "s", to: "p", kind: "payload" }],
        highlight: ["s", "p"],
      },
      takeaway: "**정적 재생**은 Python 판단을 다시 하지 않는다",
      narration: "정적 재생은 주소·크기와 작업 구조를 유지하며, 기록 때 고른 Python 분기는 다시 실행되지 않는다.",
      mentions: ["정적 재생", "Python 분기"],
    },
    {
      label: "갱신",
      title: "CUDA에는 인수를 바꾸는 별도 API가 있다",
      subtitle: "일반 replay와 다름",
      diagram: {
        nodes: [
          N("s", "정적 재생", "주소·크기 고정", 0, 0, "base"),
          N("p", "Python 분기", "다시 안 돌아감", 1, 1, "muted"),
          N("u", "별도 갱신 API", "인수·크기 변경", 0, 1, "accent"),
        ],
        edges: [{ from: "s", to: "u" }],
        pulses: [{ from: "s", to: "u", kind: "payload" }],
        highlight: ["u"],
      },
      takeaway: "**별도 갱신 API**는 자동이 아니다",
      narration: "CUDA의 별도 갱신 API로 허용된 인수를 바꿀 수 있지만 PyTorch 일반 replay가 자동으로 하지는 않는다.",
      mentions: ["별도 갱신 API"],
    },
    {
      label: "조건",
      title: "미리 정한 하위 그래프를 고를 수도 있다",
      subtitle: "conditional node",
      diagram: {
        nodes: [
          N("s", "정적 재생", "주소·크기 고정", 0, 0, "base"),
          N("p", "Python 분기", "다시 안 돌아감", 1, 1, "muted"),
          N("u", "별도 갱신 API", "인수·크기 변경", 0, 1, "base"),
          N("q", "조건 node", "장치 값으로 선택", 1, 0, "accent"),
        ],
        edges: [{ from: "u", to: "q" }],
        pulses: [{ from: "u", to: "q", kind: "payload" }],
        highlight: ["q"],
      },
      takeaway: "**조건 node**는 Python if가 아니다",
      narration: "CUDA의 조건 node는 장치의 조건값으로 하위 그래프를 고르거나 반복한다. 모든 backend가 지원한다고 가정하지 않는다.",
      mentions: ["조건 node"],
    },
  ],
};

export const CG_MEASURE: ShortExplainerSpec = {
  id: "cg-measure",
  tag: "18절 측정값",
  question: "무엇을 빼도 될까?",
  scenes: [
    {
      label: "V100",
      title: "같은 kernel을 세 방식으로 쟀다",
      subtitle: "2019년 NVIDIA 글",
      diagram: {
        nodes: [
          N("k", "kernel 시간", "2.9 μs", 0, 0, "store"),
          N("w", "kernel당 총시간", "9.6·3.8·3.4", 1, 1, "accent"),
        ],
        edges: [{ from: "k", to: "w" }],
        pulses: [{ from: "k", to: "w", kind: "payload" }],
        highlight: ["w"],
      },
      takeaway: "**kernel당 총시간**은 평균에 준비가 섞인다",
      narration: "V100에서 kernel 시간 2.9 μs와 kernel당 총시간 9.6·3.8·3.4 μs를 쟀고, 3.4에는 준비 약 400 μs가 나뉘어 있다.",
      mentions: ["kernel 시간", "kernel당 총시간", "2.9 μs"],
    },
    {
      label: "빼기",
      title: "차이를 호출 시간이라 부를 수 없다",
      subtitle: "측정 경계",
      diagram: {
        nodes: [
          N("k", "kernel 시간", "2.9 μs", 0, 0, "store"),
          N("w", "kernel당 총시간", "9.6·3.8·3.4", 1, 1, "base"),
          N("x", "단순한 빼기", "10 μs 아님", 1, 0, "warn"),
        ],
        edges: [{ from: "w", to: "x" }],
        pulses: [{ from: "w", to: "x", kind: "payload" }],
        highlight: ["x"],
      },
      takeaway: "**단순한 빼기**는 서로 다른 경계를 섞는다",
      narration: "20×(3.4−2.9)=10 μs를 순수 CPU 호출 시간이라 하는 단순한 빼기는 간격과 동기화가 섞여 틀린다.",
      mentions: ["단순한 빼기", "10 μs"],
    },
    {
      label: "2024",
      title: "호출 구간을 따로 잰 결과가 있다",
      subtitle: "RTX3060",
      diagram: {
        nodes: [
          N("k", "kernel 시간", "2.9 μs", 0, 0, "muted"),
          N("x", "단순한 빼기", "10 μs 아님", 1, 0, "muted"),
          N("h", "반복 호출", "약 2.5 μs+1 ns", 0, 1, "accent"),
        ],
        edges: [{ from: "k", to: "h" }],
        pulses: [{ from: "k", to: "h", kind: "payload" }],
        highlight: ["h"],
      },
      takeaway: "**반복 호출** 비용은 조건을 지정한 값이다",
      narration: "2024년 별도 측정의 반복 호출은 RTX3060에서 약 2.5 μs+node당 1 ns였다. 모든 세대의 법칙은 아니다.",
      mentions: ["반복 호출", "2.5 μs", "1 ns"],
    },
  ],
};

export const CG_LIMITS: ShortExplainerSpec = {
  id: "cg-limits",
  tag: "20절 판정",
  question: "무엇부터 확인할까?",
  scenes: [
    {
      label: "같은 답",
      title: "먼저 같은 답이 나오는지 본다",
      subtitle: "네 조건",
      diagram: {
        nodes: [
          N("c", "네 조건", "네 가지", 0, 0, "accent"),
          N("o", "같은 답", "사용 가능", 1, 1, "store"),
        ],
        edges: [{ from: "c", to: "o" }],
        pulses: [{ from: "c", to: "o", kind: "payload" }],
        highlight: ["c"],
      },
      takeaway: "**네 조건**이 맞아야 **같은 답**이다",
      narration: "주소와 크기, 의존성, 출력 수명의 네 조건이 맞아야 같은 답을 얻는다.",
      mentions: ["네 조건", "같은 답"],
    },
    {
      label: "시간",
      title: "그다음에 비용까지 넣어 시간을 잰다",
      subtitle: "빠른지는 별개",
      diagram: {
        nodes: [
          N("c", "네 조건", "네 가지", 0, 0, "base"),
          N("o", "같은 답", "사용 가능", 1, 1, "store"),
          N("t", "총시간 비교", "복사·padding·준비", 1, 0, "accent"),
        ],
        edges: [{ from: "o", to: "t" }],
        pulses: [{ from: "o", to: "t", kind: "payload" }],
        highlight: ["t"],
      },
      takeaway: "**총시간 비교**에는 준비 비용도 넣는다",
      narration: "사용할 수 있다고 빠른 것은 아니라서 복사·padding·준비 횟수까지 총시간 비교에 넣는다.",
      mentions: ["총시간 비교"],
    },
    {
      label: "미확인",
      title: "실제 GPU의 지연은 확인하지 않았다",
      subtitle: "CPU 관찰만",
      diagram: {
        nodes: [
          N("c", "네 조건", "네 가지", 0, 0, "base"),
          N("o", "같은 답", "사용 가능", 1, 1, "store"),
          N("t", "총시간 비교", "복사·padding·준비", 1, 0, "base"),
          N("u", "CPU 관찰", "분기만 확인", 0, 1, "warn"),
        ],
        edges: [{ from: "u", to: "t" }],
        pulses: [{ from: "u", to: "t", kind: "payload" }],
        highlight: ["u"],
      },
      takeaway: "**CPU 관찰**은 분기만 확인했다",
      narration: "이 글의 CPU 관찰은 Python 선택 분기만 확인했고 실제 GPU의 캡처 호환성과 지연은 보지 않았다.",
      mentions: ["CPU 관찰"],
    },
  ],
};
