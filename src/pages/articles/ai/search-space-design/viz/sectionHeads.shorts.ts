import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/search-space-design의 절 머리 흐름 그림. 구체물은 학습률 범위 0.00001~0.1과 후보 P·Q다.
 * 절 본문 앞에서 그 절의 흐름을 먼저 보인다. 숫자는 모두 해당 절 본문의 값(대부분 설명용 가정)이다.
 */
type Box = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, from: string, tone?: ShortNode["tone"]];
interface Step {
  label: string;
  title: string;
  subtitle: string;
  /** 앞에서부터 그림에 놓는 상자 수 */
  show: number;
  takeaway: string;
  narration: string;
  mentions: readonly string[];
  /** 이 장면에서 바뀌는 상자의 역할 말 */
  roles?: Readonly<Record<string, string>>;
}

/** 상자를 장면마다 앞에서부터 더해 가며 from → 자기 선을 잇는다. 마지막으로 더한 상자가 켜진다. */
function flow(tag: string, question: string, boxes: readonly Box[], steps: readonly Step[]): Omit<ShortExplainerSpec, "id"> {
  return {
    tag,
    question,
    scenes: steps.map(({ show, roles, ...text }) => {
      const shown = boxes.slice(0, show);
      const nodes = shown.map(([key, label, role, col, row, , tone], i): ShortNode => ({ id: key, label, role: roles?.[key] ?? role, x: C[col], y: R[row], tone: tone ?? (i === shown.length - 1 ? "accent" : "base") }));
      const edges = shown.filter((box) => box[5] !== "").map((box) => ({ from: box[5], to: box[0] }));
      const last = edges[edges.length - 1];
      return { ...text, diagram: { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], highlight: [shown[shown.length - 1][0]] } };
    }),
  };
}

export const SSD_OVERVIEW: ShortExplainerSpec = {
  id: "space-overview",
  ...flow(
  "1절 뽑는 규칙",
  "같은 범위면 같나?",
  [
    ["range", "학습률 범위", ".00001~.1", 0, 0, ""],
    ["big", "큰 값 위주", "몰아서 시험", 0, 1, "range"],
    ["dec", "자릿수마다", "고르게 시험", 1, 1, "big"],
    ["feas", "조건 붙이기", "분기·메모리", 1, 2, "dec"],
  ],
  [
    { label: "범위만", title: "범위만 말해서는 실험이 안 정해진다", subtitle: "작은 수부터 큰 수까지", show: 2, takeaway: "**학습률 범위**만으로는 부족하다", narration: "학습률 범위를 정해도 큰 값 위주로 뽑을 수 있다.", mentions: ["학습률 범위", "큰 값 위주"] },
    { label: "다른 뽑기", title: "같은 범위에 두 가지 뽑기가 있다", subtitle: "비중의 차이", show: 3, takeaway: "**자릿수마다** 뽑는 방법도 있다", narration: "큰 값 위주 대신 자릿수마다 비슷한 횟수를 뽑을 수 있다.", mentions: ["큰 값 위주", "자릿수마다"] },
    { label: "후보 제안", title: "분기와 메모리 조건을 붙인다", subtitle: "실행 가능한 후보", show: 4, takeaway: "**조건 붙이기**까지가 탐색 공간이다", narration: "뽑은 값에는 학습 방법별 선택 항목과 메모리 한도라는 조건 붙이기가 필요하다.", mentions: ["조건 붙이기"] },
  ],
  ),
};

