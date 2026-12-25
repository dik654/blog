import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: just-in-time(7절, 식별자만 들고 있다가 필요할 때 읽기).
 * 숫자는 ../../context-engineering.tsx 머리 주석의 공유 숫자: 파일 12개, 전문 12×1,200 = 14,400, 경로 12×10 = 120, 둘만 읽으면 2,520(가정).
 */
const SEARCH: ShortNode = { id: "search", label: "검색", role: "파일 12개 찾음", x: C[0], y: R[0] };
const DOCS = (label: string, role: string, tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "docs", label, role, x: C[0], y: R[1], tone });
const WIN = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "win", label: "창", role, x: C[1], y: R[1], tone });
const READ: ShortNode = { id: "read", label: "읽기 도구", role: "둘만 읽음", x: C[1], y: R[2], tone: "accent" };

export const CONTEXT_LOOKUP_SHORT: ShortExplainerSpec = {
  id: "context-just-in-time",
  tag: "3권 5장 · 식별자만 들기",
  question: "검색이 파일 12개를 찾았을 때 창에는 무엇을 실을까?",
  scenes: [
    {
      label: "전문",
      title: "전문을 모두 읽으면 창이 먼저 찹니다",
      subtitle: "파일 하나가 1,200토큰입니다",
      diagram: {
        nodes: [SEARCH, DOCS("파일 전문", "12개 1,200씩"), WIN("14,400 토큰", "warn")],
        edges: [{ from: "search", to: "docs" }, { from: "docs", to: "win", label: "전부" }],
        pulses: [{ from: "docs", to: "win", kind: "payload" }],
        highlight: ["docs", "win"],
      },
      takeaway: "12개를 모두 읽으면 **14,400**토큰이 실립니다",
      narration: "검색이 찾은 파일 12개를 전문으로 모두 읽으면 12 곱하기 1,200으로 14,400토큰이 창에 실립니다. 이 가운데 쓸 파일은 몇 개뿐일 수 있습니다.",
      mentions: ["검색", "창"],
    },
    {
      label: "경로",
      title: "경로만 들면 값이 거의 들지 않습니다",
      subtitle: "경로 하나가 10토큰입니다",
      diagram: {
        nodes: [SEARCH, DOCS("경로 12개", "하나 10토큰"), WIN("120 토큰")],
        edges: [{ from: "search", to: "docs" }, { from: "docs", to: "win", label: "싣기" }],
        pulses: [{ from: "docs", to: "win", kind: "payload" }],
        highlight: ["docs"],
      },
      takeaway: "경로 12개만 들면 창에는 **120**토큰만 실립니다",
      narration: "검색 결과를 파일 내용이 아니라 경로 12개로 들고 있으면 12 곱하기 10으로 120토큰입니다. 내용은 아직 창에 없습니다.",
      mentions: ["경로 12개", "창"],
    },
    {
      label: "읽기",
      title: "필요한 파일만 그때 읽습니다",
      subtitle: "12개 가운데 둘을 읽기로 정합니다",
      diagram: {
        nodes: [SEARCH, DOCS("경로 12개", "그중 둘을 고름"), WIN("2,520 토큰"), READ],
        edges: [{ from: "search", to: "docs" }, { from: "docs", to: "win", dir: "none" }, { from: "read", to: "win", label: "본문" }],
        pulses: [{ from: "read", to: "win", kind: "payload" }],
        highlight: ["read"],
      },
      takeaway: "경로 120에 본문 둘 2,400을 더해 **2,520**토큰입니다",
      narration: "모델이 경로 12개 가운데 필요한 둘을 골라 읽기 도구로 읽으면 본문 2,400토큰이 창에 더해집니다. 창은 120에 2,400을 더한 2,520토큰이 됩니다.",
      mentions: ["읽기 도구", "경로 12개", "본문"],
    },
    {
      label: "대가",
      title: "읽을 때마다 도구 호출이 한 번 더 듭니다",
      subtitle: "대신 읽는 시점의 최신 내용을 가져옵니다",
      diagram: {
        nodes: [
          SEARCH,
          DOCS("경로 12개", "그중 둘을 고름"),
          WIN("2,520 토큰", "muted"),
          READ,
          { id: "extra", label: "호출 +1", role: "읽을 때마다", x: C[0], y: R[2], tone: "warn" },
          { id: "fresh", label: "최신 내용", role: "읽는 때의 값", x: C[1], y: R[3], tone: "store" },
        ],
        edges: [{ from: "search", to: "docs" }, { from: "docs", to: "extra", dir: "none", dashed: true }, { from: "read", to: "win" }, { from: "read", to: "fresh", dir: "none" }],
        highlight: ["extra", "fresh"],
      },
      takeaway: "창은 줄지만 읽을 때마다 **호출 +1**이 듭니다",
      narration: "경로 방식은 파일을 읽을 때마다 도구 호출이 한 번 더 듭니다. 이 대가의 크기는 글에서 재지 않았고, 대신 읽는 시점의 최신 내용을 가져옵니다.",
      mentions: ["호출 +1", "최신 내용"],
    },
    {
      label: "비교",
      title: "같은 12개를 두고 창의 크기가 갈립니다",
      subtitle: "무엇을 읽을지 고르는 일은 모델이 맡습니다",
      diagram: {
        nodes: [
          { id: "docs", label: "전문 모두", role: "14,400", x: C[0], y: R[1], tone: "warn" },
          WIN("경로와 둘 2,520"),
          { id: "gap", label: "덜 실림", role: "11,880", x: C[1], y: R[2], tone: "store" },
        ],
        edges: [{ from: "docs", to: "win", label: "줄임" }, { from: "win", to: "gap", dir: "none" }],
        highlight: ["gap"],
      },
      takeaway: "전문 모두와 비교해 **11,880**토큰을 덜 싣습니다",
      narration: "전문 모두를 읽은 14,400토큰과 경로에 둘만 읽은 2,520토큰의 차이는 11,880토큰이 덜 실리는 것입니다. 무엇을 읽을지는 모델이 고릅니다.",
      mentions: ["전문 모두"],
    },
  ],
};
