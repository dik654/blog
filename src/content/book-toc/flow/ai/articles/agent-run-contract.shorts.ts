// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-contract, 장면 5 why-contract, 장면 6 contract, 장면 7 context-capability, 장면 8 artifact-continuity, 장면 9 recovery-handoff
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/agent-run-contract(3권 14장). 장 흐름의 "실행 계약" 칸(C1·R0)을 확대한 그림이다(.ops-logs/flow_ag14_contract.md).
 * 주인공 "요청 하나"(분홍 원)는 C0·R0을 지키고, "실행 기록"은 절을 지나며 값이 붙는다.
 * 390px·430px·40px·1440px·재시도 2회·v2·v3는 모두 글의 (가정) 값이다.
 */
const ZOOM = { path: ["3권 에이전트", "오래 돌리기", "실행 계약"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

const req = (role: string, tone: Tone = "base") => N("req", "요청 하나", role, 0, 0, tone);
const cond = (label: string, role: string, tone: Tone = "base") => N("cond", label, role, 1, 0, tone);
const rec = (role: string, tone: Tone = "base") => N("rec", "실행 기록", role, 1, 1, tone);
const scope = (tone: Tone = "base") => N("scope", "바꿀 범위", "page.css 하나", 0, 1, tone);
const patch = (tone: Tone = "base") => N("patch", "수정본", "patch=v2", 1, 2, tone);
const check = (role: string, tone: Tone = "base") => N("check", "두 폭 검사", role, 0, 2, tone);
const next = (role: string, tone: Tone = "base") => N("next", "다음 실행", role, 1, 3, tone);

const E = (from: string, to: string) => ({ from, to });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-run-contract",
  tag: "14장 실행 계약",
  question: "언제 끝났다고 하나?",
  scenes: [
    {
      label: "막막함",
      title: "화면을 고쳐 달라는 말만으로는 끝이 없다",
      subtitle: "확인할 기준이 없다",
      diagram: { nodes: [req("화면 고쳐 줘", "accent"), cond("끝 조건", "아직 없음", "warn"), rec("비어 있음", "muted")], edges: [E("req", "cond")], pulses: [{ from: "req", to: "cond", kind: "request" }], zoom: ZOOM, highlight: ["cond"] },
      takeaway: "**요청 하나**에는 아직 **끝 조건**이 없다",
      narration: "요청 하나를 받아 색과 간격을 바꿔도 끝 조건이 없으면 처음 문제가 풀렸는지 확인할 수 없다.",
      mentions: ["요청 하나", "끝 조건"],
    },
    {
      label: "흐름",
      title: "조건을 정하고 일한 뒤 결과를 기록한다",
      subtitle: "대화가 끝나도 남는 기록",
      diagram: { nodes: [req("화면 고쳐 줘"), cond("끝 조건", "목표·완료"), rec("완료·미완료", "accent")], edges: [E("req", "cond"), E("cond", "rec")], pulses: [{ from: "cond", to: "rec", kind: "request" }], zoom: ZOOM, highlight: ["rec"] },
      takeaway: "**끝 조건**에서 **실행 기록**까지 한 줄로 잇는다",
      narration: "목표와 끝 조건을 정하고, 자료와 범위를 확인해 일한 뒤 완료·미완료를 실행 기록에 남긴다.",
      mentions: ["끝 조건", "실행 기록", "완료·미완료"],
    },
    {
      label: "사례",
      title: "390px에서 40px 넘침, 파일 1개만 고친다",
      subtitle: "1440px도 확인 (가정)",
      diagram: { nodes: [req("40px 넘침", "accent"), cond("끝 조건", "390·1440px", "accent"), rec("run=layout-1"), scope("accent")], edges: [E("req", "cond"), E("cond", "rec"), E("req", "scope")], pulses: [{ from: "req", to: "scope", kind: "request" }], zoom: ZOOM, highlight: ["scope"] },
      takeaway: "**바꿀 범위**와 두 폭이 정해지면 확인할 수 있다",
      narration: "390px에서 문서가 430px라 40px 넘침이 있다(가정). 끝 조건은 390·1440px에서 넘치지 않고 버튼이 동작하는 것이고, 바꿀 범위는 page.css 하나다.",
      mentions: ["40px 넘침", "390·1440px", "바꿀 범위"],
    },
    {
      label: "버전",
      title: "결과 기록과 검사 대상은 같은 버전이어야 한다",
      subtitle: "바뀌면 다시 검사",
      diagram: { nodes: [req("40px 넘침", "muted"), cond("끝 조건", "390·1440px", "muted"), rec("v2를 검사", "accent"), scope("muted"), patch("accent")], edges: [E("cond", "rec"), E("req", "scope"), E("rec", "patch")], pulses: [{ from: "patch", to: "rec", kind: "payload" }], zoom: ZOOM, highlight: ["patch", "rec"] },
      takeaway: "**실행 기록**은 검사한 **수정본** 버전을 가리킨다",
      narration: "실행 기록은 어느 수정본을 검사했는지 연결한다. 검사 뒤 파일이 바뀌면 이전 통과를 새 결과에 붙일 수 없다.",
      mentions: ["실행 기록", "수정본"],
    },
    {
      label: "빈칸",
      title: "기록이 비면 다음 실행은 추측한다",
      subtitle: "실패 이유와 다음 행동까지",
      diagram: { nodes: [req("40px 넘침", "muted"), cond("끝 조건", "390·1440px", "muted"), rec("이유·다음 행동", "accent"), scope("muted"), patch(), next("추측 없이", "accent")], edges: [E("cond", "rec"), E("req", "scope"), E("rec", "patch"), E("patch", "next")], pulses: [{ from: "patch", to: "next", kind: "payload" }], zoom: ZOOM, highlight: ["next"] },
      takeaway: "**다음 실행**이 추측하지 않게 변경과 검사를 묶는다",
      narration: "파일만 남거나 통과 문장만 남으면 다음 실행은 알 수 없다. 그래서 변경과 검사에 실패 이유·다음 행동까지 묶는다.",
      mentions: ["다음 실행", "이유·다음 행동"],
    },
    {
      label: "계약",
      title: "여덟 항목이 같은 실행과 결과를 가리킨다",
      subtitle: "이 글이 붙인 설계 이름",
      diagram: { nodes: [req("40px 넘침", "muted"), cond("실행 계약", "여덟 항목", "accent"), rec("같은 실행"), scope(), patch("muted"), next("추측 없이", "muted")], edges: [E("cond", "rec"), E("req", "scope"), E("rec", "patch"), E("patch", "next")], zoom: ZOOM, highlight: ["cond"] },
      takeaway: "**실행 계약**은 목표·권한·증거를 함께 적는다",
      narration: "한 번의 실행이 지킬 조건을 이 글은 실행 계약이라 부른다. 여덟 항목이 같은 실행과 결과를 가리켜야 한다.",
      mentions: ["실행 계약", "여덟 항목", "같은 실행"],
    },
    {
      label: "검사",
      title: "v2를 두 폭에서 재고 결과를 붙인다",
      subtitle: "실패하면 미완료 (가정)",
      diagram: { nodes: [req("40px 넘침", "muted"), cond("실행 계약", "여덟 항목", "muted"), rec("v2·측정·시각", "accent"), scope(), patch("accent"), check("390·1440", "accent")], edges: [E("cond", "rec"), E("req", "scope"), E("rec", "patch"), E("patch", "check")], pulses: [{ from: "patch", to: "check", kind: "payload" }], zoom: ZOOM, highlight: ["check"] },
      takeaway: "**두 폭 검사**의 값이 **수정본**에 붙는다",
      narration: "수정본 v2를 두 폭 검사에 넣어 390과 1440이 나오고 버튼도 동작하면 통과다. 410이 나오면 20px가 남아 미완료이고 재시도 1회를 넘긴다(가정).",
      mentions: ["수정본", "두 폭 검사"],
    },
    {
      label: "상태",
      title: "완료 문장이 아니라 페이지의 실제 상태를 본다",
      subtitle: "outcome은 환경의 상태",
      diagram: { nodes: [rec("v2·측정·시각", "muted"), patch("muted"), check("실제 상태", "accent"), N("say", "완료 문장", "증거 아님", 0, 3, "warn"), next("다시 확인", "accent")], edges: [E("rec", "patch"), E("patch", "check"), E("patch", "next")], pulses: [{ from: "patch", to: "next", kind: "payload" }], zoom: ZOOM, highlight: ["say"] },
      takeaway: "**완료 문장**은 증거가 아니다",
      narration: "완료 문장이 있어도 v2 페이지의 두 폭과 버튼이라는 실제 상태를 봐야 한다. 다음 실행도 다시 확인한다(가정).",
      mentions: ["완료 문장", "실제 상태", "다시 확인"],
    },
    {
      label: "복구",
      title: "시간 초과면 다시 하기 전에 먼저 조회한다",
      subtitle: "저장 실패와는 다르다",
      diagram: { nodes: [rec("먼저 조회", "accent"), patch(), N("late", "시간 초과", "결과 미수신", 0, 3, "warn"), next("재시도 판단", "accent")], edges: [E("rec", "patch"), E("patch", "next"), E("late", "next")], pulses: [{ from: "late", to: "next", kind: "request" }], zoom: ZOOM, highlight: ["late", "next"] },
      takeaway: "**시간 초과** 뒤에는 **먼저 조회**하고 정한다",
      narration: "시간 초과는 결과를 못 받았다는 뜻일 뿐이다. 현재 버전과 기록을 먼저 조회한 뒤 다시 할지, 되돌릴지, 담당자에게 물을지 정한다.",
      mentions: ["시간 초과", "먼저 조회"],
    },
  ],
};