export const SSD_INSIDE: ShortExplainerSpec = {
  id: "space-inside",
  ...flow(
  "4절 값 적기",
  "값 하나에 뭘 붙이나?",
  [
    ["lr", "학습률", "양의 실수", 0, 0, ""],
    ["depth", "깊이", "정수 규칙", 0, 1, "lr"],
    ["sgd", "SGD", "momentum 있음", 1, 1, "depth"],
    ["other", "다른 분기", "항목 없음", 1, 2, "sgd"],
  ],
  [
    { label: "모양", title: "학습률과 깊이의 모양이 다르다", subtitle: "실수와 정수", show: 2, takeaway: "**깊이**는 정수 생성 규칙을 따로 둔다", narration: "학습률은 양의 실수이고, 깊이는 실수를 반올림하지 않고 정수 규칙으로 만든다.", mentions: ["학습률", "깊이"] },
    { label: "분기", title: "SGD를 골랐을 때만 momentum이 생긴다", subtitle: "조건부 항목", show: 3, takeaway: "**SGD** 분기에서만 momentum이 있다", narration: "학습 방법에서 SGD를 고르면 momentum을 만든다.", mentions: ["SGD"] },
    { label: "0 채우기", title: "없는 항목을 0으로 채우지 않는다", subtitle: "0과 없음", show: 4, takeaway: "**다른 분기**의 0은 실제 0과 헷갈린다", narration: "다른 분기에 0을 채우면 momentum 0을 고른 경우와 구별하기 어렵다.", mentions: ["다른 분기"] },
  ],
  ),
};

export const SSD_WHY: ShortExplainerSpec = {
  id: "space-why",
  ...flow(
  "5절 뽑는 몫",
  "몫은 어디로 가나?",
  [
    ["low", "작은 구간", ".00001~.0001", 0, 0, ""],
    ["high", "큰 구간", ".01~.1", 0, 1, "low"],
    ["share", "몫 차이", "1,000배 길이", 1, 1, "high", "warn"],
    ["dup", "중복 후보", "기록만 다름", 1, 2, "share"],
  ],
  [
    { label: "길이", title: "두 구간의 길이가 크게 다르다", subtitle: "균등 추첨", show: 2, takeaway: "**큰 구간**이 1,000배 길다", narration: "보통 균등 추첨에서 작은 구간과 큰 구간의 길이는 1,000배 차이다.", mentions: ["작은 구간", "큰 구간"] },
    { label: "몫", title: "긴 구간이 추첨을 더 가져간다", subtitle: "의도한 것인가", show: 3, takeaway: "**몫 차이**는 의도한 것인지 확인한다", narration: "곱셈 비율로 비교하고 싶었다면 이 몫 차이가 의도인지 확인한다.", mentions: ["몫 차이"] },
    { label: "중복", title: "안 쓰는 항목을 붙이면 기록만 늘어난다", subtitle: "조합 늘리기", show: 4, takeaway: "**중복 후보**는 실행은 같고 기록만 다르다", narration: "모든 분기에 안 쓰는 선택 항목을 붙이면 실행은 같고 기록만 다른 중복 후보가 생긴다.", mentions: ["중복 후보"] },
  ],
  ),
};

export const SSD_TERMS: ShortExplainerSpec = {
  id: "space-terms",
  ...flow(
  "6절 용어",
  "이름은 무엇인가?",
  [
    ["type", "type", "정수·실수·목록", 0, 0, ""],
    ["log", "log scale", "로그 좌표", 0, 1, "type"],
    ["cond", "conditional", "하위 값 열기", 1, 1, "log"],
    ["rev", "revision", "개정 번호", 1, 2, "cond"],
  ],
  [
    { label: "모양", title: "값의 모양이 type이다", subtitle: "첫 이름", show: 2, takeaway: "**type**과 **log scale**은 다른 것이다", narration: "type은 정수인지 실수인지 목록인지이고, log scale은 곱셈 비율을 고르게 보려는 좌표다.", mentions: ["type", "log scale"] },
    { label: "조건", title: "상위 선택에 따라 하위 값을 연다", subtitle: "조건부 공간", show: 3, takeaway: "**conditional** 규칙이 하위 값을 연다", narration: "상위 선택에 따라 하위 값을 여는 규칙이 conditional space다.", mentions: ["conditional"] },
    { label: "개정", title: "공간이 바뀌면 번호를 남긴다", subtitle: "search-space revision", show: 4, takeaway: "**revision**을 남겨야 분포를 읽는다", narration: "형태·범위·분기·제약을 고정한 번호가 revision이다.", mentions: ["revision"] },
  ],
  ),
};

