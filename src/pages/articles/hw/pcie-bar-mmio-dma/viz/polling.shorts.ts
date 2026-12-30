import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: polling(9절) 절 머리 그림. 값은 9절 계산 장부와 같은 설명용 가정: 인터럽트 한 번 2µs,
 * 100만 건/초 → 2.0초/초(코어 2개), 폴링 코어 1개, 1,000건/초 → 코어의 0.2%.
 */
const DEV = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "dev", label: "장치", role, x: C[0], y: R[0], tone });
const CPU = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "cpu", label: "CPU", role, x: C[1], y: R[1], tone });
const IRQ = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "irq", label: "인터럽트", role, x: C[0], y: R[1], tone });
const CQ = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "cq", label: "완료 칸", role, x: C[1], y: R[2], tone: tone ?? "store" });
const POLL = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "poll", label: "폴링", role, x: C[1], y: R[3], tone });
const FEW: ShortNode = { id: "few", label: "1,000건/초", role: "인터럽트 0.2%", x: C[0], y: R[2], tone: "accent" };

export const POLLING_COST_SHORT: ShortExplainerSpec = {
  id: "pcie-polling",
  tag: "BAR·MMIO·DMA",
  question: "기다릴까, 들여다볼까?",
  scenes: [
    {
      label: "인터럽트",
      title: "인터럽트가 올 때마다 CPU는 문맥을 바꾼다",
      subtitle: "하던 일을 멈추고 핸들러를 돌린다",
      diagram: {
        nodes: [DEV("완료를 알림"), CPU("문맥 전환", "accent")],
        edges: [{ from: "dev", to: "cpu" }],
        pulses: [{ from: "dev", to: "cpu", kind: "request" }],
        highlight: ["cpu"],
      },
      takeaway: "완료 알림을 받을 때마다 **문맥 전환** 비용이 든다",
      narration: "장치가 완료를 알릴 때마다 CPU는 하던 일을 멈추고 문맥 전환을 한 뒤 핸들러를 실행한다. 완료 알림이 드물 때는 이 방식이 효율적이다.",
      mentions: ["장치", "CPU", "문맥 전환"],
    },
    {
      label: "100만 건",
      title: "초당 100만 건을 처리하려면 코어 두 개가 필요하다",
      subtitle: "건당 2µs라고 가정한다",
      diagram: {
        nodes: [DEV("초당 100만 건"), CPU("핸들러 실행"), IRQ("코어 2개어치", "warn")],
        edges: [{ from: "dev", to: "irq" }],
        pulses: [{ from: "dev", to: "irq", kind: "request" }],
        highlight: ["irq"],
      },
      takeaway: "100만 건 × 2µs는 **코어 2개**어치다",
      narration: "100만 건에 2µs를 곱하면 1초 동안 필요한 CPU 시간이 2.0초다. 인터럽트 처리에만 코어 2개가 필요하다. 2µs와 100만 건은 설명용 가정이다.",
      mentions: ["100만 건", "인터럽트", "코어 2개"],
    },
    {
      label: "폴링",
      title: "폴링은 완료 칸을 코어 하나가 계속 읽는다",
      subtitle: "문맥 전환이 없는 대신 늘 100%",
      diagram: {
        nodes: [DEV("완료를 씀"), CPU("반복해 읽음", "accent"), IRQ("끔", "muted"), CQ("끝 표시"), POLL("코어 1개 100%", "accent")],
        edges: [{ from: "cpu", to: "cq" }, { from: "cq", to: "poll", dir: "none" }],
        pulses: [{ from: "cpu", to: "cq", kind: "request" }],
        highlight: ["poll"],
      },
      takeaway: "**폴링**은 코어 1개를 늘 100%로 돌린다",
      narration: "폴링은 CPU가 완료 칸을 반복해 읽는 방식이라 건당 처리에 문맥 전환이 없다. 대신 일이 없어도 코어 1개가 100%로 돈다.",
      mentions: ["폴링", "완료 칸", "코어 1개"],
    },
    {
      label: "갈림길",
      title: "1,000건이면 인터럽트가 훨씬 싸다",
      subtitle: "폴링 코어는 99.8%를 헛돈다",
      diagram: {
        nodes: [DEV("완료가 드묾"), CPU("쉬거나 다른 일"), IRQ("0.2%면 끝", "accent"), CQ("끝 표시", "muted"), FEW, POLL("99.8% 헛돎", "warn")],
        edges: [{ from: "irq", to: "few", dir: "none" }],
        highlight: ["few"],
      },
      takeaway: "갈림길은 **건수 × 건당 비용**이다",
      narration: "1,000건/초라면 인터럽트 비용은 2ms/초, 코어의 0.2%뿐이다. 같은 때 폴링은 99.8%를 헛돌므로 갈림길은 건수와 건당 비용의 곱이다.",
      mentions: ["1,000건/초", "인터럽트", "폴링", "0.2%"],
    },
  ],
};
