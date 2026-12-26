import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/tabular-deep-learning의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 1·2절에만 둔다.
 * 구체물은 은행 고객 한 줄(나이 42세, 서울, 결제액 37만 원, 글의 예)이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/* 1절 overview */
export const TD_ROUTE: ShortExplainerSpec = {
  id: "td-route",
  tag: "1절 읽는 순서",
  question: "무엇부터 따지나?",
  scenes: [
    {
      label: "계약",
      title: "고객 한 줄의 뜻과 단위를 먼저 정한다",
      subtitle: "42세, 서울, 37만 원",
      diagram: { nodes: [N("row", "요청 하나", "고객 한 줄", C[0], R[0], "accent"), N("schema", "입력 명세", "단위·결측", C[1], R[1])], edges: [{ from: "row", to: "schema" }], pulses: [{ from: "row", to: "schema", kind: "payload" }] },
      takeaway: "**요청 하나**는 먼저 **입력 명세**를 통과한다",
      narration: "요청 하나는 나이와 지역, 결제액처럼 단위가 다른 값이 나란한 고객 한 줄이다. 입력 명세는 누구의 어느 시점인지, 어떤 열을 쓸 수 있는지 정한다.",
      mentions: ["요청 하나", "입력 명세"],
    },
    {
      label: "출발점",
      title: "같은 분할의 강한 기준선을 세운다",
      subtitle: "부스팅과 단순 신경망",
      diagram: { nodes: [N("row", "요청 하나", "고객 한 줄", C[0], R[0]), N("schema", "입력 명세", "단위·결측", C[1], R[1]), N("base", "기준선", "부스팅·MLP", C[0], R[2], "accent")], edges: [{ from: "row", to: "schema" }, { from: "schema", to: "base" }], pulses: [{ from: "schema", to: "base", kind: "payload" }], highlight: ["base"] },
      takeaway: "**기준선**이 없으면 더 나은지 알 수 없다",
      narration: "동일한 분할에서 CatBoost·LightGBM과 단순 MLP·ResNet이 어느 정도인지 먼저 잰다. 이것이 기준선이다.",
      mentions: ["기준선"],
    },
    {
      label: "표현",
      title: "신경망 표현이 막힌 곳을 푸는지 본다",
      subtitle: "embedding·interaction",
      diagram: { nodes: [N("row", "요청 하나", "고객 한 줄", C[0], R[0], "muted"), N("schema", "입력 명세", "단위·결측", C[1], R[1], "muted"), N("base", "기준선", "부스팅·MLP", C[0], R[2]), N("repr", "새 표현", "row→벡터", C[1], R[2], "accent")], edges: [{ from: "base", to: "repr" }], pulses: [{ from: "base", to: "repr", kind: "request" }], highlight: ["repr"] },
      takeaway: "**새 표현**은 기준선의 병목을 풀어야 한다",
      narration: "embedding, 상호작용, 다른 종류 자료와의 결합, 사전학습이 실제 병목을 푸는지 묻는다. 이것이 새 표현의 몫이다.",
      mentions: ["새 표현", "기준선"],
    },
    {
      label: "판정",
      title: "품질과 운영 비용을 함께 판정한다",
      subtitle: "여러 seed",
      diagram: { nodes: [N("row", "요청 하나", "고객 한 줄", C[0], R[0], "muted"), N("schema", "입력 명세", "단위·결측", C[1], R[1], "muted"), N("base", "기준선", "부스팅·MLP", C[0], R[2]), N("repr", "새 표현", "row→벡터", C[1], R[2]), N("judge", "판정", "품질·지연", C[0], R[3], "accent")], edges: [{ from: "base", to: "judge" }, { from: "repr", to: "judge" }], highlight: ["judge"] },
      takeaway: "**판정**에는 메모리와 지연도 들어간다",
      narration: "여러 seed의 품질과 calibration, latency와 memory를 보고 더해진 복잡성이 값어치를 하는지 정한다. 이것이 판정이다.",
      mentions: ["판정"],
    },
  ],
};

