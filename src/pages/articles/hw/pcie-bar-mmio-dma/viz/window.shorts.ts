import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: gpu-window(5절). 창 256MiB − 예약 32MiB = 224MiB, 1GiB 버퍼는 5조각(본문 계산 장부와 같은 설명용 가정).
 */
const GPU = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "gpu", label: "GPU 메모리", role, x: C[0], y: R[0], tone: tone ?? "store" });
const WIN = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "win", label: "BAR1 창", role, x: C[0], y: R[2], tone });
const NIC = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "nic", label: "NIC", role, x: C[1], y: R[2], tone });
const RES = (label: string, role: string, tone: ShortNode["tone"]): ShortNode => ({ id: "res", label, role, x: C[1], y: R[0], tone });

export const GPU_WINDOW_SHORT: ShortExplainerSpec = {
  id: "pcie-gpu-bar1-window",
  tag: "BAR와 MMIO",
  question: "GPU 메모리를 NIC가 직접 쓰려면 창에 얼마나 붙일 수 있을까?",
  scenes: [
    {
      label: "창",
      title: "GPU 메모리는 작은 창으로만 보입니다",
      subtitle: "쓸 수 있는 창은 224MiB라고 가정합니다",
      diagram: {
        nodes: [GPU("80GiB"), WIN("224MiB 사용 가능")],
        edges: [{ from: "gpu", to: "win", label: "붙임", dir: "none" }],
        highlight: ["win"],
      },
      takeaway: "창이 곧 외부 장치가 부를 수 있는 **한계**입니다",
      narration: "GPU 메모리는 80GiB지만 외부 장치에는 BAR1 창으로만 보이고, 드라이버 예약분을 뺀 224MiB만 붙일 수 있다고 가정합니다.",
      mentions: ["GPU 메모리", "BAR1 창"],
    },
    {
      label: "한 조각",
      title: "필요한 범위를 창에 붙이면 NIC가 읽습니다",
      subtitle: "붙은 범위만 주소로 부를 수 있습니다",
      diagram: {
        nodes: [GPU("80GiB"), WIN("200MiB 붙임", "accent"), NIC("창 주소로 씀")],
        edges: [{ from: "gpu", to: "win", label: "붙임", dir: "none" }, { from: "nic", to: "win", dir: "forward" }],
        pulses: [{ from: "nic", to: "win", kind: "payload" }],
        highlight: ["nic"],
      },
      takeaway: "창에 **붙은 범위**만 NIC가 부를 수 있습니다",
      narration: "드라이버가 200MiB를 BAR1 창에 붙이면 NIC는 그 범위의 주소로 GPU 메모리에 직접 씁니다. 붙지 않은 곳은 주소가 없습니다.",
      mentions: ["BAR1 창", "NIC"],
    },
    {
      label: "실패",
      title: "1GiB를 한 번에 등록하면 자리가 모자랍니다",
      subtitle: "데이터가 아니라 등록이 실패합니다",
      diagram: {
        nodes: [GPU("80GiB"), WIN("224MiB뿐", "warn"), NIC("1GiB를 요청"), RES("등록 실패", "자리가 없음", "warn")],
        edges: [{ from: "gpu", to: "win", label: "붙임", dir: "none" }, { from: "nic", to: "win", dir: "forward" }, { from: "win", to: "res", dashed: true, dir: "forward" }],
        pulses: [{ from: "nic", to: "win", kind: "request" }],
        highlight: ["res"],
      },
      takeaway: "1GiB는 창의 4.6배라 **등록 실패**입니다",
      narration: "NIC가 1,024MiB를 224MiB 창에 붙이려 하면 4.6배라 자리가 없어서 등록이 실패합니다.",
      mentions: ["등록 실패", "NIC"],
    },
    {
      label: "5조각",
      title: "224MiB씩 쪼개 차례로 등록합니다",
      subtitle: "필요한 조각은 올림해 5개입니다",
      diagram: {
        nodes: [GPU("80GiB"), WIN("조각 하나씩", "accent"), NIC("조각마다 요청"), RES("5조각", "나눠 등록", "accent")],
        edges: [{ from: "gpu", to: "win", label: "붙임", dir: "none" }, { from: "nic", to: "win", dir: "forward" }, { from: "win", to: "res", dir: "forward" }],
        pulses: [{ from: "nic", to: "win", kind: "request" }, { from: "win", to: "res", kind: "payload", delay: 0.8 }],
        highlight: ["res"],
      },
      takeaway: "창이 작으면 **조각 수**가 늘고 동시에 열 수 있는 양이 묶입니다",
      narration: "NIC가 조각마다 요청하는데 1,024를 224로 나누면 4.6이라 올림해 5조각이고, 한 번에 열어 둘 수 있는 양은 창 크기를 넘지 못합니다.",
      mentions: ["5조각", "NIC"],
    },
  ],
};
