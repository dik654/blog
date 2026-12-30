// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 parts, 장면 5 why-negative-path, 장면 6 names, 장면 7 trace, 장면 8 relu, 장면 9 negative-slope, 장면 10 self-normalization, 장면 11 dying-relu, 장면 12 comparison
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/rectifier-activations. 장면 i ↔ 본문 절(위 주석, 순서 그대로).
 * 장 흐름 7장의 활성화 함수 칸(C0·R1, 66·99)에서 갈라지는 곁가지다. 주인공은 장 흐름의 층 사이 점수이고 이 글의 값은 (−2,3)과 뒤 변화율 4다.
 */
const ZOOM = { path: ["1권 이론", "신경망과 역전파", "Rectifier"], origin: { x: 66, y: 196 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

function scene(label: string, title: string, subtitle: string, reqRole: string, steps: readonly Spec[], takeaway: string, narration: string, mentions: readonly string[], textOnly: readonly string[] = []) {
  const nodes: ShortNode[] = [{ id: "req", label: "층 사이 점수", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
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
  id: "flow-rectifier",
  tag: "음수의 길",
  question: "음수를 지우면 뭘 잃을까?",
  scenes: [
    scene(
      "개요",
      "음수 −2를 지우면 돌아올 신호도 지워진다",
      "1절 · 7장 활성화 칸의 곁가지",
      "−2, 3",
      [["ReLU", "→ 0, 3"], ["지운 값", "반응 없음", "warn"]],
      "**ReLU**로 지운 값은 신호도 함께 잃는다",
      "7장 흐름의 활성화 함수 칸에서 갈라진 곁가지다. 층 사이 점수 (−2,3)의 음수만 0으로 바꾸면 ReLU의 결과는 (0,3)이고, −2를 조금 움직여도 출력에는 지운 값의 흔적이 없다(가정).",
      ["ReLU", "층 사이 점수", "지운 값"],
      ["결과", "출력"],
    ),
    scene(
      "상자",
      "음수와 양수에서 출력과 기울기를 따로 읽는다",
      "2절 · 통과와 차단",
      "−2, 3",
      [["부호 판단", "음수인가"], ["값 바꾸기", "0, 3"], ["기울기", "0, 1"], ["뒤의 4", "0, 4"]],
      "앞으로 (0,3)을 보낸다. **기울기**는 (0,1)이다. 뒤에서 (4,4)를 받으면 (0,4)가 돌아간다",
      "입력은 −2와 3이다. 부호 판단에 따라 음수는 0으로 바꾸고 양수는 그대로 보낸다. 기울기는 각각 0과 1이다. 뒤의 4에 각 기울기를 곱하면 음수 자리에서는 0, 양수 자리에서는 4를 돌려준다.",
      ["부호 판단", "값 바꾸기", "기울기"],
    ),
    scene(
      "사례",
      "−2를 살짝 옮겨도 변화율은 0이다",
      "3절 · 평평한 구간",
      "−1.999",
      [["음수 쪽", "출력 0", "warn"], ["양수 쪽", "3→3.001"], ["전달값", "4가 앞으로"]],
      "**음수 쪽**은 평평하고 **양수 쪽**은 따라 움직인다",
      "−2를 −1.999로 올려도 음수 쪽 결과는 0이지만, 양수 쪽에서는 3을 3.001로 올리면 출력도 0.001 움직여 전달값 4가 앞 계산에 닿는다.",
      ["음수 쪽", "양수 쪽", "전달값"],
      ["결과"],
    ),
    scene(
      "구성",
      "한쪽의 기여가 0이어도 공유 가중치는 바뀐다",
      "4절 · 두 입력 −2와 3에 같은 w=1을 곱한다",
      "w=1 공유",
      [["닫힌 길", "기여 0", "muted"], ["열린 길", "기여 12"], ["새 w", "−0.2"]],
      "**열린 길**에서 온 기여가 12라서 새 w는 1−0.1×12=−0.2다",
      "입력 −2에서 닫힌 길의 기여는 0이다. 입력 3에서 열린 길은 뒤에서 받은 4에 3을 곱해 12를 보탠다. 두 입력이 함께 쓰는 가중치에서 학습률 0.1에 12를 곱해 빼면 새 w는 −0.2다.",
      ["닫힌 길", "열린 길", "새 w"],
    ),
    scene(
      "음수 통로",
      "음수를 0.01배 남기면 0.04가 돌아온다",
      "5절 · 작은 통로",
      "−2",
      [["×0.01", "−0.02"], ["뒤의 4", "×0.01"], ["0.04", "앞에 전달"]],
      "**0.04**는 작아도 0은 아니다",
      "음수 입력에 0.01을 곱하면 −0.02가 나가고, 뒤의 4에도 같은 기울기가 곱해 0.04가 전달된다. 100분의 1이라 다른 문제까지 풀리지는 않는다.",
      ["×0.01", "뒤의 4", "0.04"],
      ["기울기"],
    ),
    scene(
      "이름",
      "음수를 다루는 방식마다 이름이 다르다",
      "6절 · ReLU 계열",
      "−2, 3",
      [["ReLU", "음수 0"], ["Leaky", "고정 기울기"], ["PReLU", "학습 기울기"], ["SELU", "분포 조건"]],
      "**PReLU**는 기울기를 학습하고 **SELU**는 분포를 다룬다",
      "ReLU는 음수를 0으로, Leaky는 작은 고정 기울기로, PReLU는 학습하는 기울기로 남긴다. SELU는 상수와 초기화 조건으로 분포를 안정시키려는 쪽이다.",
      ["ReLU", "Leaky", "PReLU", "SELU"],
    ),
    scene(
      "추적",
      "같은 입력에서 음수 칸만 갈린다",
      "7절 · 두 규칙 비교",
      "(−2,3)",
      [["ReLU", "(0,3)"], ["ReLU 뒤", "(0,4)"], ["0.01", "(−.02,3)"], ["0.01 뒤", "(.04,4)"]],
      "두 규칙은 **ReLU** 쪽과 0.01 쪽에서 갈린다",
      "ReLU는 (0,3)을 내고 (0,4)를 돌려보낸다. 음수 기울기 0.01은 (−0.02,3)을 내고 (0.04,4)를 돌려보낸다. 달라지는 곳은 음수 자리뿐이다.",
      ["ReLU", "음수 칸"],
      ["기울기", "0.04"],
    ),
    scene(
      "원문",
      "원문 식에서 a=0이면 ReLU다",
      "8절 · He 등 식 (1)",
      "(−2,3)",
      [["원문 식", "음수 aᵢyᵢ"], ["a=0", "ReLU"], ["결과", "(0,3)"], ["미분", "(0,1)"]],
      "**원문 식**은 a=0에서 ReLU가 된다",
      "원문 식에서 a=0을 대입하면 결과는 (0,3), 두 열린 구간의 미분은 (0,1)이다. 입력 0의 값은 구현이 정하는 규약이다.",
      ["원문 식", "a=0", "결과"],
    ),
    scene(
      "학습 기울기",
      "음수 기울기 a의 gradient는 −8이다",
      "9절 · PReLU",
      "z=−2",
      [["출력", "−0.02"], ["입력 쪽", "0.04"], ["a 쪽", "−8"], ["양수 3", "a에 0"]],
      "**a 쪽** −8은 **입력 쪽** 0.04와 다른 값이다",
      "a=0.01, z=−2면 출력은 −0.02다. 뒤의 4는 입력 쪽에 0.04, a 쪽에 4×(−2)=−8로 갈라지고 양수 3은 a에 기여하지 않는다(가정).",
      ["입력 쪽", "a 쪽", "출력"],
      ["뒤의 4", "0.01", "a=0"],
    ),
    scene(
      "SELU",
      "SELU도 두 값의 평균을 0으로 만들지 않는다",
      "10절 · 고정점 조건",
      "−2, 3",
      [["SELU 출력", "−1.52, 3.15"], ["평균", "0.816"], ["고정점", "분포 조건"]],
      "**SELU 출력**의 평균은 0.816으로 0이 아니다",
      "SELU에 −2, 3을 넣으면 SELU 출력은 약 −1.52, 3.15이고 평균은 0.816이다. 고정점 주장은 정해진 분포·초기화 조건에서의 여러 층 이야기다.",
      ["SELU 출력", "평균", "고정점"],
    ),
    scene(
      "dying",
      "한 번의 0은 죽은 칸의 증거가 아니다",
      "11절 · 관측 범위",
      "unit j",
      [["K개 묶음", "내내 음수", "warn"], ["dead 후보", "D=1"], ["update", "norm 확인"]],
      "**dead 후보**는 여러 묶음을 보고 정한다",
      "K개 묶음 내내 닫혀 있으면 dead 후보로 적되, update norm을 함께 봐야 다른 경로의 이동과 가를 수 있다.",
      ["K개 묶음", "dead 후보", "update"],
    ),
    scene(
      "비교",
      "분포와 비용과 품질을 같은 조건에서 본다",
      "12절 · 공정한 비교",
      "후보 함수",
      [["같은 조건", "seed·초기화"], ["분포", "dead 비율"], ["시간", "같은 장치"], ["품질", "검증 자료"]],
      "**같은 조건**의 세 기록이 함수 이름보다 낫다",
      "같은 조건에서 분포와 dead 비율, 같은 장치의 시간, 검증 자료의 품질을 함께 남긴다. 다음 글은 gate를 다룬다.",
      ["같은 조건", "분포", "품질"],
    ),
  ],
};
