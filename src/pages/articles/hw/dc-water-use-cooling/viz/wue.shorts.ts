import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/** 본문 대응: wue. 물 사용 효율의 계산과 그 숫자가 가리는 것. */
export const WUE_HEAD_SHORT: ShortExplainerSpec = {
  id: "dcw-wue",
  tag: "물 사용량",
  question: "WUE는 무엇을 말할까?",
  scenes: [
    {
      label: "나눗셈",
      title: "물 1,984L를 IT 1,000kWh로 나눈다",
      subtitle: "열을 전부 증발로 버리는 가정",
      diagram: {
        nodes: [N("water", "물 사용", "1,984L", C[0], R[0]), N("it", "IT 에너지", "1,000kWh", C[1], R[0]), N("wue", "WUE", "1.98L/kWh", C[1], R[1], "accent")],
        edges: [{ from: "water", to: "it", dir: "none" }, { from: "it", to: "wue" }],
        pulses: [{ from: "it", to: "wue", kind: "payload" }],
        highlight: ["wue"],
      },
      takeaway: "**WUE**는 물을 IT 에너지로 나눈 값이다",
      narration: "WUE는 물 사용량을 IT 에너지로 나눈다. 앞 절의 홀은 1,984L를 1,000kWh로 나눠 약 1.98L/kWh가 된다.",
      mentions: ["WUE", "IT 에너지"],
    },
    {
      label: "공개값",
      title: "마이크로소프트 평균은 0.30L/kWh다",
      subtitle: "공급자 발표",
      diagram: {
        nodes: [N("wue", "계산값", "1.98L/kWh", C[0], R[0], "muted"), N("ms", "MS 평균", "0.30L/kWh", C[1], R[0], "accent"), N("ten", "증발 10%", "약 0.2L/kWh", C[1], R[1], "store")],
        edges: [{ from: "wue", to: "ms", dir: "none" }, { from: "ms", to: "ten", dir: "both" }],
        highlight: ["ms", "ten"],
      },
      takeaway: "증발 시간이 **10%**면 공개값의 범위에 든다",
      narration: "마이크로소프트가 밝힌 MS 평균은 0.30L/kWh다. 증발이 필요한 시간이 연 10%뿐이라면 가정 홀의 값은 약 0.2L/kWh가 된다는 것이 이 글의 해석이다.",
      mentions: ["MS 평균", "10%"],
    },
    {
      label: "가리는 것",
      title: "한 숫자에 담기지 않는 것이 셋 있다",
      subtitle: "서버 효율, 발전소 물, 취수 지역",
      diagram: {
        nodes: [N("wue", "WUE", "한 숫자", C[0], R[0], "accent"), N("ms", "MS 평균", "0.30L/kWh", C[1], R[0], "muted"), N("plant", "발전소 물", "빠져 있음", C[1], R[1], "warn"), N("place", "취수 지역", "안 나옴", C[0], R[1], "warn")],
        edges: [{ from: "ms", to: "plant", dir: "none" }, { from: "wue", to: "place", dir: "none" }],
        marks: [{ x: 144, y: 150, text: "서버 효율이 분모를 바꾼다", tone: "muted" }],
        highlight: ["plant", "place"],
      },
      takeaway: "비교할 때는 **숫자 옆의 조건**을 먼저 읽는다",
      narration: "서버 효율이 분모를 바꾸고, 발전소 물은 빠지며, 취수 지역도 안 나온다. 같은 WUE라도 뜻이 다를 수 있다.",
      mentions: ["서버 효율", "발전소 물", "취수 지역", "WUE"],
    },
  ],
};
