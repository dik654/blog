// 장면 1 overview, 장면 2 manifest-registry, 장면 3 tool-execution, 장면 4 lifecycle, 장면 5 release-gate
/**
 * 글 머리 큰 그림: ai/claw-plugin(3권 10장의 사례 글). 장 흐름(chapter-skills)의 "절차 꾸러미" 칸(C1·R0)에서 갈라지는 글이라 zoom.origin이 그 칸 가운데(222, 25)다.
 * 주인공 "요청 하나"는 장 그림과 같은 C0·R0에 있고, 이 글의 구체물은 외부 plugin acme/auth-lint 1.2.0이다.
 */
import type { ShortExplainerSpec, ShortNode, ShortEdge } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "절차 꾸러미", "갈라짐"], origin: { x: 222, y: 25 } } as const;

const BASE: ShortNode[] = [
  { id: "req", label: "요청 하나", role: "CI 고쳐 줘", x: C[0], y: R[0] },
  { id: "main", label: "절차 꾸러미", role: "10장의 본 흐름", x: C[1], y: R[0] },
];
const PLUG: ShortNode = { id: "plug", label: "auth-lint", role: "1.2.0 꾸러미", x: C[1], y: R[1] };
const REG: ShortNode = { id: "reg", label: "registry", role: "이름 충돌 검사", x: C[0], y: R[1] };
const PROC: ShortNode = { id: "proc", label: "process", role: "host 권한", x: C[0], y: R[2] };
const LIFE: ShortNode = { id: "life", label: "lifecycle", role: "init·shutdown", x: C[1], y: R[2] };

const E1: ShortEdge[] = [{ from: "req", to: "main" }, { from: "main", to: "plug", label: "갈라짐", dashed: true }];
const E2: ShortEdge[] = [...E1, { from: "plug", to: "reg" }];
const E3: ShortEdge[] = [...E2, { from: "reg", to: "proc" }];
const E4: ShortEdge[] = [...E3, { from: "proc", to: "life" }];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-claw-plugin",
  tag: "10장 갈라짐 · plugin",
  question: "설치하면 곧 쓰나?",
  scenes: [
    {
      label: "plugin",
      title: "꾸러미 하나가 host에 코드를 들인다",
      subtitle: "1절 · 공급망 경계",
      diagram: {
        nodes: [...BASE, { ...PLUG, tone: "accent" }],
        edges: E1,
        pulses: [{ from: "main", to: "plug", kind: "request" }],
        zoom: ZOOM,
        highlight: ["plug"],
      },
      takeaway: "**auth-lint**는 설치만으로 실행 가능해지지 않는다",
      narration: "요청 하나가 절차 꾸러미 칸에서 갈라져 외부 plugin auth-lint를 따라간다. 설치 후보가 tool result가 될 때까지 같은 identity인지 본다.",
      mentions: ["요청 하나", "절차 꾸러미", "auth-lint"],
    },
    {
      label: "등록",
      title: "enabled tool 이름은 함께 충돌 검사한다",
      subtitle: "2절 · manifest와 registry",
      diagram: {
        nodes: [...BASE, PLUG, { ...REG, tone: "accent" }],
        edges: E2,
        pulses: [{ from: "plug", to: "reg", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["reg"],
      },
      takeaway: "**registry**는 같은 tool 이름이 겹치면 멈춘다",
      narration: "manifest를 검증한 뒤 registry는 enabled plugin의 tool만 모은다. auth_lint를 두 plugin이 정의하면 오류로 끝난다.",
      mentions: ["registry"],
    },
    {
      label: "실행",
      title: "권한 label은 선언이고 차단은 따로다",
      subtitle: "3절 · tool 실행",
      diagram: {
        nodes: [...BASE, PLUG, REG, { ...PROC, tone: "warn" }],
        edges: E3,
        pulses: [{ from: "reg", to: "proc", kind: "request" }],
        zoom: ZOOM,
        highlight: ["proc"],
      },
      takeaway: "**process**는 label만으로 막히지 않는다",
      narration: "execute는 command를 process로 띄운다. workspace-write라는 label을 검사하는 호출은 그 함수에서 보이지 않는다.",
      mentions: ["process"],
    },
    {
      label: "수명",
      title: "켜는 순서와 끄는 순서는 반대다",
      subtitle: "4절 · lifecycle",
      diagram: {
        nodes: [...BASE, PLUG, REG, PROC, { ...LIFE, tone: "accent" }],
        edges: E4,
        pulses: [{ from: "proc", to: "life", kind: "request" }],
        zoom: ZOOM,
        highlight: ["life"],
      },
      takeaway: "**lifecycle** 순서가 rollback을 보장하지는 않는다",
      narration: "lifecycle에서 init은 정렬 순서로, shutdown은 반대 순서로 돈다. 세 번째 init이 실패해도 앞의 둘이 되돌려진다는 근거는 따로 필요하다.",
      mentions: ["lifecycle", "init", "shutdown"],
    },
    {
      label: "배포",
      title: "같은 identity로 묶어 검사한 뒤 배포한다",
      subtitle: "5절 · 배포 검사",
      diagram: {
        nodes: [...BASE, PLUG, REG, PROC, LIFE, { id: "gate", label: "배포 검사", role: "receipt 비교", x: C[1], y: R[3], tone: "accent" }],
        edges: [...E4, { from: "life", to: "gate" }],
        pulses: [{ from: "life", to: "gate", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["gate"],
      },
      takeaway: "**배포 검사**는 enforcement 기록을 요구한다",
      narration: "배포 검사는 package, registry, process, lifecycle을 같은 identity로 묶는다. 권한 label만 있고 실제 차단 기록이 없으면 내보내지 않는다.",
      mentions: ["배포 검사"],
    },
  ],
};
