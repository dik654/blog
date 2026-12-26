import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: dma-direction(7절) 절 머리 그림. 버스 마스터링 0x4(pci_regs.h), 버스 주소와 IOMMU의 Z→Y,
 * 일관·흐름 매핑, dma_mapping_error(커널 DMA 문서, 2026-12-25 확인). 본문에 있는 값만 쓴다.
 */
const DRV = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "drv", label: "드라이버", role, x: C[0], y: R[0], tone });
const DEV = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "dev", label: "장치", role, x: C[1], y: R[1], tone });
const RAM = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "ram", label: "RAM 버퍼", role, x: C[0], y: R[2], tone: tone ?? "store" });
const MMU = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "mmu", label: "IOMMU", role, x: C[1], y: R[2], tone: tone ?? "base" });
const CONS: ShortNode = { id: "cons", label: "일관 매핑", role: "큐·제어 구조", x: C[0], y: R[3], tone: "base" };
const STRM: ShortNode = { id: "strm", label: "흐름 매핑", role: "데이터 버퍼", x: C[1], y: R[3], tone: "base" };

export const DMA_DIRECTION_SHORT: ShortExplainerSpec = {
  id: "pcie-dma-map",
  tag: "BAR·MMIO·DMA",
  question: "장치는 언제 요청을 낼까?",
  scenes: [
    {
      label: "허용",
      title: "버스 마스터링 비트를 켜야 장치가 요청한다",
      subtitle: "명령 레지스터의 0x4 비트",
      diagram: {
        nodes: [DRV("비트를 켬", "accent"), DEV("0x4가 켜짐", "accent")],
        edges: [{ from: "drv", to: "dev" }],
        pulses: [{ from: "drv", to: "dev", kind: "request" }],
        highlight: ["dev"],
      },
      takeaway: "**0x4 비트**가 꺼져 있으면 장치는 요청을 내지 못한다",
      narration: "드라이버가 설정 공간 명령 레지스터의 0x4 비트, 버스 마스터링을 켜야 장치가 스스로 메모리 요청을 낼 수 있다.",
      mentions: ["드라이버", "장치", "0x4"],
    },
    {
      label: "주소",
      title: "드라이버가 장치에게 줄 것은 주소 목록뿐이다",
      subtitle: "그 주소는 버스 주소다",
      diagram: {
        nodes: [DRV("주소를 건넴", "accent"), DEV("버스 주소 사용"), RAM("버스 주소로 부름")],
        edges: [{ from: "drv", to: "ram", label: "매핑" }],
        pulses: [{ from: "drv", to: "ram", kind: "payload" }],
        highlight: ["ram"],
      },
      takeaway: "장치가 쓰는 것은 **버스 주소**라는 세 번째 주소다",
      narration: "드라이버는 RAM 버퍼를 매핑해 얻은 주소를 장치에게 건넨다. 이것이 CPU의 가상·물리 주소와 다른 버스 주소다.",
      mentions: ["RAM 버퍼", "버스 주소", "매핑"],
    },
    {
      label: "번역",
      title: "IOMMU가 있으면 장치 주소가 번역된다",
      subtitle: "장치 주소 Z가 물리 주소 Y로",
      diagram: {
        nodes: [DRV("주소를 건넴", "muted"), DEV("Z를 냄", "accent"), RAM("물리 주소 Y"), MMU("Z를 Y로", "accent")],
        edges: [{ from: "dev", to: "mmu" }, { from: "mmu", to: "ram" }],
        pulses: [{ from: "dev", to: "mmu", kind: "request" }, { from: "mmu", to: "ram", kind: "payload", delay: 0.8 }],
        highlight: ["mmu"],
      },
      takeaway: "**IOMMU**가 있으면 Z가 Y로 바뀐다",
      narration: "장치가 주소 Z를 내면 IOMMU가 그것을 물리 주소 Y로 번역해 RAM 버퍼에 닿게 한다.",
      mentions: ["IOMMU", "장치", "RAM 버퍼"],
    },
    {
      label: "매핑 둘",
      title: "쓰임에 따라 매핑을 둘 중에서 고른다",
      subtitle: "흐름 매핑은 방향이 바뀌면 동기화",
      diagram: {
        nodes: [DRV("매핑을 고름", "accent"), DEV("Z를 냄", "muted"), RAM("물리 주소 Y"), MMU("Z를 Y로", "muted"), CONS, STRM],
        edges: [{ from: "ram", to: "cons", dir: "none", dashed: true }],
        highlight: ["cons", "strm"],
      },
      takeaway: "큐에는 **일관 매핑**, 데이터에는 **흐름 매핑**을 쓴다",
      narration: "큐와 제어 구조에는 CPU가 쓴 것을 장치가 바로 보는 일관 매핑을 쓴다. 한 번 쓰고 넘기는 데이터 버퍼에는 흐름 매핑을 쓰고, 방향이 바뀔 때 동기화한다.",
      mentions: ["일관 매핑", "흐름 매핑", "데이터 버퍼"],
    },
    {
      label: "확인",
      title: "매핑은 실패할 수 있어 결과를 확인한다",
      subtitle: "dma_mapping_error()로 검사",
      diagram: {
        nodes: [DRV("결과를 검사", "accent"), DEV("Z를 냄", "muted"), RAM("확인 전 쓰면 위험", "warn"), MMU("Z를 Y로", "muted"), CONS, STRM],
        edges: [{ from: "drv", to: "ram", label: "검사" }],
        pulses: [{ from: "drv", to: "ram", kind: "request" }],
        highlight: ["ram"],
      },
      takeaway: "확인 없이 쓰면 **조용한 손상**까지 갈 수 있다",
      narration: "드라이버는 돌려받은 주소를 dma_mapping_error()로 검사한다. 건너뛰고 RAM 버퍼 주소를 쓰면 조용한 손상까지 이어질 수 있다고 문서는 경고한다.",
      mentions: ["드라이버", "RAM 버퍼", "검사"],
    },
  ],
};