export const SSD_SCALE: ShortExplainerSpec = {
  id: "space-scale",
  ...flow(
  "7절 로그 좌표",
  "가운데는 얼마?",
  [
    ["ends", "두 끝", "−5와 −1", 0, 0, ""],
    ["u", "u=0.5", "−3", 0, 1, "ends"],
    ["value", "원래 값", "0.001", 1, 1, "u"],
    ["share", "네 구간", "각 25%", 1, 2, "value"],
  ],
  [
    { label: "좌표", title: "두 끝을 10의 지수로 바꾼다", subtitle: "밑이 10", show: 2, takeaway: "**두 끝**의 좌표는 −5와 −1이다", narration: "두 끝 0.00001과 0.1의 좌표는 −5와 −1이고 u=0.5의 좌표는 −3이다.", mentions: ["두 끝", "u=0.5"] },
    { label: "복원", title: "좌표를 원래 단위로 되돌린다", subtitle: "exp로 복원", show: 3, takeaway: "**원래 값**은 0.001이다", narration: "10의 −3제곱이 원래 값 0.001이다.", mentions: ["원래 값"] },
    { label: "비중", title: "같은 로그 길이에 같은 확률", subtitle: "균등 로그 추첨", show: 4, takeaway: "**네 구간**은 각각 25%다", narration: "네 구간의 로그 길이가 같아 균등 로그 추첨에서 각각 25%다. 0과 음수에는 못 쓴다.", mentions: ["네 구간"] },
  ],
  ),
};

export const SSD_GATE: ShortExplainerSpec = {
  id: "space-gate",
  ...flow(
  "8절 두 관문",
  "P와 Q 중 누가?",
  [
    ["branch", "분기 검사", "의미 확인", 0, 0, ""],
    ["mem", "메모리 검사", "상한 20GB", 0, 1, "branch"],
    ["p", "P 18GB", "1×1=1", 1, 1, "mem"],
    ["q", "Q 22GB", "1×0=0", 1, 2, "p", "warn"],
  ],
  [
    { label: "두 검사", title: "분기와 자원을 각각 확인한다", subtitle: "AND로 결합", show: 2, takeaway: "**분기 검사**와 **메모리 검사**를 곱한다", narration: "분기 검사와 메모리 검사는 각각 0 또는 1이고 둘을 곱한다.", mentions: ["분기 검사", "메모리 검사"] },
    { label: "P", title: "P는 두 검사를 모두 통과한다", subtitle: "18≤20", show: 3, takeaway: "**P 18GB**는 1이다", narration: "P 18GB는 momentum이 있고 18≤20이라 1×1=1이다.", mentions: ["P 18GB"] },
    { label: "Q", title: "Q는 메모리에서 0이 된다", subtitle: "22≤20 거짓", show: 4, takeaway: "**Q 22GB**는 0으로 빠진다", narration: "Q 22GB는 분기가 맞아도 22≤20이 거짓이라 0이다.", mentions: ["Q 22GB"] },
  ],
  ),
};

export const SSD_PAPER: ShortExplainerSpec = {
  id: "space-paper",
  ...flow(
  "9절 공식 예제",
  "원문과 같은가?",
  [
    ["orig", "원문 범위", "1e-5~1e-2", 0, 0, ""],
    ["third", "세 구간", "각 1/3", 0, 1, "orig"],
    ["mine", "고친 설정", "네 구간 1/4", 1, 1, "third"],
    ["rand", "Random", "균등 추첨 지정", 1, 2, "mine"],
  ],
  [
    { label: "원문", title: "원문 한 줄은 상한이 0.01이다", subtitle: "Optuna 4.5.0", show: 2, takeaway: "**원문 범위**는 세 구간이다", narration: "원문 범위는 1e-5~1e-2라서 균등 로그 추첨이면 세 구간이 각 1/3이다.", mentions: ["원문 범위", "세 구간"] },
    { label: "수정", title: "네 구간 사례는 별도 설정이다", subtitle: "high를 1e-1로", show: 3, takeaway: "**고친 설정**은 원문과 섞지 않는다", narration: "high를 1e-1로 바꾼 고친 설정은 각 1/4이다.", mentions: ["고친 설정"] },
    { label: "방법", title: "뽑는 방법까지 지정해야 25%다", subtitle: "TPE는 다르다", show: 4, takeaway: "**Random** 추첨을 함께 지정한다", narration: "log=True만으로는 25%가 안 되므로 RandomSampler 같은 Random 추첨을 지정한다.", mentions: ["Random"] },
  ],
  ),
};

