import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: lane-math·deadline(빈 GPU-시간과 시간대) · shared-pool·preempt-cost(기본 몫, 빌림, 회수, 조각 크기).
 * 숫자는 ../../batch-inference-lane-and-shared-pool.tsx 머리 주석의 공유 숫자(모두 설명용 가정)와 같다:
 *   풀 16장, 낮 10시간 대화형 12장·밤 14시간 4장 → 176 GPU-시간, 빈 208, 일감 55.6, 밤 12장이면 4.6시간, 낮 4장이면 13.9시간(낮에는 40까지).
 *   기본 몫 12 + 4, 배치는 8까지 빌려 12장, 선점 8장: 조각 10분이면 (40 + 32) GPU-분 ≈ 1.2 GPU-시간 = 2.2%, 조각 6시간이면 24.5 GPU-시간 = 44%.
 * 요청·회수(분홍 원)와 일감(하늘색 네모)을 나눠 그린다. 상자 id는 장면 사이에서 재사용한다.
 */

/* ---------- 하루의 빈 시간과 배치 일감 ---------- */

const DAY = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "day", label: "낮 10시간", role, x: C[0], y: R[0], tone });
const NIGHT = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "night", label: "밤 14시간", role, x: C[1], y: R[0], tone });
const TOTAL = (label: string, role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "total", label, role, x: C[0], y: R[1], tone });
const WORK = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "work", label: "배치 일감", role, x: C[0], y: R[2], tone });
const RES = (label: string, role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "res", label, role, x: C[1], y: R[2], tone });

export const BATCH_DAY_PROFILE_SHORT: ShortExplainerSpec = {
  id: "batch-day-profile",
  tag: "배치 차선 · 하루 계산",
  question: "대화형이 남기는 빈 시간에 하루 배치 일감이 들어갈까?",
  scenes: [
    {
      label: "쓴 양",
      title: "대화형은 낮에 12장, 밤에 4장을 씁니다",
      subtitle: "풀 16장 × 24시간 = 384 GPU-시간",
      diagram: {
        nodes: [DAY("대화형 12장"), NIGHT("대화형 4장"), TOTAL("대화형 사용", "176 GPU-시간", "accent")],
        edges: [{ from: "day", to: "total", dir: "none" }, { from: "night", to: "total", dir: "none" }],
        highlight: ["total"],
      },
      takeaway: "12 × 10 + 4 × 14 = **176 GPU-시간**을 씁니다",
      narration: "대화형은 낮 10시간에 12장, 밤 14시간에 4장을 써 하루 176 GPU-시간을 씁니다. 풀 전체 384 GPU-시간의 45.8%입니다.",
      mentions: ["낮 10시간", "밤 14시간", "176 GPU-시간"],
    },
    {
      label: "빈 양",
      title: "남는 시간은 밤에 몰려 있습니다",
      subtitle: "낮은 4장, 밤은 12장",
      diagram: {
        nodes: [DAY("빈 4장", "muted"), NIGHT("빈 12장", "accent"), TOTAL("빈 시간", "208 GPU-시간", "accent")],
        edges: [{ from: "day", to: "total", dir: "none" }, { from: "night", to: "total", dir: "none" }],
        highlight: ["night", "total"],
      },
      takeaway: "빈 시간 **208 GPU-시간** 중 대부분이 밤입니다",
      narration: "풀의 빈 시간은 하루 208 GPU-시간이고 낮 10시간에는 4장, 밤 14시간에는 12장이 빕니다. 빈 시간이 밤에 몰려 있습니다.",
      mentions: ["낮 10시간", "밤 14시간", "208 GPU-시간"],
    },
    {
      label: "일감",
      title: "하루 2억 token은 55.6 GPU-시간입니다",
      subtitle: "GPU 한 장이 1,000 token/s",
      diagram: {
        nodes: [DAY("빈 4장", "muted"), NIGHT("빈 12장", "muted"), TOTAL("빈 시간", "208 GPU-시간"), WORK("55.6 GPU-시간", "accent")],
        edges: [{ from: "total", to: "work", label: "3.7배" }],
        pulses: [{ from: "total", to: "work", kind: "payload" }],
        highlight: ["work"],
      },
      takeaway: "빈 시간이 필요량의 **3.7배**라 장비를 더 사지 않습니다",
      narration: "하루 2억 token을 처리하는 배치 일감은 55.6 GPU-시간이고 빈 시간 208 GPU-시간은 그 3.7배입니다. 합계로는 장비를 더 살 필요가 없습니다.",
      mentions: ["배치 일감", "208 GPU-시간", "3.7배"],
    },
    {
      label: "밤에",
      title: "밤에 12장으로 돌리면 4.6시간에 끝납니다",
      subtitle: "55.6 ÷ 12",
      diagram: {
        nodes: [NIGHT("빈 12장", "accent"), WORK("55.6 GPU-시간"), RES("소요", "4.6시간", "accent")],
        edges: [{ from: "night", to: "work", dir: "none" }, { from: "work", to: "res" }],
        pulses: [{ from: "work", to: "res", kind: "payload" }],
        highlight: ["res"],
      },
      takeaway: "밤 14시간 안에 **4.6시간**이면 끝납니다",
      narration: "밤에는 12장이 비어 있어 배치 일감 55.6 GPU-시간을 12로 나눈 4.6시간이면 끝납니다. 밤 14시간 안에 넉넉히 들어갑니다.",
      mentions: ["밤 14시간", "배치 일감", "4.6시간"],
    },
    {
      label: "낮에",
      title: "낮의 빈 4장으로는 10시간에 40밖에 못 합니다",
      subtitle: "55.6 ÷ 4 = 13.9시간",
      diagram: {
        nodes: [DAY("빈 4장", "warn"), WORK("55.6 GPU-시간"), RES("낮 10시간 처리", "40 GPU-시간", "warn")],
        edges: [{ from: "day", to: "work", dir: "none" }, { from: "work", to: "res" }],
        pulses: [{ from: "work", to: "res", kind: "payload" }],
        highlight: ["res"],
      },
      takeaway: "낮에만 돌리면 **13.9시간**이 걸려 마감을 넘깁니다",
      narration: "낮 10시간에는 4장만 비어 있어 같은 배치 일감이 13.9시간 걸리고 낮 안에는 40 GPU-시간밖에 처리하지 못합니다. 마감은 시간대별 빈 양으로 셉니다.",
      mentions: ["낮 10시간", "배치 일감", "40 GPU-시간"],
    },
  ],
};

