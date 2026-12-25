import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "../../dc-network-equipment-field-guide/viz/grow.ts";

/**
 * 본문 대응: link-budget(그림 B, 허용 손실에서 연결점 수 세기).
 * 공유 숫자: DR4 송신 최소 -2.9dBm, 수신 최소 -5.9dBm, 허용 손실 3dB. (가정) 광섬유 300m x 0.4dB/km = 0.12dB, 연결점 4쌍 x 0.5dB = 2.0dB, 남는 값 0.88dB.
 */
const NODES: readonly ShortNode[] = [
  { id: "tx", label: "송신 최소", role: "-2.9 dBm", x: C[0], y: R[0] },
  { id: "rx", label: "수신 최소", role: "-5.9 dBm", x: C[1], y: R[0] },
  { id: "budget", label: "허용 손실", role: "3 dB", x: C[0], y: R[1], tone: "accent" },
  { id: "fiber", label: "광섬유 300m", role: "0.12 dB", x: C[1], y: R[1] },
  { id: "conn", label: "연결점 4쌍", role: "2.0 dB", x: C[0], y: R[2], tone: "warn" },
  { id: "margin", label: "남는 값", role: "0.88 dB", x: C[1], y: R[2], tone: "store" },
];
const EDGES: readonly ShortEdge[] = [
  { from: "tx", to: "rx", label: "빛" },
  { from: "tx", to: "budget", dir: "none", dashed: true },
  { from: "budget", to: "fiber" },
  { from: "fiber", to: "conn", dir: "none" },
  { from: "conn", to: "margin" },
];

export const BUDGET_SHORT: ShortExplainerSpec = {
  id: "oc-budget",
  tag: "광 링크 · 손실 예산",
  question: "허용 손실 3dB 안에 연결점이 몇 쌍까지 들어갈까?",
  scenes: [
    {
      label: "송수신",
      title: "보내는 가장 약한 빛과 읽는 가장 약한 빛입니다",
      subtitle: "DR4 한 레인, 공급자 데이터시트의 값",
      diagram: grow(NODES, EDGES, 2, { pulses: [{ from: "tx", to: "rx", kind: "payload" }], marks: [{ x: 144, y: 100, text: "-2.9에서 -5.9까지의 간격", anchor: "middle", tone: "muted" }, { x: 144, y: 190, text: "dBm은 빛 세기의 단위", anchor: "middle", tone: "muted" }] }),
      takeaway: "송신 최소 **-2.9 dBm**, 수신 최소 **-5.9 dBm**입니다",
      narration: "예산 계산은 송신 쪽이 낼 수 있는 가장 약한 빛, DR4 한 레인에서는 마이너스 2.9 dBm에서 시작하고, 받는 쪽은 마이너스 5.9 dBm보다 강해야 오류 없이 읽습니다.",
      mentions: ["송신 최소", "-2.9 dBm", "수신 최소", "-5.9 dBm"],
    },
    {
      label: "예산",
      title: "두 값의 차이가 허용 손실 3dB입니다",
      subtitle: "-2.9에서 -5.9를 빼면 3.0입니다",
      diagram: grow(NODES, EDGES, 3, { highlight: ["budget"] }),
      takeaway: "**허용 손실**은 3 dB, 공급자 표와 같습니다",
      narration: "송신 최소에서 수신 최소를 빼면 3dB이고 이 값이 공급자 표의 최대 허용 손실과 같으니, 이 3dB를 광섬유와 연결점이 나눠 씁니다.",
      mentions: ["허용 손실", "3 dB"],
    },
    {
      label: "광섬유",
      title: "광섬유는 거리에 비례해 먹습니다",
      subtitle: "(가정) 단일 모드 1km에 0.4dB",
      diagram: grow(NODES, EDGES, 4, { highlight: ["fiber"] }),
      takeaway: "광섬유 **300m**는 0.12 dB밖에 안 먹습니다",
      narration: "단일 모드 광섬유를 1km에 0.4dB로 가정하면 300m는 0.12dB라서 예산 3dB 가운데 거의 아무것도 쓰지 않습니다.",
      mentions: ["광섬유 300m", "0.12 dB"],
    },
    {
      label: "연결점",
      title: "예산은 연결점에서 다 닳습니다",
      subtitle: "(가정) 맞물린 한 쌍에 0.5dB",
      diagram: grow(NODES, EDGES, 5, { highlight: ["conn"] }),
      takeaway: "**연결점 4쌍**이 2.0 dB를 씁니다",
      narration: "패치 패널을 두 번 거치면 커넥터가 맞물린 곳이 네 쌍이고 한 쌍에 0.5dB로 가정하면 2.0dB가 연결점에서 사라집니다.",
      mentions: ["연결점 4쌍", "2.0 dB"],
    },
    {
      label: "남는 값",
      title: "3에서 2.12를 빼면 0.88dB가 남습니다",
      subtitle: "남는 값이 있어야 먼지와 노후를 견딥니다",
      diagram: grow(NODES, EDGES, 6, { highlight: ["margin"] }),
      takeaway: "**남는 값**이 0.88 dB뿐입니다",
      narration: "광섬유 0.12dB와 연결점 2.0dB를 합한 2.12dB를 3dB에서 빼면 0.88dB가 남는데, 거리는 한참 남아도 연결점이 예산을 먼저 쓰는 셈입니다.",
      mentions: ["남는 값", "0.88 dB"],
    },
  ],
};
