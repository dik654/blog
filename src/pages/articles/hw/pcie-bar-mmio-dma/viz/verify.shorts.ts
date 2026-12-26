import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: verify(10절) 절 머리 그림. 이 서버에서는 실행하지 않은 명령이며 출력은 예상 형태다.
 * nvidia-smi의 BAR1 항목은 문서를 다시 열지 않아 확인하지 못한 것으로 둔다.
 */
const SRV = (role: string): ShortNode => ({ id: "srv", label: "내 서버", role, x: C[0], y: R[0], tone: "base" });
const LSP = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "lsp", label: "lspci -vv", role, x: C[1], y: R[1], tone });
const RSZ = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "rsz", label: "resize 파일", role, x: C[0], y: R[1], tone });
const IRQ = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "irq", label: "msi_irqs", role, x: C[1], y: R[0], tone });
const SMI: ShortNode = { id: "smi", label: "nvidia-smi", role: "BAR1 (미확인)", x: C[0], y: R[2], tone: "muted" };
const SIZE: ShortNode = { id: "size", label: "Region 크기", role: "메모리 용량 아님", x: C[1], y: R[2], tone: "warn" };
const BUSY: ShortNode = { id: "busy", label: "코어 100%", role: "폴링일 수 있음", x: C[1], y: R[3], tone: "warn" };

export const SERVER_CHECK_SHORT: ShortExplainerSpec = {
  id: "pcie-verify",
  tag: "BAR·MMIO·DMA",
  question: "내 서버에서는 어디를 볼까?",
  scenes: [
    {
      label: "창",
      title: "lspci의 Region 줄이 창을 보여 준다",
      subtitle: "실행하지 않은 예상 형태",
      diagram: {
        nodes: [SRV("장치를 고름"), LSP("Region 줄", "accent")],
        edges: [{ from: "srv", to: "lsp" }],
        pulses: [{ from: "srv", to: "lsp", kind: "request" }],
        highlight: ["lsp"],
      },
      takeaway: "**lspci -vv**에서 창의 종류와 크기를 본다",
      narration: "내 서버에서 lspci -vv를 치면 Region 줄에 메모리 창인지, 64비트·프리페치 표시와 크기가 붙는 것이 예상 형태다. 여기서는 실행하지 않았다.",
      mentions: ["내 서버", "lspci -vv", "Region"],
    },
    {
      label: "키우기",
      title: "창을 키울 수 있는지는 resize 파일을 본다",
      subtitle: "6절의 비트맵을 읽는다",
      diagram: {
        nodes: [SRV("장치를 고름"), LSP("Region 줄", "muted"), RSZ("지원 크기 비트", "accent")],
        edges: [{ from: "srv", to: "rsz" }],
        pulses: [{ from: "srv", to: "rsz", kind: "request" }],
        highlight: ["rsz"],
      },
      takeaway: "**resize 파일**의 비트맵이 지원 크기다",
      narration: "sysfs의 resize 파일을 읽어 켜진 비트를 세면 창을 어떤 크기로 키울 수 있는지 알 수 있다.",
      mentions: ["resize 파일"],
    },
    {
      label: "벡터",
      title: "할당된 인터럽트는 msi_irqs로 센다",
      subtitle: "파일 수와 msi·msix 표시",
      diagram: {
        nodes: [SRV("장치를 고름"), LSP("Region 줄", "muted"), RSZ("지원 크기 비트", "muted"), IRQ("벡터마다 파일", "accent")],
        edges: [{ from: "srv", to: "irq", dir: "none" }],
        highlight: ["irq"],
      },
      takeaway: "**msi_irqs**의 파일 수가 벡터 수다",
      narration: "msi_irqs 디렉터리에는 할당된 벡터마다 파일이 하나씩 있고, 파일 내용이 msi인지 msix인지를 알려 준다.",
      mentions: ["msi_irqs", "벡터"],
    },
    {
      label: "GPU 창",
      title: "GPU 창 사용량은 확인하지 못한 길이 있다",
      subtitle: "nvidia-smi의 BAR1 항목",
      diagram: {
        nodes: [SRV("장치를 고름"), LSP("Region 줄", "muted"), RSZ("지원 크기 비트", "muted"), IRQ("벡터마다 파일", "muted"), SMI, SIZE],
        edges: [{ from: "rsz", to: "smi", dir: "none", dashed: true }],
        highlight: ["smi", "size"],
      },
      takeaway: "**Region 크기**는 장치 메모리 용량이 아니다",
      narration: "nvidia-smi의 BAR1 항목은 앞선 조사의 기록일 뿐 문서를 다시 열지 않았다. 읽을 때 Region 크기를 장치 메모리 용량으로 착각하지 않는다.",
      mentions: ["nvidia-smi", "BAR1", "Region 크기"],
    },
    {
      label: "바쁨",
      title: "코어 사용률 100%가 바쁨은 아니다",
      subtitle: "폴링 중일 수 있다",
      diagram: {
        nodes: [SRV("사용률을 봄"), LSP("Region 줄", "muted"), RSZ("지원 크기 비트", "muted"), IRQ("벡터마다 파일", "muted"), SMI, SIZE, BUSY],
        edges: [{ from: "size", to: "busy", dir: "none", dashed: true }],
        highlight: ["busy"],
      },
      takeaway: "**코어 100%**는 폴링 중이라는 뜻일 수 있다",
      narration: "내 서버의 코어 100%를 보면 바쁘다고 단정하지 말고, 완료 칸을 들여다보는 폴링인지부터 의심한다.",
      mentions: ["내 서버", "코어 100%", "폴링"],
    },
  ],
};
