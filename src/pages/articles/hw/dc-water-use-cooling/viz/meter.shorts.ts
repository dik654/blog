import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/** 본문 대응: overview. 보충수 계량기가 왜 크게 도는지, 무엇을 바꾸면 거의 안 움직이는지. */
export const METER_HEAD_SHORT: ShortExplainerSpec = {
  id: "dcw-meter",
  tag: "물 사용량",
  question: "계량기는 왜 이만큼 돌까?",
  scenes: [
    {
      label: "홀의 열",
      title: "서버가 쓴 전기는 결국 열이 된다",
      subtitle: "IT 10MW 홀(가정)",
      diagram: {
        nodes: [N("hall", "IT 10MW 홀", "전기를 씀", C[0], R[0]), N("heat", "열", "버려야 함", C[1], R[0], "accent")],
        edges: [{ from: "hall", to: "heat" }],
        pulses: [{ from: "hall", to: "heat", kind: "payload" }],
        marks: [{ x: 144, y: 100, text: "서버 전기는 결국 열이 된다", tone: "muted" }],
        highlight: ["heat"],
      },
      takeaway: "홀이 버릴 것은 **열**이다",
      narration: "IT 10MW 홀이 쓴 전기는 결국 열이 된다. 이 열을 어딘가에 버려야 서버가 계속 돈다.",
      mentions: ["IT 10MW 홀", "열"],
    },
    {
      label: "증발",
      title: "증발로 버리면 계량기가 시간당 20톤 가까이를 가리킨다",
      subtitle: "농축 배수 4(가정), 열 전부 증발",
      diagram: {
        nodes: [N("heat", "열", "버려야 함", C[0], R[0], "muted"), N("tower", "냉각탑", "물을 증발", C[1], R[0], "accent"), N("meter", "계량기", "20톤/시간", C[1], R[1], "warn")],
        edges: [{ from: "heat", to: "tower" }, { from: "tower", to: "meter" }],
        pulses: [{ from: "tower", to: "meter", kind: "payload" }],
        highlight: ["tower", "meter"],
      },
      takeaway: "**냉각탑**은 증발한 만큼 새 물을 넣는다",
      narration: "냉각탑은 물을 증발시켜 열을 가져간다. 그래서 보충수 계량기가 시간당 20톤 가까이를 가리킬 수 있다.",
      mentions: ["냉각탑", "계량기", "20톤"],
    },
    {
      label: "다른 설계",
      title: "건식 냉각기로 버리면 계량기는 거의 안 움직인다",
      subtitle: "공개된 설계가 있음",
      diagram: {
        nodes: [N("heat", "열", "버려야 함", C[0], R[0], "muted"), N("dry", "건식 냉각기", "바람으로 식힘", C[1], R[0], "accent"), N("meter", "계량기", "거의 정지", C[1], R[1], "store")],
        edges: [{ from: "heat", to: "dry" }, { from: "dry", to: "meter", dashed: true }],
        pulses: [{ from: "heat", to: "dry", kind: "payload" }],
        highlight: ["dry", "meter"],
      },
      takeaway: "**열을 버리는 마지막 장치**가 물 사용을 정한다",
      narration: "칩 직접 수냉 AI 홀에 건식 냉각기만 올리는 설계에서는 계량기가 거의 움직이지 않는다. 마지막에 어디로 버리느냐가 물 사용량을 거의 다 정한다.",
      mentions: ["건식 냉각기", "계량기"],
    },
  ],
};
