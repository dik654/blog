import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: road(6절). 맥그루 대담의 "자갈길 → 포장 고속도로" 비유를 상자 일곱으로 그린다.
 * 수치는 없다. 화살표 방향이 핵심이다: 현장 → 임시 해결 → 제품팀 → 일반 기능 → 다른 고객.
 */
const CUSTOMER_A: ShortNode = { id: "custA", label: "고객 A", role: "막힌 일이 있는 곳", x: C[0], y: R[0] };
const FIELD: ShortNode = { id: "field", label: "현장 엔지니어", role: "고객 옆자리", x: C[1], y: R[0] };
const PATCH = (warn = false): ShortNode => ({ id: "patch", label: "임시 해결", role: "고객 A 전용", x: C[1], y: R[1], tone: warn ? "warn" : "base" });
const PRODUCT: ShortNode = { id: "product", label: "제품팀", role: "본사", x: C[1], y: R[2] };
const GENERAL: ShortNode = { id: "general", label: "일반 기능", role: "여러 고객용", x: C[0], y: R[2], tone: "accent" };
const CUSTOMER_B: ShortNode = { id: "custB", label: "고객 B", role: "새 고객", x: C[0], y: R[3] };
const CUSTOMER_C: ShortNode = { id: "custC", label: "고객 C", role: "새 고객", x: C[1], y: R[3] };

