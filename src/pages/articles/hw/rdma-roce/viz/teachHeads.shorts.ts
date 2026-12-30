import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림: 사건, 경로, 숫자, 관문의 이유, 이름, 내부로 들어가는 절.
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

export const RDMA_INCIDENT_SHORT: ShortExplainerSpec = {
  id: "rdma-incident",
  tag: "켜진 port",
  question: "왜 전송이 안 될까?",
  scenes: scenes(
    [
      ["nic", "두 adapter", "link ACTIVE", 0, 0],
      ["addr", "주소 종류", "설정과 다름", 1, 1, "warn"],
      ["conn", "연결 실패", "만들지 못함", 1, 2, "warn"],
      ["sock", "socket 경로", "느린 우회", 0, 2],
      ["ctl", "CPU 준비", "권한·queue", 0, 3, "store"],
      ["move", "NIC 전송", "완료 알림", 1, 3],
    ],
    [["nic", "addr"], ["addr", "conn"], ["conn", "sock"], ["ctl", "move"]],
    [
      [2, "어긋남", "link는 켜졌는데 주소가 달랐다", "(가정) 두 node", "**두 adapter**의 **주소 종류**가 어긋났다", "두 adapter의 link는 모두 ACTIVE였지만 한쪽이 고른 주소 종류가 상대 설정과 달랐다.", ["두 adapter", "주소 종류"]],
      [4, "우회", "연결 대신 느린 길로 물러났다", "상위 library", "**연결 실패** 뒤 **socket 경로**를 탔다", "연결 실패가 나자 상위 library는 느린 socket 경로로 물러났다.", ["연결 실패", "socket 경로"]],
      [6, "계약", "RDMA는 준비와 전송이 나뉜다", "CPU와 adapter", "**CPU 준비** 뒤에 **NIC 전송**이 온다", "CPU 준비로 memory 범위와 권한, queue를 갖춰야 NIC 전송이 그 계약 안에서 data를 옮기고 완료를 알린다.", ["CPU 준비", "NIC 전송"]],
    ],
  ),
};

export const RDMA_PATH_SHORT: ShortExplainerSpec = {
  id: "rdma-path",
  tag: "보내기 전 준비",
  question: "무엇부터 맞출까?",
  scenes: scenes(
    [
      ["mr", "memory 등록", "범위·권한", 0, 0],
      ["addr", "주소·route", "양쪽 합의", 1, 1],
      ["q", "작업 queue", "일을 넣음", 1, 2],
      ["cq", "완료 기록", "읽어 확인", 0, 2],
      ["fab", "fabric 정책", "loss·혼잡", 0, 3, "store"],
    ],
    [["mr", "addr"], ["addr", "q"], ["q", "cq"]],
    [
      [2, "등록", "memory와 주소부터 맞춘다", "두 endpoint", "**memory 등록** 뒤 **주소·route**를 맞춘다", "보내고 받을 범위를 memory 등록으로 고정하고 권한 값을 만든다. 두 endpoint는 주소·route를 합의한다.", ["memory 등록", "주소·route"]],
      [4, "작업", "일을 넣고 완료 기록을 읽는다", "queue와 완료", "**작업 queue**에 넣고 **완료 기록**을 읽는다", "작업을 작업 queue에 넣고 adapter가 남긴 완료 기록을 읽는다.", ["작업 queue", "완료 기록"]],
      [5, "fabric", "host 밖 정책도 맞아야 한다", "세 단계로 나눠 본다", "**fabric 정책**까지 맞아야 한다", "loss와 congestion을 다루는 fabric 정책은 host 바깥까지 맞아야 한다. port 켜짐, verbs 성공, GPU collective의 선택은 따로 본다.", ["fabric 정책"]],
    ],
  ),
};

export const RDMA_NUMBER_SHORT: ShortExplainerSpec = {
  id: "rdma-number",
  tag: "400과 0",
  question: "표기 속도면 정상일까?",
  scenes: scenes(
    [
      ["link", "물리 link", "400Gb/s", 0, 0],
      ["addr", "주소 어긋남", "첫 요청", 1, 1, "warn"],
      ["fail", "연결 전 실패", "전송 시작 전", 1, 2, "warn"],
      ["pay", "payload", "0", 0, 2, "store"],
    ],
    [["link", "addr"], ["addr", "fail"], ["fail", "pay"]],
    [
      [2, "요청", "link는 올라왔지만 주소가 어긋났다", "(가정) 400Gb/s", "**물리 link**와 **주소 어긋남**은 따로다", "물리 link는 400Gb/s로 올라왔는데 첫 요청에서 주소 어긋남이 있다.", ["물리 link", "400Gb/s", "주소 어긋남"]],
      [3, "실패", "첫 요청이 연결 전에 실패한다", "전송 전", "**연결 전 실패**가 난다", "첫 요청은 연결 전 실패로 끝난다.", ["연결 전 실패"]],
      [4, "0", "옮긴 양은 0이다", "nominal rate는 증거가 아니다", "**payload**는 0이다", "그래서 application payload는 0이다. 표기 속도를 정상의 증거로 쓰지 않는다.", ["payload", "0"]],
    ],
  ),
};

