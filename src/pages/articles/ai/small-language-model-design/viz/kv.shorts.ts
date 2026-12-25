import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: kv(6절). 숫자는 ../../small-language-model-design.tsx 머리 주석의 공유 숫자표
 * (SmolLM3-3B 73,728 B/token, SmolLM2-1.7B 196,608, Aion 2.3B 3.76GB 대 1.12GB, Qwen3.5-0.8B 12,288).
 */
export const SMALL_KV_SHORT: ShortExplainerSpec = {
  id: "small-model-kv",
  tag: "소형 모델 · 맥락이 차지하는 메모리",
  question: "맥락이 길어지면 소형 모델에서 무엇이 먼저 메모리를 채울까?",
  scenes: [
    {
      label: "맞먹음",
      title: "3B 모델은 64K 한 요청의 저장량이 가중치에 가깝습니다",
      subtitle: "큰 모델에서는 드문 비율입니다",
      diagram: {
        nodes: [
          { id: "a", label: "가중치", role: "3B, 약 6GB", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "KV 저장", role: "64K 한 요청 4.8GB", x: C[1], y: R[0], tone: "warn" },
        ],
        marks: [{ x: 144, y: 118, text: "SmolLM3-3B, 설정 파일 기준", anchor: "middle", tone: "muted" }],
        highlight: ["b"],
      },
      takeaway: "한 요청의 **KV 저장**이 가중치의 80%입니다",
      narration: "SmolLM3-3B는 bf16 가중치가 약 6GB이고, 설정 파일의 최대 길이 65,536토큰 한 요청이 쌓는 KV 저장은 4.8GB입니다.",
      mentions: ["가중치", "KV 저장"],
    },
    {
      label: "식",
      title: "토큰 하나가 남기는 바이트는 곱셈 네 개입니다",
      subtitle: "2 × 층 × KV 헤드 × 헤드 크기 × 2바이트",
      diagram: {
        nodes: [
          { id: "a", label: "36층", role: "층마다 저장", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "KV 헤드 4", role: "헤드 크기 128", x: C[1], y: R[0], tone: "accent" },
          { id: "c", label: "73,728바이트", role: "토큰 하나", x: C[0], y: R[1], w: 284, tone: "store" },
        ],
        edges: [{ from: "a", to: "c", dir: "none" }],
        highlight: ["c"],
      },
      takeaway: "토큰당 **73,728바이트**에 65,536을 곱합니다",
      narration: "2에 36층, KV 헤드 4, 헤드 크기 128, bf16 2바이트를 곱하면 토큰 하나에 73,728바이트가 남습니다. 65,536토큰이면 4.83GB입니다.",
      mentions: ["36층", "KV 헤드 4", "73,728바이트"],
    },
    {
      label: "헤드",
      title: "KV 헤드를 32개에서 4개로 줄이면 3분의 1 아래입니다",
      subtitle: "다른 데이터와 크기의 두 모델 비교입니다",
      diagram: {
        nodes: [
          { id: "a", label: "SmolLM2 1.7B", role: "KV 32 · 192KiB", x: C[0], y: R[0], tone: "warn" },
          { id: "b", label: "SmolLM3 3B", role: "KV 4 · 72KiB", x: C[1], y: R[0], tone: "accent" },
        ],
        marks: [{ x: 144, y: 118, text: "정확도 영향은 이 비교로 알 수 없음", anchor: "middle", tone: "muted" }],
        highlight: ["b"],
      },
      takeaway: "토큰당 **192KiB**가 72KiB로 줄었습니다",
      narration: "SmolLM2 1.7B는 KV 헤드가 32개이고 SmolLM3 3B는 4개라서 토큰당 저장이 192KiB에서 72KiB로 내려갑니다. 두 모델은 크기와 학습이 달라, 줄인 값이 정확도에 준 영향은 알 수 없습니다.",
      mentions: ["SmolLM2 1.7B", "SmolLM3 3B", "192KiB"],
    },
    {
      label: "전역층",
      title: "전역 층을 4분의 1로 두면 3.4배 줄어듭니다",
      subtitle: "나머지는 창 안만 저장합니다",
      diagram: {
        nodes: [
          { id: "a", label: "전부 전역", role: "32K에서 3.76GB", x: C[0], y: R[0], tone: "warn" },
          { id: "b", label: "전역 7 + 창 21", role: "32K에서 1.12GB", x: C[1], y: R[0], tone: "accent" },
        ],
        marks: [{ x: 144, y: 118, text: "Aion 2.3B 설정 기준, 창 2,048", anchor: "middle", tone: "muted" }],
        highlight: ["b"],
      },
      takeaway: "같은 모델이라도 **1.12GB**면 됩니다",
      narration: "Aion 2.3B의 설정은 28층 가운데 전역 7층에 창 2,048의 슬라이딩 21층입니다. 32,768토큰의 저장은 전부 전역이면 3.76GB이고 이 구성에서는 1.12GB입니다.",
      mentions: ["전부 전역", "1.12GB", "창 2,048"],
    },
    {
      label: "선형",
      title: "선형 층을 섞으면 전역 6층만 길이를 따라 늘어납니다",
      subtitle: "나머지 18층은 고정 크기 상태입니다",
      diagram: {
        nodes: [
          { id: "a", label: "선형 18층", role: "길이와 무관", x: C[0], y: R[0], tone: "store" },
          { id: "b", label: "전역 6층", role: "토큰당 12KiB", x: C[1], y: R[0], tone: "accent" },
          { id: "c", label: "262,144토큰", role: "전역 층만 3.2GB", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "b", to: "c" }],
        highlight: ["c"],
      },
      takeaway: "0.8B 모델의 최대 길이에서도 **3.2GB**입니다",
      narration: "Qwen3.5 0.8B는 24층 가운데 선형 18층과 전역 6층이고, 전역 층의 토큰당 저장은 12,288바이트입니다. 최대 길이 262,144토큰에서 3.2GB이며 선형 층은 길이에 따라 늘지 않습니다.",
      mentions: ["선형 18층", "전역 6층", "262,144토큰"],
    },
  ],
};
