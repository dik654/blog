import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 3개(본문 절 overview·reward-model·ppo 하나씩). 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → …)에
 * 상자를 하나씩 더해 가는 형식이다. 값은 모두 본문에 있는 것이다: reward 점수 1.0과 −0.5, 차이 1.5, σ(1.5)≈0.82, 벌점 0.20과 뒤집힌 1.70,
 * KL 보정 β=0.4에서 두 응답이 1.8로 같아지는 것(KlTradeoffViz).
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

export const OVERVIEW_HEAD_SHORT: ShortExplainerSpec = { id: "rlhf-head-overview", ...head("feedback 모양", "비교 한 건은 어떤 모양이어야 학습에 쓸 수 있을까?", [
  ["응답 쌍", "같은 질문의 A·B"],
  ["label", "A가 낫다는 기록"],
  ["세 질문", "모음·loss·생성"],
  ["InstructGPT", "SFT·점수·PPO"],
  ["proxy", "가치 전체 아님", "warn"],
], [
  [3, "세 질문", "비교 label을 어떻게 모아 어떤 loss로 쓸지 먼저 묻는다", "1절 · 모호한 목표를 관찰할 수 있게 바꾸기", "방법 이름보다 **세 질문**을 먼저 확인한다", "같은 질문에 사실을 잘 설명한 답과 그럴듯한 거짓말이 함께 가능하면 next-token likelihood만으로는 어느 쪽을 골라야 하는지 정할 수 없다. 그래서 응답 쌍에서 A가 낫다는 label을 남기게 하고, 어떤 feedback을 모았는가, 어떤 loss로 바꾸는가, 학습 중 응답을 직접 생성하는가를 묻는다."],
  [4, "대표 경로", "InstructGPT는 세 종류의 data를 잇는다", "1절 · SFT, 점수 모델, PPO", "**InstructGPT**의 기여는 새 loss가 아니라 연결이다", "InstructGPT가 정리한 대표 경로는 demonstration으로 SFT를 하고, response ranking으로 reward model을 학습하고, PPO로 현재 policy를 갱신하는 것이다. 이후 DPO·ORPO·KTO는 같은 문제를 offline classification 형태의 objective로 다시 구성했다."],
  [5, "proxy", "학습되는 것은 인간 가치 전체가 아니라 proxy이다", "1절 · 수집 protocol이 남기는 것", "label은 목표가 아니라 관측한 **proxy**다", "label로 학습되는 것은 인간 가치 전체가 아니라 수집 protocol이 관측한 proxy이다. alignment objective를 낮췄다는 사실과 실제 alignment가 좋아졌다는 결론은 구분해야 하므로 held-out win rate 말고도 사실성과 over-refusal을 따로 잰다."],
]) };

