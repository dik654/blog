import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 글 머리 큰 그림: ai/skills-anatomy (3권 3부 10장 "절차 꾸러미" 칸의 확대, 원점 (222, 25)).
// 장면 1 overview, 장면 2 format, 장면 3 loading, 장면 4 execution, 장면 5 registry.
// 주인공은 "요청 하나"(분홍 원, C0·R0)이고 구체물은 실패한 CI를 고치는 요청과 Skill gh-fix-ci다.
const ZOOM = { path: ["3권 에이전트", "능력 붙이기", "절차 꾸러미"], origin: { x: 222, y: 25 } } as const;

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, label, role, x: C[col], y: R[row], tone });
const REQ = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => N("req", "요청 하나", role, 0, 0, tone);
const SKILL = (tone: ShortNode["tone"] = "base"): ShortNode => N("skill", "절차 꾸러미", "gh-fix-ci", 1, 0, tone);
const ENV = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => N("env", "실행 환경", role, 0, 2, tone);
const MD = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => N("md", "SKILL.md", role, 1, 1, tone);
const FILES = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => N("files", "지원 파일", role, 1, 2, tone);
const CAND = (tone: ShortNode["tone"] = "base"): ShortNode => N("cand", "후보 목록", "이름·설명·경로", 0, 1, tone);
const RESULT = N("result", "검증 결과", "검사·변경·위험", 0, 3, "store");
const PLUGIN = N("plugin", "Plugin", "Skill+MCP 설치", 1, 3, "accent");

const BUNDLE: NonNullable<ShortDiagram["edges"]> = [{ from: "skill", to: "md", dir: "none" }, { from: "md", to: "files", dir: "none" }];
const PICK: NonNullable<ShortDiagram["edges"]> = [...BUNDLE.slice(0, 1), { from: "req", to: "cand" }, { from: "cand", to: "md" }, { from: "md", to: "files" }];
const RUN: NonNullable<ShortDiagram["edges"]> = [...PICK, { from: "files", to: "env" }, { from: "env", to: "result" }];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-skills",
  tag: "10장 Skill",
  question: "CI 고치는 법은 어떻게?",
  scenes: [
    {
      label: "전체",
      title: "꾸러미는 순서를 주고 권한은 주지 않는다",
      subtitle: "요청 하나의 전체 경로",
      diagram: {
        nodes: [REQ("CI 고쳐 줘", "accent"), SKILL(), ENV("권한 판정")],
        edges: [{ from: "req", to: "skill" }],
        pulses: [{ from: "req", to: "skill", kind: "request" }],
        highlight: ["req", "skill"],
        zoom: ZOOM,
      },
      takeaway: "**절차 꾸러미**는 순서를, **실행 환경**은 허용을 맡는다",
      narration: "실패한 CI를 고쳐 달라는 요청 하나가 왔다. 절차 꾸러미 gh-fix-ci는 일하는 순서를 알려 주지만, 무엇을 읽고 쓸 수 있는지는 실행 환경이 판정한다.",
      mentions: ["요청 하나", "절차 꾸러미", "실행 환경"],
    },
    {
      label: "형식",
      title: "고르는 설명과 실행할 지침을 나눠 담는다",
      subtitle: "앞은 설명, 뒤는 본문과 파일",
      diagram: {
        nodes: [REQ("CI 고쳐 줘"), SKILL(), ENV("권한 판정"), MD("설명과 본문", "accent"), FILES("자료·script", "accent")],
        edges: BUNDLE,
        highlight: ["md", "files"],
        zoom: ZOOM,
      },
      takeaway: "**SKILL.md**가 입구이고 **지원 파일**은 선택이다",
      narration: "폴더의 입구는 SKILL.md다. 맨 앞 name과 description은 고를 때 보고, 본문은 고른 뒤에 읽는다. 자료와 script 같은 지원 파일은 작업에 필요한 것만 둔다.",
      mentions: ["SKILL.md", "지원 파일"],
    },
    {
      label: "로딩",
      title: "작은 후보 목록에서 고른 뒤에 펼친다",
      subtitle: "처음에는 이름·설명·경로",
      diagram: {
        nodes: [REQ("CI 고쳐 줘"), SKILL(), ENV("권한 판정"), MD("전체를 읽음"), FILES("필요한 것만"), CAND("accent")],
        edges: PICK,
        pulses: [{ from: "cand", to: "md", kind: "request" }],
        highlight: ["cand"],
        zoom: ZOOM,
      },
      takeaway: "**후보 목록**에서 고른 것만 **SKILL.md**를 펼친다",
      narration: "처음 보이는 것은 후보 목록의 이름과 설명, 경로뿐이다. 요청에 맞는 것을 고르면 SKILL.md 전체를 읽고, 지원 파일은 재현 script처럼 필요한 것만 더 연다.",
      mentions: ["후보 목록", "SKILL.md", "지원 파일"],
    },
    {
      label: "실행",
      title: "선택과 허용, 합격을 따로 남긴다",
      subtitle: "지침이 있어도 권한은 그대로",
      diagram: {
        nodes: [REQ("CI 고쳐 줘"), SKILL(), ENV("권한·승인", "accent"), MD("전체를 읽음"), FILES("재현 script"), CAND(), RESULT],
        edges: RUN,
        pulses: [{ from: "env", to: "result", kind: "payload" }],
        highlight: ["env", "result"],
        zoom: ZOOM,
      },
      takeaway: "**실행 환경**이 허용해야 돌고, **검증 결과**가 통과해야 끝난다",
      narration: "재현 script를 돌리기 전에 실행 환경이 작업 범위와 승인을 확인한다. 끝난 뒤에는 원래 실패한 검사와 변경 파일, 남은 위험을 검증 결과로 남긴다.",
      mentions: ["실행 환경", "검증 결과"],
    },
    {
      label: "배포",
      title: "절차의 버전과 실제 동작을 따로 배포한다",
      subtitle: "Plugin은 설치 묶음",
      diagram: {
        nodes: [REQ("CI 고쳐 줘"), SKILL(), ENV("권한·승인"), MD("version 기록"), FILES("재현 script"), CAND(), RESULT, PLUGIN],
        edges: [...RUN, { from: "files", to: "plugin", dashed: true, dir: "none" }],
        highlight: ["plugin"],
        zoom: ZOOM,
      },
      takeaway: "**Plugin**으로 묶어도 순서와 동작의 책임은 나뉜다",
      narration: "남에게 설치시키려면 Skill과 MCP 연결을 Plugin으로 묶는다. 작업 순서는 절차 꾸러미가, 실시간 데이터와 인증은 MCP server가 계속 맡는다.",
      mentions: ["Plugin", "절차 꾸러미", "MCP"],
    },
  ],
};
