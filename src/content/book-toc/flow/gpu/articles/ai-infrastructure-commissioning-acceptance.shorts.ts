// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need,
// 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/ai-infrastructure-commissioning-acceptance(2권 3부 43장). 장 층(flow-facility)의 "검수" 칸(C1·R1)을 확대한 그림이다.
 * 무대 틀: 주인공 "요청 하나"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있고, 이 요청을 받을 16노드의 검수 증거가 절을 지나며 바뀐다.
 * 숫자는 글에 있는 값(가정)이다: 16노드 × 4묶음 = 64개. 아래 "인수 서명" 상자는 거절에서 시작해 증거가 쌓이는 동안 대기한다.
 */
const ZOOM = { path: ["2권 추론", "시설·검수", "검수"], origin: { x: 222, y: 99 } } as const;

type Box = readonly [id: string, label: string, role: string, col: 0 | 1, row: 1 | 2, tone?: ShortNode["tone"]];

function scene(
  label: string,
  title: string,
  subtitle: string,
  nodes16: string,
  boxes: readonly Box[],
  sign: readonly [role: string, tone: ShortNode["tone"]],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
): ShortScene {
  const nodes: ShortNode[] = [
    { id: "req", label: "요청 하나", role: "받을 준비", x: C[0], y: R[0], tone: "base" },
    { id: "n16", label: "16노드", role: nodes16, x: C[1], y: R[0], tone: "base" },
    ...boxes.map(([id, l, role, col, row, tone]) => ({ id, label: l, role, x: C[col], y: R[row], tone: tone ?? "accent" })),
    { id: "sign", label: "인수 서명", role: sign[0], x: C[1], y: R[3], tone: sign[1] },
  ];
  const first = boxes[0][0];
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      pulses: [{ from: "req", to: "n16", kind: "request" }],
      edges: [{ from: "req", to: "n16" }],
      zoom: ZOOM,
      highlight: [first],
    },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-acceptance",
  tag: "AI 인프라 검수",
  question: "무엇을 보면 넘겨받을까?",
  scenes: [
    scene(
      "거절",
      "16대가 다 켜졌는데 서명은 거절됐다",
      "1절 · 전원만으로는 모자람",
      "모두 켜짐",
      [["gap", "증거 없음", "원문·기록", 0, 1, "warn"]],
      ["거절", "warn"],
      "**16노드**가 켜져도 **증거 없음**이면 **인수 서명**은 없다",
      "(가정) 16노드가 모두 켜져도 고객 작업은 목표 시간 안에 끝나지 않았고, 어떤 조합으로 시험했는지도 남지 않았다. 증거 없음 상태에서는 인수 서명을 할 수 없어 요청 하나를 맡기지 못한다.",
      ["16노드", "증거 없음", "인수 서명", "요청 하나"],
    ),
    scene(
      "추적",
      "요구 하나에 설계와 시험이 매달린다",
      "2절 · 요구에서 증거까지",
      "모두 켜짐",
      [["ask", "요구 하나", "문턱까지", 0, 1], ["file", "시험 파일", "결과·예외", 1, 1]],
      ["대기", "muted"],
      "**요구 하나**가 **시험 파일**까지 이어져야 끝이다",
      "요구 하나마다 설계와 부품 행, 시험 절차와 합격선을 잇고, 끝에 결과와 예외를 담은 시험 파일을 둔다. 고장을 낸 상태도 같은 줄에서 시험한다.",
      ["요구 하나", "시험 파일"],
    ),
    scene(
      "64개",
      "16노드 × 네 묶음 = 증거 64개",
      "3절 · 노드 단위 최소",
      "네 묶음씩",
      [["ev", "증거 64개", "노드 최소", 0, 1], ["extra", "별도 시험", "N−1 등", 1, 1, "base"]],
      ["대기", "muted"],
      "**증거 64개**는 최소이고 **별도 시험**이 더 있다",
      "(가정) 16노드에 inventory·health·stress·network identity 네 묶음씩 요구하면 증거 64개가 최소다. 노드 쌍과 rail, 집단 통신, 전력·냉각 N−1 같은 별도 시험은 여기에 안 들어간다.",
      ["16노드", "증거 64개", "별도 시험"],
    ),
    scene(
      "네 인수",
      "공장·현장·성능·운영은 따로 판정한다",
      "4절 · 단계마다 분모가 다름",
      "네 번 판정",
      [["fs", "공장·현장", "구성·연결", 0, 1], ["po", "성능·운영", "목표·복구", 1, 1]],
      ["대기", "muted"],
      "**공장·현장** 합격이 **성능·운영**을 대신하지 않는다",
      "공장·현장 시험은 주문 구성과 실제 연결을 보고, 성능·운영 인수는 작업 목표와 운영팀의 복구 능력을 본다. 한쪽에 합격했다고 다른 쪽이 증명되지는 않는다.",
      ["공장·현장", "성능·운영"],
    ),
    scene(
      "합격선",
      "합격 문턱은 발주 전에 적는다",
      "5절 · 늦으면 다툼",
      "같은 조건",
      [["bar", "합격 문턱", "발주 전", 0, 1], ["base2", "기준선 측정", "합의 시점", 1, 1, "base"]],
      ["대기", "muted"],
      "**합격 문턱**이 없으면 결과를 놓고 다툰다",
      "합격 문턱에는 노드 수, message size, operation, 반복 수, software 조합, 허용 편차를 적는다. 숫자가 아직 없으면 기준선 측정 절차와 합의 시점을 계약에 둔다.",
      ["합격 문턱", "기준선 측정"],
    ),
    scene(
      "원장",
      "FAT·SAT 결과는 원장 한 행에 모인다",
      "6절 · 이름 붙이기",
      "FAT·SAT",
      [["led", "인수 원장", "한 행", 0, 1], ["art", "원본 결과", "서명·이력", 1, 1, "base"]],
      ["대기", "muted"],
      "**인수 원장** 한 행이 체크 표시를 대신한다",
      "FAT는 출하 전 공급자 환경에서, SAT는 실제 설치 장소에서 본다. 인수 원장은 요구 ID와 시험 ID, version 목록, 명령과 문턱, 원본 결과와 서명·재시험 이력을 한 행으로 잇는다.",
      ["FAT", "SAT", "인수 원장", "원본 결과"],
    ),
    scene(
      "분해",
      "128 GPU 정상 운영을 시험으로 쪼갠다",
      "7절 · 작게 시작해 넓힘",
      "128 GPU",
      [["wide", "범위 넓히기", "노드→16", 0, 1], ["brk", "하나씩 잃기", "복구 시간", 1, 1, "base"]],
      ["대기", "muted"],
      "**범위 넓히기** 다음에 **하나씩 잃기**를 한다",
      "16노드의 inventory를 고정하고 health와 stress를 본 뒤, 범위 넓히기로 link와 노드 쌍에서 16노드 통신까지 간다. 그다음 cable·노드·feed·냉각 부품을 하나씩 잃기로 시험하고, 운영팀이 runbook을 직접 돌린다.",
      ["16노드", "범위 넓히기", "하나씩 잃기"],
    ),
    scene(
      "층별",
      "명령마다 보는 층이 다르다",
      "8절 · NVSM에서 NCCL까지",
      "층마다 확인",
      [["nv", "NVSM", "health·부하", 0, 1], ["nc", "NCCL", "2→4→16", 1, 1]],
      ["대기", "muted"],
      "**NVSM** 통과가 **NCCL** 통과를 뜻하지 않는다",
      "NVSM health와 약 20분 stress test로 노드를 보고, Slurm 상태를 거쳐 NCCL 시험을 2, 4, 16노드로 넓힌다. 한 층의 성공으로 다른 층까지 합격했다고 적지 않는다.",
      ["NVSM", "NCCL"],
    ),
    scene(
      "CSAP",
      "인증 주장은 검수와 다른 행이다",
      "9절 · 공공 제안",
      "장비 검수",
      [["csap", "CSAP 범위", "서비스 단위", 0, 1], ["hw", "기술 검수", "장비·성능", 1, 1, "base"]],
      ["대기", "muted"],
      "**CSAP 범위**는 **기술 검수**와 따로 적는다",
      "CSAP는 제공하는 cloud service가 정보보호 기준을 지키는지 평가한다. 서버를 납품해 기술 검수를 통과했다는 사실만으로 CSAP 범위까지 인증됐다고 말할 수 없다.",
      ["CSAP 범위", "기술 검수"],
    ),
    scene(
      "운영",
      "한 번의 benchmark 뒤에도 위험은 남는다",
      "10절 · 장시간과 변경 뒤",
      "계속 재검증",
      [["soak", "soak 시험", "열·link", 0, 1], ["re", "재검증", "patch 뒤", 1, 1]],
      ["운영 인수", "store"],
      "**soak 시험**과 **재검증**까지 정해야 **인수 서명**이다",
      "짧은 benchmark는 장시간 열 포화나 간헐 link 오류, checkpoint 복구를 다 보여 주지 않는다. soak 시험과 patch 뒤 재검증, 감시 문턱을 운영 계획에 넣고 인수 서명을 해야 16노드가 요청 하나를 맡는다.",
      ["soak 시험", "재검증", "인수 서명", "16노드", "요청 하나"],
    ),
  ],
};
