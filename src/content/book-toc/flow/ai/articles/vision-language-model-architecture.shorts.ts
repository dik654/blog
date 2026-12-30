// 장면 1 overview, 장면 2 trace, 장면 3 projector, 장면 4 connectors, 장면 5 boundary
import type { ShortEdge, ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/vision-language-model-architecture(1권 6부 27장 27.5절). 장 층(chapter:vision)의 "시각 언어" 칸(C1·R2)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(5개, 순서 그대로): 위 주석의 목록과 같다. 끝의 sources 절은 논문 목록이라 공통 끝 절로 보고 장면에서 뺐다.
 * 무대 틀: 주인공 "이미지 격자"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있고 이 글의 값은 224×224×3 이미지와 질문 "빨간 컵은 어디에 있나?"이다.
 * 시계 방향으로 굽는 같은 길(C1·R0, C1·R1, C0·R1)에 절마다 그 절의 상자가 놓인다.
 * 숫자는 모두 글에 있는 값이다: 224÷14=16이라 patch 256개, encoder 출력 256×1024(CLIP ViT-L/14), W 1024×5120(Vicuna-13B 예)과 visual token 256×5120,
 * Flamingo의 Perceiver Resampler 64개, BLIP-2의 Q-Former query 32개(모두 공개 설정 예).
 * 질문은 장 계약의 "이미지는 어떻게 LLM이 읽는 입력이 되나?"이다.
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "비전"], origin: { x: 66, y: 247 } } as const;
type Slot = "bundle" | "p" | "q" | "r";
const POS: Record<Slot, readonly [number, number]> = { bundle: [C[0], R[0]], p: [C[1], R[0]], q: [C[1], R[1]], r: [C[0], R[1]] };
const N = (slot: Slot, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: slot, label, role, x: POS[slot][0], y: POS[slot][1], tone });
const B = (role: string, tone: ShortNode["tone"] = "base") => N("bundle", "이미지 격자", role, tone);
const E = (spec: string): ShortEdge => {
  const dashed = spec.endsWith("~");
  const [from, to] = spec.replace("~", "").split(">");
  return { from, to, ...(dashed ? { dashed: true } : {}) };
};
const norm = (value: string) => value.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function scene(label: string, title: string, subtitle: string, nodes: readonly ShortNode[], edges: readonly string[], highlight: readonly Slot[], takeaway: string, narration: string): ShortScene {
  const list = edges.map(E);
  const last = list[list.length - 1];
  const text = norm(`${takeaway} ${narration}`);
  const mentions = nodes.map((node) => node.label).filter((name) => text.includes(norm(name)));
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges: list,
      pulses: [{ from: list[0].from, to: list[0].to, kind: "request" }, ...(last && last !== list[0] ? [{ from: last.from, to: last.to, kind: "payload" as const }] : [])],
      zoom: ZOOM,
      highlight,
    },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-vlm",
  tag: "시각 언어",
  question: "이미지는 어떻게 LLM에 들어갈까?",
  scenes: [
    scene(
      "변환",
      "이미지는 두 번 변환되어야 LLM이 읽는다",
      "1절 · 픽셀을 곧바로 넣지 않는다",
      [B("224×224×3", "accent"), N("p", "encoder", "patch 표현", "accent"), N("q", "projector", "LLM 형태로", "accent")],
      ["bundle>p", "p>q"],
      ["p", "q"],
      "**이미지 격자**는 **encoder**와 **projector**를 거쳐 LLM 입력이 된다",
      "이미지 격자인 224×224×3 이미지를 픽셀 그대로 LLM에 넣지 않는다. vision encoder가 patch 표현으로 바꾸고, projector 같은 connector가 그 표현을 언어 모델이 받을 형태로 옮긴 뒤에야 LLM이 이미지와 질문을 한 추론에서 읽는다.",
    ),
    scene(
      "세기",
      "patch 256개가 256×1024를 거쳐 256×5120이 된다",
      "2절 · 배열 모양 끝까지 세기",
      [B("patch 256개", "accent"), N("p", "Z_v", "256×1024", "accent"), N("q", "visual token", "256×5120", "accent")],
      ["bundle>p", "p>q"],
      ["p", "q"],
      "**이미지 격자**의 patch 256개가 **Z_v**를 거쳐 **visual token**이 된다",
      "224÷14=16이라 이미지 격자는 16×16=256개 patch가 된다. 각 patch를 1024차원으로 바꾸면 Z_v가 256×1024이고, 마지막 차원만 5120으로 바꾸면 visual token은 256×5120이다.",
    ),
    scene(
      "행렬",
      "shape는 W가 맞추고 의미는 학습이 맞춘다",
      "3절 · 차원과 의미는 다른 일(LLaVA 예)",
      [B("256×1024", "accent"), N("p", "W 행렬", "1024×5120", "accent"), N("q", "의미 정렬", "학습으로 맞춤", "accent")],
      ["bundle>p", "p>q"],
      ["p", "q"],
      "**W 행렬**은 차원을 맞추고 **의미 정렬**은 학습이 맞춘다",
      "이미지 격자의 patch 표현 256×1024에 W 행렬 1024×5120을 곱하면 256×5120이 되지만, 이것이 빨간 컵의 의미가 text 표현과 맞았다는 증거는 아니다. 이 조합의 첫 학습 단계는 이미지 쪽 부품과 LLM을 고정하고 W만 학습해 의미 정렬을 익힌다.",
    ),
    scene(
      "연결",
      "세 모델은 visual 정보를 넣는 위치가 다르다",
      "4절 · 연결 부품과 삽입 위치",
      [B("visual 정보", "accent"), N("p", "LLaVA", "입력에 이어 붙임", "accent"), N("q", "Flamingo", "64개 · 층 사이", "accent"), N("r", "BLIP-2", "query 32개", "accent")],
      ["bundle>p", "bundle>q", "bundle>r"],
      ["p", "q", "r"],
      "**LLaVA**는 이어 붙이고 **Flamingo**는 층 사이에서 읽고 **BLIP-2**는 32개로 좁힌다",
      "이미지 격자에서 나온 visual 정보를 LLaVA는 질문 앞에 이어 붙이고, Flamingo는 Perceiver Resampler로 64개로 줄여 frozen LLM 층 사이의 gated cross-attention이 읽게 한다. BLIP-2는 learnable query 32개의 Q-Former로 좁힌 뒤 텍스트 입력 앞에 붙인다.",
    ),
    scene(
      "경계",
      "답을 만드는 경로와 후보를 고르는 경로는 다르다",
      "5절 · 출력이 다른 두 경로",
      [B("이미지와 질문", "accent"), N("p", "생성 경로", "답 token", "accent"), N("q", "검색 경로", "similarity·순위", "accent")],
      ["bundle>p", "bundle>q"],
      ["p", "q"],
      "**생성 경로**의 출력은 답 token이고 **검색 경로**의 출력은 순위다",
      "지금까지 이미지 격자를 따라가며 이미지 표현을 LLM에 넣어 답변 토큰을 생성했다. CLIP을 쓰는 검색에서는 질의와 후보 이미지 사이의 유사도를 구해 순위를 매긴다. 생성과 검색은 서로 다른 경로다. 검색 과정은 멀티모달 검색과 위치 추정을 다룬 곁가지 글에서 살펴본다.",
    ),
  ],
};
