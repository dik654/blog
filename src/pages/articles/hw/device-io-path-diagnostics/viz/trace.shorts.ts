import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: trace. 본문의 설명용 가정: 기대 50 GB/s, 측정 27.5 GB/s. x16·x8 천장은 5세대 값. */

export const TRACE_55_SHORT: ShortExplainerSpec = {
  id: "devio-trace",
  tag: "장치 I/O 경로 진단",
  question: "55%는 왜 나왔을까?",
  scenes: [
    {
      label: "장면",
      title: "기대의 55%만 나온다",
      subtitle: "설명용 가정이다",
      diagram: {
        nodes: [
          { id: "exp", label: "기대", role: "50 GB/s", x: C[0], y: R[0], tone: "base" },
          { id: "got", label: "측정", role: "27.5, 55%", x: C[1], y: R[0], tone: "warn" },
        ],
        edges: [{ from: "exp", to: "got", dir: "forward" }],
        pulses: [{ from: "exp", to: "got", kind: "request" }],
        marks: [{ x: 144, y: 256, text: "NIC 하나, 한 방향", tone: "muted", anchor: "middle" }],
        highlight: ["got"],
      },
      takeaway: "**측정**이 기대의 55%다",
      narration: "NIC 하나의 한 방향 기대를 50 GB/s로 잡았는데 측정은 27.5 GB/s, 곧 55%다. 설명용 가정이다.",
      mentions: ["기대", "측정", "55%"],
    },
    {
      label: "x16",
      title: "x16이면 링크 폭만으로는 설명되지 않는다",
      subtitle: "천장 63.0이 50보다 크다",
      diagram: {
        nodes: [
          { id: "exp", label: "기대", role: "50 GB/s", x: C[0], y: R[0], tone: "base" },
          { id: "got", label: "측정", role: "27.5, 55%", x: C[1], y: R[0], tone: "warn" },
          { id: "x16", label: "x16이면", role: "천장 63.0", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "exp", to: "x16", dir: "forward" }],
        pulses: [{ from: "exp", to: "x16", kind: "request" }],
        highlight: ["x16"],
      },
      takeaway: "**x16**이면 다른 구간에서 찾는다",
      narration: "x16이면 천장이 63.0 GB/s라 기대 50 GB/s보다 크다. 링크 폭은 이 부진을 설명하지 못한다.",
      mentions: ["x16이면", "63.0", "50"],
    },
    {
      label: "x8",
      title: "x8이면 측정값이 천장 안에 든다",
      subtitle: "27.5는 천장의 87% 정도",
      diagram: {
        nodes: [
          { id: "exp", label: "기대", role: "50 GB/s", x: C[0], y: R[0], tone: "base" },
          { id: "got", label: "측정", role: "27.5, 55%", x: C[1], y: R[0], tone: "warn" },
          { id: "x16", label: "x16이면", role: "천장 63.0", x: C[0], y: R[1], tone: "base" },
          { id: "x8", label: "x8이면", role: "천장 31.5", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "got", to: "x8", dir: "forward" }],
        pulses: [{ from: "got", to: "x8", kind: "request" }],
        highlight: ["x8"],
      },
      takeaway: "**x8**이면 기대값 50 GB/s에 닿을 수 없다",
      narration: "5세대 링크가 x8이면 한 방향 상한은 31.5 GB/s다. 측정값 27.5 GB/s가 그 상한의 87% 정도에 그친 이유는 따로 확인해야 한다.",
      mentions: ["x8이면", "31.5", "27.5"],
    },
    {
      label: "올라감",
      title: "x16이 정상이면 위로 올라간다",
      subtitle: "배치, 그다음 문지기",
      diagram: {
        nodes: [
          { id: "exp", label: "기대", role: "50 GB/s", x: C[0], y: R[0], tone: "base" },
          { id: "got", label: "측정", role: "27.5, 55%", x: C[1], y: R[0], tone: "warn" },
          { id: "x16", label: "x16이면", role: "천장 63.0", x: C[0], y: R[1], tone: "base" },
          { id: "x8", label: "x8이면", role: "천장 31.5", x: C[1], y: R[1], tone: "warn" },
          { id: "pos", label: "배치", role: "topo -m", x: C[0], y: R[2], tone: "accent" },
          { id: "gate", label: "문지기", role: "IOMMU·ACS", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "x16", to: "pos", dir: "forward" }, { from: "pos", to: "gate", dir: "forward" }],
        pulses: [{ from: "pos", to: "gate", kind: "request" }],
        highlight: ["pos", "gate"],
      },
      takeaway: "**배치**와 문지기를 차례로 읽는다",
      narration: "x16이 정상이라면 topo -m으로 짝 NIC의 배치를 보고, 그다음 문지기의 IOMMU 줄과 ACSCtl을 읽는다.",
      mentions: ["x16", "배치", "문지기"],
    },
    {
      label: "마지막",
      title: "짝 시험 뒤에 로그와 변수",
      subtitle: "아래가 정상이라는 값이 손에 있어야 한다",
      diagram: {
        nodes: [
          { id: "exp", label: "기대", role: "50 GB/s", x: C[0], y: R[0], tone: "base" },
          { id: "got", label: "측정", role: "27.5, 55%", x: C[1], y: R[0], tone: "warn" },
          { id: "x16", label: "x16이면", role: "천장 63.0", x: C[0], y: R[1], tone: "base" },
          { id: "x8", label: "x8이면", role: "천장 31.5", x: C[1], y: R[1], tone: "warn" },
          { id: "pos", label: "배치", role: "topo -m", x: C[0], y: R[2], tone: "base" },
          { id: "gate", label: "문지기", role: "IOMMU·ACS", x: C[1], y: R[2], tone: "base" },
          { id: "bw", label: "짝 시험", role: "ib_write_bw", x: C[0], y: R[3], tone: "accent" },
          { id: "log", label: "로그 줄", role: "NCCL 전송", x: C[1], y: R[3], tone: "accent" },
        ],
        edges: [{ from: "gate", to: "log", dir: "forward" }, { from: "log", to: "bw", dir: "forward" }],
        pulses: [{ from: "log", to: "bw", kind: "request" }],
        highlight: ["bw", "log"],
      },
      takeaway: "**로그 줄**과 변수는 맨 마지막이다",
      narration: "그다음 짝 시험을 호스트와 GPU 메모리로 한 번씩 돌려 견주고, 마지막에 로그 줄과 변수를 본다.",
      mentions: ["짝 시험", "로그 줄"],
    },
  ],
};
