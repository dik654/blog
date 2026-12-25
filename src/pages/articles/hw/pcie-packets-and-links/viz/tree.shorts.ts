import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: tree(나무 모양) → routing(주소로 길 찾기). 일대일 링크를 선으로, 스위치는 그 링크들을 모읍니다.
 * 규격 원문을 열지 못해 "스위치가 아래쪽 포트의 주소 범위를 보고 꺾는다"는 동작은 일반적으로 알려진 설명으로 쓴다(본문 확인하지 못한 것 상자 참조).
 */

const ROOT = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "root", label: "루트", role, x: C[0], y: R[0], tone });
const SW = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "sw", label: "스위치", role, x: C[0], y: R[1], tone });
const GPU: ShortNode = { id: "gpu", label: "GPU", role: "BAR 주소 범위", x: C[0], y: R[2], tone: "store" };
const NIC: ShortNode = { id: "nic", label: "NIC", role: "다른 갈래의 장치", x: C[1], y: R[2], tone: "base" };

export const PCIE_TREE_ROUTE_SHORT: ShortExplainerSpec = {
  id: "pcie-tree-route",
  tag: "PCIe 나무 모양",
  question: "GPU와 NIC가 같은 스위치 아래에 있으면 패킷은 어디까지 올라갈까?",
  scenes: [
    {
      label: "루트",
      title: "나무의 뿌리는 CPU 안의 루트입니다",
      subtitle: "루트 컴플렉스라고 부릅니다",
      diagram: { nodes: [ROOT("CPU 안")], marks: [{ x: 144, y: 74, text: "모든 장치는 여기서 뻗어 내려갑니다", tone: "muted", anchor: "middle" }], highlight: ["root"] },
      takeaway: "장치들은 **루트**에서 뻗어 내려갑니다",
      narration: "PCIe는 선 다발이 아니라 나무입니다. 뿌리가 CPU 안에 있는 루트 컴플렉스이고 장치들은 거기서 뻗어 내려갑니다.",
      mentions: ["루트"],
    },
    {
      label: "스위치",
      title: "스위치가 아래 장치들을 한 링크로 모읍니다",
      subtitle: "위쪽 포트 하나, 아래쪽 포트 여럿",
      diagram: { nodes: [ROOT("CPU 안"), SW("위 하나, 아래 여럿")], edges: [{ from: "root", to: "sw", dir: "both", label: "링크" }], highlight: ["sw"] },
      takeaway: "**스위치**는 링크 여러 개를 한 링크 위로 모읍니다",
      narration: "장치 둘 사이는 언제나 일대일 링크이고, 여러 장치를 이으려면 스위치를 둡니다. 스위치는 위쪽 포트 하나로 루트와 이어지고 아래쪽 포트로 장치들과 이어집니다.",
      mentions: ["스위치", "링크"],
    },
    {
      label: "GPU",
      title: "GPU가 스위치 아래에 붙습니다",
      subtitle: "GPU의 BAR는 주소 범위를 차지합니다",
      diagram: { nodes: [ROOT("CPU 안"), SW("위 하나, 아래 여럿"), GPU], edges: [{ from: "root", to: "sw", dir: "both" }, { from: "sw", to: "gpu", dir: "both" }], highlight: ["gpu"] },
      takeaway: "**GPU**는 자기 메모리 창의 주소 범위를 갖습니다",
      narration: "GPU가 스위치 아래에 붙으면 GPU의 메모리 창이 주소 공간의 한 범위를 차지합니다. 스위치는 이 범위가 자기 아래 어느 포트에 있는지 알고 있어야 패킷을 보낼 수 있습니다.",
      mentions: ["GPU", "스위치"],
    },
    {
      label: "NIC",
      title: "NIC가 같은 스위치의 다른 포트에 붙습니다",
      subtitle: "둘은 스위치를 공유합니다",
      diagram: { nodes: [ROOT("CPU 안"), SW("위 하나, 아래 여럿"), GPU, NIC], edges: [{ from: "root", to: "sw", dir: "both" }, { from: "sw", to: "gpu", dir: "both" }, { from: "sw", to: "nic", dir: "both" }], highlight: ["nic"] },
      takeaway: "**NIC**는 같은 스위치의 다른 포트에 붙습니다",
      narration: "NIC도 같은 스위치의 다른 아래쪽 포트에 붙습니다. 이제 GPU와 NIC 사이 길은 스위치 하나만 지나면 됩니다.",
      mentions: ["NIC"],
    },
    {
      label: "CPU발",
      title: "CPU가 GPU에 쓰는 패킷은 루트에서 내려옵니다",
      subtitle: "루트, 스위치, GPU 순서",
      diagram: {
        nodes: [ROOT("패킷을 냄", "accent"), SW("전달"), GPU, NIC],
        edges: [{ from: "root", to: "sw", dir: "both" }, { from: "sw", to: "gpu", dir: "both" }, { from: "sw", to: "nic", dir: "both", dashed: true }],
        pulses: [{ from: "root", to: "sw", kind: "payload" }, { from: "sw", to: "gpu", kind: "payload", delay: 0.8 }],
        highlight: ["root"],
      },
      takeaway: "CPU발 패킷은 **루트**에서 위에서 아래로 갑니다",
      narration: "CPU가 GPU의 메모리 창에 쓰면 패킷은 루트에서 출발해 스위치를 지나 GPU까지 내려갑니다.",
      mentions: ["루트", "GPU"],
    },
    {
      label: "꺾임",
      title: "NIC가 GPU에 쓰는 패킷은 스위치에서 꺾입니다",
      subtitle: "주소가 아래쪽 포트 범위에 들기 때문입니다",
      diagram: {
        nodes: [ROOT("안 거침", "muted"), SW("주소 보고 꺾음", "accent"), GPU, NIC],
        edges: [{ from: "root", to: "sw", dir: "both", dashed: true }, { from: "nic", to: "sw", dir: "none" }, { from: "sw", to: "gpu", dir: "both" }],
        pulses: [{ from: "nic", to: "sw", kind: "payload" }, { from: "sw", to: "gpu", kind: "payload", delay: 0.8 }],
        highlight: ["sw"],
      },
      takeaway: "**스위치**가 주소를 보고 꺾어 루트에는 닿지 않습니다",
      narration: "NIC가 GPU 메모리 창의 주소로 쓰면, 스위치가 그 주소를 아래쪽 포트 범위에서 찾아 바로 GPU 쪽으로 꺾습니다. 루트는 이 패킷을 보지 않습니다.",
      mentions: ["스위치", "루트"],
    },
  ],
};
