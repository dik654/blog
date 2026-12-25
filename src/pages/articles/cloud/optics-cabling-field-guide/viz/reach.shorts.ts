import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "../../dc-network-equipment-field-guide/viz/grow.ts";

/**
 * 본문 대응: reach-code와 connectors(그림 A, 모듈 이름에서 거리·커넥터·허용 손실 읽기).
 * 공유 숫자(Cisco 400G 광 모듈 데이터시트): DR4 500m·MPO-12 APC·허용 손실 3dB, FR4 2km·LC, LR4 10km·LC. 병렬형은 12가닥 중 8가닥(4쌍).
 */
const NODES: readonly ShortNode[] = [
  { id: "name", label: "DR4", role: "거리 글자 + 레인", x: C[0], y: R[0], tone: "accent" },
  { id: "reach", label: "500m", role: "단일 모드", x: C[1], y: R[0] },
  { id: "mpo", label: "MPO-12 APC", role: "12가닥 중 8가닥", x: C[0], y: R[1], tone: "store" },
  { id: "lc", label: "FR4 · LR4", role: "LC 2심 한 쌍", x: C[1], y: R[1], tone: "store" },
  { id: "loss", label: "허용 손실", role: "DR4는 3dB", x: C[0], y: R[2] },
  { id: "apc", label: "APC만 꽂기", role: "UPC와 안 섞음", x: C[1], y: R[2], tone: "warn" },
];
const EDGES: readonly ShortEdge[] = [
  { from: "name", to: "reach" },
  { from: "name", to: "mpo" },
  { from: "mpo", to: "lc", dir: "none", dashed: true },
  { from: "mpo", to: "loss" },
  { from: "loss", to: "apc", dir: "none", dashed: true },
];

export const REACH_SHORT: ShortExplainerSpec = {
  id: "oc-reach",
  tag: "광 모듈 · 이름 읽기",
  question: "QDD-400G-DR4-S 한 줄에서 거리와 커넥터는 어디까지 읽힐까?",
  scenes: [
    {
      label: "이름",
      title: "DR4의 D가 거리, 4가 레인 수입니다",
      subtitle: "공급자 데이터시트의 표와 맞춰 읽습니다",
      diagram: grow(NODES, EDGES, 2, { pulses: [{ from: "name", to: "reach", kind: "payload" }], marks: [{ x: 144, y: 100, text: "D는 500m, 4는 레인 수", anchor: "middle", tone: "muted" }, { x: 144, y: 190, text: "거리 글자가 매체도 정함", anchor: "middle", tone: "muted" }] }),
      takeaway: "**DR4**는 단일 모드로 500m까지 갑니다",
      narration: "모듈 이름 가운데 DR4는 거리 글자 D와 레인 수 4를 한꺼번에 적은 것이고, 단일 모드 광섬유로 500m까지 갑니다.",
      mentions: ["DR4", "500m", "단일 모드"],
    },
    {
      label: "MPO",
      title: "병렬형은 MPO 커넥터에 여러 가닥을 꽂습니다",
      subtitle: "12가닥 중 8가닥(4쌍)만 씁니다",
      diagram: grow(NODES, EDGES, 3, { highlight: ["mpo"] }),
      takeaway: "**MPO-12 APC**에 4쌍, 8가닥이 오갑니다",
      narration: "DR4는 레인마다 가닥을 따로 쓰는 병렬형이라 MPO-12 커넥터를 쓰고, 12가닥 중 8가닥, 곧 송신 넷과 수신 넷이 실제로 쓰입니다.",
      mentions: ["MPO-12 APC", "12가닥 중 8가닥"],
    },
    {
      label: "LC",
      title: "FR4와 LR4는 LC 2심 한 쌍이면 됩니다",
      subtitle: "파장을 섞어 한 가닥에 싣습니다",
      diagram: grow(NODES, EDGES, 4, { highlight: ["lc"] }),
      takeaway: "**FR4**는 2km, **LR4**는 10km이고 LC 2심입니다",
      narration: "FR4 · LR4는 파장 넷을 한 가닥에 섞어 보내므로 LC 2심 한 쌍이면 되고, 닿는 거리는 각각 2km와 10km입니다.",
      mentions: ["FR4 · LR4", "LC 2심 한 쌍"],
    },
    {
      label: "손실",
      title: "허용 손실이 이 선이 쓸 수 있는 몫입니다",
      subtitle: "거리 숫자와 따로 적혀 있습니다",
      diagram: grow(NODES, EDGES, 5, { highlight: ["loss"], pulses: [{ from: "mpo", to: "loss", kind: "request" }] }),
      takeaway: "DR4의 **허용 손실**은 3dB입니다",
      narration: "500m라는 거리와 별개로 광섬유와 커넥터가 먹을 수 있는 손실은 DR4는 3dB이니, 중간에 거치는 연결점이 많으면 거리가 남아도 모자랍니다.",
      mentions: ["허용 손실", "DR4는 3dB"],
    },
    {
      label: "연마",
      title: "APC 모듈에는 APC 케이블을 꽂습니다",
      subtitle: "공급자 표가 요구하는 조건입니다",
      diagram: grow(NODES, EDGES, 6, { highlight: ["apc"] }),
      takeaway: "**APC만 꽂기**: UPC 케이블과 섞지 않습니다",
      narration: "DR4처럼 단면을 비스듬히 깎은 APC 커넥터를 요구하는 모듈에는 APC 패치 코드만 쓰고 UPC와 안 섞음이 원칙입니다. 연마 방식이 다른 케이블을 섞어 꽂지 않습니다.",
      mentions: ["APC만 꽂기", "UPC와 안 섞음"],
    },
  ],
};