/* ---------- 기본 몫, 빌림, 회수, 조각 크기 ---------- */

const INTER = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "inter", label: "대화형", role, x: C[0], y: R[0], tone });
const BATCH = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "batch", label: "배치", role, x: C[1], y: R[0], tone });
const POOL = (role: string, tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "pool", label: "풀 16장", role, x: C[0], y: R[1], tone });
const LOSS = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "loss", label: "잃는 진행", role, x: C[1], y: R[1], tone });
const WASTE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "waste", label: "낭비", role, x: C[1], y: R[2], tone });

export const BATCH_BORROW_RECLAIM_SHORT: ShortExplainerSpec = {
  id: "batch-borrow-reclaim",
  tag: "배치 차선 · 빌림과 회수",
  question: "대화형이 돌아오면 배치는 빌린 몫을 어떻게 내놓을까?",
  scenes: [
    {
      label: "기본 몫",
      title: "풀 16장에 대화형 12, 배치 4의 기본 몫을 둡니다",
      subtitle: "nominalQuota의 합이 풀과 같습니다",
      diagram: {
        nodes: [INTER("기본 몫 12"), BATCH("기본 몫 4"), POOL("12 + 4 = 16")],
        edges: [{ from: "inter", to: "pool", dir: "none" }, { from: "batch", to: "pool", dir: "none" }],
        highlight: ["pool"],
      },
      takeaway: "12 + 4 = **16장**, 각자 보장분이 있습니다",
      narration: "대화형 기본 몫 12와 배치 기본 몫 4를 더하면 풀 16장과 같습니다. 낮에도 배치가 하루 40 GPU-시간은 처리하도록 배치의 기본 몫을 0으로 두지 않습니다.",
      mentions: ["대화형", "배치", "풀 16장"],
    },
    {
      label: "빌림",
      title: "밤에는 배치가 대화형의 빈 몫을 빌립니다",
      subtitle: "borrowingLimit 8",
      diagram: {
        nodes: [INTER("4장만 씀", "muted"), BATCH("4 + 8 = 12장", "accent"), POOL("borrowingLimit", "muted")],
        edges: [{ from: "inter", to: "batch", label: "8" }],
        pulses: [{ from: "inter", to: "batch", kind: "payload" }],
        highlight: ["batch"],
      },
      takeaway: "대화형이 쉬는 **8장**을 빌려 12장까지 씁니다",
      narration: "밤에는 대화형이 4장만 써서 8장이 남습니다. 배치는 borrowingLimit 8까지 이 몫을 빌려 기본 몫 4와 합쳐 12장까지 씁니다.",
      mentions: ["대화형", "배치", "borrowingLimit"],
    },
    {
      label: "회수",
      title: "아침에 대화형이 12장을 요구합니다",
      subtitle: "reclaimWithinCohort가 Any일 때",
      diagram: {
        nodes: [INTER("12장을 요구", "accent"), BATCH("빌린 8을 내놓음", "warn"), POOL("빌린 몫 8", "muted")],
        edges: [{ from: "inter", to: "batch", label: "회수" }],
        pulses: [{ from: "inter", to: "batch", kind: "request" }],
        highlight: ["inter"],
      },
      takeaway: "자기 기본 몫 안의 요구라 **배치가 물러납니다**",
      narration: "아침에 대화형이 자기 기본 몫 12장 안에서 자리를 요구하면 배치가 빌려 쓰던 8장이 선점으로 회수됩니다. 대화형 복제본은 빌린 몫이 아니라 기본 몫 위에서만 돕니다.",
      mentions: ["대화형", "배치", "회수"],
    },
  ],
};

