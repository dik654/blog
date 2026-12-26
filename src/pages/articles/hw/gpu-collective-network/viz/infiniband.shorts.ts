import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #infiniband. 구성 요소 → 세대명과 port 폭 → rank 배치 → algbw·busbw → NVLS → 선택 기준.
 * 값은 본문의 것이다: 1x·2x·4x, 16 ranks의 400GB/s→750GB/s, (가정) GPU 8개의 1.75GB·1.125GB.
 */
const HCA: ShortNode = { id: "hca", label: "HCA", role: "queue·DMA", x: C[0], y: R[0] };
const SWT: ShortNode = { id: "swt", label: "switch", role: "fabric 경로", x: C[1], y: R[0] };
const MGMT: ShortNode = { id: "mgmt", label: "subnet 관리", role: "LID·route", x: C[1], y: R[1], tone: "store" };
const GEN: ShortNode = { id: "gen", label: "NDR·XDR", role: "세대 이름", x: C[0], y: R[1], tone: "muted" };
const WIDTH: ShortNode = { id: "width", label: "port 폭", role: "1x·2x·4x", x: C[1], y: R[1] };
const RANK: ShortNode = { id: "rank", label: "rank 배치", role: "가까운 HCA", x: C[0], y: R[1] };
const PATH: ShortNode = { id: "path", label: "경로", role: "ring·tree", x: C[1], y: R[1] };
const ALG: ShortNode = { id: "alg", label: "algbw", role: "400GB/s", x: C[0], y: R[2] };
const BUS: ShortNode = { id: "bus", label: "busbw", role: "750GB/s", x: C[1], y: R[2], tone: "accent" };
const RING: ShortNode = { id: "ring", label: "ring", role: "1.75GB", x: C[0], y: R[2] };
const NVLS: ShortNode = { id: "nvls", label: "NVLS", role: "1.125GB", x: C[1], y: R[2], tone: "accent" };
const TIME: ShortNode = { id: "time", label: "완료 시간", role: "짧은 쪽", x: C[0], y: R[3], tone: "accent" };
const COUNT: ShortNode = { id: "count", label: "counter", role: "switch·NIC", x: C[1], y: R[3], tone: "store" };

const d = (nodes: ShortNode[], edges: NonNullable<ShortScene["diagram"]["edges"]>, from: string, to: string, highlight: string[]): ShortScene["diagram"] => ({
  nodes,
  edges,
  pulses: [{ from, to, kind: "payload" }],
  highlight,
});

export const COLL_IB_SHORT: ShortExplainerSpec = {
  id: "coll-fabric",
  tag: "fabric과 측정",
  question: "무엇이 속도를 정할까?",
  scenes: [
    {
      label: "구성",
      title: "HCA가 옮기고 switch가 길을 잇는다",
      subtitle: "InfiniBand의 요소",
      diagram: d([HCA, SWT, MGMT], [{ from: "hca", to: "swt" }, { from: "mgmt", to: "swt" }], "hca", "swt", ["hca", "swt"]),
      takeaway: "**HCA**와 **switch**를 따로 검증한다",
      narration: "HCA는 RDMA queue·DMA를 맡고 switch는 fabric 경로를 잇는다. subnet 관리는 LID·route를 운영한다. InfiniBand는 GPU 전용이 아닌 표준 switched fabric이다.",
      mentions: ["HCA", "switch", "queue·DMA", "subnet 관리", "LID·route"],
    },
    {
      label: "폭",
      title: "세대 이름만으로는 port 속도를 모른다",
      subtitle: "NDR · XDR · width",
      diagram: d([HCA, SWT, GEN, WIDTH], [{ from: "hca", to: "swt" }, { from: "gen", to: "width" }], "gen", "width", ["gen", "width"]),
      takeaway: "**port 폭**을 따로 적는다",
      narration: "NDR·XDR 같은 세대 이름은 lane 속도를 담은 규격 이름이다. 실제 port 폭은 1x·2x·4x처럼 다르게 짜일 수 있다.",
      mentions: ["NDR·XDR", "port 폭", "1x·2x·4x"],
    },
    {
      label: "배치",
      title: "rank가 어디 놓였는지가 첫 조건이다",
      subtitle: "rank · HCA · algorithm",
      diagram: d([HCA, SWT, RANK, PATH], [{ from: "hca", to: "swt" }, { from: "rank", to: "path" }], "rank", "path", ["rank", "path"]),
      takeaway: "**rank 배치** 위에서 경로가 정해진다",
      narration: "rank 배치에 따라 GPU에서 가까운 HCA가 달라진다. 그 위에서 ring·tree 같은 algorithm이 실제 경로를 만든다.",
      mentions: ["rank 배치", "가까운 HCA", "ring·tree", "경로"],
    },
    {
      label: "지표",
      title: "algbw와 busbw는 다른 숫자다",
      subtitle: "16 ranks all-reduce",
      diagram: {
        ...d([RANK, PATH, ALG, BUS], [{ from: "rank", to: "path" }, { from: "rank", to: "alg" }, { from: "alg", to: "bus" }], "alg", "bus", ["alg", "bus"]),
        marks: [{ x: 222, y: 214, text: "×1.875", anchor: "middle" }],
      },
      takeaway: "**busbw**는 비교용 환산값이다",
      narration: "16 ranks에서 algbw가 400GB/s면 보정 계수 1.875를 곱한 busbw는 750GB/s다. 이 값은 link를 실제로 지난 byte를 센 것이 아니다.",
      mentions: ["algbw", "400GB/s", "busbw", "750GB/s", "1.875"],
    },
    {
      label: "NVLS",
      title: "switch가 더하면 GPU가 보내는 byte가 준다",
      subtitle: "(가정) GPU 8개, 각 1GB",
      diagram: d([RANK, PATH, RING, NVLS], [{ from: "rank", to: "path" }, { from: "rank", to: "ring" }, { from: "path", to: "nvls" }], "path", "nvls", ["ring", "nvls"]),
      takeaway: "**NVLS**는 송신을 1.125GB로 줄인다",
      narration: "GPU 한 대가 ring에서는 1.75GB를 보내지만 NVLS에서는 1.125GB를 보낸다. 측정값이 아니라 명령의 의미에서 유도한 이상적 장부다.",
      mentions: ["ring", "1.75GB", "NVLS", "1.125GB"],
    },
    {
      label: "선택",
      title: "완료 시간이 짧은 쪽을 고르고 부하는 counter로 본다",
      subtitle: "선택 기준",
      diagram: d([RANK, PATH, RING, NVLS, TIME, COUNT], [{ from: "rank", to: "path" }, { from: "rank", to: "ring" }, { from: "path", to: "nvls" }, { from: "ring", to: "time" }, { from: "nvls", to: "count" }], "nvls", "count", ["time", "count"]),
      takeaway: "**완료 시간**으로 고른다",
      narration: "같은 배치에서 message size를 훑어 ring과 NVLS의 완료 시간을 비교한다. link 부하는 switch·NIC counter로 따로 확인한다.",
      mentions: ["ring", "NVLS", "완료 시간", "counter", "switch·NIC"],
    },
  ],
};
