import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: interrupts(8절) 절 머리 그림. MSI 최대 32개, MSI-X 1~2048개(리눅스 msi-howto, 2026-12-25 확인).
 * 64코어·큐 64개는 본문의 설명용 사례다.
 */
const DEV = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "dev", label: "장치", role, x: C[0], y: R[0], tone });
const ADDR = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "addr", label: "특별한 주소", role, x: C[1], y: R[1], tone });
const MSI = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "msi", label: "MSI", role, x: C[0], y: R[2], tone: tone ?? "base" });
const MSIX = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "msix", label: "MSI-X", role, x: C[1], y: R[2], tone: tone ?? "base" });
const QUE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "que", label: "큐 64개", role, x: C[0], y: R[1], tone: tone ?? "store" });
const DATA: ShortNode = { id: "data", label: "데이터 쓰기", role: "먼저 도착", x: C[0], y: R[3], tone: "store" };
const IRQ: ShortNode = { id: "irq", label: "인터럽트", role: "뒤따라 도착", x: C[1], y: R[3], tone: "accent" };
const MMU: ShortNode = { id: "mmu", label: "IOMMU", role: "이 쓰기도 검사", x: C[1], y: R[2], tone: "accent" };

export const MSI_VECTOR_SHORT: ShortExplainerSpec = {
  id: "pcie-msi",
  tag: "BAR·MMIO·DMA",
  question: "인터럽트는 몇 개까지일까?",
  scenes: [
    {
      label: "쓰기",
      title: "인터럽트는 특별한 주소에 쓰는 것이다",
      subtitle: "선 대신 메모리 쓰기 패킷",
      diagram: {
        nodes: [DEV("쓰기를 냄", "accent"), ADDR("MSI 인터럽트", "accent")],
        edges: [{ from: "dev", to: "addr" }],
        pulses: [{ from: "dev", to: "addr", kind: "request" }],
        highlight: ["addr"],
      },
      takeaway: "**MSI**는 장치가 특별한 주소에 쓰는 것이다",
      narration: "장치가 특별한 주소에 한 번 쓰면 그것이 MSI 인터럽트다. 예전처럼 여러 장치가 선 하나를 나눠 쓰지 않는다.",
      mentions: ["장치", "특별한 주소", "MSI"],
    },
    {
      label: "한도",
      title: "MSI는 32개, MSI-X는 2048개까지다",
      subtitle: "벡터를 각각 따로 설정한다",
      diagram: {
        nodes: [DEV("쓰기를 냄"), ADDR("CPU가 깨어남"), MSI("최대 32개", "accent"), MSIX("1~2048개", "accent")],
        edges: [{ from: "dev", to: "msi", dir: "none" }, { from: "addr", to: "msix", dir: "none" }],
        highlight: ["msi", "msix"],
      },
      takeaway: "**MSI-X**는 1개에서 2048개까지다",
      narration: "MSI는 2의 거듭제곱 개수로 최대 32개까지이고, MSI-X는 1개에서 2048개까지 지원한다.",
      mentions: ["MSI", "MSI-X", "2048개"],
    },
    {
      label: "64큐",
      title: "코어 64개에 큐를 하나씩 두면 벡터 64개",
      subtitle: "MSI로는 모자란다",
      diagram: {
        nodes: [DEV("쓰기를 냄", "muted"), ADDR("CPU가 깨어남", "muted"), MSI("32개라 부족", "warn"), MSIX("64개 충분", "accent"), QUE("인터럽트 하나씩")],
        edges: [{ from: "msi", to: "que", dir: "none", dashed: true }],
        highlight: ["que", "msix"],
      },
      takeaway: "큐를 코어 수만큼 두는 설계는 **MSI-X**에 기댄다",
      narration: "64코어 서버에서 큐 64개에 인터럽트를 하나씩 주려면 MSI의 32개로는 모자라고, MSI-X의 2048개 안이면 충분하다.",
      mentions: ["큐 64개", "MSI", "MSI-X"],
    },
    {
      label: "순서",
      title: "데이터 뒤에 쓴 인터럽트는 데이터를 앞서지 않는다",
      subtitle: "같은 길로 가면 순서가 지켜진다",
      diagram: {
        nodes: [DEV("데이터 뒤에 냄"), ADDR("CPU가 깨어남"), MSI("32개", "muted"), MSIX("2048개", "muted"), DATA, IRQ],
        edges: [{ from: "data", to: "irq" }],
        pulses: [{ from: "data", to: "irq", kind: "payload" }],
        highlight: ["irq"],
      },
      takeaway: "**인터럽트**가 올 때 데이터는 이미 메모리에 있다",
      narration: "장치가 데이터 쓰기를 먼저 내고 같은 길로 인터럽트를 쓰면 순서가 지켜진다. 그래서 인터럽트가 도착했을 때 데이터는 이미 메모리에 있다.",
      mentions: ["데이터 쓰기", "인터럽트"],
    },
    {
      label: "검사",
      title: "인터럽트 쓰기도 IOMMU의 검사 대상이다",
      subtitle: "다음 글에서 이어진다",
      diagram: {
        nodes: [DEV("데이터 뒤에 냄", "muted"), ADDR("CPU가 깨어남", "muted"), MMU, DATA, IRQ],
        edges: [{ from: "irq", to: "mmu" }],
        pulses: [{ from: "irq", to: "mmu", kind: "request" }],
        highlight: ["mmu"],
      },
      takeaway: "**IOMMU**는 장치의 인터럽트 쓰기까지 검사해야 한다",
      narration: "인터럽트가 쓰기 패킷이므로 IOMMU는 장치의 인터럽트 쓰기까지 검사해야 한다.",
      mentions: ["IOMMU", "인터럽트"],
    },
  ],
};
