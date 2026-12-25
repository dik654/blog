import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "../../dc-network-equipment-field-guide/viz/grow.ts";

/**
 * 본문 대응: breakout(그림 D, 포트 하나를 둘이나 넷으로).
 * 공유 숫자: 800G 포트 64개 -> 400G 포트 128개(앞 글의 64 + 128). 25G 서버 링크 40개는 100G 포트 10개에 4분기(앞 글의 20 x 2 = 40).
 */
const NODES: readonly ShortNode[] = [
  { id: "port", label: "800G 포트", role: "스위치 한 칸", x: C[0], y: R[0], tone: "accent" },
  { id: "cable", label: "분기 케이블", role: "수동 구리 1m", x: C[0], y: R[1], tone: "store" },
  { id: "a", label: "서버 A", role: "400G NIC", x: C[0], y: R[2] },
  { id: "b", label: "서버 B", role: "400G NIC", x: C[1], y: R[2] },
  { id: "set", label: "분기 설정", role: "NOS 문서 확인", x: C[1], y: R[0], tone: "warn" },
  { id: "count", label: "포트 수", role: "64 → 128", x: C[1], y: R[1], tone: "store" },
];
const EDGES: readonly ShortEdge[] = [
  { from: "port", to: "cable", label: "한 줄" },
  { from: "cable", to: "a" },
  { from: "cable", to: "b" },
  { from: "set", to: "port", dir: "none", dashed: true },
  { from: "count", to: "cable", dir: "none", dashed: true },
];

export const SPLIT_SHORT: ShortExplainerSpec = {
  id: "oc-split",
  tag: "분기 · 포트 수 바꾸기",
  question: "800G 포트 하나를 서버 둘에게 어떻게 나눠 줄까?",
  scenes: [
    {
      label: "포트",
      title: "800G 포트 한 칸이 출발점입니다",
      subtitle: "64포트 스위치의 한 칸",
      diagram: grow(NODES, EDGES, 2, { marks: [{ x: 144, y: 130, text: "서버 NIC는 400G가 흔함", anchor: "middle", tone: "muted" }, { x: 144, y: 200, text: "속도가 맞지 않음", anchor: "middle", tone: "muted" }] }),
      takeaway: "**800G 포트** 한 칸이 선 한 줄의 시작입니다",
      narration: "64포트짜리 800G 스위치의 포트 한 칸이 선 한 줄의 시작인데 서버 NIC는 400G가 흔해서 속도가 맞지 않고, 그래서 한 줄을 둘로 가르는 분기 케이블을 씁니다.",
      mentions: ["800G 포트", "분기 케이블"],
    },
    {
      label: "분기",
      title: "한쪽은 하나, 반대쪽은 둘로 갈라지는 선입니다",
      subtitle: "수동 구리 1m짜리",
      diagram: grow(NODES, EDGES, 2, { pulses: [{ from: "port", to: "cable", kind: "payload" }] }),
      takeaway: "**분기 케이블**이 한 줄을 둘로 가릅니다",
      narration: "분기 케이블은 스위치 쪽 끝이 하나, 서버 쪽 끝이 둘로 갈라진 선이어서 800G 포트 한 칸에 선 한 줄만 꽂으면 됩니다.",
      mentions: ["분기 케이블", "한 줄"],
    },
    {
      label: "서버",
      title: "400G가 서버 둘에게 하나씩 갑니다",
      subtitle: "반씩 나눠 쓰는 셈입니다",
      diagram: grow(NODES, EDGES, 4, { pulses: [{ from: "cable", to: "a", kind: "payload" }, { from: "cable", to: "b", kind: "payload" }] }),
      takeaway: "서버 **A**와 **B**가 400G씩 받습니다",
      narration: "갈라진 선의 두 끝이 서버 A와 서버 B의 400G NIC에 하나씩 꽂혀서 800G 포트 한 칸이 400G 두 줄로 바뀝니다.",
      mentions: ["서버 A", "서버 B", "400G"],
    },
    {
      label: "설정",
      title: "포트를 분기로 바꾸는 설정이 따로 있을 수 있습니다",
      subtitle: "장비 문서로 확인합니다",
      diagram: grow(NODES, EDGES, 5, { highlight: ["set"] }),
      takeaway: "**분기 설정**이 필요한지는 NOS 문서에서 확인합니다",
      narration: "선만 꽂는다고 포트가 둘로 나뉘는지는 장비마다 달라서, 분기 설정이 필요한지는 NOS 문서 확인으로 가려야 합니다.",
      mentions: ["분기 설정", "NOS 문서 확인"],
    },
    {
      label: "포트 수",
      title: "스위치 포트 64개가 서버 포트 128개가 됩니다",
      subtitle: "앞 글의 64 + 128과 같은 숫자",
      diagram: grow(NODES, EDGES, 6, { highlight: ["count"] }),
      takeaway: "포트 수가 **64 → 128**로 늘어납니다",
      narration: "포트 64개를 모두 둘로 나누면 서버 쪽 400G 포트가 128개가 되니, 분기는 스위치 값을 늘리지 않고 연결 수만 두 배로 만듭니다.",
      mentions: ["포트 수", "64 → 128"],
    },
  ],
};
