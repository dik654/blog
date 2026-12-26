import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 2장 위쪽 Word2Vec 칸에서 출발한다. #case의 입력 표 W와 대상 표 U는 가정한 값이다.
// #source-pair의 점수는 직접 대입한 계산이고 #random-boundary의 쌍 수는 본문 관찰 기록이다.
const zoom = { path: ["1권", "2장", "Word2Vec"], origin: { x: 222, y: 25 } } as const;
type Cell = readonly [label: string, role: string];
const cat: Cell = ["cat", "단어 번호 2"];
const saw: Cell = ["saw", "단어 번호 3"];
const input: Cell = ["입력 W[2]", "[1, 2, 0]"];
const output: Cell = ["대상 U[3]", "[0, 1, 2]"];
const sentence: Cell = ["다섯 단어", "red부터 dog까지"];
const ids: Cell = ["단어 번호", "1, 3, 2, 3, 4"];
const radii: Cell = ["뽑힌 반경", "1, 2, 1, 2, 1"];
const pairs: Cell = ["위치별 쌍 수", "1, 3, 2, 3, 1"];

function box(id: string, [label, role]: Cell, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"]): ShortNode {
  return { id, label, role, x: C[col], y: R[row], tone };
}

// 왼쪽 두 칸이 각각 무엇을 고르는지 비교한다. 두 줄을 이어진 과정으로 읽지 않도록 세로 화살표를 그리지 않는다.
function compare(first: Cell, a: Cell, second: Cell, b: Cell): ShortDiagram {
  return {
    nodes: [box("first", first, 0, 0, "base"), box("a", a, 1, 0, "store"), box("second", second, 0, 1, "base"), box("b", b, 1, 1, "store")],
    edges: [{ from: "first", to: "a" }, { from: "second", to: "b" }],
    pulses: [{ from: "first", to: "a", kind: "payload" }, { from: "second", to: "b", kind: "payload" }],
    zoom,
    highlight: ["a", "b"],
  };
}

function trace(start: Cell, step: Cell, result: Cell, end?: Cell): ShortDiagram {
  return {
    nodes: [box("start", start, 0, 0, "accent"), box("step", step, 1, 0, "base"), box("result", result, 1, 1, "store"), ...(end ? [box("end", end, 0, 1, "store")] : [])],
    edges: [{ from: "start", to: "step" }, { from: "step", to: "result" }, ...(end ? [{ from: "result", to: "end" }] : [])],
    pulses: [{ from: "start", to: "step", kind: "request" }, { from: "step", to: "result", kind: "payload" }],
    zoom,
    highlight: end ? ["end"] : ["result"],
  };
}

