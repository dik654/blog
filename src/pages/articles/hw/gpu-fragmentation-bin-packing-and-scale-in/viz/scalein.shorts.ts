import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const WIDE = 284;
/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: WIDE, tone });

/**
 * 본문 대응: scale-in-order. 노드 3대(노드당 GPU 8장)에 2 GPU 복제본이 A 4개, B 3개, C 1개. 복제본 2개를 줄인다.
 * 순서 네 규칙는 쿠버네티스 ReplicaSet 문서, 삭제 비용 값(C 1, B 3, A 4)은 이 글이 정한 설명용 가정이다.
 */
export const SCALE_IN_ORDER_SHORT: ShortExplainerSpec = {
  id: "gpu-scale-in-order",
  tag: "GPU 조각남 · 줄이기",
  question: "복제본 2개를 줄일 때 어느 파드가 지워져야 빈 노드가 생길까?",
  scenes: [
    {
      label: "처음",
      title: "복제본 8개가 노드 셋에 놓여 있습니다",
      subtitle: "2 GPU 복제본, 노드당 GPU 8장",
      diagram: {
        nodes: [row("a", "노드 A", "복제본 4 · 빈 GPU 0", 0, "base"), row("b", "노드 B", "복제본 3 · 빈 GPU 2", 1, "base"), row("c", "노드 C", "복제본 1 · 빈 GPU 6", 2, "base")],
        edges: [],
        highlight: ["a", "b", "c"],
      },
      takeaway: "빈 GPU는 노드마다 **최대 6장**뿐입니다",
      narration: "노드 A에 복제본 4개, 노드 B에 3개, 노드 C에 1개가 있습니다. 빈 GPU가 가장 많은 노드 C도 6장이라 8장짜리 요청은 아직 들어가지 못합니다.",
      mentions: ["노드 A", "노드 B", "노드 C"],
    },
    {
      label: "기본 순서",
      title: "기본 삭제 순서는 네 규칙입니다",
      subtitle: "ReplicaSet 컨트롤러의 정렬",
      diagram: {
        nodes: [row("s1", "1 Pending 먼저", "스케줄 안 된 파드", 0, "muted"), row("s2", "2 삭제 비용이 낮은 것", "주석이 있을 때", 1, "muted"), row("s3", "3 복제본 많은 노드", "A의 파드가 먼저", 2, "accent"), row("s4", "4 더 최근에 만든 것", "그래도 같으면 무작위", 3, "muted")],
        edges: [{ from: "s1", to: "s2" }, { from: "s2", to: "s3" }, { from: "s3", to: "s4" }],
        highlight: ["s3"],
        zoom: { path: ["ReplicaSet", "삭제 순서"], origin: { x: 144, y: 99 } },
      },
      takeaway: "세 번째 규칙가 **복제본 많은 노드**를 먼저 비웁니다",
      narration: "Pending, 삭제 비용, 복제본 많은 노드, 더 최근의 순으로 고릅니다. 복제본이 가장 많은 노드의 파드가 먼저 지워집니다.",
      mentions: ["복제본 많은 노드", "삭제 비용"],
    },
    {
      label: "결과 1",
      title: "기본 순서는 가장 찬 노드를 헐어 버립니다",
      subtitle: "A에서 2개 삭제(둘째는 더 최근 파드 가정)",
      diagram: {
        nodes: [row("a", "노드 A", "복제본 2 · 빈 GPU 4", 0, "warn"), row("b", "노드 B", "복제본 3 · 빈 GPU 2", 1, "base"), row("c", "노드 C", "복제본 1 · 빈 GPU 6", 2, "base"), row("max", "가장 빈 노드", "6장 < 8장 → 못 들어감", 3, "warn")],
        edges: [{ from: "c", to: "max", dir: "none" }],
        highlight: ["a", "max"],
      },
      takeaway: "합계는 12장이지만 **최대 6장**입니다",
      narration: "노드 A에서 두 개가 지워져 빈 GPU가 4, 2, 6장이 됩니다. 합계는 12장이지만 가장 빈 노드도 6장이라 8장짜리 요청은 못 들어갑니다.",
      mentions: ["노드 A", "가장 빈 노드"],
    },
    {
      label: "비용 매기기",
      title: "줄이기 전에 노드별 복제본 수를 비용으로 붙입니다",
      subtitle: "controller.kubernetes.io/pod-deletion-cost",
      diagram: {
        nodes: [row("c", "노드 C의 파드", "삭제 비용 1", 0, "accent"), row("b", "노드 B의 파드", "삭제 비용 3", 1, "base"), row("a", "노드 A의 파드", "삭제 비용 4", 2, "base"), row("rule", "낮은 값부터 삭제", "이 규칙이 노드 순서보다 앞", 3, "accent")],
        edges: [{ from: "c", to: "b", dir: "none" }, { from: "b", to: "a", dir: "none" }, { from: "a", to: "rule", dir: "none" }],
        highlight: ["c", "rule"],
      },
      takeaway: "**낮은 값부터** 지워지므로 덜 찬 노드가 먼저 빕니다",
      narration: "노드 C의 파드에 비용 1, 노드 B의 파드에 3, 노드 A의 파드에 4를 붙입니다. 낮은 값부터 지우는 규칙이 복제본 수 규칙보다 앞서 적용됩니다.",
      mentions: ["낮은 값부터", "노드 C의 파드"],
    },
    {
      label: "결과 2",
      title: "노드 C가 통째로 비어 8 GPU 파드가 들어갑니다",
      subtitle: "C 1개, B 1개 삭제",
      diagram: {
        nodes: [row("a", "노드 A", "복제본 4 · 빈 GPU 0", 0, "muted"), row("b", "노드 B", "복제본 2 · 빈 GPU 4", 1, "base"), row("c", "노드 C", "복제본 0 · 빈 GPU 8", 2, "accent"), row("big", "8 GPU 파드", "노드 C에 들어감", 3, "accent")],
        edges: [{ from: "c", to: "big" }],
        pulses: [{ from: "c", to: "big", kind: "request" }],
        highlight: ["c", "big"],
      },
      takeaway: "같은 두 개를 지웠는데 **빈 노드 C**가 생겼습니다",
      narration: "노드 C에서 하나, 노드 B에서 하나가 지워져 노드 C가 통째로 비었습니다. 같은 두 개를 줄였지만 8 GPU 파드가 들어갈 자리가 생깁니다.",
      mentions: ["노드 C", "8 GPU 파드", "노드 B"],
    },
    {
      label: "주의",
      title: "이 주석은 보장이 아니고 자주 바꾸면 안 됩니다",
      subtitle: "문서의 경고 두 가지",
      diagram: {
        nodes: [row("be", "최선 노력", "삭제 순서를 보장하지 않음", 0, "warn"), row("freq", "자주 갱신 금지", "API 서버에 업데이트가 쏟아짐", 1, "warn"), row("once", "줄이기 직전 한 번", "값을 매기고 줄임", 2, "accent")],
        edges: [{ from: "be", to: "freq", dir: "none", dashed: true }, { from: "freq", to: "once" }],
        highlight: ["once"],
        zoom: { path: ["삭제 비용 주석", "주의"], origin: { x: 144, y: 99 } },
      },
      takeaway: "**줄이기 직전 한 번**만 값을 매깁니다",
      narration: "삭제 비용은 최선 노력이라 순서를 보장하지 않고, 지표에 맞춰 자주 갱신하면 API 서버가 힘들어집니다. 자주 갱신 금지 규칙을 지키려면 줄이기 직전 한 번만 값을 매깁니다.",
      mentions: ["최선 노력", "자주 갱신 금지", "줄이기 직전 한 번"],
    },
  ],
};
