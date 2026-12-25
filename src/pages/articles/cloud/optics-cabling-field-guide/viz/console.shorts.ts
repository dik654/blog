import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "../../dc-network-equipment-field-guide/viz/grow.ts";

/**
 * 본문 대응: console-oob(그림 F, 운영 망이 죽어도 남는 길).
 * 공유 숫자: 콘솔 서버 직렬 24 + 이더넷 24(한 공급자의 한 제품), (가정) 랙마다 콘솔이 필요한 장비 3대 -> 콘솔 서버 하나가 8랙.
 */
const NODES: readonly ShortNode[] = [
  { id: "dev", label: "스위치", role: "콘솔 포트", x: C[0], y: R[2], tone: "accent" },
  { id: "cons", label: "콘솔 서버", role: "직렬 24개", x: C[0], y: R[1], tone: "store" },
  { id: "oob", label: "관리망", role: "운영 망과 따로", x: C[1], y: R[1] },
  { id: "bmc", label: "서버 BMC", role: "관리 포트", x: C[1], y: R[2] },
  { id: "ops", label: "운영자", role: "원격 접속", x: C[0], y: R[0] },
  { id: "lte", label: "LTE 모듈", role: "선택 사양", x: C[1], y: R[0], tone: "warn" },
];
const EDGES: readonly ShortEdge[] = [
  { from: "cons", to: "dev", label: "직렬 선" },
  { from: "cons", to: "oob", dir: "none" },
  { from: "oob", to: "bmc" },
  { from: "ops", to: "cons", label: "접속" },
  { from: "lte", to: "cons", dir: "none", dashed: true },
];

export const CONSOLE_SHORT: ShortExplainerSpec = {
  id: "oc-console",
  tag: "콘솔 · 대역 외 관리",
  question: "운영 망이 죽었을 때 스위치 설정에는 어떤 길로 들어갈까?",
  scenes: [
    {
      label: "콘솔",
      title: "스위치에는 망과 무관한 콘솔 포트가 있습니다",
      subtitle: "직렬 선을 콘솔 서버에 모읍니다",
      diagram: grow(NODES, EDGES, 2, { pulses: [{ from: "cons", to: "dev", kind: "request" }], marks: [{ x: 144, y: 214, text: "망이 죽으면 SSH도 죽음", anchor: "middle", tone: "muted" }] }),
      takeaway: "**콘솔 서버**의 직렬 선은 망 설정과 무관합니다",
      narration: "SSH는 망 설정이 틀리면 같이 끊기지만 스위치의 콘솔 포트는 직렬 선이라, 이 선을 모아 둔 콘솔 서버로 망이 죽어도 설정에 들어갑니다.",
      mentions: ["콘솔 서버", "직렬 선", "콘솔 포트"],
    },
    {
      label: "관리망",
      title: "콘솔 서버는 운영 망이 아니라 관리망에 붙입니다",
      subtitle: "그래야 운영 망과 같이 죽지 않습니다",
      diagram: grow(NODES, EDGES, 3, { highlight: ["oob"] }),
      takeaway: "**관리망**은 운영 망과 따로 둡니다",
      narration: "콘솔 서버를 운영 망에 같이 꽂으면 망이 죽을 때 함께 죽으니 1G짜리 별도 관리망에 붙입니다.",
      mentions: ["관리망", "운영 망과 따로"],
    },
    {
      label: "BMC",
      title: "서버의 BMC도 같은 관리망에 있습니다",
      subtitle: "서버 한 대에 관리 포트가 여럿일 수 있습니다",
      diagram: grow(NODES, EDGES, 4, { pulses: [{ from: "oob", to: "bmc", kind: "payload" }] }),
      takeaway: "**서버 BMC**도 이 관리망으로 열립니다",
      narration: "서버의 BMC 관리 포트도 같은 관리망에 꽂아 두면 운영 망 없이도 서버 전원과 화면을 원격으로 다룰 수 있습니다.",
      mentions: ["서버 BMC", "관리 포트"],
    },
    {
      label: "운영자",
      title: "운영자는 관리망을 거쳐 들어옵니다",
      subtitle: "콘솔 서버가 직렬 포트를 이어 줍니다",
      diagram: grow(NODES, EDGES, 5, { pulses: [{ from: "ops", to: "cons", kind: "request" }] }),
      takeaway: "**운영자**는 관리망으로만 들어옵니다",
      narration: "운영자는 원격 접속으로 관리망의 콘솔 서버에 들어간 뒤 장비별 직렬 포트로 건너가 설정을 보거나 되돌립니다.",
      mentions: ["운영자", "접속"],
    },
    {
      label: "LTE",
      title: "관리망마저 막히면 LTE가 마지막 길입니다",
      subtitle: "선택 사양이고 보안 정책 승인이 필요합니다",
      diagram: grow(NODES, EDGES, 6, { highlight: ["lte"] }),
      takeaway: "**LTE 모듈**은 관리망까지 죽었을 때의 길입니다",
      narration: "한 공급자 제품은 LTE 모듈을 선택 사양으로 달 수 있어 유선 관리망이 끊겨도 콘솔 서버에 닿는 길을 하나 더 둡니다.",
      mentions: ["LTE 모듈", "선택 사양"],
    },
  ],
};
