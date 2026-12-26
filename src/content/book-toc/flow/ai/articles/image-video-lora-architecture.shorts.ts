// 장면 1 overview, 장면 2 image-scope, 장면 3 video-scope, 장면 4 training-evaluation
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/image-video-lora-architecture(1권 6부 26장 26.1절). 장 층(flow-image-model-adaptation)의 "붙일 자리" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(4개, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "덧붙임 가중치"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있고, 첫 장면에서만 accent이며 이후는 base이다.
 * 이 글의 구체물은 diffusers 예제의 projection 네 종류 to_q·to_k·to_v·to_out.0이다(그 예제의 출발점이지 보편 목록이 아니다). 숫자는 없다.
 * 질문 하나: 같은 LoRA 식인데 어디에 붙이느냐가 왜 능력을 정할까?
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "이미지·영상 모델 고쳐 쓰기"], origin: { x: 222, y: 25 } } as const;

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
  id: "flow-ivla",
  tag: "붙일 자리",
  question: "LoRA를 붙인 곳이 왜 중요할까?",
  scenes: [
    scene(
      "개요",
      "같은 저랭크 변화량도 원래 모델의 정보 경로에 따라 학습 능력이 갈린다",
      "1절 · 같은 식, 다른 경로",
      "저랭크 변화량",
      [["원래 모델", "얼린 가중치", "muted"], ["정보 경로", "모양·시간·조건"], ["학습 능력", "닿는 범위가 정함"]],
      "**정보 경로**가 덧붙임 가중치의 학습 능력을 정한다",
      "덧붙임 가중치는 얼린 원래 모델 옆에 작은 변화량을 더하는 방식이라, LoRA를 붙였다는 말만으로는 무엇을 학습했는지 알 수 없다. 변화량이 들어간 정보 경로가 공간 모양, 시간 변화, 문장 조건 가운데 무엇을 처리하는지가 학습 능력의 범위를 정한다.",
      ["원래 모델", "정보 경로", "학습 능력"],
      true,
    ),
    scene(
      "이미지",
      "이미지 모델은 denoiser 안의 실제 module 목록부터 확인한다",
      "2절 · 네 projection은 출발점",
      "네 projection",
      [["denoiser", "기본 출발점"], ["문장 인코더", "필요할 때만", "muted"], ["module 목록", "이름과 수 확인"]],
      "**module 목록**을 출력해 붙일 자리를 정한다",
      "Diffusers 예제는 denoiser의 to_q, to_k, to_v, to_out.0 네 projection에 덧붙인다. 이 네 개는 그 예제의 출발점일 뿐 모든 이미지 모델의 목록이 아니고, 문장 인코더는 필요할 때만 함께 학습한다. 그래서 학습 전에 module 목록과 학습되는 parameter 수를 출력해 범위를 확정한다.",
      ["denoiser", "문장 인코더", "module 목록"],
    ),
    scene(
      "영상",
      "같은 이름의 projection도 공간·시간·교차 경로 중 어디인지 따로 확인한다",
      "3절 · 무엇이 움직이는가",
      "네 projection",
      [["공간 경로", "frame 한 장 안"], ["시간 경로", "frame 사이"], ["교차 경로", "음성과 영상"], ["이름 패턴", "to_q가 셋 다", "warn"]],
      "**이름 패턴** 하나가 의도하지 않은 경로까지 일치할 수 있다",
      "영상에서는 한 frame 안의 공간 경로가 겉모습을, frame 사이의 시간 경로가 움직임을 맡고, 음성과 영상을 잇는 교차 경로가 따로 있을 수 있다. 짧은 to_q 이름 패턴 하나가 이 세 경로에 모두 일치하면 의도하지 않은 매체까지 학습하므로 일치한 전체 경로를 저장해 확인한다.",
      ["공간 경로", "시간 경로", "교차 경로", "이름 패턴"],
    ),
    scene(
      "검증",
      "한 장이 아니라 clip 전체와 붙인 범위를 함께 평가한다",
      "4절 · 같은 범위로 다시 재현",
      "붙인 범위",
      [["clip 학습", "FPS·길이 포함"], ["범위 목록", "학습 전 저장"], ["clip 전체", "첫 frame만 아님"], ["평가 항목", "화질·움직임 분리"]],
      "**평가 항목**을 나눠 clip 전체에 건다",
      "영상 샘플은 clip 길이와 FPS까지 학습 대상의 정의에 들어가고, 붙인 범위의 목록은 학습 전에 저장한다. 첫 frame만 예쁘게 뽑아 성공으로 보면 움직임의 실패가 가려지므로, clip 전체에서 화질과 움직임을 서로 다른 평가 항목으로 둔다. 이 범위는 뒤의 메모리 계산과 조건 넣기 글의 전제가 된다.",
      ["clip 학습", "범위 목록", "clip 전체", "평가 항목"],
    ),
  ],
};