/* ---------- 선점 비용: 조각 크기 ---------- */

export const BATCH_PREEMPT_COST_SHORT: ShortExplainerSpec = {
  id: "batch-preempt-cost",
  tag: "배치 차선 · 선점 비용",
  question: "쫓겨난 배치는 조각 크기에 따라 얼마를 잃을까?",
  scenes: [
    {
      label: "선점",
      title: "쫓겨난 8장은 하던 조각을 잃습니다",
      subtitle: "마지막 저장 이후의 진행",
      diagram: {
        nodes: [INTER("12장을 씀", "accent"), BATCH("4장으로 돌아옴", "muted"), LOSS("조각 안 평균 절반", "warn")],
        edges: [{ from: "batch", to: "loss", label: "손실" }],
        pulses: [{ from: "batch", to: "loss", kind: "payload" }],
        highlight: ["loss"],
      },
      takeaway: "쫓겨나는 시각은 조각 안 어디든이라 **평균 절반**을 잃습니다",
      narration: "선점된 배치 8장은 마지막 저장 지점 이후의 진행을 버리고, 쫓겨나는 시각이 조각 안에서 고르다고 보면 평균 절반을 잃습니다. 다시 GPU를 받으면 가중치도 올려야 합니다.",
      mentions: ["배치", "평균 절반"],
    },
    {
      label: "10분 조각",
      title: "조각이 10분이면 하루의 2.2%만 낭비합니다",
      subtitle: "5분 × 8장에 적재 4분 × 8장",
      diagram: {
        nodes: [BATCH("조각 10분", "accent"), LOSS("5분 × 8장", "muted"), WASTE("1.2 GPU-시간", "accent")],
        edges: [{ from: "batch", to: "loss", dir: "none" }, { from: "loss", to: "waste" }],
        pulses: [{ from: "loss", to: "waste", kind: "payload" }],
        highlight: ["waste"],
      },
      takeaway: "(0.67 + 0.53) ÷ 55.6 = **2.2%**입니다",
      narration: "배치 조각이 10분이면 진행 손실 0.67 GPU-시간과 가중치 적재 0.53 GPU-시간을 더한 1.2 GPU-시간이 낭비이고 하루 일감 55.6 GPU-시간의 2.2%입니다.",
      mentions: ["배치", "1.2 GPU-시간"],
    },
    {
      label: "6시간 조각",
      title: "조각이 6시간이면 하루의 44%가 사라집니다",
      subtitle: "평균 3시간 × 8장",
      diagram: {
        nodes: [BATCH("조각 6시간", "warn"), LOSS("3시간 × 8장", "warn"), WASTE("24.5 GPU-시간", "warn")],
        edges: [{ from: "batch", to: "loss", dir: "none" }, { from: "loss", to: "waste" }],
        pulses: [{ from: "loss", to: "waste", kind: "payload" }],
        highlight: ["waste"],
      },
      takeaway: "(24 + 0.53) ÷ 55.6 = **44%**, 조각을 작게 쪼갭니다",
      narration: "배치 조각이 6시간이면 평균 3시간 × 8장, 곧 24 GPU-시간에 적재 0.53을 더한 24.5 GPU-시간이 사라져 하루 일감의 44%입니다. 그래서 배치 일감은 작은 조각으로 쪼갭니다.",
      mentions: ["배치", "24.5 GPU-시간"],
    },
  ],
};
