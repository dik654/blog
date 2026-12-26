// 장면 1 overview, 2 black-box, 3 small-case, 4 inside-space, 5 why-scale, 6 space-terms, 7 scale, 8 conditional-space, 9 paper-optuna-space, 10 versioning, 11 boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/search-space-design(4권 1부 6.2). 장 흐름의 "탐색 공간" 칸(C1·R1)을 확대한 그림이다.
 * 주인공 ‘자료 한 행’(분홍 원)은 C0·R0에 있고, 절마다 그 행이 겪는 일이 다음 모양으로 바뀐다. 숫자는 모두 글의 값(대부분 설명용 가정)이다.
 */
const ZOOM = { path: ["자료에서 모델", "탐색·앙상블", "탐색 공간"], origin: { x: 222, y: 99 } } as const;

type Tone = ShortNode["tone"];
type Box = readonly [label: string, role: string, tone?: Tone];
const SLOTS = [
  { id: "a", x: C[1], y: R[0] },
  { id: "b", x: C[1], y: R[1] },
  { id: "c", x: C[0], y: R[1] },
  { id: "d", x: C[0], y: R[2] },
] as const;

/** 자료 한 행에서 a→b→c→d로 이어지는 같은 길. */
function scene(label: string, title: string, subtitle: string, rowRole: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [{ id: "row", label: "자료 한 행", role: rowRole, x: C[0], y: R[0], tone: "accent" }];
  boxes.forEach(([l, role, tone], i) => nodes.push({ ...SLOTS[i], label: l, role, tone: tone ?? (i === boxes.length - 1 ? "accent" : "base") }));
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "row" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...last, kind: "request" as const }], zoom: ZOOM, highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-space",
  tag: "6.2 탐색 공간",
  question: "무엇을 자주 뽑나?",
  scenes: [
    scene("같은 범위", "범위가 같아도 뽑는 곳은 다르다", "1절 · 학습률 범위", "점수를 잼", [["학습률", ".00001~.1"], ["큰 값 위주", "한쪽에 몰림"], ["자릿수마다", "비슷한 횟수"]], "같은 **학습률** 범위도 **자릿수마다** 뽑을 수 있다", "자료 한 행의 손실을 재는 시험에서 학습률을 정한다. 큰 값 위주로 뽑을지 자릿수마다 뽑을지에 따라 시험이 달라진다.", ["자료 한 행", "학습률", "큰 값 위주", "자릿수마다"]),
    scene("네 걸음", "모양, 비중, 항목, 검사의 순서다", "2절 · 입력에서 후보까지", "예산을 씀", [["모양 정함", "정수·실수"], ["비중 정함", "좌표를 고름"], ["항목 생성", "필요한 것만"], ["검사", "조합·자원"]], "**모양 정함**에서 시작해 **검사**로 끝난다", "모양 정함과 비중 정함을 거쳐 항목 생성을 하고, 마지막에 조합과 자원을 검사한다.", ["모양 정함", "비중 정함", "항목 생성", "검사"]),
    scene("가운데", "같은 가운데가 0.050005와 0.001이다", "3절 · P는 통과, Q는 제외", "학습에 쓰임", [["보통 평균", "0.050005"], ["로그 가운데", "0.001"], ["P 18GB", "통과"], ["Q 22GB", "제외", "warn"]], "**로그 가운데**는 0.001, **보통 평균**은 0.050005다", "0.00001부터 0.1까지의 보통 평균은 0.050005이고 로그 가운데는 0.001이다. 상한 20GB에서 P 18GB는 통과하고 Q 22GB는 빠진다.", ["보통 평균", "로그 가운데", "P 18GB", "Q 22GB"]),
    scene("기록", "한 숫자에도 네 가지를 붙인다", "4절 · 모양과 조건", "특징이 됨", [["학습률", "양의 실수"], ["깊이", "정수 규칙"], ["SGD", "momentum"], ["다른 분기", "항목 없음"]], "**SGD**에만 momentum이 있고 **다른 분기**에는 없다", "학습률은 양의 실수, 깊이는 정수 규칙을 따른다. SGD를 골랐을 때만 momentum을 만들고 다른 분기에는 항목 없음이 맞다.", ["학습률", "깊이", "SGD", "다른 분기"]),
    scene("몫 이동", "조합을 늘리면 뽑는 몫이 옮겨 간다", "5절 · 1,000배 긴 구간", "예산을 씀", [["큰 구간", ".01~.1"], ["작은 구간", ".00001~.0001"], ["길이 차", "1,000배", "warn"], ["무효 조합", "비중 변동"]], "**큰 구간**은 작은 구간보다 1,000배 길다", "보통 균등 추첨에서 큰 구간은 작은 구간보다 1,000배 길어 몫을 더 가져간다. 무효 조합을 늘려도 비중이 바뀐다.", ["큰 구간", "작은 구간", "무효 조합"]),
    scene("이름", "형태, 좌표, 조건에 이름을 붙인다", "6절 · 용어", "후보에 적힘", [["type", "정수·실수·목록"], ["log scale", "로그 좌표"], ["conditional", "하위 값 열기"], ["revision", "개정 번호"]], "**conditional** 규칙이 하위 값을 연다", "type은 값의 모양, log scale은 좌표, conditional은 상위 선택에 따라 여는 규칙이다. 바꿀 때는 revision을 남긴다.", ["type", "log scale", "conditional", "revision"]),
    scene("로그 계산", "로그 가운데를 원래 값으로 돌린다", "7절 · u=0.5", "손실에 반영", [["두 끝", "−5와 −1"], ["u=0.5", "−3"], ["원래 값", "0.001"], ["네 구간", "각 25%"]], "**u=0.5**는 0.001이 되고 **네 구간**은 25%씩이다", "두 끝의 좌표 −5와 −1에서 u=0.5는 −3, 원래 값 0.001이다. 균등 로그 추첨이면 네 구간은 각각 25%다.", ["두 끝", "u=0.5", "원래 값", "네 구간"]),
    scene("두 관문", "분기와 메모리를 모두 통과해야 한다", "8절 · 상한 20GB", "검증에 쓰임", [["분기 검사", "1"], ["메모리 검사", "18≤20"], ["P", "1×1=1"], ["Q", "1×0=0", "warn"]], "**P**는 1, **Q**는 0이다", "분기 검사가 1이고 메모리 검사가 18≤20이면 P는 1×1=1이다. Q는 22≤20이 거짓이라 0이다.", ["분기 검사", "메모리 검사", "P", "Q"]),
    scene("공식 예", "원문 상한 0.01은 글의 0.1과 다르다", "9절 · Optuna 4.5.0", "예제 밖", [["원문 범위", "1e-5~1e-2"], ["세 구간", "각 1/3"], ["고친 설정", "네 구간 1/4"], ["TPE", "비중 달라짐", "warn"]], "**원문 범위**는 구간이 셋이다", "원문 범위는 1e-5~1e-2라 세 구간이 각 1/3이다. 고친 설정은 네 구간 1/4이며, TPE는 앞 관측에 따라 비중을 바꾼다.", ["원문 범위", "고친 설정", "TPE"]),
    scene("분기 코드", "SVC 가지에서만 svc_c를 뽑는다", "10절 · 조건부 생성", "모델에 입력", [["SVC", "svc_c 제안"], ["RandomForest", "호출 안 함"], ["SGD", "momentum"], ["새 개정", "범위·방법"]], "**SVC** 가지에서만 svc_c가 생긴다", "공식 예제는 SVC에서만 svc_c를 제안하고 RandomForest는 지나지 않는다. 우리 SGD도 같은 구조다. 공간을 넓히면 새 개정을 남긴다.", ["SVC", "RandomForest", "SGD", "새 개정"]),
    scene("실행 뒤", "예상 18GB가 실제 21GB일 수 있다", "11절 · 한계", "학습 중 실패", [["예상 18GB", "통과"], ["실제 21GB", "실패", "warn"], ["FAIL 기록", "지우지 않음"], ["실효 분포", "탈락률 반영"]], "**실제 21GB**의 실패는 **FAIL 기록**으로 남긴다", "예상 18GB로 통과한 후보가 실제 21GB를 쓰면 FAIL 기록을 남긴다. 무효 후보를 버리고 다시 뽑으면 실효 분포가 달라진다.", ["예상 18GB", "실제 21GB", "FAIL 기록", "실효 분포"]),
  ],
};
