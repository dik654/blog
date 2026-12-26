import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #state-authority 절 머리 — 중앙과 끊겼을 때 상태마다 버티는 방식이 다르다.
 * 잔액 100과 배정 40·30·30은 QuotaLedgerViz와 같은 설명용 가정이다.
 */

const CENTRAL: ShortNode = { id: "central", label: "중앙", role: "끊겼다", x: C[0], y: R[0], tone: "warn" };
const REGION: ShortNode = { id: "region", label: "리전", role: "혼자 버틴다", x: C[0], y: R[1] };
const WEIGHT: ShortNode = { id: "route", label: "라우팅 가중치", role: "낡아도 처리", x: C[1], y: R[0] };
const MODEL: ShortNode = { id: "model", label: "모델 가중치", role: "미리 복제", x: C[1], y: R[1], tone: "store" };
const KV: ShortNode = { id: "kv", label: "KV 캐시", role: "잃으면 재계산", x: C[1], y: R[2] };
const QUOTA: ShortNode = { id: "quota", label: "잔액과 한도", role: "배정 안 차감", x: C[1], y: R[3], tone: "accent" };

function scene(nodes: readonly ShortNode[], fresh: string) {
  return {
    nodes: [CENTRAL, REGION, ...nodes],
    edges: [{ from: "central", to: "route", dashed: true, dir: "none" as const }],
    highlight: [fresh],
  };
}

export const STATE_SHORT: ShortExplainerSpec = {
  id: "failure-state",
  tag: "장애 흡수 · 상태",
  question: "중앙이 끊겨도 버틸까?",
  scenes: [
    {
      label: "가중치",
      title: "라우팅 가중치는 낡은 값으로 버틴다",
      subtitle: "갱신만 멈춘다",
      diagram: scene([WEIGHT], "route"),
      takeaway: "**라우팅 가중치**는 낡아도 요청이 처리된다",
      narration: "중앙과 끊겨도 리전의 라우팅 가중치는 마지막 스냅샷으로 계속 돈다. 최적은 아니어도 요청은 처리된다.",
      mentions: ["중앙", "리전", "라우팅 가중치"],
    },
    {
      label: "모델",
      title: "모델 가중치는 이미 리전에 있다",
      subtitle: "미리 복제해 둔다",
      diagram: scene([WEIGHT, MODEL], "model"),
      takeaway: "**모델 가중치**는 중앙이 없어도 손에 있다",
      narration: "모델 가중치는 미리 모든 리전에 복제해 두므로 중앙이 사라져도 새 레플리카가 리전 안에서 가져올 수 있다.",
      mentions: ["모델 가중치", "중앙"],
    },
    {
      label: "캐시",
      title: "KV 캐시는 잃어도 된다",
      subtitle: "옮기지 않고 다시 계산",
      diagram: scene([WEIGHT, MODEL, KV], "kv"),
      takeaway: "**KV 캐시**는 잃으면 다시 계산한다",
      narration: "KV 캐시는 리전 로컬이다. 리전 사이로 옮기는 값이 다시 계산하는 값보다 커서 권위 저장소를 두지 않는다.",
      mentions: ["KV 캐시"],
    },
    {
      label: "잔액",
      title: "잔액과 한도만은 닫는 쪽으로 기운다",
      subtitle: "(가정) 100을 40·30·30으로 배정",
      diagram: scene([WEIGHT, MODEL, KV, QUOTA], "quota"),
      takeaway: "**잔액과 한도**는 배정액 안에서만 차감한다",
      narration: "낡은 잔액을 믿고 받으면 손해가 쌓인다. 그래서 잔액과 한도는 리전마다 미리 나눠 주고, 다 쓴 리전은 차단한다.",
      mentions: ["잔액과 한도"],
    },
  ],
};
