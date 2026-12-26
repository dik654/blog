import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: limits(네 가지 깨지는 곳). 숫자는 ../../batch-inference-lane-and-shared-pool.tsx 머리 주석(모두 설명용 가정). */

const BOX = (id: string, label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x, y, tone });
const LANE = (role: string, tone?: ShortNode["tone"]): ShortNode => BOX("lane", "배치 차선", role, C[0], R[0], tone);

function scene(label: string, title: string, subtitle: string, role: string, left: ShortNode, right: ShortNode, takeaway: string, narration: string, mentions: readonly string[]) {
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes: [LANE(role, "accent"), left, right],
      edges: [{ from: "lane", to: right.id }, { from: right.id, to: left.id }],
      pulses: [{ from: "lane", to: right.id, kind: "request" as const }],
      highlight: [left.id, right.id],
    },
    takeaway,
    narration,
    mentions,
  };
}

export const BATCH_LIMITS_SHORT: ShortExplainerSpec = {
  id: "batch-limits",
  tag: "배치 차선 · 한계",
  question: "이 차선은 어디서 깨지나?",
  scenes: [
    scene("빈 시간", "밤의 빈 자리가 줄면 오래 걸린다", "55.6 ÷ 8 = 7시간", "마감 약속",
      BOX("need", "소요", "7시간", C[0], R[2], "warn"), BOX("idle", "밤의 빈 GPU", "8장으로 감소", C[1], R[2]),
      "빈 자리가 8장이면 **7시간**이 걸린다",
      "대화형 수요가 늘어 밤의 빈 GPU가 8장이 되면 배치 차선의 일감은 7시간이 걸린다. 마감이 짧은 일감은 받지 못한다.",
      ["밤의 빈 GPU", "배치 차선", "7시간"]),
    scene("대부분", "'대부분 1시간'은 보장이 아니다", "약속은 24시간", "공급자에 맡김",
      BOX("retry", "재시도 계획", "만료를 대비", C[0], R[2], "accent"), BOX("due", "보장", "24시간", C[1], R[2], "warn"),
      "**재시도 계획**은 만료 가능성에 맞춘다",
      "Anthropic 문서가 대부분 1시간 안에 끝난다고 해도 보장은 24시간이다. 마감이 24시간 안쪽이면 재시도 계획을 만료 가능성에 맞춘다.",
      ["재시도 계획", "24시간"]),
    scene("두 층", "선점은 두 층에서 따로 일어난다", "Kueue와 엔진", "선점이 겹침",
      BOX("kv", "엔진 선점", "KV 캐시 비움", C[0], R[2]), BOX("job", "Kueue 선점", "작업을 내림", C[1], R[2]),
      "겹치면 **지연 원인**을 가리기 어렵다",
      "Kueue 선점은 작업 전체를 내리고 엔진 선점은 요청 하나의 KV 캐시를 비운다. 둘이 겹치면 지연 원인을 가려내기 어렵다.",
      ["Kueue 선점", "엔진 선점"]),
    scene("몫", "배치의 기본 몫은 0도 과다도 문제다", "바닥과 되찾기", "기본 몫",
      BOX("big", "몫이 크면", "회수량 감소", C[0], R[2], "warn"), BOX("zero", "몫이 0이면", "일감이 굶음", C[1], R[2], "warn"),
      "**기본 몫**은 굶지 않을 만큼만 둔다",
      "배치의 기본 몫이 0이면 대화형이 종일 바쁜 날 일감이 굶는다. 너무 크게 잡으면 대화형이 되찾을 수 있는 양이 줄어든다.",
      ["기본 몫", "일감"]),
  ],
};
