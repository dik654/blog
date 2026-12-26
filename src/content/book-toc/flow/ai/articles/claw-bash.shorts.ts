// 장면 1 overview, 장면 2 validation-pipeline, 장면 3 command-intent, 장면 4 sandbox
/**
 * 글 머리 큰 그림: ai/claw-bash(3권 곁가지). 장 흐름(chapter:approval-sandbox)의 '승인·격리' 칸에서 갈라진다.
 * 주인공 '요청 하나'는 장 흐름과 같은 이름이고, 구체물은 로그인 401 조사에서 낸 rg 검색 명령이다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-claw-bash",
  tag: "Bash 실행",
  question: "명령 문자열은 안전할까?",
  scenes: [
    {
      label: "갈라짐",
      title: "모델의 rg 명령은 아직 제안일 뿐이다",
      subtitle: "12장 승인·격리 칸에서 갈라짐",
      diagram: {
        nodes: [{ id: "req", label: "요청 하나", role: "로그인 401", x: C[0], y: R[0], tone: "base" }, { id: "main", label: "승인·격리", role: "12장 칸", x: C[1], y: R[0], tone: "base" }, { id: "cmd", label: "rg 명령", role: "실행 제안", x: C[1], y: R[1], tone: "accent" }, { id: "chk", label: "문자열 검사", role: "판정 자료", x: C[0], y: R[1], tone: "muted" }, { id: "kind", label: "의도 분류", role: "신호일 뿐", x: C[0], y: R[2], tone: "muted" }, { id: "box", label: "샌드박스", role: "effect 상한", x: C[1], y: R[2], tone: "muted" }],
        edges: [{ from: "req", to: "main" }, { from: "main", to: "cmd" }],
        pulses: [{ from: "main", to: "cmd", kind: "request" }],
        highlight: ["cmd"], zoom: { path: ["3권 에이전트", "승인·격리", "갈라짐"], origin: { x: 222, y: 25 } },
      },
      takeaway: "**rg 명령**은 만들었다고 실행 권한을 얻지 않는다",
      narration: "12장 승인·격리 칸에서 갈라지는 글이다. 로그인 401을 고쳐 달라는 요청 하나에 모델이 rg 명령을 제안하지만, effect를 허용하는 주체는 host다.",
      mentions: ["요청 하나", "승인·격리", "rg 명령"],
    },
    {
      label: "검증",
      title: "검사는 실행 허가가 아니라 판정 자료다",
      subtitle: "shell이 실제로 실행하는 것",
      diagram: {
        nodes: [{ id: "req", label: "요청 하나", role: "로그인 401", x: C[0], y: R[0], tone: "base" }, { id: "main", label: "승인·격리", role: "12장 칸", x: C[1], y: R[0], tone: "base" }, { id: "cmd", label: "rg 명령", role: "실행 제안", x: C[1], y: R[1], tone: "base" }, { id: "chk", label: "문자열 검사", role: "판정 자료", x: C[0], y: R[1], tone: "accent" }, { id: "kind", label: "의도 분류", role: "신호일 뿐", x: C[0], y: R[2], tone: "muted" }, { id: "box", label: "샌드박스", role: "effect 상한", x: C[1], y: R[2], tone: "muted" }],
        edges: [{ from: "req", to: "main" }, { from: "main", to: "cmd" }, { from: "cmd", to: "chk" }],
        pulses: [{ from: "cmd", to: "chk", kind: "request" }],
        highlight: ["chk"], zoom: { path: ["3권 에이전트", "승인·격리", "갈라짐"], origin: { x: 222, y: 25 } },
      },
      takeaway: "**문자열 검사**는 permission에 넘길 자료를 만든다",
      narration: "문자열 검사가 quote·pipe·redirection까지 shell 구조를 살펴 permission 판정의 자료를 만든다. 통과했다고 안전이 증명되지는 않는다.",
      mentions: ["문자열 검사"],
    },
    {
      label: "의도",
      title: "첫 단어는 뒤쪽 effect를 대표하지 못한다",
      subtitle: "rg 뒤에 sh가 붙으면",
      diagram: {
        nodes: [{ id: "req", label: "요청 하나", role: "로그인 401", x: C[0], y: R[0], tone: "base" }, { id: "main", label: "승인·격리", role: "12장 칸", x: C[1], y: R[0], tone: "base" }, { id: "cmd", label: "rg 명령", role: "실행 제안", x: C[1], y: R[1], tone: "base" }, { id: "chk", label: "문자열 검사", role: "판정 자료", x: C[0], y: R[1], tone: "base" }, { id: "kind", label: "의도 분류", role: "신호일 뿐", x: C[0], y: R[2], tone: "accent" }, { id: "box", label: "샌드박스", role: "effect 상한", x: C[1], y: R[2], tone: "muted" }],
        edges: [{ from: "req", to: "main" }, { from: "main", to: "cmd" }, { from: "cmd", to: "chk" }, { from: "chk", to: "kind" }],
        pulses: [{ from: "chk", to: "kind", kind: "request" }],
        highlight: ["kind"], zoom: { path: ["3권 에이전트", "승인·격리", "갈라짐"], origin: { x: 222, y: 25 } },
      },
      takeaway: "**의도 분류**는 승인을 돕는 신호일 뿐이다",
      narration: "rg로 시작해도 뒤에 | sh가 붙으면 검색 결과가 코드가 된다. 의도 분류는 승인 설명과 정책 선택을 돕지만 권한은 아니다.",
      mentions: ["의도 분류"],
    },
    {
      label: "격리",
      title: "허용한 뒤에도 넘지 못할 상한을 둔다",
      subtitle: "namespace만으로는 부족하다",
      diagram: {
        nodes: [{ id: "req", label: "요청 하나", role: "로그인 401", x: C[0], y: R[0], tone: "base" }, { id: "main", label: "승인·격리", role: "12장 칸", x: C[1], y: R[0], tone: "base" }, { id: "cmd", label: "rg 명령", role: "실행 제안", x: C[1], y: R[1], tone: "base" }, { id: "chk", label: "문자열 검사", role: "판정 자료", x: C[0], y: R[1], tone: "base" }, { id: "kind", label: "의도 분류", role: "신호일 뿐", x: C[0], y: R[2], tone: "base" }, { id: "box", label: "샌드박스", role: "effect 상한", x: C[1], y: R[2], tone: "accent" }],
        edges: [{ from: "req", to: "main" }, { from: "main", to: "cmd" }, { from: "cmd", to: "chk" }, { from: "chk", to: "kind" }, { from: "kind", to: "box" }],
        pulses: [{ from: "kind", to: "box", kind: "request" }],
        highlight: ["box"], zoom: { path: ["3권 에이전트", "승인·격리", "갈라짐"], origin: { x: 222, y: 25 } },
      },
      takeaway: "**샌드박스**는 놓친 side effect의 상한을 정한다",
      narration: "마지막은 샌드박스다. pinned 구현은 unshare namespace launcher이고, filesystem mount 제한과 descendant 정리는 확인되지 않는다.",
      mentions: ["샌드박스"],
    },
  ],
};
