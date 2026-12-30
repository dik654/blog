import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: worked-example. 숫자는 모두 설명용 가정(4KiB, 100Gb/s, 경로 MTU 1KiB, 64건 묶음, 등록 200µs)과 그 계산이다.
 */
export const RDMA_WRITE_COUNT_SHORT: ShortExplainerSpec = {
  id: "rdma-write-count",
  tag: "숫자로 세기",
  question: "한 번 쓰기에 몇 번?",
  scenes: [
    {
      label: "거래 4번",
      title: "4KiB 한 번에 PCIe 거래는 네 번",
      subtitle: "시스템 콜과 복사는 없다",
      diagram: {
        nodes: [
          { id: "cpu", label: "내 코어", role: "MMIO 1번", x: C[0], y: R[0], tone: "accent" },
          { id: "ram", label: "내 RAM", role: "칸·버퍼·완료", x: C[1], y: R[0], tone: "store" },
          { id: "nic", label: "내 NIC", role: "DMA 3번", x: C[0], y: R[1] },
        ],
        edges: [{ from: "cpu", to: "nic" }, { from: "nic", to: "ram" }],
        pulses: [{ from: "cpu", to: "nic", kind: "request" }],
        marks: [{ x: 144, y: 172, text: "합쳐서 PCIe 거래 4번", anchor: "middle" }],
        highlight: ["nic"],
      },
      takeaway: "초인종 1번에 DMA 3번, **거래 4번**",
      narration: "내 코어가 MMIO 쓰기를 1번 하면 내 NIC가 내 RAM에서 칸과 버퍼를 DMA로 읽고 완료 칸을 DMA로 쓴다. 거래 4번이다.",
      mentions: ["내 코어", "내 NIC", "내 RAM", "거래 4번"],
    },
    {
      label: "패킷 4개",
      title: "4KiB는 1KiB 패킷 네 개가 된다",
      subtitle: "경로 MTU 1KiB 가정",
      diagram: {
        nodes: [
          { id: "cpu", label: "내 코어", role: "기다리지 않음", x: C[0], y: R[0] },
          { id: "ram", label: "내 RAM", role: "칸·버퍼·완료", x: C[1], y: R[0], tone: "store" },
          { id: "nic", label: "내 NIC", role: "조각 냄", x: C[0], y: R[1] },
          { id: "peer", label: "상대 NIC", role: "패킷 4개", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "nic", to: "peer" }],
        pulses: [{ from: "nic", to: "peer", kind: "payload" }],
        marks: [{ x: 144, y: 250, text: "4,096 ÷ 12,500B/µs ≈ 0.33µs", anchor: "middle" }],
        highlight: ["peer"],
      },
      takeaway: "선 위의 시간은 약 **0.33µs**",
      narration: "내 NIC가 4,096B를 1,024B씩 나눠 상대 NIC에 패킷 4개로 보낸다. 100Gb/s면 선 위에 약 0.33µs 있다. 헤더와 확인은 세지 않은 값이다.",
      mentions: ["내 NIC", "상대 NIC", "패킷 4개", "0.33µs"],
    },
    {
      label: "묶음",
      title: "64건씩 묶으면 초인종은 16번",
      subtitle: "mlx5는 호출마다 1번",
      diagram: {
        nodes: [
          { id: "cpu", label: "내 코어", role: "초인종 16번", x: C[0], y: R[0], tone: "accent" },
          { id: "call", label: "호출 묶음", role: "64건씩", x: C[1], y: R[1] },
          { id: "nic", label: "내 NIC", role: "칸을 읽음", x: C[0], y: R[1] },
        ],
        edges: [{ from: "cpu", to: "call" }, { from: "call", to: "nic" }],
        pulses: [{ from: "cpu", to: "call", kind: "payload" }],
        marks: [{ x: 144, y: 250, text: "⌈1,000 ÷ 64⌉ = 16", anchor: "middle" }],
        highlight: ["call"],
      },
      takeaway: "1,000번이던 초인종이 **16번**이 된다",
      narration: "1,000건을 한 건씩 넘기면 초인종이 1,000번이다. 64건씩 묶으면 15번에 960건, 1번에 40건이 가서 내 NIC에 닿는 초인종은 16번이다.",
      mentions: ["초인종", "64건", "내 NIC", "16번"],
    },
    {
      label: "등록",
      title: "등록을 요청마다 하면 약 610배",
      subtitle: "200µs는 가정",
      diagram: {
        nodes: [
          { id: "cpu", label: "내 코어", role: "요청마다 등록", x: C[0], y: R[0], tone: "warn" },
          { id: "nic", label: "내 NIC", role: "보낼 것 대기", x: C[0], y: R[1] },
          { id: "reg", label: "등록", role: "200µs", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "cpu", to: "reg" }],
        pulses: [{ from: "cpu", to: "reg", kind: "request" }],
        marks: [{ x: 144, y: 236, text: "(200 + 0.33) ÷ 0.33 ≈ 610배", anchor: "middle" }, { x: 144, y: 258, text: "100만 건에 나눠 0.0002µs씩", anchor: "middle" }],
        highlight: ["reg"],
      },
      takeaway: "**등록** 비용을 100만 건에 나누면 건당 0.0002µs다",
      narration: "등록 200µs를 요청마다 치르면 0.33µs짜리 요청이 약 610배 걸린다. 한 번만 등록해 100만 건에 나누면 요청당 0.0002µs다.",
      mentions: ["등록", "200µs", "610배", "0.0002µs"],
    },
  ],
};
