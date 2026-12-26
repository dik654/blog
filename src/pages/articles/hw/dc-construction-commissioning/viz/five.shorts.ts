import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/** 본문 대응: black-box. 다섯 칸 중 겹칠 수 있는 칸과 없는 칸. */
export const FIVE_HEAD_SHORT: ShortExplainerSpec = {
  id: "cx-five",
  tag: "공사 일정",
  question: "어느 칸이 겹칠까?",
  scenes: [
    {
      label: "칸 나열",
      title: "인허가, 설계, 장비 발주, 시공, 시운전",
      subtitle: "현장 일을 다섯 칸으로 묶음",
      diagram: {
        nodes: [N("plan", "인허가·설계", "첫 두 칸", C[0], R[0], "accent"), N("order", "장비 발주", "셋째 칸", C[1], R[0]), N("build", "시공", "넷째 칸", C[1], R[1]), N("cx", "시운전", "다섯째 칸", C[0], R[1])],
        edges: [{ from: "plan", to: "order" }, { from: "order", to: "build" }, { from: "build", to: "cx" }],
        highlight: ["plan"],
      },
      takeaway: "현장 일은 **다섯 칸**으로 묶인다",
      narration: "부지와 전력부터 인도까지의 일을 인허가·설계, 장비 발주, 시공, 시운전의 칸으로 묶는다.",
      mentions: ["인허가·설계", "장비 발주", "시공", "시운전"],
    },
    {
      label: "겹침",
      title: "설계·인허가 뒷부분과 설비는 겹쳐 돌린다",
      subtitle: "앞 칸이 끝나야 하는 일과 섞임",
      diagram: {
        nodes: [N("plan", "설계·인허가", "뒷부분", C[0], R[0], "accent"), N("order", "골조", "설비 설치와", C[1], R[0], "accent"), N("build", "시공", "겹쳐 진행", C[1], R[1], "muted"), N("cx", "시운전", "뒤", C[0], R[1], "muted")],
        edges: [{ from: "plan", to: "order", dir: "both" }, { from: "order", to: "build" }, { from: "build", to: "cx" }],
        highlight: ["plan", "order"],
      },
      takeaway: "**겹쳐 돌리면** 시간이 준다",
      narration: "설계와 인허가의 뒷부분, 그리고 골조와 설비 설치는 겹쳐 돌릴 수 있다.",
      mentions: ["인허가", "골조"],
    },
    {
      label: "시운전",
      title: "시운전은 겹칠 수 없는 끝 칸이다",
      subtitle: "장비가 없으면 시작 못 함",
      diagram: {
        nodes: [N("gear", "장비", "변압기·발전기", C[0], R[0], "warn"), N("wire", "설치·연결", "전기와 냉각", C[1], R[0]), N("cx", "시운전", "이때 시작", C[1], R[1], "accent")],
        edges: [{ from: "gear", to: "wire" }, { from: "wire", to: "cx" }],
        pulses: [{ from: "wire", to: "cx", kind: "payload" }],
        highlight: ["cx"],
      },
      takeaway: "그래서 **장비**는 설계 끝나기 전에 주문한다",
      narration: "시운전은 전기와 냉각이 설치·연결돼야 시작한다. 그래서 변압기·발전기·스위치기어·냉동기 같은 장비는 설계가 끝나기도 전에 주문한다.",
      mentions: ["시운전", "장비", "설치·연결"],
    },
  ],
};
