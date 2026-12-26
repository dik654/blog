import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 2개: 사전학습 절(#pretraining)과 사후 학습 절(#post-training).
 * 문제 절은 TrainingStageFlowViz, 에이전트 학습 절은 AgentTrajectoryViz, 한계 절은 LimitInterventionViz가 이미 절 전체를 보여서 따로 만들지 않았다.
 * 숫자는 모두 글에 있는 값이다: code 비중 10%를 40%로 올리고 수백억 token을 더 학습, 길이 T 평균.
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

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[], chain: boolean): Omit<ShortExplainerSpec, "id"> {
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
        edges: chain ? nodes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` })) : [],
        pulses: chain ? [{ from: `n${use - 2}`, to: `n${use - 1}`, kind: "payload" }] : [],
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

export const PRETRAINING_HEAD_SHORT: ShortExplainerSpec = { id: "lts-head-pretraining", ...head("사전학습", "코딩 요청의 다음 token은 가중치를 어떻게 바꿀까?", [
  ["앞 token", "읽는 prefix"],
  ["실제 다음", "정답 token"],
  ["−log 확률", "작을수록 비용 큼"],
  ["평균 손실", "길이 T로 평균"],
  ["이어 학습", "code 10% → 40%"],
], [
  [3, "예측", "앞 token만 보고 실제 다음 token의 확률을 비용으로 바꾼다", "2절 · 위치마다 하나씩", "**앞 token**만 보고 **실제 다음** token의 **−log 확률**을 잰다", "코딩 요청 문자열의 각 위치에서 모델은 앞 token만 볼 수 있고 다음 token의 확률을 낸다. 학습 data가 알려 주는 실제 다음 token에 준 확률이 작을수록 −log 값이 커서 비용이 크다."],
  [4, "손실", "위치마다의 비용을 길이 T로 평균한다", "2절 · negative log probability", "위치별 비용을 모아 **평균 손실**을 만든다", "이 비용을 sequence의 target 위치마다 더해 길이 T로 나누면 평균 손실이다. 이 손실을 줄이도록 가중치 전체를 반복해서 바꾸지만, 이 목표 하나가 어떤 내부 algorithm을 만든다고 보장하지는 않는다."],
  [5, "이어 학습", "같은 손실로 좁은 corpus를 더 본다", "2절 · mid-training", "같은 손실에 **code 10% → 40%** corpus를 이어 학습한다", "이어 학습은 위 손실을 그대로 두고 corpus만 code·수학·특정 언어·long-context처럼 좁은 분포로 바꾼다. 예를 들어 code 비중을 10%에서 40%로 올려 수백억 token을 더 학습한다. labeled instruction-response 쌍은 아직 쓰지 않아서 SFT와 다르다."],
], true) };

export const POST_TRAINING_HEAD_SHORT: ShortExplainerSpec = { id: "lts-head-posttraining", ...head("사후 학습", "같은 코딩 요청의 행동은 어떤 신호로 조정할까?", [
  ["SFT", "좋은 응답"],
  ["선호", "chosen·rejected"],
  ["RLVR", "검증된 결과"],
  ["OPD", "teacher 신호"],
  ["PTQ·LoRA", "신호가 아님", "warn"],
], [
  [3, "응답·선호", "응답, 비교, 결과는 서로 다른 정보를 준다", "3절 · 정답 문자열, 선호, reward", "**SFT**는 응답을, **선호**는 비교를, **RLVR**은 결과를 준다", "SFT는 prompt와 원하는 response를 role·template·provenance와 함께 기록한 demonstration으로 response token의 NLL을 줄인다. 선호는 chosen·rejected 쌍이나 binary feedback으로 어느 응답이 나은지 알려 준다. RLVR은 검증 가능한 결과를 한 번의 실행 전체에 주는 scalar outcome reward로 받는다."],
  [4, "teacher", "token마다 받는 피드백은 더 촘촘하다", "3절 · on-policy distillation", "**OPD**는 student가 방문한 prefix마다 신호를 준다", "OPD는 student가 방문한 prefix마다 teacher의 token별 feedback을 받는다. 그래서 fine-tuning 한 단어로 합치지 않고 어떤 state에서 얼마나 촘촘한 신호를 받는지 비교한다."],
  [5, "경계", "이름이 같아도 학습 신호가 아닌 것이 있다", "3절 · PTQ와 LoRA", "**PTQ·LoRA**는 학습 신호가 아니라 변환과 방식이다", "PTQ의 post-training은 calibration 뒤 weight를 양자화한다는 뜻이고, LoRA는 full weight 대신 low-rank branch를 학습하는 방법이다. LoRA를 썼다고 objective가 SFT인지 RL인지 정해지지 않으며, PTQ를 했다고 새 feedback으로 행동을 학습한 것도 아니다."],
], false) };
