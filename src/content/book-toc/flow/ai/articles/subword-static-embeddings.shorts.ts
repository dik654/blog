// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 ngrams, 장면 8 collisions, 장면 9 static-contextual, 장면 10 paper-fasttext, 장면 11 source-rows, 장면 12 source-hash, 장면 13 source-vector, 장면 14 source-update, 장면 15 unicode, 장면 16 release, 장면 17 evaluation, 장면 18 limits, 장면 19 review
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/subword-static-embeddings. 장면 i ↔ 본문 절(위 주석, 순서 그대로).
 * 장 흐름 2장의 입력 벡터 칸(C1·R1, 222·99)에서 갈라지는 곁가지다. 주인공은 조각으로 읽는 ‘runs’다.
 */
const ZOOM = { path: ["1권 이론", "단어 벡터", "Subword"], origin: { x: 222, y: 99 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

function scene(label: string, title: string, subtitle: string, reqRole: string, steps: readonly Spec[], takeaway: string, narration: string, mentions: readonly string[], textOnly: readonly string[] = []) {
  const nodes: ShortNode[] = [{ id: "req", label: "runs", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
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
  id: "flow-subword",
  tag: "글자 조각",
  question: "없는 단어는 어떻게?",
  scenes: [
    scene(
      "개요",
      "사전에 없는 runs에도 숫자를 붙인다",
      "1절 · 사전에 run만 있고 runs가 없을 때",
      "사전 밖",
      [["전용 줄", "없음"], ["글자 조각", "공유"], ["평균", "(1.75,1)"]],
      "**글자 조각**의 **평균**으로 숫자를 만든다",
      "runs에는 전용 행이 없다. 글자 조각에 해당하는 행을 읽어 평균을 내면 이 예에서는 (1.75, 1)이라는 벡터가 나온다.",
      ["글자 조각", "평균"],
    ),
    scene(
      "상자",
      "문자열이 조각, 주소, 줄로 바뀐다",
      "2절 · 네 단계",
      "입력",
      [["조각", "길이 3"], ["주소", "해시"], ["줄 읽기", "저장 표"], ["합·나눔", "결과"]],
      "**줄 읽기** 뒤 **합·나눔**이 결과를 만든다",
      "문자열을 조각으로 자르고 주소를 붙여 줄 읽기를 한 뒤 합·나눔으로 끝낸다.",
      ["줄 읽기", "합·나눔"],
    ),
    scene(
      "사례",
      "run은 (4,0.75), runs는 (1.75,1)",
      "3절 · 네 번의 기여",
      "입력",
      [["run", "전용+조각 3"], ["runs", "조각 4"], ["run 평균", "(4, 0.75)"], ["runs 평균", "(1.75, 1)"]],
      "**run 평균**과 **runs 평균**은 4로 나눈다",
      "run은 전용 줄과 조각 셋, runs는 조각 넷이다. run 평균은 (4,0.75), runs 평균은 (1.75,1)이다.",
      ["run 평균", "runs 평균"],
      ["전용 줄"],
    ),
    scene(
      "그림",
      "두 단어가 2번 줄을 함께 읽는다",
      "4절 · 공유",
      "저장 줄",
      [["run", "전용+조각"], ["runs", "조각 4"], ["공유 2번", "두 번 읽기"]],
      "**공유 2번** 줄을 **runs**도 읽는다",
      "run의 결과를 복사하지 않는다. runs가 공유 2번 줄을 두 번 읽고 나머지를 더한다.",
      ["runs", "공유 2번"],
      ["나머지", "결과"],
    ),
    scene(
      "이유",
      "없는 단어에도 계산 경로가 생긴다",
      "5절 · 공유의 대가",
      "조각",
      [["드문 단어", "줄 공유"], ["여덟 줄", "수 고정"], ["충돌", "우연 겹침"]],
      "**여덟 줄**로 묶으면 **충돌**이 생긴다",
      "드문 단어도 여덟 줄의 조각 줄을 함께 쓰지만, 우연한 충돌이 생긴다.",
      ["여덟 줄", "충돌"],
    ),
    scene(
      "이름",
      "OOV, n-gram, bucket, 정적 표현",
      "6절 · 용어",
      "runs",
      [["OOV", "번호 없음"], ["n-gram", "연속 글자"], ["bucket", "공유 행"], ["정적", "문맥 무관"]],
      "**bucket**은 저장 행, **정적**은 문맥 무관이다",
      "OOV인 runs를 n-gram으로 잘라 bucket을 읽는다. 결과는 정적 표현이다.",
      ["bucket", "정적"],
      ["결과"],
    ),
    scene(
      "식",
      "전용 행과 조각을 더해 항 수로 나눈다",
      "7절 · M_w",
      "조각",
      [["합 S", "(16,3)"], ["항 수", "4"], ["평균 h", "(4,0.75)"]],
      "**합 S**와 **평균 h**는 다른 벡터다",
      "합 S는 (16,3), 항 수는 4, 평균 h는 (4,0.75)다. 합 S를 그대로 쓰지 않는다.",
      ["항 수", "평균 h"],
    ),
    scene(
      "충돌",
      "<ru와 run은 같은 bucket 2",
      "8절 · 횟수 보존",
      "<ru·run",
      [["충돌", "다른 조각"], ["반복", "aaaa의 aaa"], ["비중", "m_j/M"]],
      "**반복**도 **비중** m_j/M에 남는다",
      "충돌은 다른 조각이 같은 행, 반복은 aaaa의 aaa다. 둘 다 횟수가 비중에 남는다.",
      ["반복", "비중"],
    ),
    scene(
      "문맥",
      "문맥이 달라도 같은 조회는 같다",
      "9절 · 합과 평균",
      "run",
      [["두 문장", "같은 (4,.75)"], ["코사인", "배율 상쇄"], ["내적", "16 대 4"]],
      "**코사인**은 같아도 **내적**은 갈린다",
      "두 문장의 run은 같은 벡터다. 합과 평균은 코사인에서는 상쇄되지만 내적은 16과 4다.",
      ["코사인", "내적"],
      ["평균"],
    ),
    scene(
      "논문",
      "논문의 합 점수는 16이다",
      "10절 · 137쪽",
      "(1,0)",
      [["조각 합", "bag"], ["합 점수", "16"], ["평균 점수", "4"]],
      "**합 점수** 16과 **평균 점수** 4를 구별한다",
      "137쪽의 조각 합에 출력 (1,0)을 곱하면 합 점수 16, 코드의 평균 점수는 4다.",
      ["합 점수", "평균 점수"],
      ["코드"],
    ),
    scene(
      "행 번호",
      "조각 행은 단어 행 뒤에 이어 붙는다",
      "11절 · [0,5,5,7]",
      "run",
      [["단어 행", "0,1,2"], ["조각 행", "3+bucket"], ["run 목록", "[0,5,5,7]"]],
      "**조각 행** 번호는 3에 bucket을 더한다",
      "단어 행 3개 뒤의 조각 행은 3+bucket이라 run 목록은 [0,5,5,7]이다.",
      ["조각 행", "run 목록"],
    ),
    scene(
      "해시",
      "바이트 계산이 2번, 2번, 4번을 만든다",
      "12절 · FNV 변형",
      "<ru",
      [["XOR·곱", "바이트마다"], ["나머지", "8로"], ["주소", "2,2,4"]],
      "**나머지**가 같아 **주소** 2가 겹친다",
      "바이트마다 XOR·곱을 하고 8로 나눈 나머지로 주소 2,2,4를 얻는다.",
      ["나머지", "주소"],
    ),
    scene(
      "조회",
      "원래 함수가 합을 항 수로 나눈다",
      "13절 · getWordVector",
      "목록",
      [["행 합", "5 두 번"], ["1/4", "곱하기"], ["결과", "(4, 0.75)"]],
      "**1/4**을 곱해 **결과** (4,0.75)",
      "원문 함수가 행을 더해 1/4을 곱한 결과는 (4,0.75)다.",
      ["1/4", "결과"],
    ),
    scene(
      "갱신",
      "비지도 갱신은 항 수로 안 나눈다",
      "14절 · 2g",
      "grad g",
      [["평균 읽기", "(4,.75)"], ["비지도", "g 그대로"], ["행 5", "2g"]],
      "**비지도**에서는 **행 5**가 2g 바뀐다",
      "평균 읽기 뒤 비지도 갱신은 g를 나누지 않고 더해 행 5가 2g만큼 바뀐다.",
      ["비지도", "행 5"],
    ),
    scene(
      "Unicode",
      "é의 두 바이트열은 다른 답",
      "15절 · 정규화 없음",
      "é",
      [["U+00E9", "(7,1)"], ["e+U+0301", "(2,1)"], ["정책", "같이 정규화"]],
      "**정책**으로 학습·조회를 **같이** 맞춘다",
      "U+00E9는 (7,1), e+U+0301은 (2,1)이다. 정규화 정책은 학습과 조회에 함께 쓴다.",
      ["e+U+0301", "정책"],
      ["학습", "조회", "같이"],
    ),
    scene(
      "배포",
      "bucket을 8에서 4로 접으면 값이 바뀐다",
      "16절 · 함께 배포",
      "8→4",
      [["행 값", "규칙 포함"], ["un> 주소", "4→0"], ["run", "(3,0.75)"]],
      "**run**이 (3,0.75)로 바뀐다",
      "행 값과 규칙을 함께 배포한다. bucket을 4로 접으면 un> 주소가 바뀌어 run은 (3,0.75)다.",
      ["un> 주소", "run"],
      ["bucket"],
    ),
    scene(
      "평가",
      "처리율과 품질을 나눠 본다",
      "17절 · 같은 질의",
      "질의",
      [["같은 분모", "비율"], ["집단별", "OOV"], ["되돌림", "기준"]],
      "**집단별** 결과와 **되돌림** 기준을 둔다",
      "같은 분모에서 집단별로 보고 되돌림 기준을 먼저 정한다.",
      ["집단별", "되돌림"],
      ["결과"],
    ),
    scene(
      "경계",
      "숫자가 있다고 품질이 있는 것은 아니다",
      "18절 · 한정",
      "runs",
      [["생성", "조각 있음"], ["코드", "실행 확인"], ["품질", "별도"]],
      "**코드** 확인과 **품질** 평가는 다르다",
      "생성과 코드 실행 확인, 품질 평가는 서로 다른 증거다.",
      ["코드", "품질"],
    ),
    scene(
      "예측",
      "중복 삭제, é, 점수를 먼저 맞힌다",
      "19절 · 세 문제",
      "다음",
      [["5 삭제", "합은?"], ["é 표현", "결과?"], ["점수", "16 대 4?"]],
      "**é 표현**과 **점수**를 먼저 예측한다",
      "중복 5를 지운 결과, é 표현의 차이, 점수 배율을 먼저 예측한다.",
      ["é 표현", "점수"],
    ),
  ],
};
