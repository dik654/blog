/** 본문 대응: #summary-merge. 두 번째 compaction의 flattening과 보강 규칙이다. */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const COMPACT_MERGE_SHORT: ShortExplainerSpec = {
  id: "claw-merge",
  tag: "5장 사례",
  question: "두 번째 압축은 무엇을 남기나?",
  scenes: [
    {
      label: "알아보기",
      title: "고정 첫 문장으로 이전 요약을 알아본다",
      subtitle: "schema나 JSON은 읽지 않는다",
      diagram: {
        nodes: [
          { id: "old", label: "이전 요약", role: "고정 첫 문장", x: C[0], y: R[0], tone: "accent" },
          { id: "tl", label: "옛 timeline", role: "사건 목록", x: C[0], y: R[1] },
        ],
        edges: [{ from: "old", to: "tl", dashed: true }],
        highlight: ["old", "tl"],
      },
      takeaway: "**이전 요약**은 첫 문장 모양으로만 알아본다",
      narration: "첫 system message가 고정 문장으로 시작해야 이전 요약으로 본다. 알아보지 못하면 평범한 message처럼 다시 압축 후보가 된다.",
      mentions: ["이전 요약"],
    },
    {
      label: "펼치기",
      title: "highlight는 같은 층에 두고 옛 timeline은 버린다",
      subtitle: "이전 핵심 줄이 맨 위에 남는다",
      diagram: {
        nodes: [
          { id: "old", label: "이전 요약", role: "고정 첫 문장", x: C[0], y: R[0], tone: "muted" },
          { id: "hl", label: "highlight", role: "같은 층 유지", x: C[1], y: R[0], tone: "accent" },
          { id: "tl", label: "옛 timeline", role: "버림", x: C[0], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "old", to: "hl" }, { from: "old", to: "tl", dashed: true }],
        pulses: [{ from: "old", to: "hl", kind: "payload" }],
        highlight: ["hl", "tl"],
      },
      takeaway: "**highlight**만 올라오고 옛 사건 목록은 빠진다",
      narration: "flattening은 이전 highlight를 같은 층에 둔다. 옛 timeline에만 있던 권한 거부는 여기서 사라질 수 있다.",
      mentions: ["highlight", "옛 timeline"],
    },
    {
      label: "붙이기",
      title: "새 구간의 요약과 timeline을 아래에 붙인다",
      subtitle: "껍질이 늘지 않는다",
      diagram: {
        nodes: [
          { id: "old", label: "이전 요약", role: "고정 첫 문장", x: C[0], y: R[0], tone: "muted" },
          { id: "hl", label: "highlight", role: "같은 층 유지", x: C[1], y: R[0] },
          { id: "tl", label: "옛 timeline", role: "버림", x: C[0], y: R[1], tone: "muted" },
          { id: "new", label: "새 구간", role: "요약과 사건", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "old", to: "hl" }, { from: "old", to: "tl", dashed: true }, { from: "hl", to: "new" }],
        pulses: [{ from: "hl", to: "new", kind: "payload" }],
        highlight: ["new"],
      },
      takeaway: "**새 구간**이 붙어도 중첩은 한 겹이다",
      narration: "새 구간의 highlight와 timeline을 붙인다. 두 Current work가 충돌해도 문자열 merge는 풀어 주지 않는다.",
      mentions: ["새 구간", "timeline"],
    },
    {
      label: "보강",
      title: "권한과 영수증은 field 규칙으로 합쳐야 한다",
      subtitle: "지금 구현에는 없는 계약이다",
      diagram: {
        nodes: [
          { id: "old", label: "이전 요약", role: "고정 첫 문장", x: C[0], y: R[0], tone: "muted" },
          { id: "hl", label: "highlight", role: "같은 층 유지", x: C[1], y: R[0], tone: "muted" },
          { id: "tl", label: "옛 timeline", role: "버림", x: C[0], y: R[1], tone: "muted" },
          { id: "new", label: "새 구간", role: "요약과 사건", x: C[1], y: R[1] },
          { id: "typed", label: "field 규칙", role: "operation ID", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "old", to: "hl" }, { from: "old", to: "tl", dashed: true }, { from: "hl", to: "new" }, { from: "new", to: "typed", dashed: true }],
        pulses: [{ from: "new", to: "typed", kind: "request" }],
        highlight: ["typed"],
      },
      takeaway: "**field 규칙**이 있어야 최신 실패가 덮이지 않는다",
      narration: "field 규칙은 권한을 사건으로 쌓고 test 영수증은 최신값과 이력을 함께 둔다. crash 뒤에는 operation ID로 작업 폴더부터 확인한다.",
      mentions: ["field 규칙", "operation ID"],
    },
  ],
};
