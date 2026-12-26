import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림: 사건, 경로, 관문의 이유, 이름, 내부로 들어가는 절.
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

export const COLL_INCIDENT_SHORT: ShortExplainerSpec = {
  id: "coll-incident",
  tag: "멈춘 합계",
  question: "왜 모두 멈췄을까?",
  scenes: scenes(
    [
      ["all", "16개 process", "같은 합계 연산", 0, 0],
      ["odd", "rank 하나", "크기·순서 다름", 1, 1, "warn"],
      ["rest", "나머지 15", "완료 대기", 1, 2],
      ["out", "timeout", "끝나지 않음", 0, 2, "warn"],
      ["agree", "같은 계약", "개수·순서", 0, 3, "store"],
    ],
    [["all", "odd"], ["odd", "out"], ["rest", "out"]],
    [
      [2, "어긋남", "rank 하나만 계약이 달랐다", "(가정) 16개 process", "**rank 하나**의 크기나 순서가 달랐다", "16개 process가 같은 합계 연산에 들어갔는데 rank 하나만 buffer 크기나 호출 순서가 달랐다.", ["16개 process", "rank 하나"]],
      [4, "timeout", "나머지는 기다리다 끝났다", "완료가 오지 않는다", "**나머지 15**개는 **timeout**을 만났다", "나머지 15개는 완료를 기다리다가 timeout이 났다.", ["나머지 15", "timeout"]],
      [5, "합의", "공동 연산은 먼저 합의해야 한다", "파일 복사와 다르다", "**같은 계약**에 먼저 합의한다", "모든 참여자가 같은 계약, 곧 연산·개수·자료형·순서에 합의해야 한다. 그다음 node 안팎의 경로를 지나 결과를 함께 받는다.", ["같은 계약"]],
    ],
  ),
};

export const COLL_PATH_SHORT: ShortExplainerSpec = {
  id: "coll-path",
  tag: "조각의 길",
  question: "조각은 어떻게 모일까?",
  scenes: scenes(
    [
      ["buf", "buffer", "한 process", 0, 0],
      ["nb", "이웃", "부분 결과", 1, 1],
      ["end", "최종 결과", "모두에게", 1, 2],
      ["topo", "길 선택", "크기·topology", 0, 2],
      ["slow", "느린 rank", "전체 시간", 0, 3, "warn"],
    ],
    [["buf", "nb"], ["nb", "end"], ["topo", "slow"]],
    [
      [2, "합치기", "조각이 이웃으로 건너가 합쳐진다", "부분 결과", "**buffer**는 **이웃**에서 합쳐진다", "한 process의 buffer는 이웃으로 건너가 부분 결과와 합쳐진다.", ["buffer", "이웃"]],
      [3, "돌려주기", "되풀이하면 모두가 결과를 받는다", "정해진 순서", "**최종 결과**를 모두가 손에 쥔다", "정해진 순서대로 되풀이하면 모든 참여자가 최종 결과를 손에 쥔다.", ["최종 결과"]],
      [5, "변수", "길은 바뀌고 느린 곳이 끝을 정한다", "socket·rail 오류", "**느린 rank**가 전체 시간을 정하기도 한다", "algorithm은 message 크기와 topology를 보고 길 선택을 바꾼다. 느린 rank나 socket fallback, rail 오류 하나가 전체 완료 시간을 정하기도 한다.", ["길 선택", "느린 rank"]],
    ],
  ),
};

