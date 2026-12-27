import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/** 본문 대응: switch-specs. 처리 용량, 버퍼, IPv4 경로, MAC, 전력, 냉각 방향의 여섯 줄과 그 바깥의 라이선스. */
const NODES: readonly ShortNode[] = [
  { id: "cap", label: "처리 용량", role: "2.0~51.2 Tbps", x: C[0], y: R[0] },
  { id: "buf", label: "패킷 버퍼", role: "40MB~16GB", x: C[1], y: R[0] },
  { id: "ip", label: "IPv4 경로", role: "80만~200만+", x: C[0], y: R[1] },
  { id: "mac", label: "MAC 표", role: "12.8만~51.2만", x: C[1], y: R[1] },
  { id: "pwr", label: "전력", role: "표준과 최대", x: C[0], y: R[2] },
  { id: "air", label: "냉각 방향", role: "주문 끝 글자", x: C[1], y: R[2], tone: "warn" },
  { id: "lic", label: "라이선스", role: "여섯 줄 바깥", x: C[0], y: R[3], tone: "store" },
];
const EDGES: readonly ShortEdge[] = [
];

export const SPECS_SHORT: ShortExplainerSpec = {
  id: "dcnet-six-lines",
  tag: "스위치 데이터시트 · 여섯 줄",
  question: "어느 여섯 줄을 읽을까?",
  scenes: [
    {
      label: "용량",
      title: "첫 줄은 처리 용량",
      subtitle: "칩 세대를 알려 준다",
      diagram: grow(NODES, EDGES, 1, { marks: [{ x: 144, y: 130, text: "48×25G + 8×100G = 2.0 Tbps", anchor: "middle" }] }),
      takeaway: "**처리 용량**이 칩 세대를 알려 준다",
      narration: "처리 용량은 포트 수에 속도를 곱해 더한 값이라, 48×25G와 8×100G면 2.0 Tbps가 된다.",
      mentions: ["처리 용량", "2.0 Tbps"],
    },
    {
      label: "버퍼",
      title: "둘째는 패킷 버퍼",
      subtitle: "수십 MB와 수 GB",
      diagram: grow(NODES, EDGES, 2, { marks: [{ x: 144, y: 130, text: "리프용과 깊은 버퍼용", anchor: "middle" }] }),
      takeaway: "**패킷 버퍼**는 수십에서 수백 배 벌어진다",
      narration: "패킷 버퍼는 리프용이 40MB처럼 작고, 깊은 버퍼 계열은 16GB까지 간다.",
      mentions: ["패킷 버퍼", "40MB", "16GB"],
    },
    {
      label: "표",
      title: "셋째와 넷째는 표의 크기",
      subtitle: "IPv4 경로와 MAC",
      diagram: grow(NODES, EDGES, 4, { highlight: ["ip", "mac"] }),
      takeaway: "**IPv4 경로**와 **MAC 표**의 크기를 읽는다",
      narration: "IPv4 경로는 80만에서 200만 이상까지 적히고, MAC 표는 L2를 넓게 펴지 않는 한 모자랄 일이 드물다.",
      mentions: ["IPv4 경로", "MAC 표", "80만"],
    },
    {
      label: "전력",
      title: "다섯째는 전력",
      subtitle: "800G는 모듈 전력이 따로",
      diagram: grow(NODES, EDGES, 5, {}),
      takeaway: "**전력**은 표준과 최대를 따로 읽는다",
      narration: "전력은 표준과 최대가 따로 적히고, 800G에서는 모듈 전력이 본체와 별도로 붙는다.",
      mentions: ["전력", "표준과 최대"],
    },
    {
      label: "바람",
      title: "여섯째는 냉각 방향",
      subtitle: "가장 싸게 틀리는 줄",
      diagram: grow(NODES, EDGES, 6, {}),
      takeaway: "**냉각 방향**은 주문 번호에서 정해진다",
      narration: "냉각 방향은 본체가 아니라 주문 끝 글자나 팬·전원 번호로 정해져 가장 싸게 틀린다.",
      mentions: ["냉각 방향", "주문 끝 글자"],
    },
    {
      label: "바깥",
      title: "여섯 줄 바깥의 라이선스",
      subtitle: "같은 하드웨어, 다른 기능",
      diagram: grow(NODES, EDGES, 7, {}),
      takeaway: "**라이선스** 등급이 기능을 켜고 막는다",
      narration: "라이선스는 여섯 줄 바깥에 있는데, 같은 하드웨어도 등급에 따라 EVPN이나 경로 수가 켜지거나 막힌다.",
      mentions: ["라이선스", "여섯 줄 바깥"],
    },
  ],
};
