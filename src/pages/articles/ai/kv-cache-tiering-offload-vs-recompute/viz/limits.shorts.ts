import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: 284, ...(tone ? { tone } : {}) });

/** 본문 대응: limits(접두 일치, 키, 내리는 복사, 두 곡선). */
export const KV_TIER_LIMITS_SHORT: ShortExplainerSpec = {
  id: "kv-tier-limits",
  tag: "KV 계층 · 한계",
  question: "사본은 언제 못 쓸까?",
  scenes: [
    {
      label: "접두",
      title: "한 token만 달라도 사본을 못 쓴다",
      subtitle: "앞부분이 정확히 같아야",
      diagram: {
        nodes: [
          row("req", "새 요청", "앞부분이 1 token 다름", 0, "warn"),
          row("copy", "내려 둔 사본", "쓸 수 없음", 1, "store"),
        ],
        edges: [{ from: "req", to: "copy", dashed: true }],
        pulses: [{ from: "req", to: "copy", kind: "request" }],
        highlight: ["req"],
      },
      takeaway: "**내려 둔 사본**은 정확히 같은 앞부분만 받는다",
      narration: "새 요청의 앞부분이 한 token이라도 다르면 내려 둔 사본은 쓸 수 없다.",
      mentions: ["내려 둔 사본", "새 요청"],
    },
    {
      label: "키",
      title: "모델이나 설정이 바뀌어도 안 맞는다",
      subtitle: "내 해석: 키에 함께 넣어야",
      diagram: {
        nodes: [
          row("req", "새 요청", "같은 token", 0),
          row("copy", "내려 둔 사본", "옛 모델·설정", 1, "store"),
          row("key", "사본의 키", "모델 + 설정 + token", 2, "accent"),
        ],
        edges: [{ from: "req", to: "copy", dashed: true }, { from: "key", to: "copy" }],
        highlight: ["key"],
      },
      takeaway: "**사본의 키**에 모델과 설정을 넣는다",
      narration: "가중치나 KV 양자화 설정을 바꾸면 같은 token이어도 사본이 맞지 않으니, 내 해석으로는 사본의 키에 모델과 설정을 넣어야 조용히 틀린 답을 막는다.",
      mentions: ["사본의 키"],
    },
    {
      label: "쓰기",
      title: "내리는 복사도 PCIe 선로를 쓴다",
      subtitle: "3절의 37%는 올리는 쪽만",
      diagram: {
        nodes: [
          row("req", "올리는 읽기", "약 37% 사용", 0),
          row("copy", "내려 둔 사본", "계산 뒤에 써 넣음", 1, "store"),
          row("key", "내리는 쓰기", "같은 선로를 더 씀", 2, "warn"),
        ],
        edges: [{ from: "req", to: "copy", dir: "none" }, { from: "key", to: "copy" }],
        pulses: [{ from: "key", to: "copy", kind: "payload" }],
        highlight: ["key"],
      },
      takeaway: "**내리는 쓰기**까지 합쳐서 봐야 한다",
      narration: "3절의 37%는 올리는 읽기만 센 값이다. 내리는 쓰기도 같은 선로를 쓰므로 선로 사용량은 그만큼 더 늘어난다.",
      mentions: ["내리는 쓰기", "올리는 읽기"],
    },
    {
      label: "두 곡선",
      title: "길이마다 두 시간을 재서 교차점을 찾는다",
      subtitle: "선형 식은 어림일 뿐",
      diagram: {
        nodes: [
          row("req", "올리는 시간", "길이마다 잼", 0, "accent"),
          row("copy", "다시 계산 시간", "길이마다 잼", 1, "accent"),
          row("key", "교차점", "장비에서 확인", 2),
        ],
        edges: [{ from: "req", to: "copy", dir: "none" }, { from: "copy", to: "key" }],
        highlight: ["key"],
      },
      takeaway: "판단은 장비에서 잰 **교차점**으로 한다",
      narration: "긴 앞부분은 계산이 제곱으로 늘고 아주 짧으면 호출 준비가 커지니, 올리는 시간과 다시 계산 시간을 재서 교차점을 찾는다.",
      mentions: ["교차점", "올리는 시간", "다시 계산 시간"],
    },
  ],
};
