/** 본문 대응: #limits 절 머리 그림. 값은 본문 값이고 노드 수·이미지 구분은 (가정)이다. */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const COMPAT_LIMIT_SHORT: ShortExplainerSpec = {
  id: "cmp-limit",
  tag: "10절 한계",
  question: "표를 통과하면 끝일까?",
  scenes: [
    {
      label: "호환 규칙",
      title: "CUDA 호환성은 전부를 보장하지 않는다",
      subtitle: "따로 확인할 것",
      diagram: {
        nodes: [
          N("cuda", "CUDA 호환", "minor 버전", C[0], R[0], "base"),
          N("app", "앱 요구", "새 기능·wheel", C[1], R[1], "warn"),
        ],
        edges: [{ from: "cuda", to: "app" }],
        pulses: [{ from: "cuda", to: "app", kind: "payload" }],
        highlight: ["app"],
      },
      takeaway: "**앱 요구**가 있으면 따로 확인한다",
      narration: "CUDA 호환은 minor 버전 수준의 말이라, 새 driver 기능이나 특정 build를 바라는 앱 요구는 따로 확인한다.",
      mentions: ["CUDA 호환", "앱 요구"],
    },
    {
      label: "현장 측정",
      title: "호환성 표와 일치해도 실측이 필요하다",
      subtitle: "모델·토폴로지",
      diagram: {
        nodes: [
          N("cuda", "CUDA 호환", "minor 버전", C[0], R[0], "base"),
          N("app", "앱 요구", "새 기능·wheel", C[1], R[1], "base"),
          N("test", "현장 시험", "성능·안정성", C[0], R[2], "accent"),
        ],
        edges: [{ from: "cuda", to: "app" }, { from: "app", to: "test" }],
        pulses: [{ from: "app", to: "test", kind: "payload" }],
        highlight: ["test"],
      },
      takeaway: "**현장 시험**은 실제 모델과 토폴로지로 잰다",
      narration: "공식 matrix를 통과해도 현장 시험에서 정확성·성능·장시간 안정성을 실제 모델, message size, topology로 잰다.",
      mentions: ["현장 시험"],
    },
    {
      label: "원장의 몫",
      title: "시작 조건과 복구 절차도 원장에 적는다",
      subtitle: "대신하지 못하는 것",
      diagram: {
        nodes: [
          N("cuda", "CUDA 호환", "minor 버전", C[0], R[0], "base"),
          N("app", "앱 요구", "새 기능·wheel", C[1], R[1], "base"),
          N("test", "현장 시험", "성능·안정성", C[0], R[2], "base"),
          N("row", "원장", "시작·rollback", C[1], R[3], "store"),
        ],
        edges: [{ from: "cuda", to: "app" }, { from: "app", to: "test" }, { from: "row", to: "test" }],
        pulses: [{ from: "row", to: "test", kind: "payload" }],
        highlight: ["row"],
      },
      takeaway: "**원장**은 현장 시험을 대신하지 않는다",
      narration: "원장은 시작 조건을 고정하고 rollback을 가능하게 할 뿐, 현장 시험을 대신하지 않는다.",
      mentions: ["원장", "현장 시험"],
    },
  ],
};
