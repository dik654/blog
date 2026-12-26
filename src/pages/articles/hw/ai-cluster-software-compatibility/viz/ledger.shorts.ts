/** 본문 대응: #mechanism 절 머리 그림. 값은 본문 값이고 노드 수·이미지 구분은 (가정)이다. */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const COMPAT_LEDGER_SHORT: ShortExplainerSpec = {
  id: "cmp-ledger",
  tag: "7절 원장",
  question: "버전 목록을 어떻게 쓸까?",
  scenes: [
    {
      label: "기준 행",
      title: "검증된 release를 기준으로 잡는다",
      subtitle: "원장 한 행",
      diagram: {
        nodes: [
          N("rel", "release", "벤더 검증", C[0], R[0], "base"),
          N("row", "원장 한 행", "버전·digest", C[1], R[1], "store"),
        ],
        edges: [{ from: "rel", to: "row" }],
        pulses: [{ from: "rel", to: "row", kind: "payload" }],
        highlight: ["row"],
      },
      takeaway: "**원장 한 행**에 버전과 digest를 함께 붙인다",
      narration: "벤더가 함께 검증한 OS release를 기준으로, 원장 한 행에 커널부터 런타임까지의 버전과 image digest를 적는다.",
      mentions: ["release", "원장 한 행"],
    },
    {
      label: "canary",
      title: "한 대에서 여섯 가지를 차례로",
      subtitle: "낮은 층부터",
      diagram: {
        nodes: [
          N("rel", "release", "벤더 검증", C[0], R[0], "base"),
          N("row", "원장 한 행", "버전·digest", C[1], R[1], "base"),
          N("can", "canary 1대", "재부팅→NCCL", C[0], R[2], "accent"),
        ],
        edges: [{ from: "rel", to: "row" }, { from: "row", to: "can" }],
        pulses: [{ from: "row", to: "can", kind: "payload" }],
        highlight: ["can"],
      },
      takeaway: "**canary 1대**에서 재부팅부터 NCCL까지 시험한다",
      narration: "canary 1대에서 재부팅·장치 열거·단일 GPU·P2P·RDMA·NCCL을 차례로 시험한다.",
      mentions: ["canary 1대"],
    },
    {
      label: "확대",
      title: "작은 묶음을 거쳐 16대로",
      subtitle: "실패하면 diff",
      diagram: {
        nodes: [
          N("rel", "release", "벤더 검증", C[0], R[0], "base"),
          N("row", "원장 한 행", "버전·digest", C[1], R[1], "base"),
          N("can", "canary 1대", "재부팅→NCCL", C[0], R[2], "base"),
          N("all", "16대", "같은 시험", C[1], R[3], "accent"),
        ],
        edges: [{ from: "rel", to: "row" }, { from: "row", to: "can" }, { from: "can", to: "all" }],
        pulses: [{ from: "can", to: "all", kind: "payload" }],
        highlight: ["all"],
      },
      takeaway: "**16대**까지 넓히고 실패하면 원장 diff를 본다",
      narration: "통과하면 작은 작업 묶음을 거쳐 16대로 넓히고, 실패하면 원장 diff로 처음 달라진 층을 찾는다.",
      mentions: ["16대"],
    },
  ],
};
