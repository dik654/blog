import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #release-gate. package 고정 → 실패 주입 → receipt 비교로 배포를 정한다. */
export const PLUGIN_RELEASE_SHORT: ShortExplainerSpec = {
  id: "plugin-release",
  tag: "10장 배포 검사",
  question: "무엇이 있어야 배포하나?",
  scenes: [
    {
      label: "고정",
      title: "검사할 plugin의 identity를 먼저 못 박는다",
      subtitle: "identity 고정",
      diagram: {
        nodes: [
          { id: "pkg", label: "package", role: "archive digest", x: C[0], y: R[0], tone: "accent" },
          { id: "man", label: "manifest", role: "publisher 함께", x: C[1], y: R[0], tone: "accent" },
          { id: "host", label: "host", role: "full SHA", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "pkg", to: "man" }, { from: "man", to: "host" }],
        highlight: ["pkg", "man", "host"],
      },
      takeaway: "**package**와 host를 같은 identity로 묶는다",
      narration: "package의 archive digest, publisher와 provenance, manifest, host의 full SHA를 고정해야 같은 대상을 다시 검사할 수 있다.",
      mentions: ["package", "manifest", "host"],
    },
    {
      label: "주입",
      title: "일부러 실패를 넣어 본다",
      subtitle: "실패 주입",
      diagram: {
        nodes: [
          { id: "pkg", label: "package", role: "archive digest", x: C[0], y: R[0] },
          { id: "man", label: "manifest", role: "publisher 함께", x: C[1], y: R[0] },
          { id: "host", label: "host", role: "full SHA", x: C[1], y: R[1] },
          { id: "fail", label: "실패 주입", role: "init 2/3 등", x: C[0], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "pkg", to: "man" }, { from: "man", to: "host" }, { from: "host", to: "fail" }],
        pulses: [{ from: "host", to: "fail", kind: "request" }],
        highlight: ["fail"],
      },
      takeaway: "**실패 주입**으로 평소에 안 보이는 경로를 연다",
      narration: "실패 주입 목록에는 malformed schema, duplicate tool, 생략한 permission, init 2/3 실패, timeout, reload 중 stale call 등이 들어간다.",
      mentions: ["실패 주입"],
    },
    {
      label: "판정",
      title: "enforcement 기록이 없으면 배포하지 않는다",
      subtitle: "배포 판정",
      diagram: {
        nodes: [
          { id: "pkg", label: "package", role: "archive digest", x: C[0], y: R[0] },
          { id: "man", label: "manifest", role: "publisher 함께", x: C[1], y: R[0] },
          { id: "host", label: "host", role: "full SHA", x: C[1], y: R[1] },
          { id: "fail", label: "실패 주입", role: "init 2/3 등", x: C[0], y: R[1] },
          { id: "cmp", label: "receipt 비교", role: "base·candidate", x: C[0], y: R[2], tone: "accent" },
          { id: "gate", label: "배포 판정", role: "label만은 불가", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "pkg", to: "man" }, { from: "man", to: "host" }, { from: "host", to: "fail" }, { from: "fail", to: "cmp" }, { from: "cmp", to: "gate" }],
        pulses: [{ from: "cmp", to: "gate", kind: "payload" }],
        highlight: ["cmp", "gate"],
      },
      takeaway: "**배포 판정**은 권한 label만으로 통과하지 않는다",
      narration: "receipt 비교에서는 registry generation, 실행 승인, process identity, effect, cleanup을 본다. 권한 label만 있고 enforcement receipt가 없으면 배포 판정은 실패다.",
      mentions: ["receipt 비교", "배포 판정"],
    },
  ],
};