export const RDMA_WHY_SHORT: ShortExplainerSpec = {
  id: "rdma-why",
  tag: "관문을 나누는 이유",
  question: "복사가 줄어들면 충분할까?",
  scenes: scenes(
    [
      ["copy", "CPU copy", "줄어든다", 0, 0],
      ["ctl", "CPU control", "남는다", 1, 1],
      ["host", "host software", "등록·복구", 1, 2],
      ["two", "host 두 대", "설정 일치", 0, 2],
      ["fab", "fabric 정책", "서로 다름", 0, 3, "warn"],
      ["tail", "tail·pause", "커질 수 있음", 1, 3, "warn"],
    ],
    [["copy", "ctl"], ["ctl", "host"], ["two", "fab"], ["fab", "tail"]],
    [
      [2, "책임", "copy는 줄어도 통제는 남는다", "data와 control", "**CPU control**은 사라지지 않는다", "data movement에서 CPU copy를 줄여도 CPU control 책임은 남는다.", ["CPU copy", "CPU control"]],
      [4, "관리", "수명과 복구는 software 몫이다", "key·queue", "**host software**의 몫이고 **host 두 대**를 맞춘다", "등록과 key, queue의 수명, 오류 복구는 여전히 host software의 몫이다. host 두 대의 설정도 서로 맞아야 한다.", ["host software", "host 두 대"]],
      [6, "fabric", "끝단이 맞아도 망이 다를 수 있다", "switch 증거도 본다", "**fabric 정책**이 다르면 **tail·pause**가 커진다", "host 두 대의 설정이 맞아도 fabric 정책이 다르면 tail·pause가 커질 수 있다. endpoint와 switch의 증거를 함께 본다.", ["host 두 대", "fabric 정책", "tail·pause"]],
    ],
  ),
};

export const RDMA_NAMES_SHORT: ShortExplainerSpec = {
  id: "rdma-names",
  tag: "역할과 이름",
  question: "무엇이라고 부를까?",
  scenes: scenes(
    [
      ["pin", "고정 memory", "NIC가 접근", 0, 0, "muted"],
      ["mr", "MR key", "등록", 1, 1],
      ["pairq", "제출·완료", "한 쌍", 1, 2, "muted"],
      ["qp", "QP·CQ", "queue", 0, 2],
      ["eth", "Ethernet", "RDMA 방식", 0, 3, "muted"],
      ["roce", "RoCEv2", "GID", 1, 3],
    ],
    [["pin", "mr"], ["pairq", "qp"], ["eth", "roce"]],
    [
      [2, "MR", "접근하도록 고정한 memory의 이름", "권한과 수명", "**MR key**가 틀리면 실패한다", "NIC가 직접 접근하는 고정 memory는 memory registration으로 만들고 MR key를 받는다. key의 권한이나 수명이 틀리면 link 상태와 무관하게 실패한다.", ["고정 memory", "MR key"]],
      [4, "queue", "작업과 완료의 쌍에도 이름이 있다", "만든 것과 성공은 다르다", "**QP·CQ**가 있어도 성공은 아니다", "제출·완료를 맡는 쌍이 Queue Pair와 Completion Queue, 곧 QP·CQ다. 만들어졌다고 peer 연결과 payload 성공까지 된 것은 아니다.", ["제출·완료", "QP·CQ"]],
      [6, "RoCE", "Ethernet 위의 RDMA에 붙는 이름", "ACTIVE와 별개", "**RoCEv2**는 GID를 따로 본다", "Ethernet 위에서 동작하는 RDMA 방식이 RoCEv2다. port ACTIVE와 올바른 GID·route·loss policy는 따로 확인한다.", ["Ethernet", "RoCEv2"]],
    ],
  ),
};

export const RDMA_MECH_SHORT: ShortExplainerSpec = {
  id: "rdma-mech",
  tag: "올라가는 순서",
  question: "무엇이 먼저일까?",
  scenes: scenes(
    [
      ["same", "같은 조건", "device·port·주소", 0, 0],
      ["verbs", "2-node verbs", "먼저 통과", 1, 1],
      ["nccl", "NCCL", "transport", 1, 2],
      ["app", "app 성능", "마지막", 0, 2],
    ],
    [["same", "verbs"], ["verbs", "nccl"], ["nccl", "app"]],
    [
      [2, "verbs", "두 node 사이 verbs부터 통과한다", "같은 device·port", "**2-node verbs**가 먼저다", "같은 조건, 곧 같은 device·port·주소로 2-node verbs를 먼저 통과시킨다.", ["같은 조건", "2-node verbs"]],
      [3, "NCCL", "통과한 뒤 collective 경로를 본다", "transport", "그다음이 **NCCL** transport다", "verbs가 통과한 뒤에야 NCCL transport로 올라간다.", ["NCCL"]],
      [4, "app", "마지막에 application 성능이다", "맨 위 층", "**app 성능**은 맨 뒤다", "마지막으로 application의 app 성능을 본다.", ["app 성능"]],
    ],
  ),
};
