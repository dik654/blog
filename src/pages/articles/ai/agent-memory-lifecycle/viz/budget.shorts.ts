import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: injection-budget(4절, 120,000 token과 3,050 token) → lifecycle(5절, 정리가 300개를 90개로).
 * 숫자는 ../../agent-memory-lifecycle.tsx 머리 주석의 공유 숫자표: 메모 300개·본문 400·색인 한 줄 25, 색인 상한 200줄,
 * 정리 뒤 90줄 2,250, 읽는 메모 2개 800, 합 3,050(모두 가정).
 */
const MEMOS: ShortNode = { id: "memos", label: "메모 300개", role: "본문 400씩", x: C[0], y: R[0], tone: "store" };
const WIN = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "win", label: "새 세션 창", role, x: C[1], y: R[0], tone });
const INDEX = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "index", label: "색인", role, x: C[1], y: R[1], tone });

export const MEMORY_BUDGET_SHORT: ShortExplainerSpec = {
  id: "memory-injection-budget",
  tag: "8장 · 매 세션에 싣는 양",
  question: "메모가 300개가 되면 새 세션이 시작할 때 얼마를 실을까?",
  scenes: [
    {
      label: "전부",
      title: "메모를 전부 실으면 일하기 전에 창이 찹니다",
      subtitle: "대부분은 이번 일과 무관합니다",
      diagram: {
        nodes: [MEMOS, WIN("120,000 토큰", "warn")],
        edges: [{ from: "memos", to: "win", label: "전부" }],
        pulses: [{ from: "memos", to: "win", kind: "payload" }],
        marks: [{ x: 144, y: 118, text: "대부분 이번 일과 무관", anchor: "middle", tone: "warn" }],
        highlight: ["win"],
      },
      takeaway: "전부 실으면 매 세션 **120,000**토큰입니다",
      narration: "한 달 뒤 메모 300개를 본문째 매 세션에 실으면 300 곱하기 400으로 120,000토큰입니다. 일을 시작하기도 전에 창의 상당 부분이 메모로 찹니다.",
      mentions: ["메모 300개", "전부"],
    },
    {
      label: "상한",
      title: "정리하지 않은 색인은 뒤가 잘립니다",
      subtitle: "처음 200줄만 읽힙니다",
      diagram: {
        nodes: [MEMOS, WIN("5,000 토큰"), INDEX("300줄 7,500"), { id: "cut", label: "잘린 줄", role: "100개 안 보임", x: C[0], y: R[1], tone: "warn" }],
        edges: [{ from: "index", to: "win", label: "200줄" }, { from: "index", to: "cut", dir: "none", label: "잘림", dashed: true }],
        pulses: [{ from: "index", to: "win", kind: "payload" }],
        highlight: ["cut"],
      },
      takeaway: "색인은 **200줄**까지만 보이고 나머지 100개는 사라집니다",
      narration: "메모마다 색인 한 줄 25토큰이면 300줄은 7,500토큰이지만 처음 200줄만 읽혀 5,000토큰이 실립니다. 잘린 100개는 있어도 없는 것과 같습니다.",
      mentions: ["색인", "200줄"],
    },
    {
      label: "정리",
      title: "오프라인 정리가 색인을 90줄로 줄입니다",
      subtitle: "중복을 합치고 낡은 것을 뺍니다",
      diagram: {
        nodes: [MEMOS, WIN("2,250 토큰"), INDEX("정리 뒤 90줄", "accent"), { id: "sweep", label: "오프라인 정리", role: "300에서 90", x: C[0], y: R[1], tone: "accent" }],
        edges: [{ from: "sweep", to: "index" }, { from: "index", to: "win", label: "주입" }, { from: "memos", to: "sweep", dir: "none" }],
        pulses: [{ from: "sweep", to: "index", kind: "payload" }],
        highlight: ["sweep", "index"],
      },
      takeaway: "정리한 색인 90줄은 **2,250**토큰입니다",
      narration: "세션 밖의 오프라인 정리가 중복을 합치고 낡은 메모를 빼서 300개를 90개로 줄입니다. 색인은 90 곱하기 25로 2,250토큰이 됩니다.",
      mentions: ["오프라인 정리", "색인"],
    },
    {
      label: "읽기",
      title: "이번 일에 걸린 메모 둘만 읽습니다",
      subtitle: "색인이 가리키는 본문을 그때 가져옵니다",
      diagram: {
        nodes: [MEMOS, WIN("3,050 토큰"), INDEX("정리 뒤 90줄"), { id: "body", label: "메모 2개", role: "본문 800", x: C[1], y: R[2], tone: "store" }],
        edges: [{ from: "index", to: "win", dir: "none" }, { from: "index", to: "body", label: "읽기" }],
        pulses: [{ from: "index", to: "body", kind: "request" }, { from: "body", to: "index", kind: "payload", delay: 0.8 }],
        highlight: ["body"],
      },
      takeaway: "색인 2,250에 본문 800을 더해 **3,050**토큰입니다",
      narration: "테스트 환경과 코드 스타일 메모 둘만 읽으면 본문 800토큰이 더해져 창은 2,250에 800을 더한 3,050토큰이 됩니다.",
      mentions: ["색인"],
    },
    {
      label: "차이",
      title: "메모가 늘어도 실리는 양은 색인 크기로 정해집니다",
      subtitle: "전부 싣는 것과 약 39배 차이입니다",
      diagram: {
        nodes: [
          { id: "memos", label: "메모 300개", role: "전부 120,000", x: C[0], y: R[0], tone: "warn" },
          WIN("색인과 둘 3,050"),
          { id: "ratio", label: "약 39배", role: "작아짐", x: C[1], y: R[1], tone: "store" },
        ],
        edges: [{ from: "memos", to: "win", label: "줄임" }, { from: "win", to: "ratio", dir: "none" }],
        highlight: ["ratio"],
      },
      takeaway: "120,000이 **3,050**으로 약 39배 줄어듭니다",
      narration: "메모 300개를 전부 싣는 120,000토큰과 정리한 색인에 필요한 둘을 읽는 3,050토큰은 약 39배 차이입니다. 실리는 양은 색인이 정리된 크기와 읽은 개수로만 정해집니다.",
      mentions: ["메모 300개", "약 39배"],
    },
  ],
};
