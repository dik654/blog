import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: instruction-files(8절). 사람이 쓰는 지시 파일과 모델이 쓰는 자동 메모를 나란히 둔다. */
const PEOPLE: ShortNode = { id: "rule", label: "지시 파일", role: "사람이 씀", x: C[0], y: R[0], tone: "accent" };
const AUTO: ShortNode = { id: "auto", label: "자동 메모", role: "모델이 씀", x: C[1], y: R[0], tone: "store" };
const WIN: ShortNode = { id: "win", label: "세션 창", role: "시작 때 읽음", x: C[0], y: R[1] };
const DOCS: ShortNode = { id: "docs", label: "문서 폴더", role: "상세는 여기", x: C[1], y: R[1] };

export const MEMORY_RULES_SHORT: ShortExplainerSpec = {
  id: "memory-rule-files",
  tag: "8장 · 지시 파일",
  question: "지시 파일은 왜 짧을까?",
  scenes: [
    {
      label: "두 주체",
      title: "사람이 쓰는 파일과 모델이 쓰는 메모",
      subtitle: "이름도 위치도 다르게",
      diagram: {
        nodes: [PEOPLE, AUTO, WIN],
        edges: [{ from: "rule", to: "win" }],
        pulses: [{ from: "rule", to: "win", kind: "payload" }],
        highlight: ["rule", "auto"],
      },
      takeaway: "**지시 파일**과 자동 메모는 섞지 않는다",
      narration: "AGENTS.md나 CLAUDE.md 같은 지시 파일은 사람이 쓰고, 자동 메모는 모델이 쓴다. 세션 창은 시작할 때 지시 파일을 읽는다.",
      mentions: ["지시 파일", "자동 메모", "세션 창"],
    },
    {
      label: "길이",
      title: "긴 지시 파일은 작업을 밀어낸다",
      subtitle: "약 100~200줄 권고",
      diagram: {
        nodes: [PEOPLE, AUTO, WIN, DOCS],
        edges: [{ from: "rule", to: "win" }, { from: "docs", to: "win", dir: "none" }],
        pulses: [{ from: "rule", to: "win", kind: "payload" }],
        marks: [{ x: 2, y: 160, text: "목차는 약 100줄", anchor: "start" }],
        highlight: ["docs"],
      },
      takeaway: "상세는 **문서 폴더**에 두고 지시 파일은 목차로",
      narration: "OpenAI의 하네스 글은 약 100줄의 목차를, Claude Code 문서는 파일당 200줄 안팎을 권한다. 상세는 문서 폴더에 두고 지시 파일에서 가리킨다.",
      mentions: ["문서 폴더", "지시 파일", "100줄"],
    },
    {
      label: "올리기",
      title: "여러 번 맞은 메모는 사람이 올린다",
      subtitle: "우연한 사정은 메모에",
      diagram: {
        nodes: [PEOPLE, AUTO, WIN, DOCS],
        edges: [{ from: "auto", to: "rule", label: "승격" }, { from: "rule", to: "win" }],
        pulses: [{ from: "auto", to: "rule", kind: "payload" }],
        highlight: ["rule"],
      },
      takeaway: "팀 규칙이 된 사실은 **지시 파일**로 승격한다",
      narration: "DB를 먼저 띄우는 일이 팀 규칙이면 지시 파일에 한 줄로 올리고, 우연히 알아낸 사정은 자동 메모에 두었다가 여러 번 맞을 때 사람이 올린다.",
      mentions: ["지시 파일", "자동 메모"],
    },
  ],
};
