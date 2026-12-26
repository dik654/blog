import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: 284, tone });

/** 본문 대응: limits. 학습 근거를 추론에 옮길 때의 경계와 남는 한계 둘을 보인다. */
export const TRIAGE_LIMITS_SHORT: ShortExplainerSpec = {
  id: "gpu-triage-limits",
  tag: "적용 범위",
  question: "추론에도 통할까?",
  scenes: [
    {
      label: "학습",
      title: "학습은 한 곳이 죽으면 전체가 멈춘다",
      subtitle: "두 근거가 다루는 상황",
      diagram: {
        nodes: [row("dead", "죽은 GPU 하나", "큰 작업의 한 조각", 0, "warn"), row("all", "작업 전체 멈춤", "격리 뒤 체크포인트 복구", 1, "accent")],
        edges: [{ from: "dead", to: "all" }],
        highlight: ["all"],
      },
      takeaway: "**작업 전체 멈춤** 때문에 빠른 격리가 핵심이다",
      narration: "노드 수백, 수천 대에 걸친 학습은 죽은 GPU 하나로 작업 전체 멈춤이 온다.",
      mentions: ["죽은 GPU 하나", "작업 전체 멈춤"],
    },
    {
      label: "추론",
      title: "독립 복제본은 나머지가 요청을 받는다",
      subtitle: "복구는 요청을 돌리는 일",
      diagram: {
        nodes: [row("dead", "죽은 복제본", "목록에서 뺀다", 0, "warn"), row("rest", "남은 복제본", "요청을 계속 받는다", 1, "accent")],
        edges: [{ from: "dead", to: "rest", label: "요청" }],
        pulses: [{ from: "dead", to: "rest", kind: "request" }],
        highlight: ["rest"],
      },
      takeaway: "**남은 복제본**으로 요청을 돌리면 복구다",
      narration: "복제본이 독립인 추론 서비스는 죽은 복제본을 빼고 남은 복제본이 요청을 받는다. 여러 노드에 걸친 분리형 서빙이나 전문가 병렬에는 학습 쪽 논리가 다시 필요하다.",
      mentions: ["죽은 복제본", "남은 복제본"],
    },
    {
      label: "전제",
      title: "두 방법에는 깨지기 쉬운 전제가 있다",
      subtitle: "예비와 다수",
      diagram: {
        nodes: [row("over", "과잉 축출", "예비가 넉넉해야 이득", 0, "base"), row("stack", "스택 묶음", "다수가 정상이어야 통함", 1, "base")],
        highlight: ["over", "stack"],
      },
      takeaway: "전제가 없으면 **과잉 축출**도 **스택 묶음**도 통하지 않는다",
      narration: "과잉 축출은 예비가 넉넉할 때만 이득이고 스택 묶음은 다수가 정상일 때만 통한다.",
      mentions: ["과잉 축출", "스택 묶음"],
    },
    {
      label: "지표",
      title: "ETTR이 높아도 결과가 틀릴 수 있다",
      subtitle: "진도와 맞는 진도는 다르다",
      diagram: {
        nodes: [row("ettr", "ETTR", "진도가 나간 시간만 센다", 0, "base"), row("silent", "조용한 값 오염", "틀린 채로 진도가 나감", 1, "warn")],
        edges: [{ from: "silent", to: "ettr", dashed: true }],
        highlight: ["silent"],
      },
      takeaway: "**ETTR**은 맞는 진도를 보장하지 않는다",
      narration: "조용한 값 오염은 작업이 계속 돌기 때문에 ETTR을 올려 놓은 채 결과를 망칠 수 있다.",
      mentions: ["ETTR", "조용한 값 오염"],
    },
  ],
};
