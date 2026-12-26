/**
 * 절 머리 그림(본문 대응: #overview, #memory-compaction). #load-order는 절 전체를 보이는 InstructionMemoryViz를 h2 바로 아래에 둔다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const req = { id: "req", label: "요청 하나", role: "token.ts 열기", x: C[0], y: R[0] };
const note = { id: "note", label: "지시 파일", role: "읽고 참고", x: C[0], y: R[1] };
const gate = { id: "gate", label: "permission", role: "실제로 차단", x: C[1], y: R[1] };
const user = { id: "user", label: "CLAUDE.md", role: "사용자가 씀", x: C[0], y: R[0] };
const auto = { id: "auto", label: "auto memory", role: "Claude가 씀", x: C[1], y: R[1] };
const ctx = { id: "ctx", label: "세션 시작", role: "context", x: C[0], y: R[1] };

export const SOURCE_HEAD_SHORT: ShortExplainerSpec = {
  id: "cc-source",
  tag: "지시의 자리",
  question: "읽으면 막힐까?",
  scenes: [
    {
      label: "요청",
      title: "token.ts를 처음 읽는다",
      subtitle: "먼저 지시가 모인다",
      diagram: { nodes: [{ ...req, tone: "accent" }, { ...note, tone: "accent" }], edges: [{ from: "req", to: "note" }], pulses: [{ from: "req", to: "note", kind: "request" }], highlight: ["note"] },
      takeaway: "**지시 파일**은 판단에 참고하는 글이다",
      narration: "요청 하나가 src/auth/token.ts를 연다. 그때 model은 지시 파일에 적힌 글을 참고한다.",
      mentions: ["요청 하나", "지시 파일", "token.ts"],
    },
    {
      label: "강제",
      title: "금지 문장이 도구를 막지는 않는다",
      subtitle: "차단은 다른 장치",
      diagram: { nodes: [{ ...req, tone: "base" }, { ...note, tone: "base" }, { ...gate, tone: "accent" }], edges: [{ from: "req", to: "note" }, { from: "note", to: "gate", label: "별개", dashed: true, dir: "none" }], highlight: ["gate"] },
      takeaway: "**permission**이 실행을 막고, 글은 막지 않는다",
      narration: "production 명령은 승인받기라는 문장은 지시다. 실제 차단은 permission이나 sandbox 같은 다른 장치가 맡는다.",
      mentions: ["permission", "차단"],
    },
    {
      label: "세 질문",
      title: "누가, 어느 범위에서, 언제 싣나",
      subtitle: "지시를 읽는 순서",
      diagram: {
        nodes: [{ ...req, tone: "base" }, { ...note, role: "누가·어디·언제", tone: "accent" }, { ...gate, tone: "base" }],
        edges: [{ from: "req", to: "note" }, { from: "note", to: "gate", label: "별개", dashed: true, dir: "none" }],
        highlight: ["note"],
      },
      takeaway: "**누가·어디·언제**를 나눠 본다",
      narration: "먼저 누가 썼고 어느 scope에 있고 언제 load되는지를 나눠 본다. 그래야 같은 지시 파일이라도 성격이 갈린다.",
      mentions: ["누가", "언제", "지시 파일"],
    },
  ],
};

export const MEMORY_HEAD_SHORT: ShortExplainerSpec = {
  id: "cc-memory",
  tag: "규칙과 메모",
  question: "누가 쓴 글인가?",
  scenes: [
    {
      label: "두 글",
      title: "규칙은 사람이, 메모는 Claude가 쓴다",
      subtitle: "주인이 다르다",
      diagram: { nodes: [{ ...user, tone: "accent" }, { ...auto, tone: "accent" }], highlight: ["auto"] },
      takeaway: "**auto memory**는 Claude가 남긴 note다",
      narration: "CLAUDE.md는 사용자가 작성하고 auto memory는 Claude가 작성한다. 그래서 확인하는 방법도 다르다.",
      mentions: ["CLAUDE.md", "auto memory"],
    },
    {
      label: "시작",
      title: "둘 다 대화 시작에 실린다",
      subtitle: "메모는 일부만",
      diagram: {
        nodes: [{ ...user, tone: "base" }, { ...auto, tone: "base" }, { ...ctx, tone: "accent" }],
        edges: [{ from: "user", to: "ctx" }, { from: "auto", to: "ctx" }],
        marks: [{ x: 222, y: 140, text: "200줄·25KB", tone: "muted", anchor: "middle" }],
        highlight: ["ctx"],
      },
      takeaway: "**auto memory**는 첫 200줄·25KB까지만 실린다",
      narration: "두 source 모두 conversation 시작에 context로 들어간다. auto memory는 첫 200줄 또는 25KB까지만 load된다.",
      mentions: ["auto memory", "200줄", "context"],
    },
    {
      label: "압축 뒤",
      title: "남길 규칙은 짧은 지시로 둔다",
      subtitle: "compaction 대비",
      diagram: {
        nodes: [{ ...user, role: "짧고 구체적", tone: "accent" }, { ...auto, tone: "base" }, { ...ctx, role: "압축 뒤 점검", tone: "base" }],
        edges: [{ from: "user", to: "ctx" }, { from: "auto", to: "ctx" }],
        highlight: ["user"],
      },
      takeaway: "**짧고 구체적**인 지시가 규칙의 자리다",
      narration: "compaction 뒤에도 필요한 규칙은 CLAUDE.md에 짧고 구체적인 지시로 두고, 실제 context를 점검한다.",
      mentions: ["CLAUDE.md", "짧고 구체적"],
    },
  ],
};
