import {
  SHORT_COL as C,
  SHORT_ROW as R,
  type ShortDiagram,
  type ShortExplainerSpec,
  type ShortNode,
} from "../../../../../components/viz/short-explainer-types.ts";

// 절 머리 그림. 왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 순서로 상자를 하나씩 밝힌다.
type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const POS = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;

// 아직 다루지 않은 상자는 흐리게 먼저 깔아 두어 무대 크기가 장면마다 같다.
function draw(boxes: readonly Box[], count: number, mark?: string): ShortDiagram {
  const nodes: ShortNode[] = boxes.map(([label, role, tone], i) => ({
    id: "n" + i, label, role, x: C[POS[i][0]], y: R[POS[i][1]], tone: i < count ? (tone ?? "base") : "muted",
  }));
  const edges = nodes.slice(1, 4).map((node, i) => ({ from: nodes[i].id, to: node.id, dashed: i + 1 >= count }));
  const reading = edges.filter((edge) => !edge.dashed).slice(-1);
  return {
    nodes,
    edges,
    pulses: reading.map(({ from, to }) => ({ from, to, kind: "payload" as const })),
    marks: mark ? [{ x: 144, y: 173, text: mark, tone: "accent" }] : undefined,
    highlight: [nodes[count - 1].id],
  };
}

const CASE: readonly Box[] = [
  ["현재 상태", "slot 30", "accent"],
  ["빈 슬롯", "31 · 32"],
  ["목표", "slot 33", "store"],
  ["순서 조건", "root 먼저"],
  ["에폭 길이", "E = 32"],
  ["기록 칸 수", "H = 8,192"],
];

export const PSL_CASE: ShortExplainerSpec = {
  id: "psl-case",
  tag: "입력",
  question: "무엇을 들고 출발할까?",
  scenes: [
    {
      label: "출발점",
      title: "slot 30의 상태에서 출발한다",
      subtitle: "block 30을 적용한 뒤의 상태다.",
      diagram: draw(CASE, 2),
      takeaway: "**현재 상태**와 그 뒤의 빈 슬롯이 출발 조건이다.",
      narration: "현재 상태의 slot은 30이고, 뒤따르는 빈 슬롯 31과 32에는 block이 없다.",
      mentions: ["현재 상태", "빈 슬롯"],
    },
    {
      label: "목표",
      title: "block 33을 적용하기 전까지 간다",
      subtitle: "빈 슬롯에도 slot 처리는 실행한다.",
      diagram: draw(CASE, 3),
      takeaway: "**목표**는 block 33의 작업을 적용하기 전 slot 33이다.",
      narration: "목표에 닿을 때까지 slot을 한 칸씩 올린다.",
      mentions: ["목표"],
    },
    {
      label: "고정값",
      title: "두 길이를 정해 둔다",
      subtitle: "설명용 입력이며 preset이 정하는 값이다.",
      diagram: draw(CASE, 6),
      takeaway: "**에폭 길이**는 32, **기록 칸 수**는 8,192다.",
      narration: "에폭 길이는 경계를 정하고 기록 칸 수는 root를 적을 위치를 정한다. 지킬 순서 조건은 root 먼저다.",
      mentions: ["에폭 길이", "기록 칸 수", "순서 조건"],
    },
  ],
};

const LOOP: readonly Box[] = [
  ["root 기록", "ProcessSlot", "accent"],
  ["에폭 확인", "ProcessEpoch"],
  ["칸 올리기", "SetSlot"],
  ["포크 확인", "UpgradeState"],
];

export const PSL_LOOP: ShortExplainerSpec = {
  id: "psl-loop",
  tag: "반복 한 번",
  question: "한 칸에서 무엇을 할까?",
  scenes: [
    {
      label: "기록",
      title: "먼저 지금 칸을 적는다",
      subtitle: "그다음 에폭 경계인지 확인한다.",
      diagram: draw(LOOP, 2),
      takeaway: "**root 기록**이 에폭 확인보다 앞선다.",
      narration: "root 기록을 마친 뒤 에폭 확인으로 넘어간다. 경계가 아니면 정산은 하지 않는다.",
      mentions: ["root 기록", "에폭 확인"],
    },
    {
      label: "증가",
      title: "slot 번호를 하나 올린다",
      subtitle: "에폭 확인이 끝난 뒤에 올린다.",
      diagram: draw(LOOP, 3),
      takeaway: "**칸 올리기**는 root 기록과 에폭 확인 다음이다.",
      narration: "칸 올리기가 시계를 한 칸 전진시킨다.",
      mentions: ["칸 올리기"],
    },
    {
      label: "포크",
      title: "새 slot의 규칙을 확인한다",
      subtitle: "올라간 slot 번호를 기준으로 본다.",
      diagram: draw(LOOP, 4),
      takeaway: "**포크 확인**은 늘어난 slot을 기준으로 한다.",
      narration: "포크 확인까지 마치면 반복 한 번이 끝난다.",
      mentions: ["포크 확인"],
    },
    {
      label: "세 번",
      title: "목표에 닿을 때까지 되풀이한다",
      subtitle: "slot 30에서 33까지의 사례다.",
      diagram: draw(LOOP, 4, "slot 30·31·32: 3번"),
      takeaway: "slot 30·31·32에서 **3번** 되풀이한다.",
      narration: "세 번을 마치면 slot 33이 되고, 그때 block을 적용할 준비가 끝난다.",
      mentions: ["3번"],
    },
  ],
};

