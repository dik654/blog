import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/** 본문 대응: modular. 공장 조립이 줄이는 것과 모르는 것. */
export const SKID_HEAD_SHORT: ShortExplainerSpec = {
  id: "cx-skid",
  tag: "공사 일정",
  question: "모듈은 뭘 줄일까?",
  scenes: [
    {
      label: "스키드",
      title: "전기실을 공장에서 덩어리로 만든다",
      subtitle: "시험까지 끝낸 스키드",
      diagram: {
        nodes: [N("shop", "공장 조립", "시험까지", C[0], R[0], "accent"), N("skid", "스키드", "한 덩어리", C[1], R[0]), N("site", "현장", "놓고 잇기", C[1], R[1])],
        edges: [{ from: "shop", to: "skid" }, { from: "skid", to: "site" }],
        pulses: [{ from: "skid", to: "site", kind: "payload" }],
        highlight: ["skid"],
      },
      takeaway: "현장에서는 **놓고 잇기**만 한다",
      narration: "공장 조립과 시험을 끝낸 스키드로 가져오면 현장에서는 놓고 잇기만 하면 된다.",
      mentions: ["공장 조립", "스키드", "현장"],
    },
    {
      label: "겹치기",
      title: "현장 공사와 공장 제작이 겹쳐 돈다",
      subtitle: "시운전 1단계를 공장에서 끝냄",
      diagram: {
        nodes: [N("shop", "공장 제작", "동시에", C[0], R[0], "accent"), N("skid", "현장 공사", "동시에", C[1], R[0], "accent"), N("site", "1단계", "공장에서 끝", C[1], R[1], "store")],
        edges: [{ from: "shop", to: "skid", dir: "both" }, { from: "skid", to: "site", dir: "none" }],
        highlight: ["shop", "skid"],
      },
      takeaway: "**1단계**를 공장에서 끝낸다",
      narration: "공장 제작과 현장 공사를 겹쳐 돌리고 시운전 1단계를 공장에서 끝내므로 현장 일정이 줄어든다.",
      mentions: ["공장 제작", "현장 공사", "1단계"],
    },
    {
      label: "사례",
      title: "122일이 건물 공기인지는 알 수 없다",
      subtitle: "2024년 10월 공급자 발표",
      diagram: {
        nodes: [N("shop", "122일", "GPU 10만 개", C[0], R[0], "accent"), N("skid", "첫 랙→학습", "19일", C[1], R[0]), N("site", "기존 건물?", "밝히지 않음", C[1], R[1], "warn")],
        edges: [{ from: "shop", to: "skid" }, { from: "skid", to: "site", dir: "none" }],
        highlight: ["site"],
      },
      takeaway: "**단축률**은 확인하지 못해 쓰지 않았다",
      narration: "한 업체가 122일에 지었고 첫 랙 반입에서 학습까지 19일이라고 밝혔지만, 기존 건물을 썼는지는 모른다. 프리팹 업체의 단축률은 확인하지 못했다.",
      mentions: ["122일", "19일", "기존 건물"],
    },
  ],
};
