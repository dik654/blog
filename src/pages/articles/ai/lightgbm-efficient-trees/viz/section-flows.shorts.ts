import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/lightgbm-efficient-trees의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 3절에만 둔다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/* 3절 evidence */
export const LG_CHECKS: ShortExplainerSpec = {
  id: "lg-checks",
  tag: "3절 실패 지점",
  question: "무엇을 따로 재나?",
  scenes: [
    {
      label: "행",
      title: "행을 뽑으면 통계가 흔들릴 수 있다",
      subtitle: "GOSS의 추정 분산",
      diagram: { nodes: [N("rows", "GOSS", "행 3,000개", C[0], R[0], "accent"), N("var", "통계 흔들림", "분산·편향", C[1], R[1])], edges: [{ from: "rows", to: "var" }] },
      takeaway: "**GOSS**의 위험은 **통계 흔들림**이다",
      narration: "GOSS는 작은 기울기 행을 일부만 뽑는다. 그래서 split 통계의 분산과 편향, 곧 통계 흔들림을 따로 평가한다.",
      mentions: ["GOSS", "통계 흔들림"],
    },
    {
      label: "열",
      title: "열을 묶으면 값이 부딪칠 수 있다",
      subtitle: "EFB의 충돌",
      diagram: { nodes: [N("rows", "GOSS", "행 3,000개", C[0], R[0]), N("var", "통계 흔들림", "분산·편향", C[1], R[1]), N("efb", "EFB", "6열→2열", C[0], R[2], "accent"), N("hit", "열 충돌", "정보가 섞임", C[1], R[2], "warn")], edges: [{ from: "rows", to: "var" }, { from: "efb", to: "hit" }], highlight: ["efb", "hit"] },
      takeaway: "**EFB**는 **열 충돌**을 센다",
      narration: "EFB는 동시에 켜지지 않는 희소 열을 묶는다. 함께 켜지는 행이 많으면 열 충돌이 정보를 섞는다.",
      mentions: ["EFB", "열 충돌"],
    },
    {
      label: "잎",
      title: "한 가지만 키우면 깊어질 수 있다",
      subtitle: "잎 깊이의 분포",
      diagram: { nodes: [N("rows", "GOSS", "행 3,000개", C[0], R[0], "muted"), N("var", "통계 흔들림", "분산·편향", C[1], R[1], "muted"), N("efb", "EFB", "6열→2열", C[0], R[2], "muted"), N("hit", "열 충돌", "정보가 섞임", C[1], R[2], "muted"), N("leaf", "잎 깊이", "한쪽만 깊음", C[0], R[3], "accent")], highlight: ["leaf"] },
      takeaway: "**잎 깊이**는 num_leaves와 max_depth로 막는다",
      narration: "leaf-wise는 gain이 큰 잎만 키워 가지 하나가 깊어질 수 있다. 잎 깊이 분포를 따로 본다.",
      mentions: ["잎 깊이"],
    },
  ],
};
