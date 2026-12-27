import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/** 본문 대응: nic-dpu. 판매점 표시가(2026-12-25)의 자릿수와 배수만 옮긴다. */
const NODES: readonly ShortNode[] = [
  { id: "gen", label: "25G 범용", role: "수백 달러", x: C[0], y: R[3] },
  { id: "h", label: "100G 카드", role: "5백 달러 안팎", x: C[0], y: R[2] },
  { id: "rdma", label: "RDMA NIC", role: "1천~2천 달러", x: C[0], y: R[1], tone: "store" },
  { id: "dpu", label: "DPU", role: "3.5천~6천 달러", x: C[0], y: R[0], tone: "accent" },
  { id: "brand", label: "서버 상표", role: "1.6~5.5배", x: C[1], y: R[2], tone: "warn" },
  { id: "ai", label: "AI 서버", role: "NIC 8 + DPU 1", x: C[1], y: R[0] },
];
const EDGES: readonly ShortEdge[] = [
  { from: "gen", to: "h" },
  { from: "h", to: "rdma" },
  { from: "rdma", to: "dpu" },
];

export const NIC_SHORT: ShortExplainerSpec = {
  id: "dcnet-nic-stairs",
  tag: "NIC · DPU · 값의 계단",
  question: "카드 값은 어디서 오를까?",
  scenes: [
    {
      label: "바닥",
      title: "가장 아래 계단",
      subtitle: "커널 스택용 카드",
      diagram: grow(NODES, EDGES, 1, { marks: [{ x: 144, y: 130, text: "판매점 표시가 · 2026-12-25", anchor: "middle" }] }),
      takeaway: "**25G 범용** 카드는 수백 달러다",
      narration: "25G 범용 카드는 두 포트짜리가 수백 달러이고 커널 스택이 쓴다.",
      mentions: ["25G 범용", "수백 달러"],
    },
    {
      label: "속도",
      title: "속도와 전송 방식",
      subtitle: "100G, 그리고 RDMA",
      diagram: grow(NODES, EDGES, 3, { highlight: ["h", "rdma"] }),
      takeaway: "**RDMA NIC**는 1천~2천 달러까지 오른다",
      narration: "100G 카드가 5백 달러 안팎이고, 커널을 우회하는 RDMA NIC는 200~400G에서 1천~2천 달러다.",
      mentions: ["100G 카드", "RDMA NIC"],
    },
    {
      label: "DPU",
      title: "카드 위에 CPU",
      subtitle: "호스트 밖으로 뺀 기능",
      diagram: grow(NODES, EDGES, 4, {}),
      takeaway: "**DPU** 값은 카드 위 CPU와 기능에 붙는다",
      narration: "DPU는 카드에 CPU를 얹은 것으로, 같은 속도 RDMA NIC의 약 2~3배다.",
      mentions: ["DPU"],
    },
    {
      label: "상표",
      title: "같은 카드, 다른 상표",
      subtitle: "E810 25G 두 포트",
      diagram: grow(NODES, EDGES, 5, {}),
      takeaway: "**서버 상표**가 붙으면 1.6~5.5배가 된다",
      narration: "같은 E810 카드도 서버 상표가 붙으면 일반 판매점의 약 1.6배에서 5.5배로 표시됐다.",
      mentions: ["서버 상표", "1.6", "5.5배"],
    },
    {
      label: "AI",
      title: "NIC 값이 스위치 값에 다가간다",
      subtitle: "한 공급자 참조 설계",
      diagram: grow(NODES, EDGES, 6, {}),
      takeaway: "**AI 서버**는 NIC 8장과 DPU 1장을 꽂는다",
      narration: "한 참조 설계의 AI 서버는 800G NIC 8장과 DPU 한 장을 꽂는다.",
      mentions: ["AI 서버", "DPU"],
    },
  ],
};
