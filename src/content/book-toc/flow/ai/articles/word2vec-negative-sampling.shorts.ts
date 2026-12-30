// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 sgns, 장면 8 gradient, 장면 9 noise, 장면 10 count-prior, 장면 11 duplicates, 장면 12 subsampling, 장면 13 paper-negative-sampling, 장면 14 source-noise, 장면 15 source-update, 장면 16 source-policy, 장면 17 source-filter, 장면 18 limits, 장면 19 review
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/word2vec-negative-sampling. 장면 i ↔ 본문 절(위 주석, 순서 그대로).
 * 장 흐름 2장의 Word2Vec 칸(C1·R0, 222·25)에서 갈라지는 곁가지다. 주인공은 장 흐름의 ‘cat’(번호 2)이다.
 */
const ZOOM = { path: ["1권 이론", "단어 벡터", "Negative sampling"], origin: { x: 222, y: 25 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

function scene(label: string, title: string, subtitle: string, reqRole: string, steps: readonly Spec[], takeaway: string, narration: string, mentions: readonly string[], textOnly: readonly string[] = []) {
  const nodes: ShortNode[] = [{ id: "req", label: "cat", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  const edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: [{ from: steps.length > 1 ? SLOTS[steps.length - 2].id : "req", to: last, kind: "payload" as const }],
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
    // 다른 장면의 상자 이름이 설명 문장에 낱말로만 나온 것(값을 말할 뿐 새 상자가 아니다).
    ...(textOnly.length ? { textOnly } : {}),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-w2v-negative",
  tag: "뽑아 비교하기",
  question: "단어를 몇 개만 뽑아 비교해도 학습할 수 있을까?",
  scenes: [
    scene(
      "개요",
      "saw에 cat, red, dog를 하나씩 짝지어 본다",
      "1절 · cat은 문장에서 고르고 red와 dog는 따로 뽑았다",
      "단어 번호 2",
      [["관찰한 짝", "saw → cat"], ["뽑은 둘", "red·dog"], ["세 점수", "모두 1"], ["표시", "cat 1, red·dog 0"]],
      "**관찰한 짝**에는 1을, **뽑은 둘**에는 각각 0을 표시한다",
      "saw 바로 옆에서 본 cat에 1을 표시한다. 따로 뽑은 red와 dog에는 각각 0을 표시한다. 세 점수는 모두 1이지만, 어디서 고른 단어인지에 따라 벌점을 매기는 방법이 달라진다.",
      ["cat", "관찰한 짝", "뽑은 둘", "세 점수"],
    ),
    scene(
      "상자",
      "문장과 추첨표가 다른 일을 한다",
      "2절 · 두 입구",
      "현재 위치",
      [["문장", "짝 만들기"], ["추첨표", "비교 대상"], ["표시", "관찰·추첨"], ["두 표", "고칠 양"]],
      "**표시**에 따라 **두 표**를 고친다",
      "문장은 짝을, 추첨표는 비교 대상을 만든다. 표시를 붙여 두 표에 고칠 양을 보낸다.",
      ["표시", "두 표"],
    ),
    scene(
      "사례",
      "saw→cat 관찰과 red·dog 비교",
      "3절 · 다섯 단어",
      "번호 2",
      [["saw 입력", "[0,1,1]"], ["cat 관찰", "점수 1"], ["red 비교", "점수 1"], ["dog 비교", "점수 1"]],
      "**red 비교**와 **dog 비교**도 점수는 1이다",
      "saw 입력으로 cat 관찰, red 비교, dog 비교를 계산하면 점수가 모두 1이다. 표시는 1·0·0이다.",
      ["red 비교", "dog 비교"],
      ["표시"],
    ),
    scene(
      "그림",
      "관찰 하나에 비교 둘을 붙인다",
      "4절 · 방향",
      "cat",
      [["관찰", "올리기"], ["red·dog", "내리기"], ["공유 입력", "saw 한 줄"]],
      "**공유 입력** saw에 세 기여가 모인다",
      "관찰은 올리고 red·dog는 내리는 방향이다. 공유 입력 saw 한 줄에 셋이 모인다.",
      ["red·dog", "공유 입력"],
      ["입력 saw"],
    ),
    scene(
      "이유",
      "비교를 줄이면 묻는 질문도 바뀐다",
      "5절 · 이진 질문",
      "관찰 대상",
      [["saw 입력", "[0,1,1]"], ["전체 비교", "확률 나눔"], ["짝마다", "관찰인가?"], ["합 2.19", "1 넘음"]],
      "**짝마다** 따로 묻는 값이라 **합 2.19**도 정상이다",
      "전체 비교는 확률을 나눠 갖지만, 지금은 짝마다 묻는다. saw 입력으로 얻은 점수는 셋 다 1이다. 점수 1을 확률로 바꾸면 약 0.73이고 세 값의 합은 약 2.19다.",
      ["짝마다", "합 2.19"],
    ),
    scene(
      "이름",
      "positive, negative, SGNS, subsampling",
      "6절 · 역할의 이름",
      "cat",
      [["positive", "관찰 쌍"], ["negative", "뽑은 비교"], ["SGNS", "이진 손실"], ["subsampling", "출현 버리기"]],
      "**SGNS**와 **subsampling**은 다른 단계다",
      "positive는 관찰, negative는 뽑은 비교다. SGNS는 손실이고 subsampling은 출현을 버리는 작업이다.",
      ["SGNS", "subsampling"],
    ),
    scene(
      "손실",
      "cat의 벌점은 약 0.31, red와 dog는 각각 약 1.31이다",
      "7절 · 세 점수",
      "s=1",
      [["관찰 벌점", "0.313"], ["추첨 벌점", "1.313"], ["합", "k+1개 항"]],
      "**추첨 벌점**이 같은 점수에도 더 크다",
      "세 단어의 점수가 모두 1이면 cat의 관찰 벌점은 약 0.313이다. red와 dog의 추첨 벌점은 각각 약 1.313이다. 여기서는 뽑은 단어 k개를 모두 쓰므로 관찰한 한 건까지 벌점 k+1개를 더한다.",
      ["추첨 벌점", "합"],
    ),
    scene(
      "기울기",
      "오차 σ−y를 두 표에 돌려준다",
      "8절 · 행마다",
      "p=0.73",
      [["오차", "σ−y"], ["saw 입력", "세 기여 합"], ["대상 줄", "각자 오차"]],
      "**saw 입력**은 합을, **대상 줄**은 자기 몫을 받는다",
      "오차 σ−y에 맞은편 행을 곱한다. saw 입력은 세 기여를 더하고 대상 줄은 자기 몫만 받는다.",
      ["saw 입력", "대상 줄"],
    ),
    scene(
      "분포",
      "saw가 20번 중 16번 나왔는데 추첨 확률은 왜 2/3일까?",
      "9절 · 각 횟수를 3/4제곱한 뒤 바뀐 값들의 합으로 나눈다",
      "출현 1회",
      [["saw의 비중", "16/20"], ["각각 3/4승", "16 → 8, 1 → 1"], ["추첨 확률 q", "8/12 = 2/3"]],
      "saw의 **추첨 확률 q**는 8을 전체 합 12로 나눈 **2/3**이다",
      "이번에는 자료 전체에서 saw가 16번, cat을 비롯한 나머지 네 항목이 한 번씩 나왔다고 하자. saw의 비중은 16/20이다. 각 횟수를 3/4승하면 16은 8이 되고 1은 그대로다. 모두 더하면 8+1+1+1+1=12이므로 saw를 뽑을 확률은 8/12이다.",
      ["cat", "saw의 비중", "3/4승", "추첨 확률 q", "2/3"],
    ),
    scene(
      "비중",
      "k를 늘리면 최적 점수도 바뀐다",
      "10절 · 비중",
      "k=2",
      [["관찰 비중", "1/(k+1)"], ["k=5", "1/6"], ["k=20", "1/21"]],
      "**k=5**와 **k=20**은 학습 목적이 다르다",
      "관찰 비중은 1/(k+1)이라 k=5면 1/6, k=20이면 1/21이고 최적 점수가 옮겨 간다.",
      ["k=5", "k=20"],
    ),
    scene(
      "중복",
      "cat이 또 뽑히면 점수가 내려갈 수도",
      "11절 · 반대 라벨",
      "cat",
      [["관찰 cat", "표시 1"], ["뽑은 cat", "표시 0"], ["미분", "2σ−1"]],
      "**미분** 2σ−1이 양수면 점수가 내려간다",
      "관찰 cat과 뽑은 cat이 겹치면 미분은 2σ−1이다. s=1에서 양수라 점수가 내려간다.",
      ["뽑은 cat", "미분"],
    ),
    scene(
      "제거",
      "출현을 지우면 이웃부터 바뀐다",
      "12절 · red cat",
      "red saw cat",
      [["지우기", "saw 둘·dog"], ["남음", "red cat"], ["새 이웃", "red"]],
      "**남음** red cat에서 **새 이웃**은 red다",
      "두 saw와 dog를 지우면 남음은 red cat이고, cat의 새 이웃은 red다.",
      ["남음", "새 이웃"],
    ),
    scene(
      "논문",
      "식 (4)의 기대값과 세 비교",
      "13절 · 식과 실험",
      "q",
      [["식 (4)", "기대 k개"], ["세 비교", "한 추첨"], ["표 1", "당시 자료"]],
      "**표 1**은 당시 자료의 결과다",
      "식 (4)는 기대값 k개를 더한다. 이번 세 비교는 한 추첨 결과고, 표 1은 당시 자료다.",
      ["세 비교", "표 1"],
    ),
    scene(
      "추첨표",
      "원본이 1억 칸 표를 만든다",
      "14절 · 실제 C",
      "1,1,1,16,1",
      [["0.75승", "무게 12"], ["1억 칸", "번호 반복"], ["표 크기", "400MB"]],
      "**1억 칸** 표의 **표 크기**는 400MB다",
      "빈도를 0.75승해 1억 칸 표를 만들고, 표 크기는 400MB다.",
      ["1억 칸", "표 크기"],
      ["빈도"],
    ),
    scene(
      "갱신",
      "원본 한 쌍은 대상 줄부터 바꾼다",
      "15절 · 521–542행",
      "seed 43",
      [["표 조회", "red·dog"], ["대상 줄", "즉시"], ["입력 saw", "끝에 한 번"]],
      "**대상 줄**은 즉시, **입력 saw**는 끝에 바뀐다",
      "seed 43의 표 조회에서 red·dog가 나오고, 대상 줄은 즉시, 입력 saw는 끝에 한 번 바뀐다.",
      ["대상 줄", "입력 saw"],
    ),
    scene(
      "중복 실행",
      "제안 6번이 음수 갱신 5번이 된다",
      "16절 · seed 0",
      "k=6",
      [["제안", "dog·saw×4·cat"], ["음수 갱신", "5회"], ["내적", "6회"]],
      "**음수 갱신** 5회, **내적** 6회다",
      "제안 여섯 중 cat은 건너뛰어 음수 갱신 5회, 내적 6회다.",
      ["음수 갱신", "내적"],
    ),
    scene(
      "제거 실행",
      "원본은 다섯 단어 중 둘만 남긴다",
      "17절 · 408–414행",
      "t=0.008",
      [["비교값", "saw .11"], ["난수", "더 크면 버림"], ["남은 번호", "1과 2"]],
      "**난수**가 크면 버려 **남은 번호**는 1과 2다",
      "saw 비교값 .11을 난수가 넘으면 버려 남은 번호는 1과 2다.",
      ["난수", "남은 번호"],
    ),
    scene(
      "재현",
      "같은 실행과 좋은 표현은 다르다",
      "18절 · 조건",
      "seed",
      [["고정", "자료·표"], ["기록", "k·q·제거"], ["평가", "품질 별도"]],
      "**평가**는 **기록**과 따로 한다",
      "자료와 표를 고정하고 k·q·제거를 기록한다. 품질 평가는 따로 해야 한다.",
      ["기록", "평가"],
    ),
    scene(
      "예측",
      "겹침, 채택 수, 남은 이웃",
      "19절 · 세 문제",
      "다음",
      [["cat 겹침", "점수?"], ["k=6", "채택 수?"], ["red cat", "이웃?"]],
      "**k=6**과 **red cat**을 먼저 맞혀 본다",
      "cat이 겹치면 점수는, k=6이면 채택 수는, red cat만 남으면 이웃은 무엇인지 예측한다.",
      ["k=6", "red cat"],
    ),
  ],
};
