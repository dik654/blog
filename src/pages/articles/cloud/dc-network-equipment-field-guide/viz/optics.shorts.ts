import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/**
 * 본문 대응: optics(그림 F, 틀과 거리).
 * 공유 숫자: 수동 구리 3m 안팎, SR 100m, DR 500m, FR 2km, LR 10km. 병렬형(SR4·DR4)은 MPO, 파장 다중형(FR4·LR4)은 LC 2심.
 */
const NODES: readonly ShortNode[] = [
  { id: "dac", label: "구리 DAC", role: "3m 안팎", x: C[0], y: R[0] },
  { id: "cage", label: "포트 틀", role: "SFP28~OSFP", x: C[1], y: R[0], tone: "muted" },
  { id: "sr", label: "SR 다중 모드", role: "100m", x: C[0], y: R[1] },
  { id: "mpo", label: "MPO 커넥터", role: "병렬 여러 가닥", x: C[1], y: R[1], tone: "store" },
  { id: "dr", label: "DR 단일 모드", role: "500m", x: C[0], y: R[2] },
  { id: "lr", label: "FR · LR", role: "2km · 10km", x: C[0], y: R[3] },
  { id: "lc", label: "LC 2심", role: "파장을 섞음", x: C[1], y: R[3], tone: "store" },
];
const EDGES: readonly ShortEdge[] = [
  { from: "dac", to: "sr", label: "더 멀리" },
  { from: "sr", to: "dr" },
  { from: "dr", to: "lr" },
  { from: "cage", to: "dac", dir: "none" },
  { from: "sr", to: "mpo", dir: "none" },
  { from: "lr", to: "lc", dir: "none" },
];

export const OPTICS_SHORT: ShortExplainerSpec = {
  id: "dcnet-form-and-reach",
  tag: "광·구리 · 틀과 거리",
  question: "포트 틀은 같은데 꽂는 것에 따라 닿는 거리는 어떻게 갈릴까?",
  scenes: [
    {
      label: "틀",
      title: "포트는 틀만 정합니다",
      subtitle: "거리와 매체는 꽂는 것이 정합니다",
      diagram: grow(NODES, EDGES, 2, { highlight: ["dac"], marks: [{ x: 144, y: 112, text: "거리가 늘수록 위로 → 아래로", anchor: "middle" }, { x: 144, y: 160, text: "모듈 값도 같이 오릅니다", anchor: "middle", tone: "muted" }] }),
      takeaway: "**포트 틀**은 모양만 정하고 거리는 꽂는 것이 정합니다",
      narration: "SFP28부터 OSFP까지 포트 틀은 모양만 정할 뿐이고, 가장 가까운 거리는 구리 DAC가 3m 안팎까지 맡습니다.",
      mentions: ["포트 틀", "구리 DAC", "3m"],
    },
    {
      label: "SR",
      title: "다중 모드 SR은 100m까지 갑니다",
      subtitle: "병렬 가닥은 MPO로 잇습니다",
      diagram: grow(NODES, EDGES, 4, { highlight: ["sr", "mpo"], pulses: [{ from: "dac", to: "sr", kind: "payload" }] }),
      takeaway: "**SR**은 100m까지, 병렬 가닥은 MPO로 잇습니다",
      narration: "SR 다중 모드 모듈은 100m까지 닿는데, 여러 가닥을 한 번에 꽂아야 해서 MPO 커넥터를 씁니다.",
      mentions: ["SR 다중 모드", "100m", "MPO 커넥터"],
    },
    {
      label: "DR",
      title: "단일 모드 DR은 500m까지 갑니다",
      subtitle: "400G 이상은 MPO-12 APC",
      diagram: grow(NODES, EDGES, 5, { highlight: ["dr"], pulses: [{ from: "sr", to: "dr", kind: "payload" }] }),
      takeaway: "**DR**은 단일 모드로 500m, 같은 MPO 계열입니다",
      narration: "DR 단일 모드 모듈은 500m까지 가며 같은 MPO 커넥터를 쓰지만, 100G SR4의 MPO와는 단면 연마가 달라 섞어 꽂으면 안 됩니다.",
      mentions: ["DR 단일 모드", "500m", "MPO 커넥터"],
    },
    {
      label: "FR·LR",
      title: "FR은 2km, LR은 10km까지 갑니다",
      subtitle: "파장을 섞어 두 가닥으로 보냅니다",
      diagram: grow(NODES, EDGES, 7, { highlight: ["lr", "lc"], pulses: [{ from: "dr", to: "lr", kind: "payload" }] }),
      takeaway: "**FR · LR**은 2km와 10km, 커넥터는 LC 2심입니다",
      narration: "FR은 2km, LR은 10km까지 닿고 파장을 섞어 LC 2심 한 쌍으로 보내는 대신, 거리가 멀수록 모듈 값이 올라갑니다.",
      mentions: ["FR · LR", "2km", "10km", "LC 2심"],
    },
    {
      label: "갈림",
      title: "커넥터가 병렬형과 파장 다중형을 가릅니다",
      subtitle: "주문 번호의 글자에서 읽습니다",
      diagram: grow(NODES, EDGES, 7, { highlight: ["mpo", "lc"] }),
      takeaway: "거리 글자 **SR·DR·FR·LR**이 커넥터까지 정합니다",
      narration: "SR과 DR은 MPO 커넥터를 쓰는 병렬형, FR과 LR은 LC 2심을 쓰는 파장 다중형이어서 모듈 이름의 거리 글자만 봐도 커넥터가 정해집니다.",
      mentions: ["SR", "FR", "MPO 커넥터", "LC 2심"],
    },
  ],
};