const EDGE: readonly Box[] = [
  ["지금 슬롯", "slot 31", "accent"],
  ["다음 슬롯", "32, 새 에폭"],
  ["에폭 정산", "올리기 전"],
  ["칸 올리기", "SetSlot(32)"],
  ["포크 확인", "UpgradeState"],
  ["새 상태 형식", "포크일 때", "store"],
];

export const PSL_EDGE: ShortExplainerSpec = {
  id: "psl-edge",
  tag: "경계 순서",
  question: "경계에선 무엇이 먼저?",
  scenes: [
    {
      label: "경계",
      title: "다음 칸이 새 에폭인지 본다",
      subtitle: "(31 + 1) mod 32 = 0이다.",
      diagram: draw(EDGE, 2),
      takeaway: "**지금 슬롯** 31의 다음 칸은 새 에폭의 시작이다.",
      narration: "지금 슬롯에서 다음 슬롯 번호를 먼저 계산해 본다.",
      mentions: ["지금 슬롯", "다음 슬롯"],
    },
    {
      label: "정산",
      title: "번호를 올리기 전에 정산한다",
      subtitle: "직전 에폭에 쌓인 정보를 처리한다.",
      diagram: draw(EDGE, 3),
      takeaway: "**에폭 정산**이 slot 증가보다 먼저다.",
      narration: "에폭 정산을 마쳐야 새 에폭의 첫 상태를 만들 차례가 된다.",
      mentions: ["에폭 정산"],
    },
    {
      label: "증가",
      title: "그다음 slot 32로 올린다",
      subtitle: "SetSlot(32)을 실행한다.",
      diagram: draw(EDGE, 4),
      takeaway: "**칸 올리기**는 정산 뒤에 온다.",
      narration: "칸 올리기로 slot 번호가 32가 된다.",
      mentions: ["칸 올리기"],
    },
    {
      label: "포크",
      title: "slot 32에서 켜지는 포크를 본다",
      subtitle: "포크가 켜지면 새 상태 구조를 만든다.",
      diagram: draw(EDGE, 6),
      takeaway: "**포크 확인**은 slot을 올린 뒤에 한다.",
      narration: "켜지는 포크가 있으면 포크 전용 함수가 새 상태 형식을 만든다.",
      mentions: ["포크 확인", "새 상태 형식"],
    },
  ],
};

const STOP: readonly Box[] = [
  ["목표 검사", "현재 ≥ 목표", "warn"],
  ["root 계산", "실패 시 중단"],
  ["전이 오류", "33 도달 아님"],
  ["캐시", "다시 계산", "store"],
];

export const PSL_STOP: ShortExplainerSpec = {
  id: "psl-stop",
  tag: "멈추는 곳",
  question: "어디서 멈출까?",
  scenes: [
    {
      label: "목표",
      title: "목표가 뒤에 있으면 시작하지 않는다",
      subtitle: "엄격한 ProcessSlots의 동작이다.",
      diagram: draw(STOP, 1),
      takeaway: "**목표 검사**에서 현재 slot 이하인 목표는 오류다.",
      narration: "목표 검사를 통과해야 반복을 시작한다.",
      mentions: ["목표 검사"],
    },
    {
      label: "계산",
      title: "root를 못 구하면 그 자리에서 멈춘다",
      subtitle: "해당 반복에서 중단한다.",
      diagram: draw(STOP, 2),
      takeaway: "**root 계산**이 실패하면 다음으로 가지 않는다.",
      narration: "root 계산의 오류는 그대로 호출자에게 돌아간다.",
      mentions: ["root 계산"],
    },
    {
      label: "오류",
      title: "중간 오류는 도달로 세지 않는다",
      subtitle: "에폭·포크 처리에서도 마찬가지다.",
      diagram: draw(STOP, 3),
      takeaway: "**전이 오류**가 나면 slot 33에 닿은 것으로 치지 않는다.",
      narration: "전이 오류가 난 중간 상태를 목표 상태처럼 쓰면 안 된다.",
      mentions: ["전이 오류"],
    },
    {
      label: "캐시",
      title: "캐시가 없어도 다시 계산할 수 있어야 한다",
      subtitle: "miss·취소·재시작의 경우다.",
      diagram: draw(STOP, 4),
      takeaway: "**캐시**가 비어도 원래 순서를 다시 계산할 수 있어야 한다.",
      narration: "캐시는 있으면 다시 쓰는 사본이며 옳음의 근거가 아니다.",
      mentions: ["캐시"],
    },
  ],
};