export const FDE_GRAVEL_HIGHWAY_SHORT: ShortExplainerSpec = {
  id: "fde-gravel-to-highway",
  tag: "현장 배치 엔지니어 · 환류",
  question: "현장에서 푼 문제는 어떻게 제품이 될까?",
  scenes: [
    {
      label: "현장",
      title: "고객 옆자리로 갑니다",
      subtitle: "막힌 일이 있는 곳에 직접 앉습니다",
      diagram: {
        nodes: [CUSTOMER_A, FIELD],
        edges: [{ from: "field", to: "custA" }],
        pulses: [{ from: "field", to: "custA", kind: "request" }],
        marks: [
          { x: 144, y: 118, text: "본사 책상이 아니라", anchor: "middle" },
          { x: 144, y: 142, text: "일이 막힌 자리로", anchor: "middle" },
        ],
        highlight: ["custA", "field"],
      },
      takeaway: "먼저 고객이 막힌 **현장**으로 갑니다",
      narration: "현장 엔지니어는 본사에서 요구서를 받아 만드는 대신 고객 A가 막혀 있는 곳으로 찾아가 옆에 앉습니다.",
      mentions: ["현장 엔지니어", "고객 A"],
    },
    {
      label: "자갈길",
      title: "그 고객만을 위한 길을 냅니다",
      subtitle: "고객 A에게 맞춘 임시 해결입니다",
      diagram: {
        nodes: [CUSTOMER_A, FIELD, PATCH()],
        edges: [
          { from: "field", to: "custA", dir: "none" },
          { from: "field", to: "patch", label: "만듦" },
        ],
        pulses: [{ from: "field", to: "patch", kind: "payload" }],
        highlight: ["patch"],
      },
      takeaway: "고객 A만 쓰는 **임시 해결**이 먼저 나옵니다",
      narration: "빨리 쓸 수 있게 고객 A의 사정에 딱 맞춘 해결을 만듭니다. 거칠어도 오늘 일이 풀리는 것이 우선이라 자갈길에 가깝습니다.",
      mentions: ["임시 해결", "고객 A"],
    },
    {
      label: "제품팀",
      title: "만든 것을 제품팀에 넘깁니다",
      subtitle: "무엇이 풀렸는지와 왜 풀렸는지를 함께 보냅니다",
      diagram: {
        nodes: [CUSTOMER_A, FIELD, PATCH(), PRODUCT],
        edges: [
          { from: "field", to: "custA", dir: "none" },
          { from: "field", to: "patch", dir: "none" },
          { from: "patch", to: "product", label: "넘김", labelSide: "flip" },
        ],
        pulses: [{ from: "patch", to: "product", kind: "payload" }],
        highlight: ["product"],
      },
      takeaway: "배운 것을 **제품팀**에 돌려보냅니다",
      narration: "임시 해결이 한 번 풀렸다고 끝내지 않고 제품팀에 넘깁니다. 이 넘김이 있어야 현장 일이 제품의 재료가 됩니다.",
      mentions: ["제품팀", "넘김"],
    },
    {
      label: "고속도로",
      title: "제품팀이 일반 기능으로 바꿉니다",
      subtitle: "다음 고객 다섯, 열 곳에도 쓰일 모양입니다",
      diagram: {
        nodes: [CUSTOMER_A, FIELD, PATCH(), PRODUCT, GENERAL],
        edges: [
          { from: "field", to: "custA", dir: "none" },
          { from: "field", to: "patch", dir: "none" },
          { from: "patch", to: "product", dir: "none" },
          { from: "product", to: "general" },
        ],
        pulses: [{ from: "product", to: "general", kind: "payload" }],
        highlight: ["general"],
      },
      takeaway: "고객 이름을 뺀 **일반 기능**으로 만듭니다",
      narration: "제품팀은 고객 A의 사정에서 고객 이름을 뺀 부분만 골라 여러 고객이 쓸 일반 기능으로 만듭니다. 자갈길이 포장된 길이 되는 순서입니다.",
      mentions: ["일반 기능", "제품팀"],
    },
    {
      label: "다른 고객",
      title: "새 고객은 그 길에서 출발합니다",
      subtitle: "처음부터 길을 내지 않아도 됩니다",
      diagram: {
        nodes: [CUSTOMER_A, FIELD, PATCH(), PRODUCT, GENERAL, CUSTOMER_B, CUSTOMER_C],
        edges: [
          { from: "field", to: "custA", dir: "none" },
          { from: "field", to: "patch", dir: "none" },
          { from: "patch", to: "product", dir: "none" },
          { from: "product", to: "general", dir: "none" },
          { from: "general", to: "custB", label: "배포" },
          { from: "general", to: "custC" },
        ],
        pulses: [
          { from: "general", to: "custB", kind: "payload" },
          { from: "general", to: "custC", kind: "payload" },
        ],
        highlight: ["custB", "custC"],
      },
      takeaway: "고객 B와 C는 **처음부터** 만들지 않습니다",
      narration: "고객 B와 고객 C는 일반 기능에서 시작하므로 현장 엔지니어는 그 고객에게만 남는 차이를 채우면 됩니다. 이렇게 한 바퀴가 돌아야 직무가 제품 쪽으로 이어집니다.",
      mentions: ["고객 B", "고객 C"],
    },
    {
      label: "끊기면",
      title: "넘기는 선이 끊기면 길이 쌓이기만 합니다",
      subtitle: "고객마다 따로 만든 임시 해결이 남습니다",
      diagram: {
        nodes: [CUSTOMER_A, FIELD, PATCH(true), PRODUCT, GENERAL, CUSTOMER_B, CUSTOMER_C],
        edges: [
          { from: "field", to: "custA", dir: "none" },
          { from: "field", to: "patch", dir: "none" },
          { from: "patch", to: "product", dashed: true, dir: "none", label: "끊김", labelSide: "flip" },
          { from: "product", to: "general", dir: "none" },
          { from: "general", to: "custB", dir: "none" },
          { from: "general", to: "custC", dir: "none" },
        ],
        highlight: ["patch"],
      },
      takeaway: "선이 끊기면 **컨설팅**과 다를 게 없습니다",
      narration: "임시 해결이 제품팀에 넘어가지 않고 선이 끊김 상태로 남으면 고객마다 따로 만든 길만 늘고 그 유지는 계속 현장이 맡습니다. 직무를 가르는 기준이 이 선입니다.",
      mentions: ["끊김", "임시 해결"],
      textOnly: ["컨설팅"], // 상자로 그리지 않고 글로만 부르는 말: 그림은 끊긴 선만 보인다.
    },
  ],
};
