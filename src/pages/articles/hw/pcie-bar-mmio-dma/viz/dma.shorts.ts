import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: dma-direction(방향을 뒤집으면 DMA) → seven-steps. 일곱 걸음(본문 7절)을 여섯 장면으로 묶었다(고정과 큐 적기를 한 장면으로).
 * 순서는 NVMe·RDMA류 장치가 공통으로 따르는 일반 모양이고 특정 장치 규격이 아니다.
 */
const DRV = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "drv", label: "드라이버", role, x: C[0], y: R[0], tone });
const DEV = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "dev", label: "장치", role, x: C[1], y: R[0], tone });
const RAM = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "ram", label: "RAM", role, x: C[0], y: R[2], tone: tone ?? "store" });
const CPU = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "cpu", label: "CPU", role, x: C[1], y: R[2], tone });

export const DMA_STEPS_SHORT: ShortExplainerSpec = {
  id: "pcie-dma-steps",
  tag: "BAR·MMIO·DMA",
  question: "장치가 데이터를 받으면 CPU 없이 어떻게 메모리까지 가나?",
  scenes: [
    {
      label: "준비",
      title: "드라이버가 버퍼를 고정하고 큐 칸에 적습니다",
      subtitle: "장치에게 건넬 것은 주소와 길이입니다",
      diagram: {
        nodes: [DRV("준비", "accent"), DEV("아직 모름", "muted"), RAM("버퍼, 큐 칸")],
        edges: [{ from: "drv", to: "ram", label: "주소 적기" }],
        pulses: [{ from: "drv", to: "ram", kind: "payload" }],
        highlight: ["ram"],
      },
      takeaway: "드라이버가 건네는 것은 **주소와 길이**뿐입니다",
      narration: "드라이버는 받을 버퍼를 RAM에 고정하고 그 주소와 길이를 큐 칸에 적습니다. 데이터는 한 바이트도 옮기지 않습니다.",
      mentions: ["RAM", "드라이버"],
    },
    {
      label: "도어벨",
      title: "장치 레지스터에 한 번 씁니다",
      subtitle: "초인종을 누르는 MMIO 쓰기",
      diagram: {
        nodes: [DRV("도어벨", "accent"), DEV("깨어남", "accent"), RAM("버퍼, 큐 칸")],
        edges: [{ from: "drv", to: "dev", dir: "forward" }, { from: "drv", to: "ram", dir: "none", dashed: true }],
        pulses: [{ from: "drv", to: "dev", kind: "request" }],
        highlight: ["dev"],
      },
      takeaway: "**도어벨** 한 번이 \"일이 생겼다\"는 신호입니다",
      narration: "드라이버가 장치의 레지스터 한 칸에 숫자를 씁니다. 이 MMIO 쓰기가 큐에 일을 넣어 두었으니 가져가라는 도어벨입니다.",
      mentions: ["도어벨", "장치"],
    },
    {
      label: "큐 읽기",
      title: "장치가 큐 칸을 직접 읽습니다",
      subtitle: "이번에는 장치가 요청의 주인입니다",
      diagram: {
        nodes: [DRV("기다림", "muted"), DEV("읽는 쪽", "accent"), RAM("버퍼, 큐 칸"), CPU("끼지 않음", "muted")],
        edges: [{ from: "dev", to: "ram", label: "읽기", dir: "both" }],
        pulses: [{ from: "dev", to: "ram", kind: "request" }, { from: "ram", to: "dev", kind: "payload", delay: 0.8 }],
        highlight: ["dev"],
      },
      takeaway: "요청을 낸 쪽이 **장치**입니다",
      narration: "CPU가 아니라 장치가 스스로 메모리 읽기 패킷을 내서 큐 칸의 주소와 길이를 가져옵니다. 요청자가 장치인 이 읽기와 쓰기가 DMA입니다.",
      mentions: ["장치", "읽기"],
    },
    {
      label: "데이터",
      title: "장치가 데이터를 버퍼에 쓰고 완료도 씁니다",
      subtitle: "둘 다 메모리 쓰기 패킷입니다",
      diagram: {
        nodes: [DRV("기다림", "muted"), DEV("쓰는 쪽", "accent"), RAM("버퍼, 완료 칸", "accent")],
        edges: [{ from: "dev", to: "ram", label: "쓰기" }],
        pulses: [{ from: "dev", to: "ram", kind: "payload" }],
        highlight: ["ram"],
      },
      takeaway: "데이터도 완료 표시도 **쓰기 패킷**으로 도착합니다",
      narration: "장치는 받은 데이터를 버퍼에 쓰고, 끝났다는 표시를 RAM의 완료 칸에 씁니다. 모두 메모리 쓰기입니다.",
      mentions: ["쓰기", "RAM"],
    },
    {
      label: "인터럽트",
      title: "인터럽트도 쓰기 패킷입니다",
      subtitle: "특별한 주소에 쓰면 CPU가 깨어납니다",
      diagram: {
        nodes: [DRV("기다림", "muted"), DEV("씀", "accent"), RAM("버퍼, 완료 칸"), CPU("깨어남", "accent")],
        edges: [{ from: "dev", to: "cpu", label: "인터럽트" }],
        pulses: [{ from: "dev", to: "cpu", kind: "request" }],
        highlight: ["cpu"],
      },
      takeaway: "인터럽트는 특별한 주소에 쓰는 **메모리 쓰기**입니다",
      narration: "장치가 특별한 주소에 쓰면 그것이 MSI 인터럽트이고 CPU가 깨어나 처리합니다. 인터럽트도 장치가 낸 쓰기 패킷입니다.",
      mentions: ["인터럽트", "CPU"],
    },
    {
      label: "폴링",
      title: "인터럽트 대신 완료 칸을 계속 봅니다",
      subtitle: "쓰기는 없고 CPU 한 코어가 돕니다",
      diagram: {
        nodes: [DRV("완료 확인", "accent"), DEV("쓰기 끝", "muted"), RAM("완료 칸"), CPU("계속 봄", "accent")],
        edges: [{ from: "cpu", to: "ram", label: "폴링", dir: "both" }],
        pulses: [{ from: "cpu", to: "ram", kind: "request" }, { from: "ram", to: "cpu", kind: "payload", delay: 0.8 }],
        highlight: ["cpu"],
      },
      takeaway: "**폴링**은 지연을 줄이고 코어 하나를 씁니다",
      narration: "인터럽트를 끄면 CPU가 완료 칸을 반복해 읽는 폴링으로 끝을 압니다. 문맥 전환이 없어 빠르지만 코어 하나가 계속 돕니다.",
      mentions: ["폴링", "CPU"],
    },
  ],
};
