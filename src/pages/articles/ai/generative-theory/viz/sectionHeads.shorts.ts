import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 2개(2절 tractability, 4절 family-map). 1절 overview는 GenerativeMapViz, 3절 evaluation은 LikelihoodToNllViz가 h2 바로 아래에 있다.
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → …)에 상자를 하나씩 더해 가는 형식이다.
 * 값은 모두 본문에 있는 것이다: 계산 가능의 세 기능(밀도 평가·잠재 추론·새 sample 생성)과 네 갈래(자기회귀·잠재 변수·flow·GAN과 score).
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
  { x: C[1], y: R[3] },
  { x: C[0], y: R[3] },
] as const;

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** [상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[]): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration]) => {
      const nodes: ShortNode[] = items.slice(0, use).map(([l, role, tone], i) => ({
        id: `n${i}`,
        label: l,
        role,
        x: SLOTS[i].x,
        y: SLOTS[i].y,
        tone: tone ?? (i === use - 1 ? "accent" : "base"),
      }));
      const diagram: ShortDiagram = {
        nodes,
        edges: nodes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` })),
        pulses: [{ from: `n${use - 2}`, to: `n${use - 1}`, kind: "payload" }],
        highlight: nodes.slice(before).map((n) => n.id),
      };
      before = use;
      const text = norm(takeaway + narration);
      return {
        label,
        title,
        subtitle,
        diagram,
        takeaway,
        narration,
        mentions: nodes.slice(use > 2 ? use - 2 : 0).map((n) => n.label).filter((l) => text.includes(norm(l))),
      };
    }),
  };
}

export const TRACTABILITY_HEAD_SHORT: ShortExplainerSpec = { id: "gt-head-tractability", ...head("계산 가능성", "계산할 수 있다는 말은 어떤 일을 뜻할까?", [
  ["계산 가능", "시간·메모리 안"],
  ["세 기능", "밀도·추론·생성"],
  ["갈래 나눔", "직접 계산할 것"],
  ["자기회귀", "정확한 우도"],
  ["숨은 원인", "적분 또는 근사"],
  ["가역 변환", "정확한 밀도"],
  ["GAN·score", "밀도 대신 신호"],
], [
  [3, "계산 가능", "계산 가능은 실제 시간과 메모리 안에서 구할 수 있다는 뜻이다", "2절 · 존재와 계산의 차이", "**계산 가능**은 존재가 아니라 실제로 구할 수 있다는 뜻", "수학적으로 존재하는 양이라도 학습·평가·생성 중에 필요한 시간과 메모리 안에서 구하지 못하면 계산 가능하다고 하지 않는다. 밀도 평가, 잠재 추론, 새 sample 생성은 서로 다른 세 기능이어서, 어느 것을 직접 계산하게 만들었는지에 따라 갈래 나눔이 달라진다."],
  [4, "자기회귀", "자기회귀는 정확한 조건부 우도를 얻는 대신 순서대로 생성한다", "2절 · 첫째 갈래", "**자기회귀**는 정확한 우도를 얻고 생성은 순서대로 한다", "자기회귀는 앞 값을 조건으로 한 조건부 likelihood를 정확하게 얻는다. 대신 앞 값이 나와야 다음 값을 뽑을 수 있어서 새 sample은 순서대로 생성한다."],
  [5, "숨은 원인", "숨은 원인은 적분해서 구하고 어려우면 사후 분포를 근사한다", "2절 · 둘째 갈래", "**숨은 원인**은 적분하고 어려우면 posterior를 근사한다", "잠재 변수 모델은 관측하지 못한 숨은 원인을 가능한 경우마다 적분해 관측값의 확률을 만든다. 이 적분이 어려우면 원인의 posterior, 곧 사후 분포를 근사한다."],
  [6, "가역 변환", "flow는 가역 변환을 써서 정확한 밀도를 얻는다", "2절 · 셋째 갈래", "**가역 변환**을 쓰면 정확한 density를 얻는다", "Flow는 exact density를 얻으려고 되돌릴 수 있는 변환, 곧 가역 변환을 쓴다. 이 변환이 밀도를 어떻게 정확하게 만드는지는 flow 글에서 자세히 본다."],
  [7, "GAN·score", "GAN과 score는 밀도 값 대신 비교나 방향 신호를 배운다", "2절 · 넷째 갈래", "**GAN·score**는 normalized density 대신 신호를 배운다", "GAN과 score 계열은 normalized density를 직접 계산하지 않고 비교 신호 또는 방향 신호를 배운다. 어떤 계산을 직접 얻는지가 갈래마다 이렇게 다르다."],
]) };

export const FAMILY_MAP_HEAD_SHORT: ShortExplainerSpec = { id: "gt-head-family-map", ...head("글 고르기", "필요한 연산에 따라 어느 글로 이어 갈까?", [
  ["관측값 x", "조건 c와 함께"],
  ["필요한 연산", "밀도·추론·생성"],
  ["자기회귀 글", "시퀀스 확률"],
  ["잠재변수 글", "원인과 ELBO"],
  ["flow 글", "가역 density"],
  ["GAN·score", "각각 별도 글"],
], [
  [3, "시퀀스", "Sequence likelihood는 자기회귀 글에서 이어 다룬다", "4절 · 첫째 글", "**자기회귀 글**에서 sequence likelihood를 본다", "관측값 x와 조건 c를 고정하고 필요한 연산을 정했으면 그 연산을 맡은 글로 넘어간다. 시퀀스 전체의 likelihood가 필요하면 자기회귀 글에서 이어 다룬다."],
  [4, "숨은 원인", "숨은 원인과 ELBO는 잠재변수 글에서 이어 다룬다", "4절 · 둘째 글", "**잠재변수 글**에서 숨은 원인과 ELBO를 본다", "관측하지 못한 숨은 원인을 적분해야 하거나 그 적분이 어려워 근사해야 한다면 잠재변수 글로 간다. ELBO도 이 글에서 다룬다."],
  [5, "가역 밀도", "가역 density는 flow 글에서 이어 다룬다", "4절 · 셋째 글", "**flow 글**에서 가역 density를 본다", "되돌릴 수 있는 변환으로 정확한 density를 얻는 길은 flow 글에서 이어 다룬다."],
  [6, "GAN과 score", "GAN과 score는 각각 별도 글에서 시작한다", "4절 · 넷째 글", "**GAN·score**는 각각 별도 글에서 시작한다", "GAN의 비교 신호와 score는 각각 별도 글에서 시작한다. 같은 생성 문제를 풀지만 글이 둘로 나뉘어 있다."],
]) };
