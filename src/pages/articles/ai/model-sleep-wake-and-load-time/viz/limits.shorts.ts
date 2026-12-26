import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const WIDE = 284;
/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: WIDE, tone });

/** 본문 대응: limits. 16 GB와 CPU 224 GiB는 설명용 가정, 큰 모델·제어 경로의 제약은 ServerlessLLM 저자와 vLLM 문서의 설명이다. */
export const MODEL_SLEEP_LIMITS_SHORT: ShortExplainerSpec = {
  id: "model-sleep-limits",
  tag: "재우기의 한계",
  question: "어디서 막힐까?",
  scenes: [
    {
      label: "자리와 크기",
      title: "호스트 메모리와 큰 모델이 먼저 막힌다",
      subtitle: "CPU 224 GiB면 모델 15개",
      diagram: {
        nodes: [row("mem", "호스트 메모리", "재운 모델마다 16 GB 차지", 0), row("big", "큰 모델", "GPU 여러 장: 로딩이 여전히 김", 1, "warn")],
        edges: [],
        highlight: ["mem","big"],
      },
      takeaway: "**호스트 메모리**가 차거나 **큰 모델**이면 느려진다",
      narration: "레벨 1은 재운 모델마다 호스트 메모리를 써서, 바닥나면 레벨 2나 디스크로 내려간다. 여러 GPU에 걸친 큰 모델은 올릴 가중치가 많고 GPU마다 선로를 따로 써서, 저자들도 로딩이 여전히 긴 것을 한계로 꼽았다.",
      mentions: ["호스트 메모리","큰 모델"],
    },
    {
      label: "제어",
      title: "재우기 제어는 아직 운영용으로 제약이 있다",
      subtitle: "레벨 2는 가중치를 직접 되돌림",
      diagram: {
        nodes: [row("mem", "호스트 메모리", "재운 모델마다 16 GB 차지", 0), row("big", "큰 모델", "GPU 여러 장: 로딩이 여전히 김", 1), row("ctl", "제어 경로", "개발용 모드 · 호출은 직렬", 2, "warn")],
        edges: [],
        highlight: ["ctl"],
      },
      takeaway: "**제어 경로**는 공개하면 안 된다",
      narration: "HTTP 제어 경로는 개발용 모드에서만 열려 공개하면 안 되고, 호출은 직렬로 보내야 하며, 레벨 2는 가중치를 직접 되돌려야 한다.",
      mentions: ["제어 경로"],
    },
    {
      label: "켜는 순서",
      title: "숫자는 설정값이 아니라 판단의 틀이다",
      subtitle: "재고, 비교하고, 켠다",
      diagram: {
        nodes: [row("mem", "호스트 메모리", "재운 모델마다 16 GB 차지", 0), row("big", "큰 모델", "GPU 여러 장: 로딩이 여전히 김", 1), row("ctl", "제어 경로", "개발용 모드 · 호출은 직렬", 2), row("plan", "켜는 순서", "구간별 실측 → 지연 목표 → 선택", 3, "accent")],
        edges: [],
        highlight: ["plan"],
      },
      takeaway: "**켜는 순서**는 실측이 먼저다",
      narration: "켜는 순서는 쓰는 장비에서 구간별 시간을 재고, 지연 목표와 비교해 재울 모델을 고른 다음에 켜는 것이다.",
      mentions: ["켜는 순서", "지연 목표"],
    },
  ],
};
