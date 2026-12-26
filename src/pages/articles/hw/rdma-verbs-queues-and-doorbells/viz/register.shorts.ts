import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: register-cost. ibv_reg_mr(3) 매뉴얼과 커널 문서(2026-12-25 확인). 200µs는 설명용 가정이다.
 */
export const RDMA_REGISTER_ONCE_SHORT: ShortExplainerSpec = {
  id: "rdma-register-once",
  tag: "등록 비용",
  question: "등록은 몇 번 해야 할까?",
  scenes: [
    {
      label: "등록",
      title: "등록은 고정하고 주소표를 만들어 키를 준다",
      subtitle: "ibv_reg_mr",
      diagram: {
        nodes: [
          { id: "buf", label: "내 버퍼", role: "범위 지정", x: C[0], y: R[0], tone: "accent" },
          { id: "kern", label: "커널", role: "고정", x: C[1], y: R[0] },
          { id: "tab", label: "NIC 주소표", role: "키 발급", x: C[1], y: R[1], tone: "store" },
        ],
        edges: [{ from: "buf", to: "kern" }, { from: "kern", to: "tab" }],
        pulses: [{ from: "buf", to: "kern", kind: "request" }],
        highlight: ["tab"],
      },
      takeaway: "**등록**의 결과는 고정과 키다",
      narration: "커널이 내 버퍼의 범위를 고정하고 NIC 주소표를 만든 뒤 키를 돌려준다.",
      mentions: ["내 버퍼", "커널", "NIC 주소표"],
    },
    {
      label: "겹침",
      title: "겹쳐 등록하면 두 번 세어진다",
      subtitle: "고정 한도에 먼저 걸린다",
      diagram: {
        nodes: [
          { id: "buf", label: "내 버퍼", role: "두 번 등록", x: C[0], y: R[0], tone: "warn" },
          { id: "kern", label: "커널", role: "두 번 고정", x: C[1], y: R[0] },
          { id: "tab", label: "NIC 주소표", role: "키 2개", x: C[1], y: R[1], tone: "store" },
          { id: "lim", label: "고정 한도", role: "두 배로 잡힘", x: C[0], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "kern", to: "tab" }, { from: "kern", to: "lim" }],
        pulses: [{ from: "kern", to: "lim", kind: "payload" }],
        marks: [{ x: 144, y: 172, text: "RLIMIT_MEMLOCK", anchor: "middle" }],
        highlight: ["lim"],
      },
      takeaway: "겹친 페이지는 **고정 한도**에 두 번 센다",
      narration: "같은 페이지를 두 번 고정하면 고정량에도 두 번 센다. 겹쳐 등록한 내 버퍼는 고정 한도 RLIMIT_MEMLOCK에 먼저 걸릴 수 있다.",
      mentions: ["내 버퍼", "고정 한도", "RLIMIT_MEMLOCK"],
    },
    {
      label: "횟수",
      title: "요청마다 하면 610배, 한 번이면 사라진다",
      subtitle: "200µs 가정",
      diagram: {
        nodes: [
          { id: "buf", label: "내 버퍼", role: "돌려 씀", x: C[0], y: R[0] },
          { id: "tab", label: "NIC 주소표", role: "키 재사용", x: C[1], y: R[1], tone: "store" },
          { id: "each", label: "요청마다", role: "610배 느림", x: C[1], y: R[2], tone: "warn" },
          { id: "once", label: "수명에 한 번", role: "0.0002µs", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "buf", to: "tab" }],
        pulses: [{ from: "buf", to: "tab", kind: "payload" }],
        marks: [{ x: 144, y: 236, text: "(200 + 0.33) ÷ 0.33 ≈ 610배", anchor: "middle" }],
        highlight: ["once"],
      },
      takeaway: "등록은 버퍼 **수명에 한 번**만 한다",
      narration: "200µs를 요청마다 치르면 약 610배가 걸리고, 수명에 한 번만 해서 100만 건에 나누면 요청당 0.0002µs다.",
      mentions: ["요청마다", "610배", "수명에 한 번", "0.0002µs"],
    },
    {
      label: "INLINE",
      title: "아주 작은 데이터는 칸에 실어 보낸다",
      subtitle: "IBV_SEND_INLINE",
      diagram: {
        nodes: [
          { id: "buf", label: "내 버퍼", role: "곧바로 재사용", x: C[0], y: R[0], tone: "accent" },
          { id: "tab", label: "NIC 주소표", role: "lkey 안 봄", x: C[1], y: R[1], tone: "muted" },
          { id: "slot", label: "칸 안 데이터", role: "INLINE", x: C[0], y: R[3], tone: "store" },
        ],
        edges: [{ from: "buf", to: "slot" }],
        pulses: [{ from: "buf", to: "slot", kind: "payload" }],
        highlight: ["slot"],
      },
      takeaway: "**INLINE**은 호출 직후 버퍼를 다시 쓴다",
      narration: "IBV_SEND_INLINE을 켜면 내 버퍼의 데이터가 칸 안 데이터로 실려 lkey를 검사하지 않고, 호출이 돌아오면 버퍼를 다시 써도 된다.",
      mentions: ["INLINE", "내 버퍼", "칸 안 데이터", "lkey"],
    },
  ],
};