export const WORD2VEC_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-word2vec",
  tag: "단어와 이웃",
  question: "두 번 나온 saw는 cat의 이웃으로 몇 번 셀까?",
  scenes: [
    {
      label: "번호",
      title: "cat의 번호로 표에서 숫자 세 개를 꺼낸다",
      subtitle: "1절 · 단어를 계산에 쓰는 방법",
      diagram: trace(cat, ["입력 표", "2번 행을 찾음"], input),
      takeaway: "**단어 번호**는 표의 어느 행을 읽을지 알려 준다",
      narration: "이 예시에서 cat의 단어 번호는 2다. 입력 표에서 2번 행을 읽으면 [1, 2, 0]이 나온다. 표의 값은 계산을 따라갈 수 있게 미리 정했다.",
      mentions: ["cat", "단어 번호", "입력 표", "[1, 2, 0]"],
    },
    {
      label: "두 역할",
      title: "cat으로 saw를 맞힐 때는 표 두 개를 읽는다",
      subtitle: "2절 · 입력 단어와 예측할 단어",
      diagram: compare(cat, input, saw, output),
      takeaway: "**cat**은 입력 쪽에서, **saw**는 예측 대상 쪽에서 읽는다",
      narration: "문장 가운데의 cat과 바로 옆 saw를 고른다. 앞의 단어는 입력 W[2]에서, 뒤의 단어는 대상 U[3]에서 수를 꺼낸다.",
      mentions: ["cat", "saw", "입력 W[2]", "대상 U[3]"],
    },
    {
      label: "두 위치",
      title: "두 곳에 나타난 saw가 같은 번호를 받는다",
      subtitle: "3절 · red saw cat saw dog",
      diagram: compare(["왼쪽 saw", "위치 1"], ["번호 3", "cat 앞"], ["오른쪽 saw", "위치 3"], ["번호 3", "cat 뒤"]),
      takeaway: "두 **saw**의 위치는 1과 3이지만 둘 다 **번호 3**이다",
      narration: "맨 왼쪽 위치를 0으로 두면 왼쪽 saw는 위치 1, 오른쪽 saw는 위치 3이다. 가운데 cat을 기준으로 서로 다른 곳에 있는 같은 단어다.",
      mentions: ["왼쪽 saw", "오른쪽 saw", "번호 3", "cat"],
    },
    {
      label: "범위",
      title: "한 칸 더 보면 red와 dog도 이웃이 된다",
      subtitle: "4절 · 가운데 cat에서 양옆을 살펴보기",
      diagram: compare(["반경 1", "saw · saw"], ["이웃 두 곳", "위치 1, 3"], ["반경 2", "red와 dog 추가"], ["이웃 네 곳", "위치 0, 1, 3, 4"]),
      takeaway: "**반경 1**이면 이웃 두 곳, **반경 2**면 이웃 네 곳이다",
      narration: "반경 1이면 양옆의 saw 두 개를 고른다. 반경 2에서는 red와 dog가 추가된다. 어느 쪽이든 가운데 위치 2는 건너뛴다.",
      mentions: ["반경 1", "반경 2", "이웃 두 곳", "이웃 네 곳", "saw"],
    },
    {
      label: "다시 읽기",
      title: "같은 단어를 다시 만나면 같은 행을 읽는다",
      subtitle: "5절 · 위치와 번호를 따로 기록하는 이유",
      diagram: {
        nodes: [box("l", ["왼쪽 saw", "위치 1"], 0, 0, "base"), box("r", ["오른쪽 saw", "위치 3"], 0, 1, "base"), box("id", saw, 1, 0, "accent"), box("out", output, 1, 1, "store")],
        edges: [{ from: "l", to: "id" }, { from: "r", to: "id" }, { from: "id", to: "out" }],
        pulses: [{ from: "id", to: "out", kind: "payload" }],
        zoom,
        highlight: ["id", "out"],
      },
      takeaway: "같은 역할을 맡은 두 **saw**는 **대상 U[3]**을 함께 쓴다",
      narration: "왼쪽 saw와 오른쪽 saw를 모두 예측 대상으로 두었다. 단어 번호 3으로 같은 행을 읽으므로 두 위치에서 관측한 정보가 한 행에 모인다.",
      mentions: ["왼쪽 saw", "오른쪽 saw", "단어 번호 3", "대상 U[3]"],
    },
    {
      label: "용어",
      title: "어휘 목록에서 번호를 찾고 임베딩 표에서 값을 읽는다",
      subtitle: "6절 · 이미 따라온 두 동작의 이름",
      diagram: trace(cat, ["어휘 목록", "cat → 2"], ["임베딩 조회", "W의 2번 행"], input),
      takeaway: "**어휘 목록**은 번호를 주고 **임베딩 조회**는 벡터를 돌려준다",
      narration: "어휘 목록에서 cat을 찾으면 2가 나온다. 이 값으로 W의 2번 행을 읽는 동작을 임베딩 조회라고 한다.",
      mentions: ["어휘 목록", "cat", "W의 2번 행", "임베딩 조회"],
    },
    {
      label: "한 행",
      title: "다섯 자리 중 한 자리만 1로 두면 그 행만 남는다",
      subtitle: "7절 · 같은 행을 곱셈으로 고르는 원리",
      diagram: trace(cat, ["원핫 벡터", "0, 0, 1, 0, 0"], ["각 행에 곱함", "2번 행만 남음"], input),
      takeaway: "**원핫 벡터**의 1이 있는 자리가 읽을 행을 정한다",
      narration: "cat을 나타내는 원핫 벡터에서 맨 앞을 0번으로 세면 2번 자리만 1이다. 각 행에 그 자리의 수를 곱하고 더하면 [1, 2, 0]만 남는다.",
      mentions: ["cat", "원핫 벡터", "[1, 2, 0]"],
    },
    {
      label: "두 표",
      title: "같은 cat도 입력일 때와 맞힐 대상일 때 값이 다르다",
      subtitle: "8절 · 번호가 같아도 표에 따라 달라지는 값",
      diagram: compare(["입력 cat", "W의 2번 행"], input, ["대상 cat", "U의 2번 행"], ["대상 U[2]", "[2, 0, 1]"]),
      takeaway: "**입력 cat**과 **대상 cat**은 서로 다른 표의 2번 행을 읽는다",
      narration: "입력 cat은 [1, 2, 0]이고 대상 cat은 [2, 0, 1]이다. 이 예시는 두 역할에 서로 다른 값을 줄 수 있도록 표를 따로 둔다.",
      mentions: ["입력 cat", "대상 cat", "[1, 2, 0]", "[2, 0, 1]"],
    },
    {
      label: "중복",
      title: "두 번 본 cat과 saw를 두 쌍으로 기록한다",
      subtitle: "9절 · 위치를 고른 뒤 번호 읽기",
      diagram: compare(["위치 2 → 1", "cat → saw"], ["첫째 쌍", "2 → 3"], ["위치 2 → 3", "cat → saw"], ["둘째 쌍", "2 → 3"]),
      takeaway: "**첫째 쌍**과 **둘째 쌍**을 합치면 한 번의 관측을 잃는다",
      narration: "첫째 쌍은 위치 2에서 1로, 둘째 쌍은 위치 2에서 3으로 간다. 둘 다 cat에서 saw를 맞히지만 각각 한 건으로 센다.",
      mentions: ["첫째 쌍", "둘째 쌍", "cat", "saw"],
    },
    {
      label: "확률",
      title: "바로 옆은 매번 보지만 두 칸 밖은 절반만 본다",
      subtitle: "10절 · 반경 1과 2를 같은 확률로 뽑는 모형",
      diagram: compare(["거리 1", "양옆 saw"], ["포함 확률 1", "두 경우 모두"], ["거리 2", "red · dog"], ["포함 확률 ½", "두 경우 중 하나"]),
      takeaway: "**거리 1**은 언제나, **거리 2**는 두 경우 중 하나에서 뽑힌다",
      narration: "거리 1인 saw는 어느 쪽에서도 들어온다. 거리 2인 red와 dog는 큰 반경을 뽑을 때만 들어온다. 여기서는 두 경우의 확률이 같다고 가정했다.",
      mentions: ["거리 1", "거리 2", "두 경우 중 하나", "saw"],
    },
    {
      label: "논문",
      title: "논문의 화살표는 가운데 단어에서 이웃으로 향한다",
      subtitle: "11절 · 원 논문 그림 1의 Skip-gram",
      diagram: {
        nodes: [box("c", cat, 0, 0, "accent"), box("l", ["왼쪽 saw", "예측 대상 1"], 1, 0, "store"), box("r", ["오른쪽 saw", "예측 대상 2"], 1, 1, "store")],
        edges: [{ from: "c", to: "l" }, { from: "c", to: "r" }],
        pulses: [{ from: "c", to: "l", kind: "request" }, { from: "c", to: "r", kind: "request" }],
        zoom,
        highlight: ["l", "r"],
      },
      takeaway: "논문 그림에서는 **cat**으로 두 **saw**를 맞힌다",
      narration: "논문 그림의 가운데에 cat을 넣는다. 양옆을 한 칸씩 볼 때 예측할 단어는 왼쪽 saw와 오른쪽 saw다. 첫 단어와 마지막 단어에서는 한쪽 이웃만 남는다.",
      mentions: ["cat", "왼쪽 saw", "오른쪽 saw"],
    },
    {
      label: "PyTorch",
      title: "PyTorch는 요청받은 순서대로 행을 꺼낸다",
      subtitle: "12절 · Embedding에서 index_select까지",
      diagram: trace(["요청 번호", "2, 3, 3"], ["index_select", "0번 축에서 선택"], ["출력 순서", "W[2], W[3], W[3]"]),
      takeaway: "**요청 번호**에 3이 두 번 있으면 결과에도 W[3]이 두 번 나온다",
      narration: "기본 조건에서 일차원 요청 번호 2, 3, 3을 넣었다고 하자. index_select는 0번 축에서 세 행을 고른다. 출력 순서도 요청을 그대로 따른다.",
      mentions: ["요청 번호", "index_select", "0번 축", "출력 순서", "W[3]"],
    },
    {
      label: "문장 읽기",
      title: "저자의 C 코드는 줄바꿈에서 한 문장을 끝낸다",
      subtitle: "13절 · 파일에서 단어를 읽어 배열에 담기",
      diagram: trace(sentence, ["ReadWord", "공백과 줄바꿈"], ids, ["문장 끝", "번호 0에서 멈춤"]),
      takeaway: "**ReadWord**가 읽은 다섯 단어가 **1, 3, 2, 3, 4**로 저장된다",
      narration: "ReadWord는 공백과 줄바꿈을 구분한다. 이 관찰에서는 단어 번호를 미리 정하고 드문 단어를 제거하는 기능을 껐다. 문장 끝을 표시하는 0을 만나면 배열 채우기를 멈춘다.",
      mentions: ["ReadWord", "다섯 단어", "단어 번호", "1, 3, 2, 3, 4", "문장 끝"],
    },
    {
      label: "방향",
      title: "C 구현에서는 saw로 cat을 맞힌다",
      subtitle: "14절 · 두 역할을 바꿔 가정한 표에 대입한 결과",
      diagram: compare(["논문 cat → saw", "W[2]와 U[3]"], ["내적 2", "1×0 + 2×1 + 0×2"], ["코드 saw → cat", "W[3]과 U[2]"], ["내적 1", "0×2 + 1×0 + 1×1"]),
      takeaway: "**cat**과 **saw**의 역할을 바꾸자 내적이 2에서 1로 바뀌었다",
      narration: "논문 방향은 W[2]와 U[3]을 읽어 내적 2를 얻는다. 코드 방향은 W[3]과 U[2]를 읽어 내적 1을 얻는다. 두 값 모두 가정한 표로 직접 계산했다.",
      mentions: ["cat", "saw", "내적 2", "내적 1", "W[3]과 U[2]"],
    },
    {
      label: "관찰",
      title: "실제로 고른 이웃을 세니 모두 열 쌍이었다",
      subtitle: "15절 · 시작 상태를 0으로 둔 한 번의 관찰",
      diagram: trace(radii, pairs, ["관측한 합계", "10쌍"]),
      takeaway: "**위치별 쌍 수**를 더하면 1 + 3 + 2 + 3 + 1 = 10이다",
      narration: "이 실행에서 뽑힌 반경은 1, 2, 1, 2, 1이다. 문장 양 끝의 경계를 지키며 센 합계는 10쌍이다. 이 순서는 특정 실행에서 관찰한 결과다.",
      mentions: ["뽑힌 반경", "위치별 쌍 수", "10쌍"],
    },
    {
      label: "재현",
      title: "두 실행이 다르면 처음 어긋난 곳을 찾는다",
      subtitle: "16절 · 번호가 같아도 쌍의 수와 방향은 다를 수 있다",
      diagram: trace(sentence, ids, radii, ["이웃과 방향", "saw → cat"]),
      takeaway: "**단어 번호**가 같으면 다음으로 **뽑힌 반경**을 비교한다",
      narration: "다섯 단어와 단어 번호가 같다면 뽑힌 반경을 확인한다. 쌍의 개수까지 같아도 이웃과 방향을 대조해야 한다. 예를 들어 saw가 입력인지 cat이 입력인지가 중요하다.",
      mentions: ["다섯 단어", "단어 번호", "뽑힌 반경", "이웃과 방향", "saw", "cat"],
    },
    {
      label: "배포",
      title: "번호만 맞바꾸면 같은 표에서 엉뚱한 행을 읽는다",
      subtitle: "17절 · 배포 전에 확인할 어휘 목록과 두 표의 대응",
      diagram: compare(["원래 cat", "번호 2"], input, ["바뀐 cat", "번호 3"], ["입력 W[3]", "[0, 1, 1]"]),
      takeaway: "**cat**의 번호를 옮길 때는 두 표의 행도 함께 옮긴다",
      narration: "원래 cat은 [1, 2, 0]을 읽었다. 번호만 바뀐 cat은 [0, 1, 1]을 읽게 된다. 두 표의 크기는 그대로여서 크기 검사만으로는 놓치기 쉽다.",
      mentions: ["원래 cat", "바뀐 cat", "[1, 2, 0]", "[0, 1, 1]"],
    },
    {
      label: "한계",
      title: "행을 정확히 읽어도 단어의 뜻까지 검증할 수는 없다",
      subtitle: "18절 · 이 예시에서 확인할 수 있는 범위",
      diagram: compare(["확인한 것", "cat의 번호 2"], input, ["남은 질문", "cat과 dog의 관계"], ["추가 검증", "학습 자료와 평가"]),
      takeaway: "여기서 **확인한 것**은 조회 과정이다",
      narration: "cat의 번호 2로 [1, 2, 0]을 읽는 과정은 확인했다. cat과 dog가 어떤 관계인지는 남은 질문이다. 그 답에는 실제 학습 자료와 평가가 필요하다.",
      mentions: ["확인한 것", "cat", "[1, 2, 0]", "남은 질문", "학습 자료와 평가"],
    },
    {
      label: "복습",
      title: "처음 질문으로 돌아가 이웃의 위치를 짚어 본다",
      subtitle: "19절 · 중복, 예측 방향, 번호 교체를 다시 확인하기",
      diagram: compare(["왼쪽 saw", "위치 1"], ["첫째 쌍", "cat → saw"], ["오른쪽 saw", "위치 3"], ["둘째 쌍", "cat → saw"]),
      takeaway: "**saw**는 한 종류지만 **cat** 옆에서 두 번 관측됐다",
      narration: "왼쪽 saw와 오른쪽 saw는 각각 한 번씩 센다. 첫째 쌍과 둘째 쌍을 합치면 실제로 본 횟수가 사라진다. 두 단어의 역할이나 번호를 바꾸면 어떤 행을 읽게 될까?",
      mentions: ["왼쪽 saw", "오른쪽 saw", "첫째 쌍", "둘째 쌍", "cat"],
    },
  ],
};
