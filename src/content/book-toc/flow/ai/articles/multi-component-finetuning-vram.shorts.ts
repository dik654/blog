// 장면 1 overview, 장면 2 residency-set, 장면 3 component-budget, 장면 4 adapter-scope, 장면 5 precompute-offload, 장면 6 budget-gate
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/multi-component-finetuning-vram(1권 6부 26장 26.2절). 장 층(flow-image-model-adaptation)의 "VRAM 예산" 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(6개, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "덧붙임 가중치"(속이 빈 분홍 원, 어댑터 0.02 GB)는 장 층과 같은 자리(C0·R0)에 있고, 첫 장면에서만 accent이며 이후는 base이다.
 * 이 글의 구체물은 설명용 예시 구성이다(denoiser 2.6B·5.2 GB, text encoder 4.7B·9.4 GB, autoencoder 84M·0.17 GB, 어댑터 10M·0.02 GB). 특정 제품의 값이 아니다.
 * 질문 하나: 어댑터만 학습하는데 왜 메모리가 부족할까?
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "이미지·영상 모델 고쳐 쓰기"], origin: { x: 222, y: 99 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 덧붙임 가중치(req)에서 시작해 s1→s2→s3→s4로 이어지는 같은 길. 마지막 상자가 이번 장면의 새 요소다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  first = false,
) {
  const nodes: ShortNode[] = [{ id: "req", label: "덧붙임 가중치", role: reqRole, x: C[0], y: R[0], tone: first ? "accent" : "base" }];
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
  id: "flow-mcfv",
  tag: "VRAM 예산",
  question: "어댑터만 배우는데 왜 부족할까?",
  scenes: [
    scene(
      "개요",
      "추론은 부품을 한 번씩 쓰고 지나가지만 학습은 같은 순서를 매 스텝 반복한다",
      "1절 · 올려 두는 집합",
      "어댑터 0.02 GB",
      [["추론", "부품을 한 번씩"], ["학습", "매 스텝 반복"], ["상주 집합", "전부 올려 둠"]],
      "**상주 집합**은 추론과 학습에서 서로 다르다",
      "덧붙임 가중치는 설명용 예시 구성에서 0.02 GB뿐이지만, 학습은 부품을 내렸다 올리는 비용이 스텝 수만큼 곱해진다. 그래서 학습하지 않는 부품까지 전부 올려 둔 상주 집합이 기본 구성이 된다.",
      ["추론", "학습", "상주 집합"],
      true,
    ),
    scene(
      "동결",
      "동결은 배우지 않는다는 뜻이지 장치에서 내려도 된다는 뜻이 아니다",
      "2절 · 동결과 상주",
      "어댑터 0.02 GB",
      [["동결", "gradient 없음"], ["장치로 옮김", "계산에 참여"], ["매 스텝 호출", "내릴 수 없음"]],
      "**동결**해도 **매 스텝 호출**되는 부품은 상주한다",
      "공식 스크립트는 세 부품을 동결한 직후 셋 다 장치로 옮긴다. 동결로 줄어드는 것은 gradient와 그 상태 항뿐이고, 매 스텝 호출하는 부품의 가중치는 그대로 남는다.",
      ["동결", "장치로 옮김", "매 스텝 호출"],
    ),
    scene(
      "합 세기",
      "부품마다 가중치를 세어 더하고 학습 대상에만 gradient 항을 붙인다",
      "3절 · 부품별 메모리 합",
      "어댑터 0.02 GB",
      [["문장 인코더", "9.4 GB"], ["denoiser", "5.2 GB"], ["가중치 합", "약 14.8 GB"], ["activation", "여유 약 9 GB"]],
      "**가중치 합**이 먼저 자리를 차지하고 **activation**이 남은 자리에 얹힌다",
      "설명용 예시 구성에서 문장 인코더(text encoder)는 9.4 GB, denoiser는 5.2 GB이고 부품을 모두 더한 가중치 합은 약 14.8 GB이다. 24 GB 장치를 가정하면 activation에 쓸 여유는 9 GB 남짓이며, 이 항은 배치와 해상도에 따라 커진다.",
      ["문장 인코더", "denoiser", "가중치 합", "activation"],
    ),
    scene(
      "어댑터",
      "어댑터가 줄이는 항은 gradient와 optimizer state 하나뿐이다",
      "4절 · 줄어드는 항",
      "어댑터 0.02 GB",
      [["optimizer", "어댑터만 받음"], ["줄어드는 항", "gradient·state"], ["base 가중치", "그대로 상주", "warn"], ["activation", "경로를 따라 남음", "warn"]],
      "**줄어드는 항**은 하나이고 **base 가중치**와 **activation**은 남는다",
      "optimizer가 받는 파라미터가 어댑터로 한정되어 gradient와 optimizer state가 어댑터 크기로 줄어든다. 그러나 기울기가 어댑터에 닿으려면 뒤쪽 base 블록을 지나야 하므로 base 가중치와 경로상의 activation은 그대로 남는다.",
      ["optimizer", "줄어드는 항", "base 가중치", "activation"],
    ),
    scene(
      "사전계산",
      "바뀌지 않는 출력은 미리 계산해 저장하고 그 부품을 장치에서 내린다",
      "5절 · 부품 내리기",
      "어댑터 0.02 GB",
      [["동결 출력", "스텝마다 같음"], ["사전계산", "학습 전에 저장"], ["부품 내림", "약 9.6 GB 빠짐"], ["대가", "디스크·설정 고정", "warn"]],
      "**사전계산**으로 부품을 **내리는** 대신 디스크와 설정 고정을 낸다",
      "설명용 예시 구성에서 text encoder 9.4 GB와 autoencoder 0.17 GB를 합친 약 9.6 GB가 장치에서 빠진다. 대가는 잠재 표현과 문장 임베딩을 저장할 디스크이고, 미리 계산한 시점의 전처리 설정에 묶인다.",
      ["동결 출력", "사전계산", "부품 내림", "대가"],
    ),
    scene(
      "판정",
      "넘치는 항부터 가린 뒤 그 항에 맞는 손잡이를 고른다",
      "6절 · 넘치는 항 가리기",
      "어댑터 0.02 GB",
      [["두 번 재기", "직후·한 스텝 뒤"], ["넘치는 항", "세 항 중 하나"], ["손잡이", "항마다 다름"], ["한 스텝 확인", "계산값은 하한", "warn"]],
      "**넘치는 항**을 가리고 **한 스텝 확인**으로 마친다",
      "모델만 올린 직후와 한 스텝을 돌린 뒤를 재면 가중치 항과 나머지가 갈리고, 그 항에 맞는 손잡이를 고른다. 계산값은 텐서 크기의 합이라 실제 사용량의 하한이고, 어댑터를 올릴 수 있는지는 한 스텝을 직접 돌려 확인한다.",
      ["두 번 재기", "넘치는 항", "손잡이", "한 스텝 확인"],
    ),
  ],
};
