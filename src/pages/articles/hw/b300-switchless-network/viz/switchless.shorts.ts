import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: Ports.tsx(PORT_SPLIT_SHORT), Addressing.tsx(ADDRESS_HAND_SHORT), Operations.tsx(CABLE_FAILURE_SHORT).
 * 주소 예시는 본문의 node 3↔7, o2 = 100 + 10a + b = 137, link 1·2의 /30. BDF·mlx5 번호는 그리지 않는다(장비마다 다름).
 */

const N = (id: string, label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x, y, tone });

export const PORT_SPLIT_SHORT: ShortExplainerSpec = {
  id: "b300-port-split",
  tag: "물리 port와 논리 endpoint",
  question: "OSFP 8개가 왜 endpoint 16개로 보일까?",
  scenes: [
    {
      label: "물리",
      title: "물리 port는 OSFP 하나입니다",
      subtitle: "ConnectX-8, 800G",
      diagram: {
        nodes: [N("osfp", "OSFP 하나", "800G 물리 port", C[0], R[0], "store"), N("bf3", "BlueField-3", "별도 경로", C[1], R[0], "muted"), N("logic", "OS가 보는 수", "split 전엔 하나", C[0], R[1], "muted")],
        highlight: ["osfp"],
      },
      takeaway: "**OSFP 하나**가 800G 물리 port이고 **BlueField-3**는 따로입니다",
      narration: "cluster network용 ConnectX-8 OSFP는 800G 물리 port 하나이고, BlueField-3는 storage와 management를 맡는 별도 경로라서 이 mapping에 섞지 않습니다.",
      mentions: ["OSFP 하나", "BlueField-3"],
    },
    {
      label: "PF",
      title: "split하면 PCI function이 둘입니다",
      subtitle: "PF 두 개로 나타남",
      diagram: {
        nodes: [N("osfp", "OSFP 하나", "800G 물리 port", C[0], R[0], "muted"), N("bf3", "BlueField-3", "별도 경로", C[1], R[0], "muted"), N("pf", "PF 두 개", "port당 .0 · .1", C[0], R[1], "accent")],
        edges: [{ from: "osfp", to: "pf", label: "split" }],
        pulses: [{ from: "osfp", to: "pf", kind: "payload" }],
        highlight: ["pf"],
      },
      takeaway: "split한 port가 **PF 두 개**로 나타납니다",
      narration: "공식 split 구성을 적용하면 800G 물리 port 하나가 PCI function 두 개로 나타납니다.",
      mentions: ["PF 두 개"],
    },
    {
      label: "RDMA",
      title: "PF마다 RDMA device가 붙습니다",
      subtitle: "endpoint 둘",
      diagram: {
        nodes: [N("osfp", "OSFP 하나", "800G 물리 port", C[0], R[0], "muted"), N("bf3", "BlueField-3", "별도 경로", C[1], R[0], "muted"), N("pf", "PF 두 개", "port당 .0 · .1", C[0], R[1], "muted"), N("rdma", "RDMA 둘", "mlx5 번호는 예시", C[0], R[2], "accent")],
        edges: [{ from: "osfp", to: "pf" }, { from: "pf", to: "rdma" }],
        pulses: [{ from: "pf", to: "rdma", kind: "payload" }],
        highlight: ["rdma"],
      },
      takeaway: "**RDMA 둘**이 OS가 보는 endpoint입니다",
      narration: "PF마다 RDMA device가 하나씩 붙어서 OSFP 하나가 RDMA endpoint 둘로 보입니다. mlx5 번호는 설명용 예시입니다.",
      mentions: ["RDMA 둘"],
    },
    {
      label: "8→16",
      title: "물리 8개가 논리 16개가 됩니다",
      subtitle: "각 논리 port는 400GbE",
      diagram: {
        nodes: [N("osfp", "OSFP 하나", "800G 물리 port", C[0], R[0], "muted"), N("pf", "PF 두 개", "port당 .0 · .1", C[0], R[1], "muted"), N("rdma", "RDMA 둘", "mlx5 번호는 예시", C[0], R[2], "muted"), N("lg", "400GbE ×2", "논리 port", C[1], R[1], "accent"), N("total", "8 → 16", "물리에서 논리로", C[1], R[2], "accent")],
        edges: [{ from: "pf", to: "lg" }, { from: "lg", to: "total" }],
        highlight: ["lg", "total"],
      },
      takeaway: "**8 → 16**은 물리 OSFP 수의 두 배입니다",
      narration: "OSFP 8개가 각각 400GbE ×2 논리 port로 갈라져 endpoint는 16개입니다. 800G는 물리 port의 능력이지 OS가 보는 endpoint 수가 아닙니다.",
      mentions: ["8 → 16", "400GbE ×2"],
    },
    {
      label: "재확인",
      title: "설정 뒤 cold cycle과 inventory",
      subtitle: "자기 장비에서 직접",
      diagram: {
        nodes: [N("rdma", "RDMA 둘", "mlx5 번호는 예시", C[0], R[0], "muted"), N("total", "8 → 16", "물리에서 논리로", C[1], R[0], "muted"), N("cold", "cold cycle", "전원 껐다 켬", C[0], R[1], "warn"), N("inv", "inventory", "OSFP→RDMA", C[1], R[1], "accent")],
        edges: [{ from: "cold", to: "inv" }],
        highlight: ["cold", "inv"],
      },
      takeaway: "**cold cycle** 뒤 **inventory**를 다시 연결합니다",
      narration: "split 설정은 cold cycle(전원을 완전히 껐다 켬) 뒤에 반영되므로, 그 뒤 OSFP 번호에서 PCI와 netdev, RDMA device까지 inventory로 다시 연결해 manifest에 저장합니다.",
      mentions: ["cold cycle", "inventory"],
    },
  ],
};

