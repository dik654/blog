import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 부 층(2권 4부 운영한다) 흐름. 권 층 4부 장면(C0·R2)의 확대다: zoom.origin이 그 상자 가운데(66, 173)이고 경로가 "2권 추론 › 운영"이다.
 * 본문 대응: 책 목차 원장 4부의 여섯 장(13장 operate-serving → 14장 node-failures → 15장 datacenter-build → 16장 datacenter-korea
 * → 17장 datacenter-operations → 18장 engines-and-models)과 장 요약. 14~18장 장면은 장 요약 범위까지만 말한다.
 * 장 칸 가운데 좌표(장 그림의 zoom 원점): 13장 (222,25), 14장 (222,99), 15장 (66,99), 16장 (66,173), 17장 (222,173), 18장 (222,247). 옮기지 않는다.
 * 무대 틀: 요청 하나는 위 층과 같은 자리(C0·R0)의 분홍 원 점이고, 장 상자는 C1·R0 → C1·R1 → C0·R1 → C0·R2 → C1·R2 → C1·R3 길에 놓는다.
 */
const ZOOM = { path: ["2권 추론", "운영"], origin: { x: 66, y: 173 } } as const;

const CELLS = [
  { id: "c1", label: "서빙 운영", role: "지연·비용·장애", x: C[1], y: R[0] },
  { id: "c2", label: "GPU 고장", role: "격리하고 복구", x: C[1], y: R[1] },
  { id: "c3", label: "센터 짓기", role: "건물의 조건", x: C[0], y: R[1] },
  { id: "c4", label: "한국 계약", role: "계통·인허가", x: C[0], y: R[2] },
  { id: "c5", label: "센터 운영", role: "전기·냉각·랙", x: C[1], y: R[2] },
  { id: "c6", label: "엔진·모델", role: "비교하고 올림", x: C[1], y: R[3] },
] as const;

/** 서빙, 학습 장애, 시설, 엔진 비교에서 서로 다른 입력을 쓴다. 0은 도입. */
function at(step: number, request: string) {
  const req: ShortNode = { id: "req", label: "요청 하나", role: request, x: C[0], y: R[0], tone: "accent" };
  const nodes: ShortNode[] = [req, ...CELLS.map((cell, i): ShortNode => ({ ...cell, tone: i === step - 1 ? "accent" : "muted" }))];
  const path = ["req"];
  if (step === 1 || step === 2) path.push(CELLS[step - 1].id);
  if (step >= 3 && step <= 5) path.push(...CELLS.slice(2, step).map((cell) => cell.id));
  const edges = path.slice(1).map((to, i) => ({ from: path[i], to }));
  const last = edges.at(-1);
  return {
    nodes,
    edges,
    pulses: last ? [{ ...last, kind: "request" as const }] : [],
    zoom: ZOOM,
    highlight: [step ? CELLS[step - 1].id : "req"],
  };
}

export const INFERENCE_OPERATE_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-part-operate",
  tag: "4부 운영",
  question: "가동한 뒤에는 무엇을 보나?",
  scenes: [
    {
      label: "도착",
      title: "가동 중인 서비스에 요청 하나가 도착한다",
      subtitle: "운영에서 시설까지",
      diagram: at(0, "서비스에 도착"),
      takeaway: "**요청 하나**의 답은 서버와 건물에 함께 기댄다",
      narration: "클러스터가 가동되면 요청 하나가 계속 들어온다. 4부는 서빙을 운영하는 일에서 출발해 고장, 데이터센터, 엔진과 모델까지 차례로 살핀다.",
      mentions: ["요청 하나"],
    },
    {
      label: "13장",
      title: "약속한 지연과 비용, 장애를 함께 다룬다",
      subtitle: "13장 · 부하 측정과 비용, 장애를 다루는 글 여섯 편",
      diagram: at(1, "약속한 지연 안에"),
      takeaway: "**서빙 운영**에서는 지연과 비용, 장애의 영향을 잰다",
      narration: "먼저 요청 하나가 약속한 지연 안에 끝나는지 부하를 걸어 잰다. 그 처리량에서 GPU 수와 비용을 세고, 장비가 죽었을 때 어디까지 살아남는지 따진다.",
      mentions: ["서빙 운영", "요청 하나"],
    },
    {
      label: "14장",
      title: "고장 난 GPU를 분류해 격리한다",
      subtitle: "14장 · 학습 작업을 복구하는 사례 한 편",
      diagram: at(2, "GPU 한 장 고장"),
      takeaway: "**GPU 고장**은 분류한 뒤 격리하고 이어 간다",
      narration: "이번 예는 서버 16대로 학습하는 작업이다. GPU 한 장이 Xid 79를 남기고 사라지면 나머지 127장도 기다린다. GPU 고장 때 문제가 생긴 노드를 떼어 내고 작업을 재개하기까지 잃는 시간을 따진다.",
      mentions: ["GPU 고장"],
    },
    {
      label: "15장",
      title: "AI 랙은 건물에 새 조건을 요구한다",
      subtitle: "15장 · 입지와 건물 조건을 다루는 글 일곱 편",
      diagram: at(3, "계산할 건물"),
      takeaway: "**센터 짓기**는 입지에서 공사 일정까지 정한다",
      narration: "요청 하나를 계산할 랙은 아무 건물에나 들어가지 않는다. 입지와 등급을 고르고 바닥 하중, 액체 냉각, 물, 직류 전력, 공사 순서를 맞춘다.",
      mentions: ["센터 짓기", "요청 하나"],
    },
    {
      label: "16장",
      title: "한국에서는 전력 심사와 계약이 따른다",
      subtitle: "16장 · 국내 전력과 입지 조건을 다루는 글 네 편",
      diagram: at(4, "전기가 필요"),
      takeaway: "**한국 계약**은 계통·입주·인허가·요금을 본다",
      narration: "건물의 조건을 알아도 전기를 받지 못하면 켤 수 없다. 전력계통 영향평가, 입주 계약, 인허가와 주민 반대, 전기요금과 직접 구매를 확인한다.",
      mentions: ["한국 계약"],
    },
    {
      label: "17장",
      title: "들어온 전기를 따라 시설을 운영한다",
      subtitle: "17장 · 전력과 냉각, 현장 운영을 다루는 글 다섯 편",
      diagram: at(5, "시설 위에서 계산"),
      takeaway: "**센터 운영**은 전기에서 장애 대응까지다",
      narration: "요청 하나가 계산되는 동안에도 시설은 돌아가야 한다. 전기가 들어오는 경로에서 시작해 요금, 냉각, 랙 앞 작업, 장애 대응을 다룬다.",
      mentions: ["센터 운영", "요청 하나"],
    },
    {
      label: "18장",
      title: "같은 요청도 엔진마다 다르게 처리한다",
      subtitle: "18장 · 추론 엔진을 비교하는 글 한 편과 실행 사례",
      diagram: at(6, "입력 200토큰"),
      takeaway: "**엔진·모델**은 같은 요청을 넣고 비교한다",
      narration: "입력이 200토큰이고 출력 상한이 1,000토큰인 요청 하나를 여러 엔진에 똑같이 넣는다고 하자. 처음에 동시에 받는 요청 수가 왜 다른지 살핀다. 이어서 특정 엔진과 모델을 실제로 올린 사례를 본다.",
      mentions: ["엔진·모델", "요청 하나"],
    },
  ],
};