export const SSD_VERSION: ShortExplainerSpec = {
  id: "space-version",
  ...flow(
  "10절 코드 분기",
  "어떤 항목이 생기나?",
  [
    ["clf", "분류기 선택", "조건 앞", 0, 0, ""],
    ["svc", "SVC", "svc_c 제안", 0, 1, "clf"],
    ["rf", "RandomForest", "호출 안 함", 1, 1, "svc"],
    ["rev", "새 개정", "범위·방법", 1, 2, "rf"],
  ],
  [
    { label: "SVC", title: "SVC 가지에서 svc_c를 제안한다", subtitle: "공식 예제", show: 2, takeaway: "**SVC**일 때만 svc_c가 있다", narration: "분류기 선택이 SVC면 svc_c를 제안한다.", mentions: ["분류기 선택", "SVC"] },
    { label: "다른 가지", title: "RandomForest는 이 호출을 지나지 않는다", subtitle: "같은 코드 다른 가지", show: 3, takeaway: "**RandomForest** 가지에는 svc_c가 없다", narration: "RandomForest를 고르면 이 호출을 지나지 않는다.", mentions: ["RandomForest"] },
    { label: "개정", title: "공간을 넓히면 새 번호를 남긴다", subtitle: "상한이 반복 선택될 때", show: 4, takeaway: "**새 개정**에 범위와 방법을 적는다", narration: "상한이 반복 선택되면 실패 분포와 작은 사전 실험을 본 뒤 새 개정을 남긴다.", mentions: ["새 개정"] },
  ],
  ),
};

export const SSD_BOUND: ShortExplainerSpec = {
  id: "space-bound",
  ...flow(
  "11절 실행 뒤",
  "통과면 안전한가?",
  [
    ["est", "예상 18GB", "사전 통과", 0, 0, ""],
    ["real", "실제 21GB", "실행 실패", 0, 1, "est", "warn"],
    ["log", "FAIL 기록", "지우지 않음", 1, 1, "real"],
    ["dist", "실효 분포", "탈락률 반영", 1, 2, "log"],
  ],
  [
    { label: "통과", title: "예상 18GB는 상한 아래다", subtitle: "예상치", show: 2, takeaway: "**예상 18GB**여도 **실제 21GB**일 수 있다", narration: "예상 18GB로 통과했지만 실제 21GB를 쓰면 실패할 수 있다.", mentions: ["예상 18GB", "실제 21GB"] },
    { label: "남김", title: "실패 실행을 지우지도 바꾸지도 않는다", subtitle: "측정과 상태", show: 3, takeaway: "**FAIL 기록**에 실제 측정을 남긴다", narration: "이 실패는 FAIL 기록으로 실제 측정과 상태를 남긴다. 여유분은 따로 설계한다.", mentions: ["FAIL 기록"] },
    { label: "분포", title: "버리고 다시 뽑으면 분포가 바뀐다", subtitle: "분기별 탈락률", show: 4, takeaway: "**실효 분포**는 원래 추첨 비중과 다르다", narration: "무효 후보를 버리고 다시 뽑으면 제약 통과 조건이 붙은 실효 분포가 된다.", mentions: ["실효 분포"] },
  ],
  ),
};