const PROOF: readonly Box[] = [
  ["합의 규격", "v1.7.0-beta.4", "accent"],
  ["Prysm 코드", "v7.3.1"],
  ["캐시 시험", "포크 분리"],
  ["설명용 예", "측정 아님", "muted"],
];

export const PSL_PROOF: ShortExplainerSpec = {
  id: "psl-proof",
  tag: "근거",
  question: "어디서 확인했을까?",
  scenes: [
    {
      label: "규격",
      title: "순서는 합의 규격에서 확인한다",
      subtitle: "커밋 aa16bb4c로 고정한 판이다.",
      diagram: draw(PROOF, 1),
      takeaway: "**합의 규격**은 처리 순서를 정한다.",
      narration: "합의 규격에는 Prysm의 캐시 구조와 성능 규정이 없다.",
      mentions: ["합의 규격"],
    },
    {
      label: "코드",
      title: "호출 경계는 코드에서 확인한다",
      subtitle: "커밋 96d418cd로 고정한 판이다.",
      diagram: draw(PROOF, 2),
      takeaway: "**Prysm 코드**는 이 판의 구현만 보여 준다.",
      narration: "Prysm 코드에서 본 동작을 다른 판에 그대로 옮길 수는 없다.",
      mentions: ["Prysm 코드"],
    },
    {
      label: "시험",
      title: "캐시 시험이 지키려는 것을 본다",
      subtitle: "저장소 시험이 적은 조건이다.",
      diagram: draw(PROOF, 3),
      takeaway: "**캐시 시험**은 운영 중의 지연을 측정하지 않는다.",
      narration: "캐시 시험은 같은 slot의 서로 다른 포크가 섞이지 않는지 검사한다.",
      mentions: ["캐시 시험"],
    },
    {
      label: "예",
      title: "30에서 33까지는 설명용 입력이다",
      subtitle: "실제 mainnet 값을 재현하지 않았다.",
      diagram: draw(PROOF, 4),
      takeaway: "**설명용 예**의 숫자는 순서를 세기 위한 것이다.",
      narration: "설명용 예는 측정 결과가 아니다.",
      mentions: ["설명용 예"],
    },
  ],
};

const CHECK: readonly Box[] = [
  ["빈 슬롯", "왜 처리할까", "accent"],
  ["에폭 정산", "왜 먼저일까"],
  ["헤더 채우기", "왜 먼저일까"],
  ["캐시", "장부일까"],
];

export const PSL_CHECK: ShortExplainerSpec = {
  id: "psl-check",
  tag: "되짚기",
  question: "무엇을 되짚어 볼까?",
  scenes: [
    {
      label: "빈 칸",
      title: "block이 없는데 왜 처리할까?",
      subtitle: "slot 31과 32를 떠올린다.",
      diagram: draw(CHECK, 1),
      takeaway: "**빈 슬롯**에서도 바뀌는 값이 무엇인지 말해 본다.",
      narration: "빈 슬롯을 건너뛰면 어떤 기록이 빠지는지 답해 본다.",
      mentions: ["빈 슬롯"],
    },
    {
      label: "정산",
      title: "정산은 왜 SetSlot보다 앞일까?",
      subtitle: "slot 31에서 32로 가는 자리다.",
      diagram: draw(CHECK, 2),
      takeaway: "**에폭 정산**의 위치를 말해 본다.",
      narration: "에폭 정산이 어느 slot의 반복에서 실행되는지 떠올린다.",
      mentions: ["에폭 정산"],
    },
    {
      label: "헤더",
      title: "헤더는 왜 먼저 채울까?",
      subtitle: "빈 state_root 칸을 말한다.",
      diagram: draw(CHECK, 3),
      takeaway: "**헤더 채우기**를 마친 뒤에 header root를 계산한다.",
      narration: "헤더 채우기와 root 계산의 순서를 설명해 본다.",
      mentions: ["헤더 채우기"],
    },
    {
      label: "캐시",
      title: "캐시는 진행 장부일까?",
      subtitle: "재시작하면 어떻게 되는지 생각한다.",
      diagram: draw(CHECK, 4),
      takeaway: "**캐시**가 남지 않는 이유를 말해 본다.",
      narration: "캐시가 프로세스 메모리에만 있다는 점에서 답을 찾는다.",
      mentions: ["캐시"],
    },
  ],
};
