import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/video-transformers 5절 머리 그림. 되돌아볼 네 선택이다. */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const VT_PATH: ShortExplainerSpec = {
  id: "vt-path",
  tag: "5절 네 선택",
  question: "무엇을 정해야 하나?",
  scenes: [
    {
      label: "입력",
      title: "어느 시각을 골랐는지부터 적는다",
      subtitle: "실제 초를 고정",
      diagram: { nodes: [N("v", "영상 하나", "30fps 원본", C[0], R[0], "base"), N("t", "timestamp", "16장, 1초", C[1], R[1], "accent")], edges: [{ from: "v", to: "t" }], pulses: [{ from: "v", to: "t", kind: "payload" }], highlight: ["t"] },
      takeaway: "**timestamp**가 첫 선택이다",
      narration: "어떤 source timestamp를 골랐는지가 첫 기록이다.",
      mentions: ["timestamp"],
    },
    {
      label: "묶기",
      title: "frame을 tubelet으로 묶는다",
      subtitle: "16장에서 1,568개",
      diagram: { nodes: [N("v", "영상 하나", "30fps 원본", C[0], R[0], "base"), N("t", "timestamp", "16장, 1초", C[1], R[1], "base"), N("u", "tubelet", "1,568개", C[0], R[1], "accent")], edges: [{ from: "v", to: "t" }, { from: "t", to: "u" }], pulses: [{ from: "t", to: "u", kind: "payload" }], highlight: ["u"] },
      takeaway: "**tubelet**이 token 수를 정한다",
      narration: "sampled frame을 어떤 tubelet로 묶었는지에 따라 token 수가 정해진다.",
      mentions: ["tubelet"],
    },
    {
      label: "연결",
      title: "어느 token끼리 비교하는지 정한다",
      subtitle: "2,458,624 또는 319,872",
      diagram: { nodes: [N("v", "영상 하나", "30fps 원본", C[0], R[0], "base"), N("t", "timestamp", "16장, 1초", C[1], R[1], "base"), N("u", "tubelet", "1,568개", C[0], R[1], "base"), N("a", "attention", "token 쌍", C[0], R[2], "accent")], edges: [{ from: "v", to: "t" }, { from: "t", to: "u" }, { from: "u", to: "a" }], pulses: [{ from: "u", to: "a", kind: "payload" }], highlight: ["a"] },
      takeaway: "**attention**의 쌍이 정보 경로다",
      narration: "어느 token끼리 attention score를 계산하는지가 정보 경로를 만든다.",
      mentions: ["attention"],
    },
    {
      label: "제외",
      title: "학습 때 무엇을 뺐는지 적는다",
      subtitle: "1,568개에서 160개",
      diagram: { nodes: [N("v", "영상 하나", "30fps 원본", C[0], R[0], "base"), N("t", "timestamp", "16장, 1초", C[1], R[1], "base"), N("u", "tubelet", "1,568개", C[0], R[1], "base"), N("a", "attention", "token 쌍", C[0], R[2], "base"), N("m", "tube mask", "encoder 160개", C[1], R[2], "accent")], edges: [{ from: "v", to: "t" }, { from: "t", to: "u" }, { from: "u", to: "a" }, { from: "a", to: "m" }], pulses: [{ from: "a", to: "m", kind: "payload" }], highlight: ["m"] },
      takeaway: "**tube mask**는 encoder 입력을 줄인다",
      narration: "pretraining에서는 tube mask로 encoder에서 뺀 token을 함께 적는다.",
      mentions: ["tube mask"],
    },
  ],
};
