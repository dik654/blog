import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림: 사건, 관문의 이유, 이름, 내부로 들어가는 절.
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

export const IC_INCIDENT_SHORT: ShortExplainerSpec = {
  id: "gi-head-incident",
  tag: "느린 한 쌍",
  question: "왜 그 쌍만 느릴까?",
  scenes: scenes(
    [
      ["all", "GPU 8장", "8-GPU 노드", 0, 0],
      ["pair", "GPU 4·5", "지연 5배", 1, 1, "warn"],
      ["link", "직접 연결", "있다고 믿음", 1, 2, "muted"],
      ["host", "host 경계", "돌아간 길", 0, 2],
      ["topo", "topology", "실제 길 확인", 0, 3],
    ],
    [["all", "pair"], ["pair", "host"], ["host", "topo"]],
    [
      [2, "증상", "한 쌍만 다섯 배 느리다", "(가정) 8-GPU 노드", "**GPU 4·5**만 지연이 다섯 배다", "GPU 8장 대부분의 peer copy는 정상인데 GPU 4·5 사이만 지연이 다섯 배다.", ["GPU 8장", "GPU 4·5"]],
      [4, "원인", "data는 더 먼 경계를 돌아갔다", "믿은 길과 실제 길", "**직접 연결** 대신 **host 경계**를 돌았다", "두 장치가 직접 연결됐다고 믿었지만 실제 data는 host 경계의 더 먼 길을 돌아가고 있었다.", ["직접 연결", "host 경계"]],
      [5, "확인", "장치 이름 말고 실제 길을 본다", "출발에서 도착까지", "**topology**를 따라가며 확인한다", "빠른 link가 적혀 있어도 특정 pair가 그 길을 쓴다는 뜻은 아니다. buffer가 지나는 실제 topology를 들여다본다.", ["topology"]],
    ],
  ),
};

export const IC_WHY_SHORT: ShortExplainerSpec = {
  id: "gi-head-why",
  tag: "관문을 나누는 이유",
  question: "같은 노드면 경로도 같을까?",
  scenes: scenes(
    [
      ["node", "같은 node", "GPU pair들", 0, 0],
      ["cross", "경계 횟수", "pair마다 다름", 1, 1],
      ["far", "가장 먼 쌍", "느린 rank", 1, 2, "warn"],
      ["coll", "집단 작업", "끝까지 기다림", 0, 2],
      ["avg", "평균·최고값", "한 숫자", 0, 3, "muted"],
      ["mat", "전체 matrix", "모든 pair", 1, 3],
    ],
    [["node", "cross"], ["cross", "far"], ["far", "coll"], ["avg", "mat"]],
    [
      [2, "경계", "같은 node라도 길이는 다르다", "root·socket 경계", "**경계 횟수**가 pair마다 다르다", "같은 node 안의 pair도 baseboard와 PCIe root, socket을 지나는 경계 횟수가 서로 다르다.", ["같은 node", "경계 횟수"]],
      [4, "대기", "집단 작업은 느린 쪽을 기다린다", "가장 먼 pair", "**집단 작업**은 **가장 먼 쌍**을 기다린다", "집단 작업은 가장 먼 쌍과 느린 rank를 기다리기도 한다. 뒤 관문 하나가 늦으면 앞이 빨라도 끝나지 않는다.", ["집단 작업", "가장 먼 쌍"]],
      [6, "matrix", "한 숫자 대신 표 전체를 본다", "topology 전체", "**전체 matrix**로 본다", "평균·최고값 하나는 먼 pair를 가리기 쉽다. topology 전체 matrix를 봐야 한다.", ["평균·최고값", "전체 matrix"]],
    ],
  ),
};

export const IC_NAMES_SHORT: ShortExplainerSpec = {
  id: "gi-head-names",
  tag: "역할과 이름",
  question: "어떤 길의 이름일까?",
  scenes: scenes(
    [
      ["host", "host 통로", "계층형 연결", 0, 0, "muted"],
      ["pcie", "PCIe", "topology", 1, 1],
      ["gpu", "GPU끼리", "고속 직결", 1, 2, "muted"],
      ["nv", "NVLink", "NVSwitch", 0, 2],
      ["nic", "GPU–NIC", "물리적 가까움", 0, 3, "muted"],
      ["gd", "GPUDirect", "사용 여부 확인", 1, 3],
    ],
    [["host", "pcie"], ["gpu", "nv"], ["nic", "gd"]],
    [
      [2, "PCIe", "host 장치를 잇는 통로의 이름", "세대 peak와 실제는 다르다", "**host 통로**는 **PCIe** topology다", "host 주변 장치를 잇는 계층형 host 통로가 PCIe topology다. 세대별 peak와 특정 slot pair가 실제로 내는 값은 다르다.", ["host 통로", "PCIe"]],
      [4, "NVLink", "GPU끼리의 직결에도 이름이 있다", "장착과 사용은 다르다", "**NVLink**는 장착만으로 부족하다", "GPU끼리 직접 잇는 길이 NVLink·NVSwitch다. 장착돼 있어도 process가 그 길을 썼는지는 따로 본다.", ["GPU끼리", "NVLink"]],
      [6, "NIC", "network adapter와의 거리도 이름이 있다", "설정 성공은 별개", "**GPU–NIC** 가까움만으로 성공은 아니다", "GPU–NIC locality는 두 장치가 물리적으로 얼마나 가까운지를 뜻한다. NIC가 GPUDirect 경로로 GPU 메모리를 직접 읽고 쓰는지는 별도로 확인한다. RDMA 설정과 집합 통신의 성공 여부도 따로 살핀다.", ["GPU–NIC", "GPUDirect"]],
    ],
  ),
};

export const IC_MECH_SHORT: ShortExplainerSpec = {
  id: "gi-head-mech",
  tag: "내부로 내려가기",
  question: "무엇부터 대조할까?",
  scenes: scenes(
    [
      ["mat", "topology 표", "matrix", 0, 0],
      ["pair", "pair 전송", "실제 측정", 1, 1],
      ["rank", "rank 배치", "어느 장치", 1, 2],
      ["out", "node 밖", "collective", 0, 2],
    ],
    [["mat", "pair"], ["pair", "rank"], ["rank", "out"]],
    [
      [2, "대조", "표와 실제 전송을 맞춰 본다", "matrix와 측정", "**topology 표**와 **pair 전송**을 대조한다", "먼저 topology 표의 관계와 pair 전송 결과를 나란히 놓고 대조한다.", ["topology 표", "pair 전송"]],
      [3, "배치", "그다음 rank가 놓인 자리를 본다", "배치와 물리 길", "**rank 배치**를 물리 길에 맞춘다", "대조한 결과 위에 rank 배치를 얹어 어느 장치끼리 통신하는지 본다.", ["rank 배치"]],
      [4, "node 밖", "마지막으로 node 밖 결과까지 잇는다", "collective 결과", "**node 밖** collective까지 확인한다", "같은 판단을 node 밖 collective 결과까지 한 층씩 이어 간다.", ["node 밖"]],
    ],
  ),
};
