import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortEdge } from "@/components/viz/short-explainer-types";
import { SHORT_COL3 as X, SHORT_COL3_W as W, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: placement(GPU와 NIC가 같은 스위치 아래 있나).
 * 등급 이름과 뜻은 nvidia-smi 문서의 topo -m 범례를 따른다: PIX 스위치 하나, PXB 스위치 여러 개(호스트 브리지는 안 지남),
 * PHB 호스트 브리지(보통 CPU)를 지남, SYS NUMA 노드 사이 연결까지 지남. 한 줄이 GPU에서 NIC까지의 길 하나다.
 * NCCL_NET_GDR_LEVEL의 기본 한계를 PXB로 둔 것은 공개 소스(master, 2026-12-25 확인)이며 판마다 다를 수 있다.
 */

const row = (n: number, mid: string, grade: string, tone: ShortNode["tone"]): { nodes: ShortNode[]; edges: ShortEdge[] } => ({
  nodes: [
    { id: `gpu${n}`, label: "GPU", x: X[0], y: R[n], w: W, tone: "base" },
    { id: `mid${n}`, label: mid, role: grade, x: X[1], y: R[n], w: W, tone },
    { id: `nic${n}`, label: "NIC", x: X[2], y: R[n], w: W, tone: "base" },
  ],
  edges: [
    { from: `gpu${n}`, to: `mid${n}`, dir: "none" },
    { from: `mid${n}`, to: `nic${n}`, dir: "none" },
  ],
});

const ROWS = [row(0, "스위치", "PIX", "store"), row(1, "스위치 둘", "PXB", "store"), row(2, "루트", "PHB", "warn"), row(3, "소켓 사이", "SYS", "warn")];

/** 네 길이 처음부터 모두 있고, 장면마다 하나가 주인공이 된다. active 이전은 store, 이후는 muted. limit이면 PXB 밖을 muted로 둔다. */
const diagram = (active: number, limit = false): ShortDiagram => ({
  nodes: ROWS.flatMap((r, i) =>
    r.nodes.map((n) =>
      n.id.startsWith("mid")
        ? { ...n, tone: (limit ? (i <= 1 ? "store" : "muted") : i === active ? "accent" : i < active ? "store" : "muted") as ShortNode["tone"] }
        : n,
    ),
  ),
  edges: ROWS.flatMap((r) => r.edges),
  highlight: [`mid${active}`],
});

export const TOPO_GRADES_SHORT: ShortExplainerSpec = {
  id: "device-io-topo-grades",
  tag: "장치 I/O 경로 진단",
  question: "topo -m의 PIX, PXB, PHB, SYS는 GPU에서 NIC까지 어디를 지난다는 뜻일까?",
  scenes: [
    {
      label: "PIX",
      title: "스위치 하나만 지나면 PIX",
      subtitle: "가장 가까운 짝입니다",
      diagram: diagram(0),
      takeaway: "**스위치** 하나만 지나면 PIX입니다",
      narration: "GPU와 NIC가 같은 PCIe 스위치 아래 있으면 데이터는 스위치에서 바로 꺾이고 CPU까지 올라가지 않습니다. 이 거리가 PIX입니다.",
      mentions: ["스위치", "GPU", "NIC"],
    },
    {
      label: "PXB",
      title: "스위치를 여러 개 지나면 PXB",
      subtitle: "호스트 브리지는 아직 안 지납니다",
      diagram: diagram(1),
      takeaway: "**스위치 둘** 이상을 지나면 PXB입니다",
      narration: "스위치를 여러 개 건너도 호스트 브리지를 지나지 않으면 PXB입니다. 길이 조금 길어질 뿐 CPU는 거치지 않습니다.",
      mentions: ["스위치 둘"],
    },
    {
      label: "PHB",
      title: "루트(CPU)를 지나면 PHB",
      subtitle: "트래픽이 CPU 쪽 끝까지 올라갑니다",
      diagram: diagram(2),
      takeaway: "**루트**를 지나면 PHB입니다",
      narration: "호스트 브리지(보통 CPU)를 지나야 닿으면 PHB입니다. 같은 소켓 안이지만 데이터가 루트까지 올라갔다 내려옵니다.",
      mentions: ["루트"],
    },
    {
      label: "SYS",
      title: "다른 소켓까지 가면 SYS",
      subtitle: "소켓 사이 연결(QPI·UPI 같은 것)을 지납니다",
      diagram: diagram(3),
      takeaway: "**소켓 사이** 연결까지 지나면 SYS입니다",
      narration: "NUMA 노드가 다른 쪽에 NIC가 꽂혀 있으면 소켓 사이 연결까지 지나 SYS가 됩니다. 짝이어야 할 GPU와 NIC가 SYS로 나오면 배선을 의심합니다.",
      mentions: ["소켓 사이"],
    },
    {
      label: "한계",
      title: "NCCL의 직접 길 한계는 거리로 정해집니다",
      subtitle: "기본 한계가 PXB인 판이 있습니다",
      diagram: diagram(1, true),
      takeaway: "**PXB**보다 멀면 직접 길을 쓰지 않습니다",
      narration: "공개 소스에서 NIC와 GPU 사이 직접 길의 기본 거리 한계가 PXB이니, PHB나 SYS인 쌍은 직접 길에서 빠집니다. 판마다 다를 수 있어 로그로 확인합니다.",
      mentions: ["PXB"],
    },
  ],
};
