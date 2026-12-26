import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/** 본문 대응: korea. 국내 물 사용에 관해 확인한 것과 물어야 할 것. */
export const KOREA_HEAD_SHORT: ShortExplainerSpec = {
  id: "dcw-korea",
  tag: "물 사용량",
  question: "국내 센터의 물은?",
  scenes: [
    {
      label: "통계",
      title: "국내 데이터센터의 물 통계는 없다고 보도됐다",
      subtitle: "평균 PUE는 있음",
      diagram: {
        nodes: [N("pue", "평균 PUE", "통계 있음", C[0], R[0]), N("wue", "물 효율", "조사 없음", C[1], R[0], "warn"), N("gov", "정부 자료", "확인 못함", C[1], R[1], "muted")],
        edges: [{ from: "pue", to: "wue", dir: "none" }, { from: "wue", to: "gov", dir: "none" }],
        highlight: ["wue"],
      },
      takeaway: "**물 효율**의 공개 자료가 적다",
      narration: "보도에 따르면 국내에는 평균 PUE는 있지만 물 효율 조사 결과가 없다. 정부 자료 중에 냉각수를 직접 다룬 것은 확인하지 못했다.",
      mentions: ["평균 PUE", "물 효율", "정부 자료"],
    },
    {
      label: "수열",
      title: "강원 수열 클러스터 자료에는 데이터센터가 없다",
      subtitle: "2026-11-10 보도자료",
      diagram: {
        nodes: [N("hydro", "수열 사업", "3,936억 원", C[0], R[0], "accent"), N("src", "수원 7종", "유출수·하수", C[1], R[0]), N("gov", "정부 자료", "확인 못함", C[1], R[1], "muted")],
        edges: [{ from: "hydro", to: "src" }],
        marks: [{ x: 70, y: 100, text: "데이터센터", tone: "warn" }, { x: 70, y: 124, text: "언급 없음", tone: "muted" }],
        highlight: ["hydro"],
      },
      takeaway: "**입주**나 공급량은 확인하지 못했다",
      narration: "물을 냉각에 쓰는 다른 길로 수열 사업이 있다. 수원 7종이 추가된다고 밝혔지만 데이터센터라는 말은 없고, 입주 센터도 공개 자료로 확인하지 못했다.",
      mentions: ["수열 사업", "수원 7종", "데이터센터"],
      textOnly: ["입주"],
    },
    {
      label: "세 질문",
      title: "센터에는 세 가지를 직접 묻는다",
      subtitle: "방식, 계량값, 출처",
      diagram: {
        nodes: [N("way", "버리는 방식", "증발인가 건식", C[0], R[0], "accent"), N("meter", "보충수 계량", "농축 배수도", C[1], R[0], "accent"), N("src", "물의 출처", "상수·공업·하천", C[1], R[1], "accent")],
        edges: [{ from: "way", to: "meter" }, { from: "meter", to: "src" }],
        pulses: [{ from: "way", to: "meter", kind: "request" }],
        highlight: ["way", "meter", "src"],
      },
      takeaway: "**세 질문**의 답이 센터의 물을 알려 준다",
      narration: "버리는 방식과 보충수 계량값, 물의 출처를 사업자에게 직접 묻는다. 그래야 그 센터의 물 사용량을 알 수 있다.",
      mentions: ["버리는 방식", "보충수 계량", "물의 출처"],
    },
  ],
};