export const ADDRESS_HAND_SHORT: ShortExplainerSpec = {
  id: "b300-address-hand",
  tag: "주소 손계산 (node 3 ↔ 7)",
  question: "node 3과 7 사이 /30 주소는 어떻게 나올까?",
  scenes: [
    {
      label: "정렬",
      title: "두 node 번호를 작은 쪽부터 놓습니다",
      subtitle: "방향과 무관한 pair",
      diagram: {
        nodes: [N("pair", "node 3 ↔ 7", "a = 3 · b = 7", C[0], R[0], "accent"), N("sort", "정렬", "작은 쪽이 a", C[1], R[0]), N("o2", "둘째 octet", "아직 모름", C[0], R[1], "muted")],
        edges: [{ from: "pair", to: "sort", dir: "none" }],
        highlight: ["pair"],
      },
      takeaway: "**정렬**하면 3과 7 순서로 고정됩니다",
      narration: "node 3과 7을 작은 쪽부터 a와 b로 정렬해 두면 어느 방향에서 입력해도 같은 pair가 됩니다.",
      mentions: ["정렬"],
    },
    {
      label: "octet",
      title: "둘째 octet은 100 + 10a + b입니다",
      subtitle: "100 + 30 + 7",
      diagram: {
        nodes: [N("pair", "node 3 ↔ 7", "a = 3 · b = 7", C[0], R[0], "muted"), N("sort", "정렬", "작은 쪽이 a", C[1], R[0], "muted"), N("o2", "둘째 octet", "100+30+7 = 137", C[0], R[1], "accent")],
        edges: [{ from: "pair", to: "o2" }],
        pulses: [{ from: "pair", to: "o2", kind: "payload" }],
        highlight: ["o2"],
      },
      takeaway: "**둘째 octet**이 137로 정해집니다",
      narration: "a=3과 b=7을 넣으면 100에 30과 7을 더해 둘째 octet은 137입니다.",
      mentions: ["둘째 octet"],
    },
    {
      label: "link 1",
      title: "link 번호가 셋째 octet이 됩니다",
      subtitle: "첫 논리 link",
      diagram: {
        nodes: [N("o2", "둘째 octet", "100+30+7 = 137", C[0], R[0], "muted"), N("link", "link 번호", "1 또는 2", C[1], R[0]), N("net1", "link 1", "10.137.1.0/30", C[0], R[1], "accent")],
        edges: [{ from: "o2", to: "net1" }, { from: "link", to: "net1", dashed: true }],
        pulses: [{ from: "o2", to: "net1", kind: "payload" }],
        highlight: ["net1", "link"],
      },
      takeaway: "**link 1**의 subnet은 10.137.1.0/30입니다",
      narration: "link 번호 1을 셋째 octet에 넣으면 첫 논리 link의 subnet이 10.137.1.0/30입니다.",
      mentions: ["link 1", "link 번호"],
    },
    {
      label: "link 2",
      title: "같은 cable의 둘째 link는 셋째 octet만 다릅니다",
      subtitle: "논리 link마다 /30 하나",
      diagram: {
        nodes: [N("o2", "둘째 octet", "100+30+7 = 137", C[0], R[0], "muted"), N("link", "link 번호", "1 또는 2", C[1], R[0], "muted"), N("net1", "link 1", "10.137.1.0/30", C[0], R[1], "muted"), N("net2", "link 2", "10.137.2.0/30", C[1], R[1], "accent")],
        edges: [{ from: "o2", to: "net1" }, { from: "link", to: "net2" }],
        pulses: [{ from: "link", to: "net2", kind: "payload" }],
        highlight: ["net2"],
      },
      takeaway: "**link 2**는 10.137.2.0/30입니다",
      narration: "물리 cable 하나가 두 논리 link를 만들므로 link 2에는 셋째 octet만 2로 바꾼 10.137.2.0/30을 줍니다.",
      mentions: ["link 2"],
    },
    {
      label: "host",
      title: "작은 node는 .1, 큰 node는 .2입니다",
      subtitle: "양 끝이 같은 /30",
      diagram: {
        nodes: [N("net1", "link 1", "10.137.1.0/30", C[0], R[0], "muted"), N("net2", "link 2", "10.137.2.0/30", C[1], R[0], "muted"), N("host", "host 주소", "3은 .1 · 7은 .2", C[0], R[1], "store"), N("valid", "validator", "범위 1-8 · 1-2", C[1], R[1], "warn")],
        edges: [{ from: "net1", to: "host" }, { from: "net2", to: "valid", dashed: true }],
        highlight: ["host", "valid"],
      },
      takeaway: "**host 주소**는 .1과 .2이고 **validator**가 범위를 지킵니다",
      narration: "node 3은 각 subnet의 .1, node 7은 .2를 쓰고, 이 규칙은 node 1부터 8과 link 1, 2를 가정하므로 validator가 범위를 제한합니다.",
      mentions: ["host 주소", "validator"],
    },
  ],
};

