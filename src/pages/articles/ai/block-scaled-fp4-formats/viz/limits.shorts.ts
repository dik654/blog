import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: limits — 정확도 수치를 옮길 때 붙는 조건. 모두 공급자·저자 보고이며 초록·요약 수준이다. */
const VENDOR: ShortNode = { id: "vd", label: "1% 이하", role: "한 모델 보고", x: C[0], y: R[0], tone: "warn" };
const INDEP: ShortNode = { id: "ind", label: "독립 연구", role: "W8A8·W4A16", x: C[1], y: R[0], tone: "accent" };

export const FP4_LIMITS_SHORT: ShortExplainerSpec = {
  id: "fp4-claim-limits",
  tag: "4비트 · 한계",
  question: "어디서 깨질까?",
  scenes: [
    {
      label: "보고",
      title: "1% 이하는 한 모델의 결과다",
      subtitle: "공급자 자기 보고",
      diagram: {
        nodes: [VENDOR],
        marks: [{ x: 144, y: R[1] + 24, text: "모델·맥락 길이에 따라 다름", tone: "warn", anchor: "middle" }],
        highlight: ["vd"],
      },
      takeaway: "**1% 이하**는 조건 없이 옮길 수 없다",
      narration: "NVIDIA의 1% 이하 저하는 DeepSeek-R1-0528을 FP8에서 NVFP4로 바꾼 한 모델의 결과다. KV 이득도 모델과 맥락 길이에 달렸다.",
      mentions: ["1% 이하"],
    },
    {
      label: "경계",
      title: "독립 연구는 더 낮은 비트를 위험하게 본다",
      subtitle: "무손실 근처의 경계",
      diagram: {
        nodes: [VENDOR, INDEP],
        edges: [{ from: "vd", to: "ind", dir: "none", dashed: true }],
        marks: [{ x: 144, y: R[1] + 24, text: "그 아래 비트는 위험", tone: "warn", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "활성 4비트 사례는 미확인", tone: "muted", anchor: "middle" }],
        highlight: ["ind"],
      },
      takeaway: "**독립 연구**의 경계는 활성 8비트 이상이다",
      narration: "한 독립 연구는 W8A8이나 W4A16까지는 무손실에 가깝고 그 아래는 위험하다고 본다. 초록만 읽은 결론이다.",
      mentions: ["독립 연구", "W8A8", "W4A16"],
    },
    {
      label: "비교",
      title: "형식 비교도 한 모델의 KV 실험이다",
      subtitle: "NVFP4 대 표준 MX",
      diagram: {
        nodes: [VENDOR, INDEP, { id: "cmp", label: "5% 높다", role: "70B KV 실험", x: C[0], y: R[1], tone: "warn" }],
        marks: [{ x: 144, y: R[2] + 24, text: "블록·배율 몫은 안 나뉨", tone: "muted", anchor: "middle" }],
        highlight: ["cmp"],
      },
      takeaway: "**5% 높다**도 가중치 정확도 얘기가 아니다",
      narration: "NVFP4 KV가 표준 MX 4비트보다 5% 높다는 값은 70B 모델 하나의 지식 벤치마크다. 가중치 정확도와는 다르고, 블록 크기와 배율 형식의 몫도 나뉘지 않는다.",
      mentions: ["5% 높다"],
    },
  ],
};
