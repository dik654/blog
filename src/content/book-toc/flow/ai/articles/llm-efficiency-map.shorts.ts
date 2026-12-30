// 장면 1 overview, 장면 2 three-numbers, 장면 3 four-places, 장면 4 hand-calc, 장면 5 combine, 장면 6 filter
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/llm-efficiency-map(1권 5부 17장 17.1절). 장 층(17장 효율과 생각)의 "효율 지도" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(6개, 공통 끝 절 sources·prediction-questions 제외, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "과제 하나"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에서 시작해 같은 길(C1·R0 → C1·R1 → C0·R1 → C0·R2)로 상자를 이어 간다.
 * 숫자는 모두 글에 있는 값이다(전부 설명용 가정): 발표 문구 활성 12B·4비트·3배, 구성 A 700억 밀집·16비트·출력 1,000토큰(토큰당 140GB, 과제당 140,000GB),
 * 구성 B 총 1,200억·활성 120억·4비트·출력 4,000토큰(토큰당 6GB, 과제당 24,000GB), 배율 약 5.8배, 성공률 0.9와 0.7이면 약 4.5배,
 * 12.5배 싼 모델이 생각을 12배 길게 쓰면 큰 모델의 55퍼센트, 추측 디코딩 배치 1 1.73배와 배치 128 1.21배.
 * 질문 하나: 새 모델이 더 작고 빠르다는데 무엇이 얼마나 줄었나?
 */
const ZOOM = { path: ["1권 이론", "효율과 생각", "효율 지도"], origin: { x: 222, y: 25 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 비교하는 두 구성은 과제를 각각 받아 토큰당 읽는 양과 출력 개수를 따로 계산한다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  compare = false,
) {
  const nodes: ShortNode[] = [{ id: "req", label: "과제 하나", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  if (compare) {
    nodes[2].x = C[0];
    nodes[3].x = C[1];
  }
  const edges = compare
    ? [{ from: "req", to: "s1" }, { from: "req", to: "s2" }, { from: "s1", to: "s3" }, { from: "s2", to: "s3" }]
    : steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: edges.filter(({ to }) => to === last).map((edge) => ({ ...edge, kind: "payload" as const })),
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-efficiency-map",
  tag: "효율 지도",
  question: "무엇이 얼마나 줄었을까?",
  scenes: [
    scene(
      "개요",
      "발표 한 줄의 세 말은 서로 다른 것을 줄인다",
      "1절 · 줄어든 것을 따로 묻기",
      "같은 점수",
      [["발표 한 줄", "12B·4비트·3배"], ["물어볼 것", "무엇이 줄었나"]],
      "**발표 한 줄**을 읽으면 먼저 줄어든 것이 무엇인지 묻는다",
      "같은 점수로 과제 하나를 푸는 새 모델의 발표 한 줄에는 활성 12B, 4비트 배포, 추론 속도 3배가 같이 나온다. 셋은 서로 다른 것을 줄인 이야기인데 한꺼번에 읽으면 전부 가벼워졌다는 말로 뭉개진다. 그래서 물어볼 것부터 정한다.",
      ["과제 하나", "발표 한 줄", "물어볼 것"],
    ),
    scene(
      "세 숫자",
      "줄어드는 양은 총량, 활성량, 과제당 토큰 셋이다",
      "2절 · 서로 다른 수단이 줄이는 세 숫자",
      "점수 고정",
      [["총 파라미터", "메모리"], ["활성 파라미터", "토큰당 읽기"], ["과제당 토큰", "반복 횟수"]],
      "한 숫자의 감소를 **다른 숫자**의 감소로 읽지 않는다",
      "과제 하나를 풀 때 총 파라미터는 메모리에 올려 둘 가중치를, 활성 파라미터는 토큰 하나가 읽는 가중치를, 과제당 토큰은 그 일을 몇 번 반복하는지를 정한다. 수단마다 줄이는 숫자가 달라서 어느 숫자가 줄었는지부터 물어야 한다.",
      ["과제 하나", "총 파라미터", "활성 파라미터", "과제당 토큰"],
    ),
    scene(
      "네 곳",
      "이득은 설계, 학습, 압축, 요청 시점의 네 곳에서 나온다",
      "3절 · 시간 순서와 줄이는 것",
      "같은 점수",
      [["설계", "토큰당 연산"], ["학습", "파라미터당 능력"], ["압축", "가중치 바이트"], ["요청 시점", "과제당 토큰"]],
      "앞쪽일수록 **구조에 박히고** 뒤쪽일수록 요청마다 조절한다",
      "과제 하나의 비용을 줄이는 수단은 설계, 학습, 압축, 요청 시점의 순서로 놓인다. 설계는 토큰당 연산을, 학습은 파라미터당 능력을, 압축은 가중치 바이트를, 요청 시점은 과제당 토큰을 줄인다. 요청 시점은 가장 늦게 정해지는데도 가장 크게 움직인다.",
      ["과제 하나", "설계", "학습", "압축", "요청 시점"],
    ),
    scene(
      "손계산",
      "같은 점수의 두 구성은 과제당 140,000GB 대 24,000GB다",
      "4절 · 설명용 값(가정)으로 비교하기",
      "A와 B",
      [["구성 A", "140GB × 1,000"], ["구성 B", "6GB × 4,000"], ["과제당 읽기", "약 5.8배"]],
      "B의 **출력 토큰 수**가 A의 4배여서 읽는 양의 비율은 23.3배에서 약 5.8배로 줄어든다",
      "구성 A는 토큰당 140GB에 답 1,000토큰을 곱해 과제 하나에 140,000GB를 읽는다. 구성 B는 답 1,000토큰에 생각 3,000토큰을 더한다. 6GB에 4,000을 곱하면 24,000GB다. 과제당 읽기는 A가 B의 약 5.8배다. 성공률이 각각 0.9와 0.7이라고 가정을 바꾸면 성공당 읽는 양의 비율은 약 4.5배다.",
      ["과제 하나", "구성 A", "구성 B", "과제당 읽기"],
      true,
    ),
    scene(
      "조합",
      "곱해지는 조합은 쌓이고 상쇄되는 조합은 줄어든다",
      "5절 · 구조·압축과 생각 길이",
      "같은 점수",
      [["곱해짐", "활성 비율·비트"], ["상쇄됨", "싼 모델·긴 생각"], ["수단 고르기", "줄일 숫자 먼저"]],
      "줄이려는 **숫자**가 수단을 고르는 순서를 정한다",
      "곱해짐은 활성 비율을 줄이는 구조와 비트 수를 줄이는 방식이 서로 방해하지 않고 쌓인다는 뜻이다. 상쇄됨은 단가가 12.5배 싼 모델이 생각을 12배 길게 쓰면 과제 하나의 값이 큰 모델의 55퍼센트까지만 내려간다는 뜻이다. 수단 고르기는 줄이려는 숫자에서 시작한다.",
      ["과제 하나", "곱해짐", "상쇄됨", "수단 고르기"],
    ),
    scene(
      "조건",
      "큰 배수에는 조건이 붙어 있고 다섯 질문으로 옮긴다",
      "6절 · 한동안 유행했지만 조건이 붙은 주장",
      "같은 점수",
      [["유행한 주장", "큰 배수"], ["깨진 조건", "배치·튜닝"], ["다섯 질문", "내 조건으로"]],
      "**다섯 질문**은 배수를 내 조건으로 옮기는 장치다",
      "유행한 주장은 숫자가 클수록 퍼지지만 뒤에 나온 반박과 수정에서 깨진 조건이 드러난다. 추측 디코딩은 배치 1에서 1.73배였던 것이 배치 128에서 1.21배였다. 무엇을 고정했나, 배치, 맥락 길이, 누가 쟀나, 기준선을 묻는 다섯 질문으로 과제 하나의 조건에 옮긴다.",
      ["과제 하나", "유행한 주장", "깨진 조건", "다섯 질문"],
    ),
  ],
};