export const CABLE_FAILURE_SHORT: ShortExplainerSpec = {
  id: "b300-cable-failure",
  tag: "직결망의 장애 범위",
  question: "물리 케이블 하나가 끊기면 무엇이 같이 사라질까?",
  scenes: [
    {
      label: "평상시",
      title: "케이블 하나가 두 논리 path를 나릅니다",
      subtitle: "node 3 ↔ 7",
      diagram: {
        nodes: [N("cable", "물리 케이블", "OSFP 한 쌍", C[0], R[0], "store"), N("p1", "논리 path 1", "400G", C[0], R[1]), N("p2", "논리 path 2", "400G", C[1], R[1])],
        edges: [{ from: "cable", to: "p1" }, { from: "cable", to: "p2" }],
        pulses: [{ from: "cable", to: "p1", kind: "payload" }, { from: "cable", to: "p2", kind: "payload" }],
        highlight: ["cable"],
      },
      takeaway: "**물리 케이블** 하나 위에 **논리 path 1**과 **논리 path 2**가 있습니다",
      narration: "split 구성에서는 물리 케이블 하나가 논리 path 1과 논리 path 2를 함께 나릅니다.",
      mentions: ["물리 케이블", "논리 path 1", "논리 path 2"],
    },
    {
      label: "끊김",
      title: "케이블이 끊기면 두 path가 함께 사라집니다",
      subtitle: "독립된 장애가 아닙니다",
      diagram: {
        nodes: [N("cable", "물리 케이블", "끊김", C[0], R[0], "warn"), N("p1", "논리 path 1", "사라짐", C[0], R[1], "warn"), N("p2", "논리 path 2", "사라짐", C[1], R[1], "warn")],
        edges: [{ from: "cable", to: "p1", dashed: true }, { from: "cable", to: "p2", dashed: true }],
        highlight: ["cable", "p1", "p2"],
      },
      takeaway: "**물리 케이블** 하나의 장애가 두 path를 함께 지웁니다",
      narration: "물리 케이블이 끊기면 그 안의 논리 path 1과 논리 path 2가 함께 사라집니다.",
      mentions: ["물리 케이블"],
    },
    {
      label: "우회",
      title: "여덟 번째 포트가 자동으로 우회하지 않습니다",
      subtitle: "spare wiring과 재구성이 없다면",
      diagram: {
        nodes: [N("cable", "물리 케이블", "끊김", C[0], R[0], "muted"), N("spare", "남은 포트", "자동 우회 없음", C[1], R[0], "warn"), N("p1", "논리 path 1", "사라짐", C[0], R[1], "muted")],
        edges: [{ from: "spare", to: "p1", dashed: true, dir: "none" }],
        highlight: ["spare"],
      },
      takeaway: "**남은 포트**는 자동으로 대신하지 않습니다",
      narration: "별도 spare wiring과 route, communicator 재구성이 없으면 남은 포트가 자동으로 우회하지 않습니다.",
      mentions: ["남은 포트"],
    },
    {
      label: "복구",
      title: "job을 비우고 topology를 바꿔 다시 검증합니다",
      subtitle: "2노드부터",
      diagram: {
        nodes: [N("cable", "job drain", "먼저 비움", C[0], R[0], "accent"), N("spare", "revision", "topology 갱신", C[0], R[1], "accent"), N("p1", "2노드 재검증", "여기서부터 다시", C[0], R[2], "store")],
        edges: [{ from: "cable", to: "spare" }, { from: "spare", to: "p1" }],
        pulses: [{ from: "cable", to: "spare", kind: "request" }, { from: "spare", to: "p1", kind: "request", delay: 0.8 }],
        highlight: ["cable", "spare", "p1"],
      },
      takeaway: "**job drain**, **revision**, **2노드 재검증** 순서로 되돌립니다",
      narration: "job을 drain한 뒤 topology revision을 바꾸고(revision 갱신) 2노드 재검증부터 다시 합니다.",
      mentions: ["job drain", "revision", "2노드 재검증"],
    },
  ],
};
