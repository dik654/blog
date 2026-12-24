import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(창 구성·쌓임) → clearing(지우기) → compaction(압축) → what-compaction-loses(빠진 결정) → curation(맡기기).
 * 사례: "실패한 테스트 하나를 고쳐 달라"가 40턴으로 길어진 작업. 숫자는 context-engineering.tsx 머리 주석의 공유 숫자표(모두 가정)와 같다.
 *   고정 954 + 턴당 1,500(모델 출력 300 + 도구 결과 1,200) × 40 = 60,954.
 *   지운 뒤 17,294(최근 3개 유지, 자리표시 20 × 37), 요약 뒤 3,954(요약 3,000 + 954).
 */

export const CONTEXT_SHORT: ShortExplainerSpec = {
  id: "context-fills-up",
  tag: "3권 5장 · 창 관리",
  question: "40턴째에 창에는 무엇이 얼마나 들어 있고, 무엇부터 덜어 낼까?",
  scenes: [
    {
      label: "창 구성",
      title: "창은 네 덩어리입니다",
      subtitle: "요청마다 이 전부가 통째로 갑니다",
      diagram: {
        nodes: [
          { id: "sys", label: "시스템 지시", role: "고정 앞부분", x: C[0], y: R[0] },
          { id: "tools", label: "도구 정의", role: "도구 넷, 고정", x: C[1], y: R[0] },
          { id: "out", label: "모델 출력", role: "턴마다 300", x: C[0], y: R[1] },
          { id: "res", label: "도구 결과", role: "턴마다 1,200", x: C[1], y: R[1] },
          { id: "model", label: "모델", role: "전부를 읽음", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [
          { from: "sys", to: "out", dir: "none", dashed: true },
          { from: "tools", to: "res", dir: "none", dashed: true },
          { from: "out", to: "model" },
          { from: "res", to: "model" },
        ],
        pulses: [
          { from: "out", to: "model", kind: "payload" },
          { from: "res", to: "model", kind: "payload", delay: 0.4 },
        ],
        highlight: ["sys", "tools", "out", "res"],
      },
      takeaway: "창은 **네 덩어리**이고 요청마다 통째로 갑니다",
      narration:
        "모델은 호출 사이에 기억이 없어서 요청마다 시스템 지시, 도구 정의, 모델 출력, 도구 결과를 통째로 읽습니다. 앞의 둘은 합쳐 954토큰으로 고정이고, 뒤의 둘은 턴마다 300토큰과 1,200토큰씩 늘어납니다.",
      mentions: ["시스템 지시", "도구 정의", "모델 출력", "도구 결과", "모델"],
    },
    {
      label: "쌓임",
      title: "40턴이 지나면 6만 토큰입니다",
      subtitle: "턴마다 1,500토큰이 더 실립니다",
      diagram: {
        nodes: [
          { id: "sys", label: "시스템 지시", role: "고정 앞부분", x: C[0], y: R[0] },
          { id: "tools", label: "도구 정의", role: "도구 넷, 고정", x: C[1], y: R[0] },
          { id: "out", label: "모델 출력", role: "턴마다 300", x: C[0], y: R[1] },
          { id: "res", label: "도구 결과", role: "턴마다 1,200", x: C[1], y: R[1] },
          { id: "model", label: "모델", role: "전부를 읽음", x: C[0], y: R[2], tone: "accent" },
          { id: "total", label: "40턴 뒤", role: "60,954 토큰", x: C[0], y: R[3], tone: "warn" },
        ],
        edges: [
          { from: "sys", to: "out", dir: "none", dashed: true },
          { from: "tools", to: "res", dir: "none", dashed: true },
          { from: "out", to: "model" },
          { from: "res", to: "model" },
          { from: "model", to: "total" },
        ],
        pulses: [
          { from: "out", to: "model", kind: "payload" },
          { from: "res", to: "model", kind: "payload", delay: 0.4 },
          { from: "model", to: "total", kind: "payload", delay: 0.9 },
        ],
        highlight: ["total"],
      },
      takeaway: "턴마다 **1,500**씩 쌓여 40턴 뒤 **60,954**토큰입니다",
      narration:
        "954토큰에 40턴 곱하기 1,500토큰을 더하면 다음 요청의 입력은 60,954토큰입니다. 그중 도구 결과가 48,000토큰이고, 도구 결과가 이 창의 거의 80%를 차지합니다.",
      mentions: ["40턴 뒤", "60,954 토큰", "도구 결과"],
    },
    {
      label: "지우기",
      title: "오래된 도구 결과를 지웁니다",
      subtitle: "호출 기록은 남고 내용만 빠집니다",
      diagram: {
        nodes: [
          { id: "sys", label: "시스템 지시", role: "고정 앞부분", x: C[0], y: R[0] },
          { id: "tools", label: "도구 정의", role: "도구 넷, 고정", x: C[1], y: R[0] },
          { id: "out", label: "모델 출력", role: "턴마다 300", x: C[0], y: R[1] },
          { id: "res", label: "도구 결과", role: "턴마다 1,200", x: C[1], y: R[1], tone: "warn" },
          { id: "model", label: "모델", role: "전부를 읽음", x: C[0], y: R[2] },
          { id: "total", label: "40턴 뒤", role: "60,954 토큰", x: C[0], y: R[3] },
          { id: "cleared", label: "지운 뒤", role: "17,294 토큰", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [
          { from: "sys", to: "out", dir: "none", dashed: true },
          { from: "tools", to: "res", dir: "none", dashed: true },
          { from: "out", to: "model" },
          { from: "res", to: "model" },
          { from: "model", to: "total" },
          { from: "res", to: "cleared" },
        ],
        pulses: [{ from: "res", to: "cleared", kind: "request" }],
        highlight: ["cleared"],
      },
      takeaway: "최근 **3개**만 두면 60,954가 **17,294**로 줄어듭니다",
      narration:
        "최근 도구 결과 3개만 두고 나머지 37개는 내용을 자리표시 글로 바꿉니다. 도구 결과 하나가 1,200토큰에서 20토큰(가정)이 되어 60,954토큰이 17,294토큰이 됩니다. 지운 뒤에도 호출 기록은 남아서 모델은 무엇을 불렀는지 압니다.",
      mentions: ["지운 뒤", "17,294 토큰", "도구 결과"],
    },
    {
      label: "압축",
      title: "한계 근처에서 요약으로 바꿉니다",
      subtitle: "지우기로 모자라면 대화를 요약합니다",
      diagram: {
        nodes: [
          { id: "sys", label: "시스템 지시", role: "고정 앞부분", x: C[0], y: R[0] },
          { id: "tools", label: "도구 정의", role: "도구 넷, 고정", x: C[1], y: R[0] },
          { id: "out", label: "모델 출력", role: "턴마다 300", x: C[0], y: R[1] },
          { id: "res", label: "도구 결과", role: "턴마다 1,200", x: C[1], y: R[1] },
          { id: "model", label: "모델", role: "전부를 읽음", x: C[0], y: R[2] },
          { id: "total", label: "40턴 뒤", role: "60,954 토큰", x: C[0], y: R[3] },
          { id: "cleared", label: "지운 뒤", role: "17,294 토큰", x: C[1], y: R[2] },
          { id: "summary", label: "요약본", role: "3,954 토큰", x: C[1], y: R[3], tone: "accent" },
        ],
        edges: [
          { from: "sys", to: "out", dir: "none", dashed: true },
          { from: "tools", to: "res", dir: "none", dashed: true },
          { from: "out", to: "model" },
          { from: "res", to: "model" },
          { from: "model", to: "total" },
          { from: "res", to: "cleared" },
          { from: "total", to: "summary" },
        ],
        pulses: [{ from: "total", to: "summary", kind: "payload" }],
        highlight: ["summary"],
      },
      takeaway: "대화를 요약본 **3,000**토큰으로 바꾸면 창은 **3,954**",
      narration:
        "40턴 뒤의 창을 읽은 요약 한 번이 대화를 3,000토큰(가정)의 요약본으로 바꿉니다. 고정 앞부분 954토큰은 그대로여서 새 창은 3,954토큰에서 시작합니다. 요약을 쓰는 호출은 60,954토큰을 입력으로 읽는 값을 따로 치릅니다.",
      mentions: ["요약본", "3,954 토큰", "40턴 뒤"],
    },
    {
      label: "빠진 결정",
      title: "요약이 놓친 결정이 있습니다",
      subtitle: "결정은 대화 밖 파일에 적어 둡니다",
      diagram: {
        nodes: [
          { id: "decision", label: "6턴째 결정", role: "반올림은 그대로", x: C[0], y: R[0], tone: "warn" },
          { id: "notes", label: "메모 파일", role: "결정을 적어 둠", x: C[1], y: R[0], tone: "store" },
          { id: "summary", label: "요약본", role: "결정이 빠짐", x: C[0], y: R[1] },
        ],
        edges: [
          { from: "decision", to: "summary", dashed: true, label: "빠짐" },
          { from: "decision", to: "notes" },
        ],
        pulses: [{ from: "decision", to: "notes", kind: "payload" }],
        highlight: ["decision", "notes"],
      },
      takeaway: "요약이 놓친 **결정**은 **메모 파일**에 적습니다",
      narration:
        "6턴째 결정으로 반올림 방식은 건드리지 말자고 정했다고 합시다(가정). 요약본이 이 한 줄을 빠뜨리면 뒤의 선택이 어긋나므로, 중요한 결정은 대화가 아니라 메모 파일에 적고 필요할 때 다시 읽게 합니다.",
      mentions: ["6턴째 결정", "메모 파일", "요약본"],
    },
    {
      label: "맡기기",
      title: "탐색은 다른 창에 맡깁니다",
      subtitle: "요약만 받아 오면 창이 자라지 않습니다",
      diagram: {
        nodes: [
          { id: "main", label: "주 에이전트", role: "요약만 받음", x: C[0], y: R[0], tone: "accent" },
          { id: "sub", label: "하위 에이전트", role: "별도 창에서 탐색", x: C[0], y: R[1] },
          { id: "notes", label: "메모 파일", role: "결정을 적어 둠", x: C[1], y: R[0], tone: "store" },
        ],
        edges: [
          { from: "main", to: "sub", dir: "both", label: "맡기고 요약 받음" },
          { from: "main", to: "notes" },
        ],
        pulses: [
          { from: "main", to: "sub", kind: "request" },
          { from: "sub", to: "main", kind: "payload", delay: 0.9, label: "1,500" },
        ],
        highlight: ["main", "sub"],
      },
      takeaway: "탐색 **15,000**토큰은 하위 창에 두고 **1,500**만 받습니다",
      narration:
        "소스 탐색에 10턴, 15,000토큰(가정)이 든다면 하위 에이전트의 별도 창에서 하고 주 에이전트는 1,500토큰 안팎의 요약만 받습니다. Anthropic 글은 이런 요약이 대개 1,000~2,000토큰이라고 적습니다. 이 방식은 11장에서 다룹니다.",
      mentions: ["주 에이전트", "하위 에이전트"],
    },
  ],
};
