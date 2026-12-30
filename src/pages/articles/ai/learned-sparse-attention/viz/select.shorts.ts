import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(전부 읽기와 창) → scoring(인덱서가 점수를 매기고 상위 k만 읽음) → cost(압축·공유).
 * 숫자는 ../../learned-sparse-attention.tsx 머리 주석의 공유 숫자(과거 8칸 중 2칸, 1,048,576칸 중 2,048칸). 모두 설명용 가정.
 * 요청·제어(분홍 원)와 실제로 옮겨지는 값(하늘색 네모)을 나눠 그린다.
 */

const Q = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "q", label: "쿼리", role, x: C[0], y: R[0], tone });
const PAST = (role: string, tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "past", label: "과거 8칸", role, x: C[1], y: R[0], tone });

export const LEARNED_SPARSE_SELECT_SHORT: ShortExplainerSpec = {
  id: "learned-sparse-select",
  tag: "긴 문맥 · 학습된 희소 어텐션",
  question: "과거가 100만 칸일 때, 토큰 하나를 만들며 몇 칸을 읽을까?",
  scenes: [
    {
      label: "전부",
      title: "전부 읽으면 칸 수만큼 읽는다",
      subtitle: "여기서는 과거가 8칸",
      diagram: {
        nodes: [Q("지금 만드는 토큰"), PAST("KV 8칸 전부")],
        edges: [{ from: "q", to: "past", dir: "both" }],
        pulses: [{ from: "q", to: "past", kind: "request" }, { from: "past", to: "q", kind: "payload", delay: 0.6 }],
        marks: [{ x: 144, y: R[1] + 24, text: "읽는 칸 = 8", tone: "accent", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "과거가 100만 칸이면 100만", tone: "warn", anchor: "middle" }],
        highlight: ["past"],
      },
      takeaway: "쿼리는 과거가 100만 칸이면 **100만 칸**을 읽는다",
      narration: "새 토큰을 만들 때마다 쿼리는 과거 8칸 전부를 읽는다. 맥락이 100만 칸이면 토큰 하나에 100만 칸을 읽는다는 뜻이다.",
      mentions: ["쿼리", "과거 8칸"],
    },
    {
      label: "창",
      title: "최근 두 칸을 읽는 창은 7번과 8번을 고른다",
      subtitle: "규칙으로 정한 희소",
      diagram: {
        nodes: [Q("지금 만드는 토큰"), PAST("KV 8칸 전부", "muted"), { id: "win", label: "최근 2칸", role: "창", x: C[0], y: R[1], tone: "accent" }],
        edges: [{ from: "q", to: "past", dashed: true }, { from: "q", to: "win", dir: "both", label: "2칸" }],
        pulses: [{ from: "win", to: "q", kind: "payload" }],
        marks: [{ x: 144, y: R[2] + 24, text: "지금 읽는 칸은 7번과 8번", tone: "warn", anchor: "middle" }],
        highlight: ["win"],
      },
      takeaway: "이 위치의 **창**에서는 3번과 6번을 직접 읽을 수 없다",
      narration: "과거 8칸 가운데 최근 2칸만 읽는 창을 쓴다고 하자. 이 위치에서 직접 읽는 칸은 7번과 8번이다. 필요한 내용이 3번에 있어도 이 창으로는 바로 읽을 수 없다.",
      mentions: ["최근 2칸", "창"],
    },
    {
      label: "점수기",
      title: "작은 인덱서가 8칸에 점수를 매긴다",
      subtitle: "점수는 고르는 데만 쓴다",
      diagram: {
        nodes: [Q("지금 만드는 토큰", "muted"), PAST("KV 8칸 전부", "muted"), { id: "win", label: "최근 2칸", role: "창", x: C[0], y: R[1], tone: "muted" }, { id: "idx", label: "인덱서", role: "작은 점수기", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "past", to: "idx", label: "키" }],
        pulses: [{ from: "past", to: "idx", kind: "payload" }],
        marks: [{ x: 144, y: R[2] + 24, text: "점수 = 칸마다 숫자 하나", tone: "accent", anchor: "middle" }],
        highlight: ["idx"],
      },
      takeaway: "**인덱서**가 8칸에 점수를 매긴다",
      narration: "인덱서는 칸마다 쿼리와 어울리는 정도를 점수 하나로 낸다. 읽는 것이 작은 키뿐이라 전체 KV를 읽는 것보다 훨씬 싸다.",
      mentions: ["인덱서", "쿼리"],
    },
    {
      label: "상위 k",
      title: "점수가 높은 2칸만 읽는다",
      subtitle: "100만 칸이면 2,048칸",
      diagram: {
        nodes: [Q("지금 만드는 토큰", "muted"), PAST("KV 8칸 전부"), { id: "idx", label: "인덱서", role: "3번·6번 선택", x: C[1], y: R[1], tone: "base" }, { id: "main", label: "본 어텐션", role: "고른 2칸만", x: C[1], y: R[2], tone: "accent" }],
        edges: [{ from: "past", to: "idx", dir: "none" }, { from: "idx", to: "main", label: "위치" }],
        pulses: [{ from: "idx", to: "main", kind: "request" }],
        marks: [{ x: 70, y: R[2] + 24, text: "0.2%", tone: "accent", anchor: "middle" }],
        highlight: ["main"],
      },
      takeaway: "본 어텐션은 맥락의 **0.2%**만 읽는다",
      narration: "인덱서가 3번과 6번을 고르면 본 어텐션은 그 두 칸의 KV만 읽는다. 맥락이 1,048,576칸이고 k가 2,048이면 읽는 칸은 0.2%다.",
      mentions: ["본 어텐션", "인덱서"],
    },
    {
      label: "압축",
      title: "4칸을 1개로 묶은 뒤 고른다",
      subtitle: "인덱서가 훑을 후보가 줄어든다",
      diagram: {
        nodes: [PAST("KV 8칸 전부"), { id: "comp", label: "압축 키", role: "4칸을 1개로", x: C[1], y: R[1], tone: "accent" }, { id: "idx", label: "인덱서", role: "후보 2개만 훑음", x: C[1], y: R[2], tone: "base" }, { id: "main", label: "본 어텐션", role: "원본 KV 읽음", x: C[0], y: R[2], tone: "muted" }],
        edges: [{ from: "past", to: "comp", label: "8→2" }, { from: "comp", to: "idx" }, { from: "idx", to: "main", dir: "none" }],
        pulses: [{ from: "past", to: "comp", kind: "payload" }, { from: "comp", to: "idx", kind: "payload", delay: 0.6 }],
        highlight: ["comp"],
      },
      takeaway: "훑을 후보가 **1/4**로 줄어든다",
      narration: "연속한 4칸의 키를 하나로 합쳐 둔 압축 키에 점수를 매기면, 인덱서가 훑을 후보가 8개에서 2개로 줄어 4분의 1이다.",
      mentions: ["압축 키", "인덱서"],
    },
    {
      label: "공유",
      title: "인덱서도 모든 층에서 돌리지 않는다",
      subtitle: "앞 층이 고른 위치를 받아 쓴다",
      diagram: {
        nodes: [
          { id: "past", label: "1층", role: "인덱서 실행", x: C[1], y: R[0], tone: "accent" },
          { id: "comp", label: "2층", role: "결과 재사용", x: C[1], y: R[1], tone: "base" },
          { id: "idx", label: "3층", role: "결과 재사용", x: C[1], y: R[2], tone: "base" },
          { id: "main", label: "4층", role: "결과 재사용", x: C[0], y: R[2], tone: "base" },
        ],
        edges: [
          { from: "past", to: "comp", label: "위치" },
          { from: "comp", to: "idx", dashed: true },
          { from: "idx", to: "main", dashed: true },
        ],
        pulses: [{ from: "past", to: "comp", kind: "request" }],
        marks: [{ x: 70, y: R[0] + 24, text: "4번 → 1번", tone: "accent", anchor: "middle" }],
        highlight: ["past"],
      },
      takeaway: "인덱서 실행을 **4층에 1번**으로 줄인다",
      narration: "이웃한 층이 고르는 위치가 크게 겹친다는 관찰을 쓴다. 1층에서만 인덱서 실행을 하고 다음 세 층은 그 결과 재사용으로 넘어간다.",
      mentions: ["인덱서 실행", "결과 재사용"],
    },
  ],
};
