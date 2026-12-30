import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 4개(장면 3개씩): data-contract, response-loss, teacher-forcing, evaluation.
 * overview는 SftBoundaryViz, packing은 PackingAttentionViz가 h2 바로 아래에서 절 전체를 보인다.
 * 학습과 추론의 차이는 정답 prefix와 생성 prefix를 나란히 놓고 비교한다.
 * 값은 본문에 있는 것만 쓴다: mask 0·1, token 평균 0.2와 답 평균 1.0(짧은 답 loss 2 · 긴 답 token 9개 loss 0).
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
] as const;

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** [상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[], comparePrefixes = false): Omit<ShortExplainerSpec, "id"> {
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
      const links = comparePrefixes
        ? [[0, 1], [0, 3], [2, 3], [3, 4]]
        : nodes.slice(1).map((_, i) => [i, i + 1]);
      const edges = links.filter(([, to]) => to < use).map(([from, to]) => ({ from: nodes[from].id, to: nodes[to].id }));
      const diagram: ShortDiagram = {
        nodes,
        edges,
        pulses: edges.filter(({ to }) => to === edges.at(-1)?.to).map((edge) => ({ ...edge, kind: "payload" })),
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

export const DATA_HEAD_SHORT: ShortExplainerSpec = { id: "sft-head-data", ...head("시연 한 건", "시연 한 건은 문장 말고 무엇을 함께 고정할까?", [
  ["시연 한 건", "프롬프트와 응답"],
  ["role 직렬화", "chat template"],
  ["서빙 template", "다르면 다른 열", "warn"],
  ["출처 기록", "작성자·filter"],
  ["품질 점검", "다양성·검증·오염"],
], [
  [3, "직렬화", "role을 구분자로 이어 한 열로 만든다", "시연 한 건 · chat template", "**role 직렬화**가 문장을 token 열로 바꾸고 **서빙 template**이 다르면 다른 열이 된다", "시연 한 건에는 system instruction, user request, assistant response가 함께 들어갈 수 있다. role 직렬화는 이 role을 special token과 구분자로 이어 붙이는 일이고 그 규칙이 chat template이다. 서빙 template이 dataset을 만들 때 쓴 것과 다르면 같은 문장도 다른 token sequence가 된다."],
  [4, "출처", "누가 만들고 무엇을 걸렀는지 남긴다", "시연 한 건 · provenance", "**출처 기록**이 label의 오류까지 따라간다", "사람이 썼는지, 강한 model이 합성했는지, 어떤 filter와 deduplication을 거쳤는지를 출처 기록으로 남긴다. 좋은 응답을 흉내 내는 objective는 label의 오류까지 흉내 내기 때문이다."],
  [5, "점검", "example 수보다 품질 축이 중요할 수 있다", "시연 한 건 · 품질", "**품질 점검**은 단순 example 수보다 중요할 수 있다", "style diversity·factual verification·contamination과 refusal balance를 품질 점검 항목으로 둔다. 문장만 같다고 같은 학습 example이 되지 않는다."],
]) };

export const LOSS_HEAD_SHORT: ShortExplainerSpec = { id: "sft-head-loss", ...head("응답 채점", "한 열에서 어느 위치만 손실에 들어갈까?", [
  ["이은 열", "프롬프트+응답"],
  ["프롬프트", "mask 0, 읽기만"],
  ["응답 token", "mask 1, 채점"],
  ["평균 손실", "채점한 토큰 수로"],
  ["평균 방식", "token 대 답"],
], [
  [3, "mask", "프롬프트는 읽고 응답만 채점한다", "손실 마스크 0과 1", "프롬프트는 **context**로만 남고 **응답 token**이 정답이다", "이은 열에서 응답을 예측하려면 model이 프롬프트를 attention context로 읽어야 한다. 그래도 loss mask를 응답 위치에만 1로 두면 프롬프트를 재생하는 gradient는 나오지 않는다. 응답 token은 mask 1로 채점된다."],
  [4, "평균", "채점한 token 수로 나누어 평균한다", "유효 target 수 M", "합을 **평균 손실**로 바꿔 길이 scale을 맞춘다", "응답 token마다 정답 확률의 음의 log를 구해 더한 값을 유효 target 수로 나눈다. 이 평균 손실이 sample 길이에 따라 scale이 달라지는 것을 막는다."],
  [5, "방식", "같은 두 답도 평균 방식에 따라 0.2나 1.0이다", "token 평균 대 답 평균", "**평균 방식**이 어느 답에 weight를 줄지 정한다", "loss가 2인 token 1개의 짧은 답과 loss가 모두 0인 token 9개의 긴 답을 묶으면, token 평균은 0.2이고 답 평균은 1.0이다. 평균 방식은 dataset sampling과 함께 계약으로 고정한다."],
]) };

export const TF_HEAD_SHORT: ShortExplainerSpec = { id: "sft-head-tf", ...head("정답 prefix", "학습 때와 생성 때 model은 어떤 prefix를 볼까?", [
  ["정답 prefix", "학습 때의 조건"],
  ["병렬 계산", "위치마다 한 번에"],
  ["생성 prefix", "추론 때의 조건", "warn"],
  ["prefix 차이", "exposure bias"],
  ["생성 평가", "성공·복구"],
], [
  [3, "학습", "정답 prefix를 조건으로 다음 token을 예측한다", "teacher forcing", "**정답 prefix**를 쓰면 **병렬 계산**이 되지만 추론의 **생성 prefix**는 다르다", "학습 때는 이전에 model이 틀렸더라도 dataset의 정답 token을 조건으로 다음 token을 예측한다. 그래서 병렬 계산이 가능하고 안정적인 supervised signal도 얻는다. 추론에서는 model이 한번 생성한 오답이 생성 prefix에 남는다."],
  [4, "차이", "두 prefix의 차이가 exposure bias다", "train과 inference 사이", "이 **prefix 차이**를 **exposure bias**라고 부른다", "학습 때의 정답 prefix와 추론 때의 생성 prefix가 다른 것, 이 prefix 차이를 exposure bias라고 부른다. 같은 위치라도 학습 때와 추론 때 model이 보는 조건이 다르다."],
  [5, "평가", "없앤다고 자동으로 좋아지지 않아 생성을 따로 잰다", "실제 생성 평가", "**생성 평가**로 실제 task success와 error recovery를 잰다", "teacher forcing을 없애면 자동으로 좋아지는 것은 아니다. On-policy sampling은 비용과 variance가 커지고 학습 target도 달라지므로 생성 평가에서 task success와 error recovery를 따로 잰다."],
], true) };

export const EVAL_HEAD_SHORT: ShortExplainerSpec = { id: "sft-head-eval", ...head("평가 분리", "loss가 내려가면 제품 행동도 좋아졌을까?", [
  ["held-out NLL", "모방 정도"],
  ["제품 행동", "성공·형식·사실성"],
  ["같은 suite", "decoding·prompt"],
  ["base 회귀", "원래 능력 확인"],
  ["선호 학습", "RLHF·DPO"],
], [
  [3, "loss", "held-out NLL은 모방 정도까지만 말한다", "손실과 행동", "**held-out NLL**은 **제품 행동**을 보장하지 않는다", "held-out NLL은 demonstration distribution을 얼마나 잘 모방하는지까지만 보여 준다. 제품 행동인 사실성·도움됨·안전성·새 task 일반화를 한 숫자로 보장하지는 않으므로 같은 suite, 곧 base checkpoint와 같은 decoding·prompt suite로 비교한다."],
  [4, "회귀", "항목별로 따로 재고 원래 능력도 본다", "base checkpoint와 비교", "항목별 측정에 **base 회귀**까지 넣는다", "task success·format validity·factuality·refusal을 각각 측정한다. 이때 base 회귀, 곧 원래 능력이 나빠졌는지도 확인한다."],
  [5, "다음", "상대 선호는 선호 학습이 다룬다", "SFT 다음 글", "**선호 학습**도 SFT의 data 품질 문제를 고쳐 주지는 않는다", "SFT는 원하는 응답의 absolute likelihood를 높인다. 두 응답의 상대 선호는 RLHF·DPO 같은 선호 학습으로 넘어가지만, 선호 학습이 SFT의 data 품질 문제를 자동으로 고치지는 않는다."],
]) };