export const REWARD_MODEL_HEAD_SHORT: ShortExplainerSpec = { id: "rlhf-head-reward", ...head("점수 모델", "비교 한 건이 어떻게 점수 모델의 벌점이 될까?", [
  ["응답 쌍", "chosen·rejected"],
  ["점수 두 개", "1.0과 −0.5"],
  ["차이 1.5", "1.0−(−0.5)"],
  ["확률 0.82", "σ(1.5)"],
  ["벌점 0.20", "뒤집으면 1.70", "store"],
  ["scalar", "길이 shortcut", "warn"],
], [
  [3, "차이", "점수 두 개에서 식이 쓰는 것은 차이 1.5뿐이다", "2절 · 원점은 식별되지 않는다", "두 점수의 **차이 1.5**만 남는다", "A와 B 중 어느 쪽이 나은지 묻는 편이 73점처럼 절대 점수를 묻는 것보다 판단 기준을 맞추기 쉽다. reward model이 chosen에 1.0, rejected에 −0.5를 주면(가정) 차이는 1.5이고, 두 점수에 같은 상수를 더해도 차이는 그대로라서 절대 원점은 정해지지 않는다."],
  [4, "확률", "차이 1.5를 sigmoid에 넣으면 0.82다", "2절 · Bradley–Terry", "차이가 클수록 **확률 0.82**처럼 1에 가까워진다", "sigmoid는 어떤 실수든 0과 1 사이로 접는다. 차이 1.5를 넣으면 chosen이 이길 확률이 약 0.82이다."],
  [5, "벌점", "맞으면 벌점 0.20, 순서가 뒤집히면 1.70이다", "2절 · −log p", "틀린 순서일수록 **벌점 0.20**이 1.70까지 커진다", "벌점은 −log 0.82로 0.20이다. 같은 크기로 순서를 거꾸로 매기면 확률이 0.18로 떨어져 벌점이 1.70까지 커지고, 확률이 0에 가까울수록 벌점은 끝없이 커진다."],
  [6, "한계", "한 숫자로 합치면 shortcut이 섞인다", "2절 · scalar가 숨기는 것", "한 **scalar**에는 길이 같은 shortcut도 들어간다", "도움됨, 사실성, style, safety를 한 숫자로 합치면 failure mode가 같은 점수에 묻힌다. 길이와 formatting처럼 정답과 우연히 같이 나온 특징도 shortcut이 되므로 response 순서를 무작위로 섞고 category별 reward accuracy를 따로 본다."],
]) };

export const PPO_HEAD_SHORT: ShortExplainerSpec = { id: "rlhf-head-ppo", ...head("PPO 갱신", "현재 policy가 만든 응답으로 어떻게 policy를 고칠까?", [
  ["새 응답", "현재 policy 생성"],
  ["점수", "reward model"],
  ["KL 감점", "reference와 거리"],
  ["advantage", "token별로 나눔"],
  ["clip", "ratio 1±ε"],
  ["운영 비용", "생성·학습 함께", "warn"],
], [
  [3, "KL", "점수에서 reference와 멀어진 만큼 뺀다", "3절 · online sampling과 reward − β·KL", "고정 data가 아니라 **새 응답**을 채점하고 **KL 감점**을 뺀다", "PPO-RLHF에서는 현재 policy가 직접 response를 sample하고 reward model이 완성된 응답에 점수를 준다. 점수가 2.0이고 reference와의 KL이 0.5인 응답 A와 점수와 KL이 모두 3.0인 응답 B는 β=0.4이면 둘 다 1.8로 같아진다(가정). KL은 잘못된 응답을 판별하는 detector가 아니라 이동 비용이다."],
  [4, "advantage", "끝에서 받은 점수를 token마다 나눈다", "3절 · GAE", "**advantage**가 끝의 점수를 앞쪽 token까지 전한다", "reward model 점수는 마지막 token에만 붙기 때문에 앞쪽 token은 자기 몫을 따로 받지 못한다. 뒤쪽 TD residual을 γλ로 할인해 더하면 token마다 advantage를 얻고, λ가 bias와 variance를 조절한다."],
  [5, "clip", "ratio가 1±ε 밖이면 더 밀어도 이득이 없다", "3절 · clipped surrogate", "**clip**이 한 번의 갱신 폭을 제한한다", "update 뒤 token 확률이 rollout 때보다 0.40에서 0.60으로 올랐다면 ratio는 1.5이다. ε=0.2로 보면 1.2를 넘는 부분은 잘려서 같은 batch를 더 밀어붙일 유인이 줄어든다(가정)."],
  [6, "운영", "생성 engine과 학습 cluster를 함께 돌려야 한다", "3절 · 비용과 한계", "online의 이득에는 **운영 비용**이 따른다", "policy, value, reward, reference 네 역할을 함께 운영해야 하고 memory 비용은 역할 수보다 trainable parameter, optimizer state, rollout KV cache 같은 항목으로 따진다. clipping은 PPO의 안정화 장치이고 alignment의 안전장치와는 다르다."],
]) };
