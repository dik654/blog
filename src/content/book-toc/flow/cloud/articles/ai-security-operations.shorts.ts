// 장면 1 overview, 2 black-box, 3 small-case, 4 why-two, 5 names,
// 장면 6 trace, 7 source, 8 operations, 9 limits (prediction-questions 절은 장면 없이 절 머리 그림만 둔다)
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/ai-security-operations. 장 흐름 devops-watch의 "AI 보안 운영" 칸(C0·R2)을 확대한 그림이다.
 * 주인공은 검색 0건이던 알림 한 건(C0·R0)이고, 절을 지나며 조회 → 판정 → 보류 → 사람으로 가는 길이 채워진다.
 * 숫자(1,000건, 10·40·950건)는 글의 가정 값이다. 계약: .ops-logs/flow_cloud_devops-watch_contract.md
 */
const ZOOM = { path: ["운영과 자격", "감시와 대비", "AI 보안 운영"], origin: { x: 66, y: 173 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const ALERT = (role: string, tone: Tone = "accent") => N("alert", "알림 한 건", role, 0, 0, tone);
const LOOK = (role: string, tone: Tone = "base") => N("look", "조회", role, 1, 0, tone);
const VERDICT = (role: string, tone: Tone = "base") => N("verdict", "판정", role, 0, 1, tone);
const HOLD = (role: string, tone: Tone = "base") => N("hold", "보류", role, 1, 1, tone);
const CHECK = (role: string, tone: Tone = "base") => N("check", "근거 대조", role, 0, 2, tone);
const PERSON = (role: string, tone: Tone = "base") => N("person", "담당자", role, 1, 2, tone);
const AUTO = (role: string, tone: Tone = "base") => N("auto", "자동 확인", role, 0, 3, tone);
const RULE = (role: string, tone: Tone = "base") => N("rule", "반입·권한", role, 1, 3, tone);

const SEEK: ShortEdge = { from: "alert", to: "look" };
const JUDGE: ShortEdge = { from: "alert", to: "verdict" };
const PARK: ShortEdge = { from: "verdict", to: "hold" };
const VERIFY: ShortEdge = { from: "verdict", to: "check" };
const HAND: ShortEdge = { from: "hold", to: "person" };
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-csecops",
  tag: "AI 보안 운영",
  question: "모르면 어디로 보낼까?",
  scenes: [
    {
      label: "증상",
      title: "검색이 0건이라며 공격 알림이 닫혔다",
      subtitle: "1절 · 빈 결과",
      diagram: {
        nodes: [ALERT("실제 공격"), LOOK("결과 0건", "warn"), VERDICT("닫음", "warn")],
        edges: [SEEK, JUDGE],
        pulses: [ask("alert", "look")],
        zoom: ZOOM,
        highlight: ["look", "verdict"],
      },
      takeaway: "**조회** 결과 0건이 **판정**을 닫음으로 만들었다",
      narration: "알림 한 건의 조회 결과가 0건이자 모델의 판정은 닫음이 됐다. 그 알림은 실제 공격이었다.",
      mentions: ["알림 한 건", "조회", "판정", "0건"],
    },
    {
      label: "세 자리",
      title: "AI의 판정은 세 자리에 들어온다",
      subtitle: "2절 · 들어오는 자리",
      diagram: {
        nodes: [ALERT("첫째 자리"), VERDICT("알림·꾸러미·도구"), RULE("둘째·셋째", "accent")],
        edges: [JUDGE, { from: "verdict", to: "rule", dashed: true }],
        zoom: ZOOM,
        highlight: ["rule"],
      },
      takeaway: "알림 말고도 **반입·권한**에서 AI가 판단한다",
      narration: "알림 한 건의 판정 말고도 새 꾸러미를 들이고 도구를 부르는 반입·권한 자리에 AI가 들어온다.",
      mentions: ["알림 한 건", "판정", "반입·권한"],
    },
    {
      label: "세 갈래",
      title: "두 갈래를 세 갈래로 바꾼다",
      subtitle: "3절 · 하루 1,000건",
      diagram: {
        nodes: [ALERT("1,000건 중 1건"), VERDICT("즉시 10건"), HOLD("40건", "accent"), AUTO("950건")],
        edges: [JUDGE, PARK, { from: "verdict", to: "auto" }],
        pulses: [ask("verdict", "hold")],
        zoom: ZOOM,
        highlight: ["hold", "auto"],
      },
      takeaway: "**보류**를 두면 근거 없는 알림이 닫히지 않는다",
      narration: "하루 알림을 즉시 10건, 보류 40건, 자동 확인 950건으로 나누면(가정) 검색 0건이던 알림 한 건은 보류로 간다.",
      mentions: ["알림 한 건", "보류", "자동 확인", "40건"],
    },
    {
      label: "상태",
      title: "끊긴 0건은 확인하지 못한 것이다",
      subtitle: "4절 · 네 가지 빈 결과",
      diagram: {
        nodes: [ALERT("검색 0건"), LOOK("수집 끊김", "warn"), VERDICT("근거 부족"), HOLD("보낼 곳", "accent")],
        edges: [SEEK, JUDGE, PARK],
        zoom: ZOOM,
        highlight: ["look", "hold"],
      },
      takeaway: "**수집 끊김**의 0건은 **보류**로 보낸다",
      narration: "조회 결과에는 수집 정상, 수집 끊김, 조회 실패, 권한 오류를 나눠 적는다. 수집 끊김의 0건은 근거 부족이라 보류다.",
      mentions: ["조회", "수집 끊김", "보류", "근거 부족"],
    },
    {
      label: "이름",
      title: "가르는 일은 트리아지, 검색은 SIEM",
      subtitle: "5절 · 업계 이름",
      diagram: {
        nodes: [ALERT("SOC가 본다"), LOOK("SIEM 질의"), VERDICT("트리아지"), HOLD("정식 결과"), CHECK("코드", "accent")],
        edges: [SEEK, JUDGE, PARK, VERIFY],
        zoom: ZOOM,
        highlight: ["check"],
      },
      takeaway: "**근거 대조**는 판정이 인용한 근거를 코드로 확인한다",
      narration: "SOC의 트리아지 판정에 쓰는 조회는 SIEM 질의다. 근거 대조는 인용한 근거가 실제로 있는지 코드로 본다.",
      mentions: ["SOC", "트리아지", "SIEM 질의", "근거 대조", "코드"],
    },
    {
      label: "추적",
      title: "반박과 대조를 거쳐 사람 앞에 온다",
      subtitle: "6절 · 한 건의 길",
      diagram: {
        nodes: [ALERT("관리 경로"), LOOK("수집 끊김"), VERDICT("오탐 의견", "warn"), HOLD("근거 부족"), CHECK("보류로 돌림", "accent"), PERSON("수집 복구", "accent")],
        edges: [SEEK, JUDGE, VERIFY, { from: "check", to: "hold" }, HAND],
        pulses: [ask("hold", "person")],
        zoom: ZOOM,
        highlight: ["check", "person"],
      },
      takeaway: "**담당자**는 **수집 복구** 뒤 다시 조회한다",
      narration: "모델이 오탐 의견을 내도 근거 대조가 끊긴 0건을 걸러 보류로 돌리고, 담당자는 수집 복구 뒤 다시 조회한다.",
      mentions: ["오탐 의견", "근거 대조", "보류", "담당자", "수집 복구"],
    },
    {
      label: "원문",
      title: "실험·문서·규제가 경계를 정한다",
      subtitle: "7절 · 근거",
      diagram: {
        nodes: [ALERT("실험의 대상"), CHECK("자기 검토 대신"), HOLD("0건은 안 닫음"), PERSON("최종 책임", "accent"), RULE("토큰 안 넘김", "accent")],
        edges: [{ from: "alert", to: "check" }, HAND],
        zoom: ZOOM,
        highlight: ["person", "rule"],
      },
      takeaway: "**최종 책임**은 사람에게, 토큰은 넘기지 않는다",
      narration: "실험은 0건을 닫지 말고 자기 검토 대신 근거 대조를 두라 하고, 규제는 담당자의 최종 책임을, 문서는 토큰 안 넘김을 요구한다.",
      mentions: ["근거 대조", "담당자", "최종 책임", "토큰 안 넘김"],
    },
    {
      label: "켜기",
      title: "답글부터 달고 권한은 호출마다 본다",
      subtitle: "8절 · 켜는 순서",
      diagram: {
        nodes: [ALERT("답글 먼저"), HOLD("처리 시간"), PERSON("표본 재검"), AUTO("오탐부터", "accent"), RULE("3일·호출 인가", "accent")],
        edges: [{ from: "alert", to: "auto" }, HAND, { from: "auto", to: "person", dashed: true }],
        zoom: ZOOM,
        highlight: ["auto", "rule"],
      },
      takeaway: "**자동 확인**은 오탐부터 켜고 **표본 재검**을 둔다",
      narration: "답글 먼저 달아 비교한 뒤 자동 확인은 오탐부터 켜고 표본 재검을 둔다. 새 버전은 3일 뒤, 도구는 호출 인가를 거친다.",
      mentions: ["답글 먼저", "자동 확인", "오탐부터", "표본 재검", "호출 인가"],
    },
    {
      label: "한계",
      title: "모델과 가드는 같은 입력에도 흔들린다",
      subtitle: "9절 · 남는 흔들림",
      diagram: {
        nodes: [ALERT("같은 알림"), VERDICT("답이 흔들림", "warn"), CHECK("늘 같은 답", "accent"), PERSON("마지막 확인", "accent")],
        edges: [JUDGE, VERIFY, { from: "check", to: "person" }],
        zoom: ZOOM,
        highlight: ["verdict", "check"],
      },
      takeaway: "마지막은 **근거 대조** 코드와 **담당자**에게 맡긴다",
      narration: "같은 알림에도 판정은 답이 흔들림을 보이므로, 늘 같은 답을 내는 근거 대조와 담당자의 마지막 확인에 기댄다.",
      mentions: ["같은 알림", "판정", "답이 흔들림", "근거 대조", "담당자"],
    },
  ],
};
