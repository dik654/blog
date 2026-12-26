import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: polling-cost. ibv_poll_cq(3)·ibv_post_send(3) 매뉴얼(2026-12-25 확인).
 */
export const RDMA_CQ_POLLING_SHORT: ShortExplainerSpec = {
  id: "rdma-cq-polling",
  tag: "완료 확인",
  question: "끝은 어떻게 알까?",
  scenes: [
    {
      label: "꺼내기",
      title: "ibv_poll_cq는 완료를 꺼내 간다",
      subtitle: "꺼낸 개수를 돌려준다",
      diagram: {
        nodes: [
          { id: "core", label: "내 코어", role: "poll 호출", x: C[0], y: R[0], tone: "accent" },
          { id: "cq", label: "완료 큐", role: "완료 칸", x: C[1], y: R[0], tone: "store" },
        ],
        edges: [{ from: "cq", to: "core" }],
        pulses: [{ from: "cq", to: "core", kind: "payload" }],
        marks: [{ x: 144, y: 100, text: "ibv_poll_cq: 개수를 돌려줌", anchor: "middle" }],
        highlight: ["cq"],
      },
      takeaway: "한 번 꺼낸 **완료**는 큐에서 사라진다",
      narration: "내 코어가 ibv_poll_cq를 부르면 완료 큐에서 완료를 배열에 담아 꺼내고, 꺼낸 칸은 큐에서 사라진다.",
      mentions: ["내 코어", "ibv_poll_cq", "완료 큐"],
    },
    {
      label: "100%",
      title: "반복해 부르면 일이 없어도 돈다",
      subtitle: "지연과 코어를 맞바꾼다",
      diagram: {
        nodes: [
          { id: "core", label: "내 코어", role: "100%", x: C[0], y: R[0], tone: "warn" },
          { id: "cq", label: "완료 큐", role: "비어 있음", x: C[1], y: R[0], tone: "muted" },
        ],
        edges: [{ from: "core", to: "cq" }],
        pulses: [{ from: "core", to: "cq", kind: "request" }],
        marks: [{ x: 144, y: 100, text: "폴링: 쉬지 않고 확인", anchor: "middle" }],
        highlight: ["core"],
      },
      takeaway: "**폴링**하는 코어는 늘 100%다",
      narration: "내 코어가 완료 큐를 반복해서 확인하면 끝나는 순간을 가장 빨리 알지만 일이 없어도 100%로 돈다.",
      mentions: ["내 코어", "완료 큐", "100%"],
    },
    {
      label: "넘침",
      title: "꺼내는 속도가 밀리면 큐가 넘친다",
      subtitle: "IBV_EVENT_CQ_ERR",
      diagram: {
        nodes: [
          { id: "core", label: "내 코어", role: "못 따라감", x: C[0], y: R[0] },
          { id: "cq", label: "완료 큐", role: "넘침", x: C[1], y: R[0], tone: "warn" },
          { id: "nic", label: "내 NIC", role: "계속 채움", x: C[0], y: R[1] },
          { id: "ev", label: "비동기 사건", role: "CQ_ERR", x: C[1], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "nic", to: "cq" }, { from: "cq", to: "ev" }],
        pulses: [{ from: "nic", to: "cq", kind: "payload" }],
        marks: [{ x: 144, y: 250, text: "IBV_EVENT_CQ_ERR", anchor: "middle" }],
        highlight: ["ev"],
      },
      takeaway: "넘친 **완료 큐**는 더 쓸 수 없다",
      narration: "내 NIC가 채우는 속도를 못 따라가면 완료 큐가 넘친다. IBV_EVENT_CQ_ERR 비동기 사건이 오고 그 큐는 더 못 쓴다.",
      mentions: ["내 NIC", "완료 큐", "IBV_EVENT_CQ_ERR", "비동기 사건"],
    },
    {
      label: "줄이기",
      title: "SIGNALED는 일부 요청에만 달 수 있다",
      subtitle: "sq_sig_all = 0일 때",
      diagram: {
        nodes: [
          { id: "sq", label: "송신 큐", role: "일부만 표시", x: C[0], y: R[2], tone: "accent" },
          { id: "cq", label: "완료 큐", role: "완료가 적어짐", x: C[1], y: R[0], tone: "store" },
          { id: "core", label: "내 코어", role: "해제 판단", x: C[0], y: R[0] },
        ],
        edges: [{ from: "sq", to: "cq" }, { from: "cq", to: "core" }],
        pulses: [{ from: "sq", to: "cq", kind: "payload" }],
        marks: [{ x: 144, y: 250, text: "SIGNALED 요청만 완료 칸", anchor: "middle" }],
        highlight: ["sq"],
      },
      takeaway: "**SIGNALED**를 줄이면 해제 판단이 어려워진다",
      narration: "송신 큐의 일부 요청에만 SIGNALED를 달면 완료 큐에 쌓이는 완료가 준다. 완료 없는 요청의 버퍼는 뒤의 완료를 보고 한꺼번에 푼다.",
      mentions: ["SIGNALED", "송신 큐", "완료 큐"],
    },
  ],
};
