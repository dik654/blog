import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: exit(11절). 경찰청이 업체와 계약을 끊고 새 시스템으로 옮기려 한 분쟁(2차 보도, 한쪽 주장과 다른 쪽 반론이 섞임).
 * 수치는 없다. 핵심은 고객 쪽에 쌓인 것이 세 층(원자료·연결과 규칙·분석 결과)이고 읽을 수 있는 파일로 따라 나온 것은 맨 아래 층뿐이라는 점이다.
 */
const RAW: ShortNode = { id: "raw", label: "원자료", role: "고객이 넣은 기록", x: C[0], y: R[0] };
const RULES: ShortNode = { id: "rules", label: "연결·규칙", role: "도구 안에만 있음", x: C[0], y: R[1] };
const RESULT: ShortNode = { id: "result", label: "분석 결과", role: "몇 년 쌓은 통찰", x: C[0], y: R[2], tone: "store" };
const NEWSYS: ShortNode = { id: "newsys", label: "새 시스템", role: "고객이 직접 만듦", x: C[1], y: R[1], tone: "accent" };
const CLAUSE: ShortNode = { id: "clause", label: "반출 조항", role: "계약서에 적어 둠", x: C[1], y: R[3] };

export const FDE_EXIT_LAYERS_SHORT: ShortExplainerSpec = {
  id: "fde-exit-layers",
  tag: "현장 사례 · 나갈 때",
  question: "고객이 떠날 때 무엇이 따라 나오고 무엇이 남을까?",
  scenes: [
    {
      label: "쌓인 것",
      title: "고객 안에는 층이 셋 쌓여 있습니다",
      subtitle: "맨 아래는 고객이 넣은 기록입니다",
      diagram: {
        nodes: [RAW, RULES],
        edges: [{ from: "raw", to: "rules", label: "연결" }],
        pulses: [{ from: "raw", to: "rules", kind: "payload" }],
        highlight: ["raw", "rules"],
      },
      takeaway: "원자료 위에 **연결·규칙**이 올라갑니다",
      narration: "고객이 넣은 원자료 위에 업체 도구가 개체를 잇고 규칙을 붙입니다. 이 층은 도구 안에서만 읽힙니다.",
      mentions: ["원자료", "연결·규칙"],
    },
    {
      label: "분석",
      title: "그 위에 분석 결과가 쌓입니다",
      subtitle: "몇 년 일하며 얻은 통찰입니다",
      diagram: {
        nodes: [RAW, RULES, RESULT],
        edges: [
          { from: "raw", to: "rules", dir: "none" },
          { from: "rules", to: "result", label: "쌓임" },
        ],
        pulses: [{ from: "rules", to: "result", kind: "payload" }],
        highlight: ["result"],
      },
      takeaway: "쓸모의 대부분은 **분석 결과**에 있습니다",
      narration: "연결·규칙 위에서 분석한 결과가 몇 년에 걸쳐 쌓입니다. 고객에게 가장 값진 층이 이것입니다.",
      mentions: ["분석 결과", "연결·규칙"],
    },
    {
      label: "이전",
      title: "고객이 새 시스템으로 옮기려 합니다",
      subtitle: "계약을 끊고 직접 만든 시스템입니다",
      diagram: {
        nodes: [RAW, RULES, RESULT, NEWSYS],
        edges: [
          { from: "raw", to: "rules", dir: "none" },
          { from: "rules", to: "result", dir: "none" },
          { from: "rules", to: "newsys", label: "옮김" },
        ],
        pulses: [{ from: "rules", to: "newsys", kind: "request" }],
        highlight: ["newsys"],
      },
      takeaway: "고객은 세 층을 **새 시스템**으로 옮기려 합니다",
      narration: "고객이 업체와 계약을 끊고 직접 만든 새 시스템으로 옮기려 합니다. 분석 결과와 연결·규칙까지 달라고 요청했습니다.",
      mentions: ["새 시스템", "분석 결과"],
    },
    {
      label: "남은 것",
      title: "읽을 수 있는 파일엔 원자료만 있었습니다",
      subtitle: "분석 결과는 빠져 있었다고 고객 쪽은 말합니다",
      diagram: {
        nodes: [RAW, RULES, RESULT, NEWSYS],
        edges: [
          { from: "raw", to: "rules", dir: "none" },
          { from: "rules", to: "result", dir: "none", dashed: true },
          { from: "rules", to: "newsys", dir: "none", dashed: true },
        ],
        marks: [{ x: 144, y: 214, text: "읽히는 것은 맨 위 층뿐", anchor: "middle" }],
        highlight: ["raw"],
      },
      takeaway: "따라 나온 것은 **원자료**뿐이었습니다",
      narration: "업체는 열린 형식으로 언제든 제공한다고 밝혔지만 고객은 받은 파일에 분석 결과가 없다고 봤습니다. 읽을 수 있는 파일에는 원자료만 있었다는 주장입니다.",
      mentions: ["원자료", "분석 결과"],
    },
    {
      label: "계약서",
      title: "처음 계약서에 두 층을 적었다면",
      subtitle: "반출 형식을 미리 정해 두는 쪽입니다",
      diagram: {
        nodes: [RAW, RULES, RESULT, NEWSYS, CLAUSE],
        edges: [
          { from: "raw", to: "rules", dir: "none" },
          { from: "rules", to: "result", dir: "none" },
          { from: "rules", to: "newsys", dir: "none" },
          { from: "clause", to: "newsys", label: "함께 나감" },
        ],
        pulses: [{ from: "clause", to: "newsys", kind: "payload" }],
        highlight: ["clause"],
      },
      takeaway: "**반출 조항**이 있으면 층이 같이 나옵니다",
      narration: "계약서에 연결·규칙과 분석 결과를 열린 형식으로 가져간다고 적어 두면 나갈 때 분쟁의 쟁점이 줄어듭니다. 이 그림은 그 가정입니다.",
      mentions: ["반출 조항", "연결·규칙"],
    },
  ],
};
