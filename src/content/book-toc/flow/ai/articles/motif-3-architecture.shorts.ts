// 장면 1 overview, 장면 2 gdla, 장면 3 mhc, 장면 4 polynorm, 장면 5 post-training, 장면 6 evidence
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/motif-3-architecture(1권 5부 19장 19.2절). 장 층(chapter:model-architectures)의 "Motif 3" 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(6개, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "토큰 하나"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있고, 장 층의 Motif 3 장면 상태(토큰 하나 입력, "Motif 3" 칸이 켜짐)에서 이어진다.
 * 숫자는 모두 글에 있는 값이다: 전체 314B와 활성 13.2B, 53층(dense 2 + 희소 MoE 51), routed 384개 중 8개와 shared 1개,
 * query head 80(signal 64 + noise 16, g=4)과 KV head 16, mHC 네 stream, 1·2·3차 항과 계수 0~1·bias −0.5~0.5,
 * 일곱 specialist(GRPO 여섯 + SFT 하나)와 ICE-POP 비율 0.5~5.0.
 * 질문 하나: 314B 모델에서 토큰 하나는 실제로 무엇을 계산할까?
 */
const ZOOM = { path: ["1권 이론", "최신 모델 구조", "Motif 3"], origin: { x: 222, y: 99 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 토큰 하나(req)에서 시작해 s1→s2→s3→s4로 이어지는 같은 길. 마지막 상자가 이번 장면의 새 요소다. */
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
  const nodes: ShortNode[] = [{ id: "req", label: "토큰 하나", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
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
  id: "flow-motif3",
  tag: "Motif 3 구조",
  question: "토큰 하나는 무엇을 계산할까?",
  scenes: [
    scene(
      "개요",
      "전체 314B 가운데 토큰 하나가 쓰는 것은 13.2B다",
      "0절 · 올려 둔 가중치와 계산하는 가중치",
      "입력",
      [["전체 314B", "올려 둔 가중치", "muted"], ["활성 13.2B", "토큰당 계산"], ["전문가 8개", "384개 중 선택"]],
      "**314B**와 **13.2B**는 서로 다른 장부다",
      "토큰 하나가 들어오면 모델은 전체 314B 가중치를 올려 두지만 계산에는 활성 13.2B만 쓴다. 희소층에서는 routed 전문가 384개 가운데 8개가 선택된다. 두 숫자 모두 VRAM이나 품질과는 같지 않다.",
      ["토큰 하나", "전체 314B", "활성 13.2B", "전문가 8개"],
    ),
    scene(
      "GDLA",
      "두 query 경로가 같은 압축 KV를 읽고 noise를 빼서 attention을 만든다",
      "1절 · MLA의 저장 폭과 GDA의 선택성",
      "과거 토큰을 봄",
      [["공유 KV", "압축 latent"], ["신호 64개", "주요 내용"], ["잡음 16개", "4번 반복"], ["λ로 뺌", "토큰별 0~1"]],
      "압축한 **공유 KV**를 두 경로가 함께 읽는다",
      "토큰 하나가 과거 토큰을 볼 때 공유 KV 하나를 신호 64개와 잡음 16개가 함께 읽는다. 잡음 16개를 네 번 반복해 신호와 모양을 맞춘 다음 토큰별 λ를 곱해 빼므로, 잡음용 KV 기록을 따로 만들지 않는다.",
      ["토큰 하나", "공유 KV", "신호 64개", "잡음 16개", "λ로 뺌"],
    ),
    scene(
      "mHC",
      "잔차 하나가 네 줄이 되어 읽고, 쓰고, 섞인다",
      "2절 · 층 사이로 정보가 흐르는 길",
      "이전 층을 지남",
      [["네 줄", "잔차 4줄"], ["줄여 읽기", "H_pre"], ["계산 F", "어텐션·FFN"], ["다시 쓰기", "H_post"]],
      "잔차 **네 줄**을 하나로 읽고 다시 네 줄에 쓴다",
      "토큰 하나가 이전 층을 지날 때 잔차 네 줄이 H_pre로 줄여 읽혀 F의 입력이 된다. F의 출력은 H_post로 네 줄에 다시 쓰이고, 기존 네 줄은 합이 1인 행렬 H_res로 따로 섞인다.",
      ["토큰 하나", "네 줄", "줄여 읽기", "계산 F", "다시 쓰기"],
    ),
    scene(
      "PolyNorm",
      "전문가마다 1·2·3차 항의 비중을 따로 배운다",
      "3절 · 전문가별 비선형 응답",
      "전문가에 도착",
      [["1·2·3차", "z, z², z³"], ["RMS 나눔", "차수별 크기"], ["계수 a", "0~1 비중"], ["bias b", "−0.5~0.5"]],
      "전문가마다 **계수 a**가 다르다",
      "토큰 하나가 전문가에 도착하면 입력의 1·2·3차 항이 만들어진다. 각 항을 RMS 나눔으로 크기를 맞춘 뒤 전문가별 계수 a로 합치고, 0~1 비중의 a와 −0.5~0.5로 제한한 bias b가 전문가마다 따로 학습된다.",
      ["토큰 하나", "1·2·3차", "RMS 나눔", "계수 a", "bias b"],
    ),
    scene(
      "후처리",
      "일곱 specialist가 학생이 만든 토큰마다 방향을 준다",
      "4절 · MOPD로 능력을 한 모델에 모으기",
      "학생이 생성",
      [["teacher 7", "GRPO 6·SFT 1"], ["선택 토큰", "teacher가 평가"], ["방향 d", "로그 비율"], ["범위 밖", "0.5~5.0 밖 버림"]],
      "범위 안의 **선택 토큰**만 update에 쓴다",
      "학생 모델이 만든 토큰 하나마다 prompt의 domain에 맞는 teacher 7 중 하나가 선택 토큰의 확률을 평가한다. old student와 비교한 로그 비율이 방향 d가 되고, 비율이 0.5~5.0 밖이면 그 토큰은 버린다.",
      ["토큰 하나", "teacher 7", "선택 토큰", "방향 d", "범위 밖"],
    ),
    scene(
      "근거",
      "부품 비교는 약 10B에서, benchmark는 314B에서 쟀다",
      "5절 · 근거의 강도",
      "결과를 읽음",
      [["공개 config", "구성 사실"], ["10B 비교", "부품 효과"], ["314B 점수", "통합 결과"]],
      "**314B 점수**를 부품 하나의 몫으로 읽지 않는다",
      "토큰 하나의 계산을 다 본 뒤에는 결과의 출처를 가른다. 공개 config는 구성 사실이고, 부품 비교는 약 10B 통제 모델에서 나왔으며, 314B 점수에는 pretraining과 후처리까지 함께 들어 있다.",
      ["토큰 하나", "공개 config", "10B 비교", "314B 점수"],
    ),
  ],
};
