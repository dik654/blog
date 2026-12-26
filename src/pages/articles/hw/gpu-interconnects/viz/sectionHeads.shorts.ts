import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 2개: "Buffer 하나가 … 경계를 지난다" 절(pathVisual)과 interconnect 절.
 * overview 절은 PathFlowViz를 h2 바로 아래로 올렸고, 숫자 절은 InterconnectBarrierViz가 이미 있다.
 * 값은 모두 본문에 있는 것이다.
 */
type Item = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortNode["tone"]];
/** [보일 상자 수, 버튼, 제목, 부제, 결론, 설명, 설명이 부르는 상자 이름] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string, mentions: readonly string[]];
type Link = readonly [from: string, to: string];

function scenes(items: readonly Item[], links: readonly Link[], beats: readonly Beat[]): ShortScene[] {
  let before = 0;
  return beats.map(([use, label, title, subtitle, takeaway, narration, mentions]) => {
    const nodes: ShortNode[] = items.slice(0, use).map(([id, l, role, col, row, tone], i) => ({
      id,
      label: l,
      role,
      x: C[col],
      y: R[row],
      tone: tone ?? (i >= before ? "accent" : "base"),
    }));
    const shown = new Set(nodes.map((n) => n.id));
    const edges = links.filter(([a, b]) => shown.has(a) && shown.has(b)).map(([from, to]) => ({ from, to }));
    const fresh = nodes.slice(before).map((n) => n.id);
    const pulse = edges.filter((e) => fresh.includes(e.to)).at(-1);
    before = use;
    return {
      label,
      title,
      subtitle,
      diagram: { nodes, edges, pulses: pulse ? [{ ...pulse, kind: "payload" as const }] : [], highlight: fresh },
      takeaway,
      narration,
      mentions,
    };
  });
}

export const PATH_HEAD_SHORT: ShortExplainerSpec = {
  id: "gi-head-path",
  tag: "buffer의 길",
  question: "어디를 건너갈까?",
  scenes: scenes(
    [
      ["buf", "buffer 하나", "출발 장치", 0, 0],
      ["in", "같은 묶음", "장치·보드 안", 1, 1],
      ["host", "host 통로", "길이 다르다", 1, 2],
      ["net", "NIC·fabric", "다른 node면", 0, 2],
      ["rank", "rank 배치", "어긋나면 대기", 0, 3, "warn"],
      ["meas", "측정값", "따로 확인", 1, 3],
    ],
    [["buf", "in"], ["in", "host"], ["host", "net"]],
    [
      [2, "묶음 안", "출발한 buffer가 같은 묶음 안에서 움직인다", "가장 짧은 길", "**buffer 하나**의 첫 길은 **같은 묶음** 안이다", "buffer 하나가 출발 장치를 떠난다. 상대가 같은 묶음 안에 있으면 장치와 보드 안에서 옮긴다.", ["buffer 하나", "같은 묶음"]],
      [4, "밖으로", "host를 건너고 node를 벗어나면 길이 는다", "경계가 하나씩 더해진다", "**host 통로**를 지나면 **NIC·fabric**이 더해질 수 있다", "host 확장 통로를 지나면 묶음 안과는 길이 다르다. 상대가 다른 node에 있으면 NIC·fabric 경로까지 더해진다. 그림의 host 통로가 그 확장 통로다.", ["host 통로", "NIC·fabric"]],
      [6, "확인", "배치가 길과 어긋나면 모두가 기다린다", "연결 가능성과 실측은 다르다", "**rank 배치**와 **측정값**을 함께 본다", "rank 배치가 물리 경로와 어긋나면 가장 먼 pair 때문에 collective 전체가 기다린다. 연결 가능성, 고른 경로, 측정값은 따로 확인한다.", ["rank 배치", "측정값"]],
    ],
  ),
};

export const INTERCONNECT_HEAD_SHORT: ShortExplainerSpec = {
  id: "gi-head-link",
  tag: "장치 밖 경로",
  question: "1 GiB는 얼마나 걸릴까?",
  scenes: scenes(
    [
      ["buf", "버퍼 1 GiB", "원격 GPU로", 0, 0],
      ["net", "network", "50 GB/s", 1, 1],
      ["pcie", "PCIe x16", "63.0 GB/s", 0, 1],
      ["floor", "하한 21.5ms", "실측 아님", 0, 2],
      ["topo", "PIX·SYS", "거리표", 1, 0],
      ["nv", "NVLink", "지원 peer만", 1, 2],
      ["list", "연결표·허용", "먼저 기록", 0, 3],
      ["run", "실제 전송", "지연·대역폭", 1, 3],
    ],
    [["buf", "net"], ["net", "pcie"], ["pcie", "floor"], ["list", "run"]],
    [
      [2, "원격", "1 GiB가 원격 GPU까지 간다", "400 Gb/s network", "**network**는 50 GB/s다", "버퍼 1 GiB를 원격 GPU로 보낸다. 400 Gb/s network는 byte로 바꾸면 50 GB/s다.", ["버퍼 1 GiB", "network"]],
      [4, "하한", "좁은 구간이 이상적 하한을 정한다", "PCIe 5.0 x16 raw", "**PCIe x16**보다 좁은 network로 **하한 21.5ms**", "PCIe x16의 한 방향 raw 상한은 63.0 GB/s라서 network가 더 좁다. 그래서 하한 21.5ms가 나오는데 header·queue·retry를 뺀 값이다.", ["PCIe x16", "하한 21.5ms"]],
      [5, "topology", "같은 x16도 지나는 길이 다르다", "nvidia-smi topo -m", "**PIX·SYS** 표기는 거리표다", "GPU 사이에 switch만 있는지 CPU 사이 연결까지 건너는지를 PIX·SYS 같은 표기가 알려 준다. bandwidth 측정값은 아니다.", ["PIX·SYS"]],
      [6, "NVLink", "NVLink는 지원 peer 사이의 별도 길", "node 밖은 다시 HCA", "**NVLink**는 지원 peer 사이에만 있다", "NVLink는 지원하는 peer 사이의 별도 경로다. node 밖으로 나가면 다시 PCIe와 network를 지난다.", ["NVLink"]],
      [8, "측정", "표기를 본 뒤에는 실제로 보내 본다", "연결표에서 전송까지", "**연결표·허용** 다음에 **실제 전송**", "연결표·허용 여부를 먼저 적고, 그다음 pair마다 실제 전송의 지연과 대역폭을 잰다.", ["연결표·허용", "실제 전송"]],
    ],
  ),
};
