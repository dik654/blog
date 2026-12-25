import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/**
 * 본문 대응: overview(그림 A, 장비 일곱 칸) · slots(자리가 장비를 정한다).
 * 공유 숫자: 서버 한 대는 25G 2포트를 리프 A·B에 하나씩 꽂는다. 선마다 양끝에 모듈 하나씩.
 * 분홍 원은 BMC 접속 같은 제어 신호, 하늘색 네모는 서버가 주고받는 데이터다.
 */
const NODES: readonly ShortNode[] = [
  { id: "nic", label: "서버 NIC", role: "25G 2포트", x: C[0], y: R[3] },
  { id: "leaf", label: "리프 A·B", role: "48×25G+8×100G", x: C[0], y: R[2], tone: "accent" },
  { id: "spine", label: "스파인", role: "100G·400G", x: C[0], y: R[1] },
  { id: "edge", label: "경계 라우터", role: "인터넷 경로 110만", x: C[0], y: R[0] },
  { id: "fw", label: "방화벽·ADC", role: "정책·분산", x: C[1], y: R[0], tone: "store" },
  { id: "oob", label: "관리 스위치", role: "BMC·콘솔 1G", x: C[1], y: R[3], tone: "muted" },
  { id: "link", label: "광 · DAC", role: "선마다 양끝 하나씩", x: C[1], y: R[2], tone: "warn" },
];
const EDGES: readonly ShortEdge[] = [
  { from: "nic", to: "leaf", label: "25G" },
  { from: "leaf", to: "spine", label: "100G" },
  { from: "spine", to: "edge" },
  { from: "edge", to: "fw" },
  { from: "oob", to: "nic", dashed: true },
  { from: "leaf", to: "link", dir: "none" },
];

export const SLOTS_SHORT: ShortExplainerSpec = {
  id: "dcnet-seven-slots",
  tag: "네트워크 장비 · 일곱 칸",
  question: "랙 하나에서 인터넷까지, 어떤 장비가 어느 자리에 놓일까?",
  scenes: [
    {
      label: "랙 안",
      title: "서버는 리프 둘에 꽂힙니다",
      subtitle: "리프 A·B가 한 랙의 문입니다",
      diagram: grow(NODES, EDGES, 3, { pulses: [{ from: "nic", to: "leaf", kind: "payload" }], highlight: ["leaf"] }),
      takeaway: "서버 NIC는 **리프 A·B**에 하나씩 꽂힙니다",
      narration: "서버 NIC의 두 포트는 리프 A와 B에 하나씩 꽂히고, 리프에서 나온 100G 상향선이 스파인으로 올라갑니다.",
      mentions: ["서버 NIC", "리프 A·B", "스파인"],
    },
    {
      label: "경계",
      title: "위쪽 끝에 경계 장비가 있습니다",
      subtitle: "건물 밖으로 나가는 문입니다",
      diagram: grow(NODES, EDGES, 5, { pulses: [{ from: "spine", to: "edge", kind: "payload" }], highlight: ["edge", "fw"] }),
      takeaway: "스파인 위에 **경계 라우터**와 방화벽·ADC가 앉습니다",
      narration: "스파인에서 올라간 트래픽은 경계 라우터가 인터넷 경로를 보고 내보내며, 그 앞뒤에서 방화벽·ADC가 통과와 분산을 맡습니다.",
      mentions: ["스파인", "경계 라우터", "방화벽·ADC"],
    },
    {
      label: "관리",
      title: "운영 망이 죽어도 남는 길",
      subtitle: "BMC와 콘솔은 별도 스위치에 붙입니다",
      diagram: grow(NODES, EDGES, 6, { pulses: [{ from: "oob", to: "nic", kind: "request" }], highlight: ["oob"] }),
      takeaway: "**관리 스위치**는 데이터 망과 따로 둡니다",
      narration: "관리 스위치는 서버 BMC와 장비 콘솔이 붙는 1G 망이라서, 리프가 죽어도 이 길로 서버에 들어갈 수 있습니다.",
      mentions: ["관리 스위치", "BMC"],
    },
    {
      label: "선",
      title: "선마다 양끝에 하나씩 듭니다",
      subtitle: "모듈 값은 선 수에 비례합니다",
      diagram: grow(NODES, EDGES, 7, { highlight: ["link"] }),
      takeaway: "광 · DAC는 **선마다 양끝**에 하나씩 필요합니다",
      narration: "리프 A·B와 서버 NIC 사이 선 하나에는 양끝에 광 모듈이나 DAC 끝이 하나씩 붙으니, 장비 값과 별개로 선이 늘어난 만큼 비용이 따라 늘어납니다.",
      mentions: ["광 · DAC", "선마다 양끝", "리프 A·B"],
    },
    {
      label: "정리",
      title: "일곱 칸이 모두 놓였습니다",
      subtitle: "NIC · 리프 · 스파인 · 경계 · 방화벽·ADC · 관리 · 광",
      diagram: grow(NODES, EDGES, 7, { highlight: [] }),
      takeaway: "**자리**가 장비를 정합니다",
      narration: "서버 NIC에서 경계 라우터까지, 관리 스위치와 광을 합쳐 일곱 칸이 한 그림에 놓였고, 포트 모양과 사양은 어느 자리인지에 따라 거의 정해집니다.",
      mentions: ["서버 NIC", "경계 라우터", "관리 스위치"],
    },
  ],
};
