// 장면 1 overview, 장면 2 patch-embedding, 장면 3 architecture, 장면 4 boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/vision-transformer(4권 9장 9.5). 장 층의 "ViT" 칸(C1·R2)을 확대한 그림이다.
 * 주인공 ‘입력 이미지’(분홍 원 점, C0·R0)는 224×224×3 이미지다.
 */
const ZOOM = { path: ["4권 만들기", "이미지 분류", "ViT"], origin: { x: 66, y: 196 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-vit",
  tag: "9.5 Vision Transformer",
  question: "이미지를 어떻게 읽나?",
  scenes: [
    {
      label: "전체",
      title: "이미지 한 장이 길이 197의 순서열이 된다",
      subtitle: "14×14+1",
      diagram: { nodes: [N("req", "입력 이미지", "224×224×3", C[0], R[0], "accent"), N("seq", "순서열", "197개", C[1], R[1], "accent")], edges: [{ from: "req", to: "seq" }], pulses: [{ from: "req", to: "seq", kind: "payload" }], zoom: ZOOM, highlight: ["seq"] },
      takeaway: "**입력 이미지**가 길이 197의 **순서열**이 된다",
      narration: "입력 이미지의 크기는 224×224×3이다. 조각 196개에 [CLS] 하나를 붙인 순서열을 Transformer가 읽는다.",
      mentions: ["입력 이미지", "순서열"],
    },
    {
      label: "조각",
      title: "조각을 같은 투영으로 벡터로 바꾼다",
      subtitle: "위치를 더한다",
      diagram: { nodes: [N("req", "입력 이미지", "224×224×3", C[0], R[0], "accent"), N("seq", "순서열", "197개", C[1], R[1]), N("proj", "조각 투영", "공유 행렬", C[0], R[2], "accent")], edges: [{ from: "req", to: "proj" }, { from: "proj", to: "seq" }], pulses: [{ from: "proj", to: "seq", kind: "payload" }], zoom: ZOOM, highlight: ["proj"] },
      takeaway: "**조각 투영**이 모든 조각에 같은 계산을 한다",
      narration: "16×16 조각마다 조각 투영으로 D차원을 만들고 위치 벡터를 더한다. P를 바꾸면 투영 모양도 달라진다.",
      mentions: ["조각 투영"],
    },
    {
      label: "갈래",
      title: "남은 병목에 따라 세 갈래로 바꾼다",
      subtitle: "DeiT·Swin·MAE",
      diagram: { nodes: [N("req", "입력 이미지", "224×224×3", C[0], R[0], "muted"), N("seq", "순서열", "197개", C[1], R[1]), N("proj", "조각 투영", "공유 행렬", C[0], R[2], "muted"), N("alt", "세 갈래", "DeiT·Swin·MAE", C[1], R[2], "accent")], edges: [{ from: "seq", to: "alt" }], pulses: [{ from: "seq", to: "alt", kind: "request" }], zoom: ZOOM, highlight: ["alt"] },
      takeaway: "**세 갈래**는 바꾸는 경계가 서로 다르다",
      narration: "DeiT는 supervision, Swin은 attention 범위, MAE는 encoder 입력을 바꾼다. 세 갈래는 서로 다른 병목에 답한다.",
      mentions: ["세 갈래"],
    },
    {
      label: "확정",
      title: "입력 계약까지 말하고 선택은 남긴다",
      subtitle: "실측은 다른 글",
      diagram: { nodes: [N("req", "입력 이미지", "224×224×3", C[0], R[0], "muted"), N("seq", "순서열", "197개", C[1], R[1]), N("proj", "조각 투영", "공유 행렬", C[0], R[2], "muted"), N("alt", "세 갈래", "DeiT·Swin·MAE", C[1], R[2], "muted"), N("lim", "입력 계약", "확정한 범위", C[0], R[3], "accent")], edges: [{ from: "proj", to: "lim" }], zoom: ZOOM, highlight: ["lim"] },
      takeaway: "**입력 계약**까지가 이 글이 확정한 것이다",
      narration: "조각 크기와 투영, 위치, 특수 token이 만드는 입력 계약까지 말했다. 어떤 backbone을 고를지는 실측이 정한다.",
      mentions: ["입력 계약"],
    },
  ],
};
