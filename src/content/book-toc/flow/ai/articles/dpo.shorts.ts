// 장면 1 overview, 장면 2 pair-contract, 장면 3 dpo, 장면 4 evaluation
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/dpo(1권 4부 13.2절). 장 층(chapter:alignment)의 "DPO" 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(4개, 렌더 순서 그대로): 위 주석의 목록과 같다. 세 번째 절 dpo는 alignment-methods/DPO.tsx가 그린다.
 * 무대 틀: 주인공 "응답 쌍"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있다. 첫 장면은 장 층의 DPO 칸이 켜진 상태와 같다.
 * 숫자는 모두 글에 있는 값이다(설명용 가정 포함): 선택 답 log-prob 기준 −42.0 → 정책 −40.5(이동량 +1.5),
 * 비선택 답 −38.0 → −39.0(−1.0), 차이 2.5, β=0.5(가정), βΔ=1.25, 손실 약 0.25(Δ=0이면 0.69, 뒤집히면 1.50).
 * 질문 하나: 점수 모델 없이 응답 쌍으로 정책을 바로 고칠 수 있을까?
 */
const ZOOM = { path: ["1권 이론", "학습시키기", "정렬"], origin: { x: 222, y: 99 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 응답 쌍(req)에서 시작해 s1→s2→s3→s4로 이어지는 같은 길. 마지막 상자가 이번 장면의 새 요소다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
) {
  const nodes: ShortNode[] = [{ id: "req", label: "응답 쌍", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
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
      pulses: [{ from: steps.length > 1 ? SLOTS[steps.length - 2].id : "req", to: last, kind: "request" as const }],
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-dpo",
  tag: "DPO",
  question: "점수 모델 없이 응답 쌍으로 정책을 바로 고칠 수 있을까?",
  scenes: [
    scene(
      "개요",
      "점수 모델 없이 응답 쌍의 확률 비교로 학습한다",
      "1절 · 선택 답과 비선택 답",
      "A가 B보다 낫다",
      [["점수 모델", "먼저 압축하지 않음", "muted"], ["확률 비교", "정책 대 기준 정책"]],
      "DPO는 **응답 쌍**을 점수가 아니라 확률 비교로 읽는다",
      "같은 질문에 답한 A와 B 중 평가자가 A를 고르면 그 비교 한 건이 응답 쌍이다. DPO는 이 응답 쌍을 점수 모델에 먼저 압축하지 않는다. 학습 중인 정책이 두 답에 준 확률을 고정된 기준 정책과 각각 비교한다.",
      ["응답 쌍", "점수 모델", "확률 비교"],
    ),
    scene(
      "쌍 검사",
      "질문·선택 답·비선택 답·기준 정책을 따로 검사한다",
      "2절 · 쌍을 손실에 넣기 전",
      "질문 x와 두 답",
      [["질문 x", "두 답이 공유"], ["선택 답", "더 낫다고 고름"], ["비선택 답", "덜 선호된 답"], ["기준 정책", "고정 checkpoint"]],
      "네 항목이 **보장하지 않는 것**까지 따로 확인한다",
      "질문 x는 선택 답과 비선택 답이 공유해야 하고, 서로 다른 질문의 두 답은 쌍으로 만들지 않는다. 선택 답은 이 비교에서 더 낫다고 고른 답일 뿐 모든 평가 축의 정답이 아니다. 기준 정책에 가깝다고 해서 안전성이나 사실성이 보장되지도 않는다.",
      ["질문 x", "선택 답", "비선택 답", "기준 정책"],
    ),
    scene(
      "손실",
      "이동량의 차이 2.5에 β를 곱해 손실 0.25를 얻는다",
      "3절 · log-prob 네 개에서 손실까지",
      "네 log-prob",
      [["이동량", "+1.5와 −1.0"], ["차이 2.5", "1.5−(−1.0)"], ["βΔ 1.25", "β=0.5(가정)"], ["손실 0.25", "−log σ(1.25)"]],
      "**기준 대비 이동량**의 차이가 곧 손실이 된다",
      "고른 쪽의 log-prob은 기준 −42.0에서 정책 −40.5로 올라 이동량이 +1.5이고, 밀려난 쪽은 −38.0에서 −39.0으로 내려 −1.0이다. 둘의 차이 2.5에 β=0.5(가정)를 곱한 βΔ 1.25에 −log σ를 씌우면 손실 0.25가 된다. 차이가 0이면 0.69, 뒤집히면 1.50이다.",
      ["이동량", "차이 2.5", "βΔ 1.25", "손실 0.25"],
    ),
    scene(
      "평가",
      "쌍 정확도가 아니라 배포 행동을 다시 본다",
      "4절 · 기록과 slice 평가",
      "학습한 정책",
      [["실험 기록", "reference·β·집계"], ["나눠 평가", "길이·사실성·거절"], ["남는 일", "수집·감사·롤백"]],
      "손실이 낮아도 **배포 행동**은 따로 확인한다",
      "reference revision·chat template·β·log-prob 집계 방식을 실험 기록에 남긴 뒤 길이·문체 shortcut, 쌍 밖 질문, 사실성, 과잉 거절, jailbreak, 기본 능력 퇴보를 나눠 평가한다. 빠지는 것은 online 생성 서버와 보상 서빙이고, 남는 일은 선호 데이터 수집·정제, 독립 감사, 실패 시 롤백이다.",
      ["응답 쌍", "실험 기록", "나눠 평가", "남는 일"],
    ),
  ],
};
