import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: config-space(2절). 칸이 여섯 개까지라는 것은 NVIDIA GPUDirect RDMA 문서, 64비트 창이 칸 두 개를 쓰는 것은 리눅스 pci_regs.h·probe.c
 * (본문 2·3절과 같은 근거). 크기·주소 숫자는 쓰지 않는다.
 */
const CFG = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "cfg", label: "설정 공간", role, x: C[0], y: R[0], tone });
const W32: ShortNode = { id: "w32", label: "32비트 창", role: "칸 한 개를 씀", x: C[1], y: R[0], tone: "store" };
const W64: ShortNode = { id: "w64", label: "64비트 창", role: "칸 두 개를 씀", x: C[0], y: R[1], tone: "store" };
const ASK: ShortNode = { id: "ask", label: "필요한 크기", role: "칸마다 알아냄", x: C[1], y: R[1], tone: "accent" };
const SPACE: ShortNode = { id: "space", label: "주소 공간", role: "겹치지 않게", x: C[0], y: R[2], tone: "accent" };
const START: ShortNode = { id: "start", label: "시작 주소", role: "창마다 하나", x: C[1], y: R[2], tone: "accent" };
const SW: ShortNode = { id: "sw", label: "스위치", role: "범위로 길을 고름", x: C[0], y: R[3], tone: "base" };
const NIC: ShortNode = { id: "nic", label: "NIC", role: "창 안 주소만", x: C[1], y: R[3], tone: "base" };

export const BAR_CONFIG_SHORT: ShortExplainerSpec = {
  id: "pcie-config-bars",
  tag: "BAR와 MMIO",
  question: "장치가 요구한 창은 주소 공간의 어디에 놓일까?",
  scenes: [
    {
      label: "여섯 칸",
      title: "칸 여섯 개까지 창을 하나씩 적습니다",
      subtitle: "주소 0x10부터 이어진 BAR 칸입니다",
      diagram: {
        nodes: [CFG("여섯 칸까지"), W32, W64],
        edges: [{ from: "cfg", to: "w32", dir: "none" }, { from: "cfg", to: "w64", label: "두 칸", dir: "none" }],
        highlight: ["w32", "w64"],
      },
      takeaway: "64비트 창은 **칸 둘**을 이어 씁니다",
      narration: "설정 공간은 주소 0x10부터 BAR 칸이 최대 여섯 개 이어지고, 32비트 창은 칸 하나에 적히지만 64비트 창은 다음 칸을 위쪽 32비트로 이어 써서 그만큼 남는 칸이 줄어듭니다.",
      mentions: ["설정 공간", "32비트 창", "64비트 창"],
    },
    {
      label: "크기",
      title: "먼저 칸마다 필요한 크기를 알아냅니다",
      subtitle: "방법은 다음 절에서 손으로 따라갑니다",
      diagram: {
        nodes: [CFG("여섯 칸까지", "muted"), W32, W64, ASK],
        edges: [{ from: "cfg", to: "ask", dashed: true }, { from: "w64", to: "ask", dir: "none" }],
        highlight: ["ask"],
      },
      takeaway: "배정하기 전에 **필요한 크기**부터 압니다",
      narration: "창을 배정하기 전에 운영체제가 칸마다 얼마짜리 창이 필요한지 필요한 크기를 알아내는데, 그 방법은 다음 절에서 봅니다.",
      mentions: ["필요한 크기"],
    },
    {
      label: "배치",
      title: "운영체제가 창들을 겹치지 않게 놓습니다",
      subtitle: "모든 장치의 요구를 한꺼번에 모읍니다",
      diagram: {
        nodes: [CFG("여섯 칸까지", "muted"), W32, W64, ASK, SPACE],
        edges: [{ from: "ask", to: "space" }],
        highlight: ["space"],
      },
      takeaway: "창은 **겹치지 않게** 놓입니다",
      narration: "모든 장치의 필요한 크기를 모은 운영체제가 창들을 물리 주소 공간에 서로 겹치지 않게 놓습니다.",
      mentions: ["주소 공간", "필요한 크기"],
    },
    {
      label: "적기",
      title: "놓은 자리의 시작 주소를 칸에 적습니다",
      subtitle: "그다음부터 그 범위가 이 장치의 것입니다",
      diagram: {
        nodes: [CFG("시작 주소를 받음", "accent"), W32, W64, ASK, SPACE, START],
        edges: [{ from: "space", to: "start" }],
        highlight: ["start", "cfg"],
      },
      takeaway: "**시작 주소**가 칸에 적힙니다",
      narration: "자리가 정해지면 창마다 시작 주소 하나를 설정 공간의 해당 칸에 적어 넣고, 그 뒤로 그 범위로 가는 읽기와 쓰기가 이 장치로 배달됩니다.",
      mentions: ["시작 주소", "설정 공간"],
    },
    {
      label: "배달",
      title: "스위치는 주소 범위만 보고 길을 고릅니다",
      subtitle: "창 안의 주소만 NIC로 내려갑니다",
      diagram: {
        nodes: [CFG("시작 주소를 받음", "muted"), W32, W64, ASK, SPACE, START, SW, NIC],
        edges: [{ from: "sw", to: "nic" }],
        pulses: [{ from: "sw", to: "nic", kind: "payload" }],
        highlight: ["sw", "nic"],
      },
      takeaway: "**주소가 든 범위**로 길이 정해집니다",
      narration: "스위치는 패킷의 주소가 자기 아래 어느 포트 밑 창에 들어가는지만 보고 길을 고르므로, NIC의 창 안을 가리키는 패킷만 NIC로 내려갑니다.",
      mentions: ["스위치", "NIC"],
    },
  ],
};
