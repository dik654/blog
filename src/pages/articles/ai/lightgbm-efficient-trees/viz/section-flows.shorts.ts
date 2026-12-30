import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/lightgbm-efficient-trees의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 3절에만 둔다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/* 3절 evidence */
export const LG_CHECKS: ShortExplainerSpec = {
  id: "lg-checks",
  tag: "03절 세 가지 점검",
  question: "무엇을 따로 재야 할까?",
  scenes: [
    {
      label: "행",
      title: "추정값이 얼마나 달라지는지 본다",
      subtitle: "GOSS로 추정한 분할 이득",
      diagram: { nodes: [N("rows", "GOSS", "행 3,000개", C[0], R[0], "accent"), N("var", "분산과 편향", "표본의 영향", C[1], R[1])], edges: [{ from: "rows", to: "var" }] },
      takeaway: "**GOSS**로 추정한 값의 **분산과 편향**을 확인한다",
      narration: "GOSS는 기울기가 작은 행 중 일부만 뽑는다. 표본에 따라 분할 이득의 추정값이 얼마나 달라지는지 살핀다. 추정값의 평균이 실제 값에서 얼마나 벗어나는지도 본다.",
      mentions: ["GOSS", "분산과 편향"],
    },
    {
      label: "열",
      title: "같은 행에서 함께 켜지면 충돌한다",
      subtitle: "EFB로 묶은 열의 값",
      diagram: { nodes: [N("rows", "GOSS", "행 3,000개", C[0], R[0]), N("var", "분산과 편향", "표본의 영향", C[1], R[1]), N("efb", "EFB", "6열→2열", C[0], R[2], "accent"), N("hit", "열 충돌", "정보가 섞임", C[1], R[2], "warn")], edges: [{ from: "rows", to: "var" }, { from: "efb", to: "hit" }], highlight: ["efb", "hit"] },
      takeaway: "**EFB**로 묶은 뒤 **열 충돌** 횟수를 센다",
      narration: "EFB는 한 행에서 함께 켜지는 일이 드문 희소한 열을 묶는다. 같은 묶음에서 여러 열이 함께 켜지면 어느 열의 값인지 구분하기 어렵다.",
      mentions: ["EFB", "열 충돌"],
    },
    {
      label: "잎",
      title: "한쪽 가지가 깊어질 수 있다",
      subtitle: "잎 깊이의 분포",
      diagram: { nodes: [N("rows", "GOSS", "행 3,000개", C[0], R[0], "muted"), N("var", "분산과 편향", "표본의 영향", C[1], R[1], "muted"), N("efb", "EFB", "6열→2열", C[0], R[2], "muted"), N("hit", "열 충돌", "정보가 섞임", C[1], R[2], "muted"), N("leaf", "잎 깊이", "한쪽만 깊음", C[0], R[3], "accent")], highlight: ["leaf"] },
      takeaway: "**잎 깊이**를 재고 한쪽만 깊어졌는지 본다",
      narration: "예상 이득이 가장 큰 잎부터 나누다 보면 한쪽 가지만 깊어질 수 있다. 잎 수(num_leaves)와 최대 깊이(max_depth)를 제한해 트리가 지나치게 깊어지는 것을 막는다.",
      mentions: ["잎 깊이"],
    },
  ],
};