export const COLL_WHY_SHORT: ShortExplainerSpec = {
  id: "coll-why",
  tag: "관문을 나누는 이유",
  question: "통과하면 끝일까?",
  scenes: scenes(
    [
      ["con", "계약", "하나만 어긋남", 0, 0, "warn"],
      ["stop", "전체 정지", "성능과 무관", 1, 1],
      ["alg", "algorithm", "길이 바뀜", 1, 2],
      ["hop", "link 횟수", "payload 이동", 0, 2],
      ["app", "app 대역폭", "보이는 값", 0, 3],
      ["wire", "link 사용량", "다른 숫자", 1, 3],
    ],
    [["con", "stop"], ["alg", "hop"], ["app", "wire"]],
    [
      [2, "정확성", "계약이 먼저다", "bandwidth보다 앞", "**계약**이 어긋나면 **전체 정지**다", "참여자의 계약이 하나만 어긋나도 network 성능과 상관없이 전체 정지가 올 수 있다.", ["계약", "전체 정지"]],
      [4, "algorithm", "algorithm이 바뀌면 이동이 달라진다", "payload가 지나는 횟수", "**algorithm**이 **link 횟수**를 바꾼다", "algorithm이 바뀌면 payload가 link를 지나는 link 횟수도 달라진다.", ["algorithm", "link 횟수"]],
      [6, "두 숫자", "두 대역폭은 같지 않다", "따로 읽는다", "**app 대역폭**과 **link 사용량**은 다르다", "그래서 app 대역폭과 물리 link 사용량은 같은 숫자로 읽을 수 없다.", ["app 대역폭", "link 사용량"]],
    ],
  ),
};

export const COLL_NAMES_SHORT: ShortExplainerSpec = {
  id: "coll-names",
  tag: "역할과 이름",
  question: "누가 무엇을 맡을까?",
  scenes: scenes(
    [
      ["num", "참여 번호", "process", 0, 0, "muted"],
      ["rank", "Rank", "communicator", 1, 1],
      ["sum", "합쳐 주기", "모두에게", 1, 2, "muted"],
      ["allr", "All-reduce", "공동 연산", 0, 2],
      ["lib", "실행 library", "GPU 배치에 맞춤", 0, 3, "muted"],
      ["nccl", "NCCL", "collective", 1, 3],
    ],
    [["num", "rank"], ["sum", "allr"], ["lib", "nccl"]],
    [
      [2, "Rank", "참여 번호에 붙는 이름", "GPU 수와 다를 수 있다", "**참여 번호**가 **Rank**다", "공동 연산에 참여하는 process의 참여 번호가 Rank이고, 그 묶음이 communicator다. GPU 수와 rank 배치가 늘 일대일은 아니다.", ["참여 번호", "Rank"]],
      [4, "연산", "합쳐서 돌려주는 연산의 이름", "공식도 다르다", "**All-reduce**는 점대점 전송이 아니다", "모든 입력을 합쳐 모두에게 돌려주는 연산이 All-reduce다. point-to-point 전송의 bandwidth 공식을 그대로 쓸 수 없다.", ["All-reduce"]],
      [6, "NCCL", "실행을 맡는 library의 이름", "launcher는 따로", "**NCCL**은 launcher를 대신하지 않는다", "GPU topology에 맞춰 collective를 실행하는 실행 library가 NCCL이다. process launcher나 scheduler, fabric 설정 전체를 대신하지는 않는다.", ["NCCL", "실행 library"]],
    ],
  ),
};

export const COLL_MECH_SHORT: ShortExplainerSpec = {
  id: "coll-mech",
  tag: "넓혀 가며 승인",
  question: "어떤 순서로 넓힐까?",
  scenes: scenes(
    [
      ["one", "1 node", "먼저 확인", 0, 0],
      ["two", "2 node", "첫 확장", 1, 1],
      ["four", "4 node", "더 넓게", 1, 2],
      ["full", "전체 node", "마지막 규모", 0, 2],
      ["see", "함께 승인", "정확성·시간", 0, 3],
      ["wire", "wire counter", "실제 link", 1, 3, "store"],
    ],
    [["one", "two"], ["two", "four"], ["four", "full"], ["full", "see"], ["see", "wire"]],
    [
      [2, "시작", "작은 규모에서 먼저 맞춘다", "1에서 2로", "**1 node** 다음에 **2 node**다", "1 node에서 먼저 확인한 뒤 2 node로 넓힌다.", ["1 node", "2 node"]],
      [4, "확장", "통과한 뒤에 전체로 넓힌다", "4에서 전체로", "**전체 node**는 마지막에 간다", "그다음 4 node를 거쳐 전체 node까지 넓혀 간다.", ["4 node", "전체 node"]],
      [6, "승인", "규모마다 네 가지를 함께 본다", "정확성·transport·시간", "**함께 승인**하고 **wire counter**도 본다", "정확성과 실제 transport, rank별 시간을 wire counter와 함께 승인한다.", ["함께 승인", "wire counter"]],
    ],
  ),
};
