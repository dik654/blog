import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(1절, 랭크를 줄여도 넘치는 장면) → estimate(2절, 항목별 견적) → order(3절, 줄이는 순서).
 * 숫자는 ../../finetuning-run-guide.tsx 머리 주석의 공유 숫자(모두 설명용 가정): 24GiB 카드, 4비트 가중치 3.8GiB,
 * 어댑터와 옵티마이저 0.63GiB, 최대 길이 8,192에서 활성값 13.1GiB·로짓 15.6GiB 합 33.1GiB, 길이 2,048이면 11.6GiB.
 */
const GPU = (role: string, tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "gpu", label: "GPU 메모리", role, x: C[0], y: R[0], tone });
const WEIGHTS: ShortNode = { id: "weights", label: "기반 가중치", role: "4비트 3.8GiB", x: C[1], y: R[0], tone: "store" };
const RANK: ShortNode = { id: "rank", label: "랭크 4", role: "이미 줄여 둠", x: C[0], y: R[1], tone: "muted" };
const ADAPTER: ShortNode = { id: "adapter", label: "어댑터", role: "랭크 16·0.63GiB", x: C[0], y: R[1], tone: "base" };

export const FINETUNE_MEMORY_SHORT: ShortExplainerSpec = {
  id: "finetune-memory-overflow",
  tag: "학습 실행 · 메모리",
  question: "랭크 4인데 왜 넘칠까?",
  scenes: [
    {
      label: "통",
      title: "24GiB 카드에 학습 한 스텝을 올리면",
      subtitle: "자료 한 묶음은 4건, 최대 길이 8,192",
      diagram: {
        nodes: [GPU("24GiB"), { id: "batch", label: "자료 한 묶음", role: "4건 × 8,192", x: C[1], y: R[0], tone: "accent" }, RANK],
        edges: [{ from: "batch", to: "gpu", label: "올림" }],
        pulses: [{ from: "batch", to: "gpu", kind: "payload" }],
        highlight: ["batch"],
      },
      takeaway: "통은 **24GiB**, 한 스텝에 4건 × 8,192토큰이 올라간다",
      narration: "견적은 통의 크기와 한 스텝에 올라가는 토큰 수를 정하는 데서 시작한다. GPU 메모리 24GiB에 자료 한 묶음, 곧 4건 × 8,192토큰이 올라가고 랭크 4로 이미 줄여 둔 상태다.",
      mentions: ["GPU 메모리", "자료 한 묶음", "랭크 4"],
    },
    {
      label: "가중치",
      title: "얼린 기반 가중치는 4비트로 3.8GiB",
      subtitle: "80억 매개변수 × 약 4.1비트",
      diagram: {
        nodes: [GPU("24GiB"), WEIGHTS, RANK],
        edges: [{ from: "weights", to: "gpu", label: "적재" }],
        pulses: [{ from: "weights", to: "gpu", kind: "payload" }],
        highlight: ["weights"],
      },
      takeaway: "4비트로 올린 기반 가중치는 **3.8GiB**다",
      narration: "랭크 4와 상관없이 80억 매개변수를 약 4.1비트로 올리면 3.8GiB이고, 얼려 둔 기반 가중치에는 기울기도 옵티마이저 상태도 붙지 않는다.",
      mentions: ["기반 가중치", "3.8GiB"],
    },
    {
      label: "어댑터",
      title: "어댑터와 옵티마이저는 얇은 띠일 뿐",
      subtitle: "랭크 16에서 4,194만 개 × 16바이트",
      diagram: {
        nodes: [GPU("24GiB"), WEIGHTS, ADAPTER],
        edges: [{ from: "adapter", to: "gpu", label: "학습 대상" }],
        pulses: [{ from: "adapter", to: "gpu", kind: "payload" }],
        highlight: ["adapter"],
      },
      takeaway: "학습 대상은 작아서 어댑터 쪽은 **0.63GiB**뿐이다",
      narration: "이제 랭크 16을 기준으로 항목별 메모리를 비교한다. 어댑터 매개변수 약 4,194만 개에 값·기울기·옵티마이저 상태를 합쳐 개당 16바이트가 필요하므로 약 0.63GiB다. 랭크를 4로 낮춰도 절약하는 양은 약 0.47GiB다.",
      mentions: ["어댑터", "0.63GiB"],
    },
    {
      label: "활성값",
      title: "길이와 배치를 따라 자라는 활성값",
      subtitle: "기울기 체크포인팅을 켠 값",
      diagram: {
        nodes: [GPU("24GiB"), WEIGHTS, ADAPTER, { id: "act", label: "활성값", role: "13.1GiB", x: C[1], y: R[1], tone: "warn" }],
        edges: [{ from: "act", to: "weights", label: "쌓임", labelSide: "flip" }],
        pulses: [{ from: "act", to: "weights", kind: "payload" }],
        highlight: ["act"],
      },
      takeaway: "활성값은 길이 8,192에서 **13.1GiB**까지 자란다",
      narration: "층마다 남는 활성값이 4건 × 8,192토큰에 비례해 쌓여 13.1GiB가 되는데, 이 몫은 랭크와 상관없다.",
      mentions: ["활성값", "13.1GiB"],
    },
    {
      label: "로짓",
      title: "어휘가 크면 마지막 출력이 가장 크다",
      subtitle: "토큰마다 어휘 크기 12만 8천 칸",
      diagram: {
        nodes: [
          GPU("24GiB"),
          WEIGHTS,
          ADAPTER,
          { id: "act", label: "활성값", role: "13.1GiB", x: C[1], y: R[1], tone: "base" },
          { id: "logits", label: "로짓", role: "15.6GiB", x: C[0], y: R[2], tone: "warn" },
          { id: "sum", label: "합계 33.1", role: "24보다 큼", x: C[1], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "logits", to: "sum", label: "더함" }],
        pulses: [{ from: "logits", to: "sum", kind: "payload" }],
        highlight: ["logits", "sum"],
      },
      takeaway: "랭크 16에서 로짓 **15.6GiB**까지 합치면 24GiB를 넘는다",
      narration: "32비트 로짓은 4건 × 8,192토큰 × 어휘 12만 8천 × 4바이트로 15.6GiB다. 그림에 표시한 3.8, 0.63, 13.1에 더하면 합계 33.1GiB다. 랭크를 4로 낮춰 0.47GiB를 아껴도 여전히 24GiB를 넘는다.",
      mentions: ["로짓", "합계 33.1"],
    },
    {
      label: "길이",
      title: "길이를 4분의 1로 줄이면 활성값과 로짓도 4분의 1이 된다",
      subtitle: "8,192에서 2,048로",
      diagram: {
        nodes: [
          GPU("24GiB"),
          WEIGHTS,
          ADAPTER,
          { id: "act", label: "활성값", role: "3.3GiB", x: C[1], y: R[1], tone: "base" },
          { id: "logits", label: "로짓", role: "3.9GiB", x: C[0], y: R[2], tone: "base" },
          { id: "sum", label: "합계 11.6", role: "24 안에 들어감", x: C[1], y: R[2], tone: "accent" },
          { id: "cut", label: "최대 길이", role: "2,048로", x: C[0], y: R[3], tone: "accent" },
        ],
        edges: [{ from: "cut", to: "logits", label: "줄임" }],
        pulses: [{ from: "cut", to: "logits", kind: "request" }],
        highlight: ["cut", "sum"],
      },
      takeaway: "길이를 2,048로 줄이면 합계 **11.6GiB**로 내려간다",
      narration: "자료의 95퍼센트가 2,048토큰 안에 든다면 최대 길이를 거기에 맞춰 활성값 3.3GiB, 로짓 3.9GiB로 줄인다. 합계 11.6GiB는 24GiB 안이다.",
      mentions: ["최대 길이", "합계 11.6"],
    },
  ],
};
