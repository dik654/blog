// 장면 1 overview, 장면 2 case, 장면 3 ordered-replay, 장면 4 process-slot, 장면 5 boundary, 장면 6 cost, 장면 7 skip-slot-cache, 장면 8 failure-boundary, 장면 9 evidence, 장면 10 self-check
import {
  SHORT_COL as C,
  SHORT_ROW as R,
  type ShortDiagram,
  type ShortExplainerSpec,
  type ShortNode,
} from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];

// 위의 세 칸(현재 시간 칸 → 빈 슬롯 → 다음 시간 칸)은 장 흐름 그림의 이름을 그대로 쓰고 끝까지 남긴다.
// 아래 두 칸만 절마다 바뀐다.
function scene(roles: readonly [string, string, string], extra: readonly Box[] = []): ShortDiagram {
  const top: ShortNode[] = [
    { id: "now", label: "현재 시간 칸", role: roles[0], x: C[0], y: R[0], tone: "base" },
    { id: "empty", label: "빈 슬롯", role: roles[1], x: C[1], y: R[0], tone: "accent" },
    { id: "next", label: "다음 시간 칸", role: roles[2], x: C[1], y: R[1], tone: "store" },
  ];
  const more: ShortNode[] = extra.map(([label, role, tone], i) => ({
    id: "extra" + i, label, role, x: C[i], y: R[2], tone: tone ?? "base",
  }));
  const edges = [{ from: "now", to: "empty" }, { from: "empty", to: "next" }];
  return {
    zoom: { path: ["4권 합의 노드", "1부 시간과 상태", "2장 시간 처리"], origin: { x: 222, y: 25 } },
    nodes: [...top, ...more],
    edges,
    pulses: edges.map((edge, i) => ({ ...edge, kind: "payload" as const, delay: i * 0.18 })),
    highlight: more.length ? more.map((node) => node.id) : ["empty"],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-psl",
  tag: "슬롯 처리",
  question: "빈 슬롯은 어떻게 지날까?",
  scenes: [
    {
      label: "전체",
      title: "slot 30의 상태가 slot 33 앞까지 간다",
      subtitle: "31과 32에는 block이 없다.",
      diagram: scene(["slot 30", "31 · 32", "slot 33"]),
      takeaway: "**빈 슬롯**도 건너뛰지 않고 한 칸씩 처리한다.",
      narration: "현재 시간 칸의 상태가 빈 슬롯을 지나 다음 시간 칸으로 간다.",
      mentions: ["현재 시간 칸", "빈 슬롯", "다음 시간 칸"],
    },
    {
      label: "입력",
      title: "출발값과 목표값을 정한다",
      subtitle: "mainnet preset의 길이를 예로 쓴다.",
      diagram: scene(["state.slot 30", "block 없음", "block.slot 33"], [["에폭 길이", "E = 32"], ["기록 칸 수", "H = 8,192"]]),
      takeaway: "**에폭 길이**와 **기록 칸 수**를 정해 둔다.",
      narration: "에폭 길이는 32이고 최근 root의 기록 칸 수는 8,192다.",
      mentions: ["에폭 길이", "기록 칸 수"],
    },
    {
      label: "반복",
      title: "같은 순서를 세 번 되풀이한다",
      subtitle: "ProcessSlotsCore의 반복이다.",
      diagram: scene(["slot 30", "31 · 32", "slot 33"], [["root 기록", "ProcessSlot"], ["칸 올리기", "SetSlot"]]),
      takeaway: "**root 기록**을 먼저 하고 **칸 올리기**를 한다.",
      narration: "root 기록과 칸 올리기 사이에는 에폭 경계 확인이 들어간다.",
      mentions: ["root 기록", "칸 올리기"],
    },
    {
      label: "한 칸",
      title: "두 root를 같은 번호 칸에 적는다",
      subtitle: "slot 30은 30번 칸이다.",
      diagram: scene(["30번 칸", "31·32번 칸", "33 처리 전"], [["상태 root", "먼저 적기"], ["block root", "헤더 채운 뒤"]]),
      takeaway: "**상태 root**로 헤더를 채운 뒤 **block root**를 구한다.",
      narration: "상태 root를 먼저 적고, 비어 있던 헤더를 채워 block root를 적는다.",
      mentions: ["상태 root", "block root"],
    },
    {
      label: "경계",
      title: "slot 31에서 에폭을 정산한다",
      subtitle: "다음 칸 32가 새 에폭의 시작이다.",
      diagram: scene(["slot 30", "31에서 경계", "slot 33"], [["에폭 정산", "32 올리기 전"], ["포크 확인", "32 올린 뒤"]]),
      takeaway: "**에폭 정산**은 올리기 전, **포크 확인**은 올린 뒤다.",
      narration: "에폭 정산을 마치고 slot 번호를 올린 다음에 포크 확인을 한다.",
      mentions: ["에폭 정산", "포크 확인"],
    },
    {
      label: "횟수",
      title: "몇 번 일하는지 센다",
      subtitle: "c=30, t=33, E=32의 사례다.",
      diagram: scene(["c = 30", "세 번 처리", "t = 33"], [["slot 처리", "3번"], ["에폭 처리", "1번"]]),
      takeaway: "**slot 처리**는 3번, **에폭 처리**는 1번이다.",
      narration: "slot 처리 횟수와 에폭 처리 횟수는 따로 세며, 이 값이 실행 시간은 아니다.",
      mentions: ["slot 처리", "에폭 처리", "3번", "1번"],
    },
    {
      label: "캐시",
      title: "계산해 둔 중간 상태를 다시 쓴다",
      subtitle: "프로세스 메모리의 작은 캐시다.",
      diagram: scene(["slot + header", "긴 빈 구간", "목표 slot"], [["캐시 key", "slot+header"], ["상태 사본", "LRU 8칸", "store"]]),
      takeaway: "**캐시 key**가 같으면 **상태 사본**을 다시 쓴다.",
      narration: "캐시 key에 header root가 들어가 다른 포크의 상태 사본과 섞이지 않는다.",
      mentions: ["캐시 key", "상태 사본"],
    },
    {
      label: "멈춤",
      title: "중간에 실패하면 도달이 아니다",
      subtitle: "root·에폭·포크 처리의 오류다.",
      diagram: scene(["slot 30", "중간 오류", "33 도달 아님"], [["오류", "해당 칸 중단", "warn"], ["재시작", "캐시 사라짐", "warn"]]),
      takeaway: "**오류**나 **재시작** 뒤에도 원래 순서를 따라야 한다.",
      narration: "오류가 나면 목표에 닿았다고 치지 않는다. 재시작으로 캐시가 사라지면 다시 계산한다.",
      mentions: ["오류", "재시작"],
    },
    {
      label: "근거",
      title: "규격과 구현을 나누어 확인한다",
      subtitle: "판과 커밋을 고정한다.",
      diagram: scene(["slot 30", "설명용 사례", "slot 33"], [["합의 규격", "순서"], ["Prysm 코드", "v7.3.1"]]),
      takeaway: "**합의 규격**은 순서를, **Prysm 코드**는 구현을 보여 준다.",
      narration: "합의 규격과 Prysm 코드를 확인했고 실제 처리 시간은 측정하지 않았다.",
      mentions: ["합의 규격", "Prysm 코드"],
    },
    {
      label: "되짚기",
      title: "빈 슬롯을 지난 순서를 말해 본다",
      subtitle: "slot 30에서 33까지를 다시 따라간다.",
      diagram: scene(["slot 30", "31 · 32", "slot 33"], [["순서 말하기", "root부터"], ["이유 말하기", "왜 먼저일까"]]),
      takeaway: "**순서 말하기**와 **이유 말하기**로 확인한다.",
      narration: "순서 말하기를 마치면 이유 말하기로 각 순서가 왜 그런지 답해 본다.",
      mentions: ["순서 말하기", "이유 말하기"],
    },
  ],
};