/* 2절 tabnet */
export const TD_TABNET: ShortExplainerSpec = {
  id: "td-tabnet",
  tag: "2절 TabNet",
  question: "어떤 열을 읽나?",
  scenes: [
    {
      label: "첫 선택",
      title: "첫 step은 소득과 부채를 읽는다",
      subtitle: "row마다 다른 mask",
      diagram: { nodes: [N("row", "요청 하나", "고객 한 줄", C[0], R[0], "accent"), N("mask", "첫 mask", "소득·부채", C[1], R[1], "accent")], edges: [{ from: "row", to: "mask" }], pulses: [{ from: "row", to: "mask", kind: "payload" }] },
      takeaway: "**첫 mask**는 이 고객에게만 맞춘 선택이다",
      narration: "대출 심사에서 요청 하나를 받으면 첫 mask가 소득과 부채에 무게를 둔다. 다른 고객에게는 다른 mask가 만들어진다.",
      mentions: ["요청 하나", "첫 mask"],
    },
    {
      label: "장부",
      title: "많이 쓴 열은 다음에 덜 뽑힌다",
      subtitle: "prior×(γ−mask)",
      diagram: { nodes: [N("row", "요청 하나", "고객 한 줄", C[0], R[0]), N("mask", "첫 mask", "소득·부채", C[1], R[1]), N("prior", "사용 장부", "prior 갱신", C[0], R[2], "accent")], edges: [{ from: "row", to: "mask" }, { from: "mask", to: "prior" }], pulses: [{ from: "mask", to: "prior", kind: "payload" }], highlight: ["prior"] },
      takeaway: "**사용 장부**가 같은 열의 반복을 줄인다",
      narration: "사용 장부는 앞 step에서 크게 고른 열의 다음 점수를 낮춘다. γ가 크면 같은 열을 다시 쓸 여지가 남는다.",
      mentions: ["사용 장부"],
    },
    {
      label: "다음",
      title: "다음 step은 다른 열에 눈을 돌린다",
      subtitle: "연체 이력과 직업",
      diagram: { nodes: [N("row", "요청 하나", "고객 한 줄", C[0], R[0]), N("mask", "첫 mask", "소득·부채", C[1], R[1], "muted"), N("prior", "사용 장부", "prior 갱신", C[0], R[2]), N("next", "다음 mask", "연체·직업", C[1], R[2], "accent")], edges: [{ from: "prior", to: "next" }], pulses: [{ from: "prior", to: "next", kind: "request" }], highlight: ["next"] },
      takeaway: "**다음 mask**는 앞에서 안 본 열을 읽기 쉽다",
      narration: "다음 mask는 연체 이력과 직업에 무게를 옮길 수 있다. 여러 번 골라 읽은 값이 판단에 모인다.",
      mentions: ["다음 mask"],
    },
    {
      label: "한계",
      title: "mask는 원인이 아니라 계산 경로다",
      subtitle: "사전학습과도 별개",
      diagram: { nodes: [N("row", "요청 하나", "고객 한 줄", C[0], R[0], "muted"), N("mask", "첫 mask", "소득·부채", C[1], R[1], "muted"), N("prior", "사용 장부", "prior 갱신", C[0], R[2], "muted"), N("next", "다음 mask", "연체·직업", C[1], R[2], "muted"), N("lim", "원인 아님", "진단 자료", C[0], R[3], "warn")], highlight: ["lim"] },
      takeaway: "mask를 **원인 아님**으로 읽는다",
      narration: "mask는 모델이 실제로 쓴 계산 경로를 보여 줄 뿐이라 원인 아님으로 읽어야 한다. 사전학습 이득도 이 선택과는 별개의 주장이다.",
      mentions: ["원인 아님"],
    },
  ],
};
