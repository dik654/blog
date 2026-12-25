import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: groups(8절). ACS 없는 브리지 아래 장치 둘이 한 그룹이 되는 이유(VFIO 문서의 설명)를 그림으로 보인다.
 */
const SW = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "sw", label: "스위치", role, x: C[0], y: R[0], tone });
const GATE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "gate", label: "문지기", role, x: C[1], y: R[0], tone: tone ?? "accent" });
const DA = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "da", label: "장치 A", role, x: C[0], y: R[2], tone });
const DB = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "db", label: "장치 B", role, x: C[1], y: R[2], tone });

export const IOMMU_GROUPS_SHORT: ShortExplainerSpec = {
  id: "iommu-groups",
  tag: "IOMMU와 ACS",
  question: "장치 둘을 서로 다른 가상 머신에 나눠 줄 수 있을까?",
  scenes: [
    {
      label: "구성",
      title: "스위치 하나 아래 장치가 둘 있습니다",
      subtitle: "위에는 문지기가 있습니다",
      diagram: {
        nodes: [SW("ACS 없음"), GATE("위쪽에서 검사"), DA("가상 머신 1에게"), DB("가상 머신 2에게")],
        edges: [{ from: "sw", to: "gate", dir: "forward" }, { from: "sw", to: "da", dir: "none" }, { from: "sw", to: "db", dir: "none" }],
        highlight: ["sw"],
      },
      takeaway: "장치 A와 B를 **따로** 나눠 주려 합니다",
      narration: "ACS가 없는 스위치 아래에 장치 A와 장치 B가 있고, 위쪽에 문지기가 있습니다. 장치 A는 가상 머신 1에게, 장치 B는 가상 머신 2에게 주려 합니다.",
      mentions: ["장치 A", "장치 B", "문지기"],
    },
    {
      label: "꺾임",
      title: "A가 B에게 쓰면 스위치에서 꺾입니다",
      subtitle: "문지기는 이 패킷을 보지 못합니다",
      diagram: {
        nodes: [SW("주소 보고 꺾음", "warn"), GATE("보지 못함", "muted"), DA("씀", "accent"), DB("받음", "accent")],
        edges: [{ from: "da", to: "sw", dir: "forward" }, { from: "sw", to: "db", dir: "forward" }, { from: "sw", to: "gate", dir: "none", dashed: true }],
        pulses: [{ from: "da", to: "sw", kind: "payload" }, { from: "sw", to: "db", kind: "payload", delay: 0.8 }],
        highlight: ["sw"],
      },
      takeaway: "꺾인 패킷은 **문지기**의 검사를 받지 않습니다",
      narration: "장치 A가 장치 B의 주소로 쓰면 스위치가 위로 올리지 않고 B로 꺾어서 문지기가 이 패킷을 볼 수 없습니다.",
      mentions: ["문지기", "장치 A"],
    },
    {
      label: "한 그룹",
      title: "그래서 둘은 한 그룹으로 묶입니다",
      subtitle: "통째로 한 소유자에게만 넘길 수 있습니다",
      diagram: {
        nodes: [SW("ACS 없음", "warn"), GATE("그룹 단위로 봄"), DA("26번 그룹", "warn"), DB("26번 그룹", "warn")],
        edges: [{ from: "sw", to: "gate", dir: "forward" }, { from: "sw", to: "da", dir: "none" }, { from: "sw", to: "db", dir: "none" }],
        highlight: ["da", "db"],
      },
      takeaway: "격리할 수 없는 장치들은 **한 그룹**입니다",
      narration: "검사를 피해 오갈 수 있으니 커널은 장치 A와 장치 B를 26번 그룹으로 묶고, 그룹은 한 가상 머신에게만 통째로 넘길 수 있습니다.",
      mentions: ["26번 그룹", "장치 A", "장치 B"],
    },
    {
      label: "ACS",
      title: "ACS가 있으면 위로 올라가 검사받습니다",
      subtitle: "그러면 따로 나눠 줄 수 있습니다",
      diagram: {
        nodes: [SW("ACS 켬", "accent"), GATE("A→B도 검사", "accent"), DA("그룹 27", "accent"), DB("그룹 28", "accent")],
        edges: [{ from: "da", to: "sw", dir: "forward" }, { from: "sw", to: "gate", dir: "forward" }, { from: "gate", to: "db", dashed: true, dir: "forward" }],
        pulses: [{ from: "sw", to: "gate", kind: "payload" }],
        highlight: ["gate"],
      },
      takeaway: "ACS가 있으면 **따로** 나눠 줄 수 있습니다",
      narration: "ACS가 켜지면 장치 A가 장치 B에게 보내는 패킷도 위로 올라가 문지기를 지나므로, 두 장치를 서로 다른 그룹으로 갈라 각각 넘길 수 있습니다.",
      mentions: ["ACS", "문지기"],
    },
  ],
};
