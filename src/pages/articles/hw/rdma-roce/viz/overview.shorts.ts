import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #overview. CPU가 준비하고 NIC가 옮기는 네 동작(등록 → 작업 → DMA → 완료). 값은 본문 그림의 설명용 값이다. */
const CPU: ShortNode = { id: "cpu", label: "CPU", role: "준비 담당", x: C[0], y: R[0] };
const MR: ShortNode = { id: "mr", label: "등록 메모리", role: "4KiB·R42", x: C[1], y: R[0], tone: "store" };
const WQ: ShortNode = { id: "wq", label: "작업 큐", role: "WRITE 1건", x: C[0], y: R[1] };
const NIC: ShortNode = { id: "nic", label: "NIC", role: "DMA 담당", x: C[1], y: R[1] };
const CQ: ShortNode = { id: "cq", label: "완료 큐", role: "성공·오류", x: C[1], y: R[2] };

const d = (nodes: ShortNode[], edges: NonNullable<ShortScene["diagram"]["edges"]>, from: string, to: string, kind: "request" | "payload"): ShortScene["diagram"] => ({
  nodes,
  edges,
  pulses: [{ from, to, kind }],
  highlight: [to],
});

export const RDMA_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "rdma-path4",
  tag: "RDMA 분업",
  question: "CPU와 NIC의 몫은?",
  scenes: [
    {
      label: "등록",
      title: "CPU가 NIC에 열어 줄 메모리부터 등록한다",
      subtitle: "범위·권한·키·수명",
      diagram: d([CPU, MR, NIC], [{ from: "cpu", to: "mr" }, { from: "mr", to: "nic" }], "cpu", "mr", "request"),
      takeaway: "**등록 메모리**만 NIC가 건드릴 수 있다",
      narration: "CPU는 옮길 buffer의 범위와 권한을 정해 등록 메모리로 만든다. 설명용 4KiB 범위에는 원격 쓰기 키 R42가 붙는다.",
      mentions: ["CPU", "등록 메모리", "NIC", "4KiB", "R42"],
    },
    {
      label: "작업",
      title: "무엇을 어디에 쓸지 작업 큐에 적는다",
      subtitle: "Work request",
      diagram: d([CPU, MR, WQ], [{ from: "cpu", to: "mr" }, { from: "cpu", to: "wq" }], "cpu", "wq", "request"),
      takeaway: "CPU는 옮기지 않고 **작업 큐**에 적는다",
      narration: "CPU가 원격 주소와 길이, 키를 담은 WRITE 1건을 작업 큐에 넣는다. 여기까지가 CPU의 준비다.",
      mentions: ["CPU", "작업 큐", "WRITE 1건"],
    },
    {
      label: "DMA",
      title: "NIC가 작업을 읽고 메모리를 직접 옮긴다",
      subtitle: "NIC data path",
      diagram: d([CPU, MR, WQ, NIC], [{ from: "cpu", to: "mr" }, { from: "cpu", to: "wq" }, { from: "wq", to: "nic" }, { from: "mr", to: "nic" }], "mr", "nic", "payload"),
      takeaway: "payload 복사는 **NIC**가 맡는다",
      narration: "NIC는 작업 큐에서 할 일을 읽은 뒤 등록 메모리의 값을 직접 가져와 packet으로 보낸다. 이 복사가 DMA다.",
      mentions: ["NIC", "작업 큐", "등록 메모리", "DMA"],
    },
    {
      label: "완료",
      title: "끝났는지 실패했는지는 완료 큐가 알린다",
      subtitle: "Completion",
      diagram: d([CPU, MR, WQ, NIC, CQ], [{ from: "cpu", to: "mr" }, { from: "cpu", to: "wq" }, { from: "wq", to: "nic" }, { from: "mr", to: "nic" }, { from: "nic", to: "cq" }], "nic", "cq", "request"),
      takeaway: "**완료 큐**를 읽어야 성공을 안다",
      narration: "NIC는 성공이나 오류를 완료 큐에 남기고, CPU는 그 기록을 읽어 다음 일을 정하거나 복구한다. 그래서 CPU의 control 책임은 남는다.",
      mentions: ["NIC", "완료 큐", "CPU"],
    },
  ],
};
