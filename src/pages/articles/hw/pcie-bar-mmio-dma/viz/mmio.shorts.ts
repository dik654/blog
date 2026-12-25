import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: mmio(4절). 리눅스 device-io 문서: ioremap 주소는 readl·writel 도우미로만 접근하고, PCI에서는 ioremap 매핑에 한 쓰기가 게시되므로
 * 반영됐는지 알려면 같은 장치에서 읽기를 한 번 한다(2026-12-25 확인).
 */
const CPU = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "cpu", label: "CPU", role, x: C[0], y: R[0], tone });
const HELP: ShortNode = { id: "help", label: "도우미", role: "writel · readl", x: C[1], y: R[0], tone: "base" };
const REG = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "reg", label: "레지스터", role, x: C[1], y: R[1], tone: tone ?? "store" });
const ACK = (role: string, tone: ShortNode["tone"]): ShortNode => ({ id: "ack", label: "완료 응답", role, x: C[0], y: R[1], tone });

export const MMIO_POSTED_SHORT: ShortExplainerSpec = {
  id: "pcie-mmio-posted-write",
  tag: "BAR와 MMIO",
  question: "레지스터에 쓴 값이 닿았는지 CPU는 어떻게 알까?",
  scenes: [
    {
      label: "쓰기",
      title: "CPU가 도우미로 창 안의 한 칸에 씁니다",
      subtitle: "메모리 쓰기처럼 보이지만 닿는 곳은 장치입니다",
      diagram: {
        nodes: [CPU("값을 쓰려 함", "accent"), HELP, REG("창 안의 한 칸")],
        edges: [{ from: "cpu", to: "help" }, { from: "help", to: "reg", label: "쓰기" }],
        pulses: [{ from: "cpu", to: "help", kind: "payload" }, { from: "help", to: "reg", kind: "payload", delay: 0.8 }],
        highlight: ["reg"],
      },
      takeaway: "값은 RAM이 아니라 **레지스터**로 갑니다",
      narration: "CPU가 writel 같은 도우미로 창 안의 주소에 값을 쓰면 그 쓰기 패킷은 RAM이 아니라 장치의 레지스터로 배달됩니다.",
      mentions: ["CPU", "레지스터", "도우미"],
    },
    {
      label: "게시",
      title: "쓰기에는 완료 응답이 돌아오지 않습니다",
      subtitle: "게시된(posted) 쓰기입니다",
      diagram: {
        nodes: [CPU("보내고 넘어감"), HELP, REG("받는 중일 수도"), ACK("쓰기에는 없음", "warn")],
        edges: [{ from: "cpu", to: "help" }, { from: "help", to: "reg", label: "쓰기" }, { from: "reg", to: "ack", dashed: true }],
        highlight: ["ack"],
      },
      takeaway: "답이 없어 **도착 여부**를 모릅니다",
      narration: "PCI에서 장치 레지스터에 한 쓰기는 게시되어 완료 응답이 오지 않으므로, CPU는 값이 닿았는지 확인하지 못한 채 다음 줄로 넘어갑니다.",
      mentions: ["완료 응답", "CPU", "레지스터"],
    },
    {
      label: "읽기",
      title: "같은 장치에서 읽기를 한 번 합니다",
      subtitle: "읽기는 답이 돌아와야 끝납니다",
      diagram: {
        nodes: [CPU("읽기를 보냄", "accent"), HELP, REG("받는 중일 수도"), ACK("읽기에는 있음", "accent")],
        edges: [{ from: "cpu", to: "help" }, { from: "help", to: "reg", label: "읽기" }],
        pulses: [{ from: "cpu", to: "help", kind: "request" }, { from: "help", to: "reg", kind: "request", delay: 0.8 }],
        highlight: ["cpu"],
      },
      takeaway: "확인하려면 **읽기를 한 번** 보냅니다",
      narration: "쓰기가 반영됐는지 알아야 할 때는 같은 장치의 레지스터에 읽기를 한 번 보내는데, 읽기는 완료 응답이 따라오는 요청입니다.",
      mentions: ["읽기", "레지스터", "완료 응답"],
    },
    {
      label: "답",
      title: "읽기의 답이 돌아오면 확인이 끝납니다",
      subtitle: "그제야 다음 일을 시작해도 됩니다",
      diagram: {
        nodes: [CPU("답을 받음", "accent"), HELP, REG("값을 돌려줌"), ACK("읽기의 답", "accent")],
        edges: [{ from: "reg", to: "help", label: "답" }, { from: "help", to: "cpu" }, { from: "reg", to: "ack", dashed: true }],
        pulses: [{ from: "reg", to: "help", kind: "payload" }, { from: "help", to: "cpu", kind: "payload", delay: 0.8 }],
        highlight: ["cpu"],
      },
      takeaway: "**답이 오면** 앞의 쓰기가 반영된 것입니다",
      narration: "읽기의 완료 응답이 CPU에 돌아오면 그 앞의 쓰기가 레지스터에 반영됐다는 확인이 되고, 같은 순서가 다음 글들의 초인종 한 번에도 그대로 쓰입니다.",
      mentions: ["CPU", "레지스터", "완료 응답"],
    },
  ],
};
