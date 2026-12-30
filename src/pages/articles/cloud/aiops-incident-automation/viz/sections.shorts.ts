import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 절 머리 그림. 각 spec은 같은 절 문단 앞에서 그 절의 흐름을 먼저 보인다.
 * 숫자와 조건은 모두 그 절(과 글의 다른 절)에 있는 값이다. #small-case·#trace는 기존 Viz가 절 머리를 맡는다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const go = (from: string, to: string, extra: Partial<ShortEdge> = {}): ShortEdge => ({ from, to, ...extra });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

/* #overview */
const ovAgent = N("agent", "AI 에이전트", "운영 작업", 0, 0, "accent");
const ovApi = N("api", "설정 API", "감시↔메신저", 1, 0);

export const AIOPS_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "aiops-overview",
  tag: "1절 사고",
  question: "왜 알림이 끊겼을까?",
  scenes: [
    {
      label: "호출",
      title: "설정 API를 한 번 불렀다",
      subtitle: "운영 작업 중",
      diagram: { nodes: [ovAgent, ovApi], edges: [go("agent", "api")], pulses: [ask("agent", "api")], marks: [{ x: 144, y: 110, text: "운영 작업 중 한 번 호출", tone: "muted", anchor: "middle" }], highlight: ["api"] },
      takeaway: "**AI 에이전트**가 **설정 API**를 한 번 불렀다",
      narration: "AI 에이전트가 감시 서비스와 업무용 메신저를 잇는 설정 API를 한 번 호출했다(경험담).",
      mentions: ["AI 에이전트", "설정 API"],
    },
    {
      label: "중단",
      title: "메신저 인증이 무효가 됐다",
      subtitle: "부작용은 문서에 없었다",
      diagram: { nodes: [ovAgent, ovApi, N("auth", "메신저 인증", "무효", 1, 1, "warn"), N("alert", "장애 알림", "3일 안 옴", 0, 1, "warn")], edges: [go("agent", "api"), go("api", "auth"), go("auth", "alert")], highlight: ["auth", "alert"] },
      takeaway: "**장애 알림**이 3일 동안 오지 않았다",
      narration: "호출이 메신저 인증을 무효로 만들었고 회사 전체의 장애 알림이 3일 동안 오지 않았다. 부작용은 공식 문서에 없었다.",
      mentions: ["메신저 인증", "장애 알림"],
    },
    {
      label: "재발",
      title: "금지라고 적었는데 또 불렀다",
      subtitle: "3개월 뒤",
      diagram: { nodes: [ovAgent, ovApi, N("auth", "메신저 인증", "무효", 1, 1), N("alert", "장애 알림", "3일 안 옴", 0, 1), N("rule", "규칙 문서", "금지라고 적음", 0, 2), N("long", "긴 세션", "규칙이 밀려남", 1, 2, "warn")], edges: [go("agent", "api"), go("api", "auth"), go("auth", "alert"), go("rule", "long")], highlight: ["rule", "long"] },
      takeaway: "**긴 세션**에서 **규칙 문서**의 금지가 보이는 범위 밖으로 밀렸다",
      narration: "팀은 규칙 문서에 금지라고 적었지만 3개월 뒤 같은 호출이 또 나왔다. 긴 세션에서 규칙이 밀려난 것이 원인이었다.",
      mentions: ["규칙 문서", "긴 세션", "규칙이 밀려"],
    },
  ],
};

/* #black-box */
const bbAlert = N("a", "알림", "울린다", 0, 0, "accent");
const bbOwn = N("b", "담당자", "누구의 일", 1, 0);
const bbCause = N("c", "원인", "좁힌다", 1, 1);
const bbAct = N("d", "조치", "되돌림·변경", 0, 1);
const bbClose = N("e", "닫기", "끝났나", 0, 2);

export const AIOPS_BOXES_SHORT: ShortExplainerSpec = {
  id: "aiops-boxes",
  tag: "2절 다섯 칸",
  question: "알림은 어떻게 닫힐까?",
  scenes: [
    {
      label: "주인",
      title: "알림이 울리면 주인부터 찾는다",
      subtitle: "첫째·둘째 칸",
      diagram: { nodes: [bbAlert, bbOwn], edges: [go("a", "b")], marks: [{ x: 144, y: 110, text: "뒤에 원인·조치·닫기", tone: "muted", anchor: "middle" }], pulses: [ask("a", "b")], highlight: ["a", "b"] },
      takeaway: "**알림** 다음은 **담당자**를 찾는 일이다",
      narration: "바깥에서 보면 장애 대응은 알림이 울리면 누구의 일인지 담당자를 찾는 데서 시작한다.",
      mentions: ["알림", "담당자"],
    },
    {
      label: "조치",
      title: "원인을 좁히고 무언가를 바꾼다",
      subtitle: "셋째·넷째 칸",
      diagram: { nodes: [bbAlert, bbOwn, bbCause, bbAct], edges: [go("a", "b"), go("b", "c"), go("c", "d")], pulses: [ask("b", "c"), ask("c", "d")], highlight: ["c", "d"] },
      takeaway: "AI는 **원인** 칸에 가장 먼저 들어온다",
      narration: "원인을 좁히는 일이 사람에게 가장 오래 걸리고 틀려도 바로 피해가 없다. 그다음이 조치다.",
      mentions: ["원인", "조치"],
    },
    {
      label: "닫기",
      title: "마지막 칸은 닫아도 되는지 판단한다",
      subtitle: "다섯째 칸",
      diagram: { nodes: [bbAlert, bbOwn, bbCause, bbAct, bbClose], edges: [go("a", "b"), go("b", "c"), go("c", "d"), go("d", "e")], pulses: [ask("d", "e")], highlight: ["e"] },
      takeaway: "**닫기**까지가 다섯 칸이다",
      narration: "마지막으로 끝났는지 판단하는 것이 닫기다. 큰 그림은 이 다섯 칸이면 충분하다.",
      mentions: ["닫기"],
    },
    {
      label: "실패",
      title: "칸마다 실패하는 방식이 다르다",
      subtitle: "틀리는 모양",
      diagram: { nodes: [bbAlert, N("b", "담당자", "빈칸: 갈 곳 X", 1, 0, "warn"), N("c", "원인", "그럴듯한 오답", 1, 1, "warn"), N("d", "조치", "못 되돌림", 0, 1, "warn"), N("e", "닫기", "조용=수리?", 0, 2, "warn")], edges: [go("a", "b"), go("b", "c"), go("c", "d"), go("d", "e")], highlight: ["b", "c"] },
      takeaway: "**담당자**, **원인**, **조치**, **닫기**는 다르게 틀린다",
      narration: "담당자가 비면 요약은 갈 곳이 없다. 원인은 그럴듯한 오답, 조치는 못 되돌림, 닫기는 조용함을 수리로 착각하는 것이 문제다.",
      mentions: ["담당자", "원인", "조치", "닫기", "그럴듯한 오답", "못 되돌림"],
    },
  ],
};

/* #why-two */
const wAlert = N("a", "알림", "하루 20건", 0, 0, "accent");
const wMap = N("m", "담당자 매핑", "코드로 호출", 1, 0);
const wEnd = N("e", "종료 3단계", "인지·감소·완료", 1, 1, "store");
const wOne = N("o", "한 에이전트", "비교 0/6번", 0, 1, "warn");

export const AIOPS_SPLIT_SHORT: ShortExplainerSpec = {
  id: "aiops-split",
  tag: "4절 AI 앞과 안",
  question: "AI 앞뒤에 무엇을 둘까?",
  scenes: [
    {
      label: "주인",
      title: "AI보다 먼저 주인을 잇는다",
      subtitle: "토스의 방식[발표]",
      diagram: { nodes: [wAlert, wMap], edges: [go("a", "m")], pulses: [ask("a", "m")], marks: [{ x: 144, y: 90, text: "코드 오너 → 같은 팀 → 상위", tone: "muted", anchor: "middle" }], highlight: ["m"] },
      takeaway: "**담당자 매핑**이 없으면 요약은 갈 곳이 없다",
      narration: "담당자 매핑은 코드 오너 → 같은 팀 → 상위 조직 순으로 부른다. 메인 브랜치에 머지되면 자동 등록된다[발표].",
      mentions: ["담당자 매핑", "코드 오너 → 같은 팀 → 상위"],
    },
    {
      label: "종료",
      title: "멈춘 이유를 셋으로 따로 적는다",
      subtitle: "나중의 정답 자료",
      diagram: { nodes: [wAlert, wMap, wEnd], edges: [go("a", "m"), go("m", "e")], pulses: [ask("m", "e")], highlight: ["e"] },
      takeaway: "**종료 3단계**가 조용해진 것과 고친 것을 가른다",
      narration: "알림이 멈춘 이유를 담당자의 인지, 에러 빈도 감소, 대응 확인 완료로 적는 것이 종료 3단계다[발표].",
      mentions: ["종료 3단계"],
    },
    {
      label: "하나",
      title: "비교하라고 적어도 비교하지 않는다",
      subtitle: "우아한형제들 사례",
      diagram: { nodes: [wAlert, wMap, wEnd, wOne], edges: [go("a", "m"), go("m", "e"), go("a", "o")], highlight: ["o"] },
      takeaway: "**한 에이전트**는 6번 돌려 비교가 0번이었다",
      narration: "프롬프트에 대안 가설과 비교하라고 적고 여섯 번 돌렸는데 한 에이전트가 실제로 비교한 것은 0번이었다.",
      mentions: ["한 에이전트"],
    },
    {
      label: "분리",
      title: "가설마다 조사자를 따로 둔다",
      subtitle: "평가자와 검증자",
      diagram: { nodes: [wAlert, wMap, wEnd, wOne, N("s", "조사자 2~4", "맥락 분리", 0, 2, "accent"), N("j", "평가·검증", "고르고 반박", 1, 2, "accent")], edges: [go("a", "m"), go("m", "e"), go("a", "o"), go("o", "s"), go("s", "j")], pulses: [ask("s", "j")], highlight: ["s", "j"] },
      takeaway: "**조사자 2~4**와 **평가·검증**이 비교를 강제한다",
      narration: "가설 2~4개마다 조사자 2~4명이 맥락을 따로 갖고, 평가·검증 역할이 고르고 반박한다. 이 구조는 과거 사례 3건을 풀었다.",
      mentions: ["조사자 2~4", "평가·검증"],
    },
  ],
};

/* #names */
const nAi = N("a", "AIOps", "원인 칸에 AI", 0, 0, "accent");
const nMap = N("m", "에스컬레이션", "응답 없으면 다음", 1, 0);
const nRole = N("r", "조사·평가자", "검증자", 1, 1);
const nGold = N("g", "골드셋", "백테스트", 0, 1, "store");
const nPrec = N("p", "정밀도", "말한 것 중 맞음", 0, 2);
const nReach = N("q", "도달 범위", "말한 비율", 1, 2);

export const AIOPS_NAMES_SHORT: ShortExplainerSpec = {
  id: "aiops-names",
  tag: "5절 이름",
  question: "무엇이라고 부를까?",
  scenes: [
    {
      label: "입구",
      title: "방식 전체와 주인 찾기의 이름",
      subtitle: "AIOps",
      diagram: { nodes: [nAi, nMap], edges: [go("a", "m")], marks: [{ x: 144, y: 110, text: "칸마다 이름을 붙인다", tone: "muted", anchor: "middle" }], highlight: ["a", "m"] },
      takeaway: "**AIOps**는 넓은 말이고, **에스컬레이션**은 부르는 순서다",
      narration: "AIOps는 분류·원인 분석·조치 일부에 AI를 쓰는 방식이다. 에스컬레이션은 응답이 없으면 다음 사람을 부른다.",
      mentions: ["AIOps", "에스컬레이션"],
    },
    {
      label: "평가",
      title: "조사 역할과 채점 자료의 이름",
      subtitle: "골드셋",
      diagram: { nodes: [nAi, nMap, nRole, nGold], edges: [go("a", "m"), go("m", "r"), go("r", "g")], highlight: ["r", "g"] },
      takeaway: "**조사·평가자**의 결론은 **골드셋**으로 채점한다",
      narration: "사람이 정답을 확정한 과거 장애 묶음이 골드셋이고, 그 장애를 다시 돌려 조사·평가자와 검증자의 결론을 채점하는 것이 백테스트다.",
      mentions: ["조사·평가자", "검증자", "골드셋", "백테스트"],
    },
    {
      label: "맞바꿈",
      title: "정밀도와 도달 범위는 맞바꾼다",
      subtitle: "3절의 임계",
      diagram: { nodes: [nAi, nMap, nRole, nGold, nPrec, nReach], edges: [go("a", "m"), go("m", "r"), go("r", "g"), go("p", "q", { dir: "both" })], highlight: ["p", "q"] },
      takeaway: "**정밀도**를 올리면 **도달 범위**가 준다",
      narration: "정밀도는 말한 것 중 맞음의 비율, 도달 범위는 말한 비율이다. 3절에서는 범위를 60%(12/20)로 줄여 정밀도를 약 92%로 올렸다.",
      mentions: ["정밀도", "도달 범위", "말한 것 중 맞음", "말한 비율"],
    },
    {
      label: "조치",
      title: "고를 수 있는 조치도 이름이 있다",
      subtitle: "닫힌 조치 집합",
      diagram: { nodes: [nAi, nMap, nRole, nGold, nPrec, nReach, N("x", "닫힌 조치", "위험 표시", 0, 3, "accent"), N("y", "LLM 지표", "TTFT·KV 캐시", 1, 3)], edges: [go("a", "m"), go("m", "r"), go("r", "g"), go("p", "q", { dir: "both" })], highlight: ["x", "y"] },
      takeaway: "**닫힌 조치**와 **LLM 지표**는 8절에서 다시 본다",
      narration: "AI가 고를 조치를 몇 가지로 묶은 닫힌 조치에는 위험 표시가 붙는다. LLM 지표는 TTFT·KV 캐시 같은 신호다.",
      mentions: ["닫힌 조치", "위험 표시", "LLM 지표", "TTFT·KV 캐시"],
    },
  ],
};

/* #source */
const sMeta = N("m", "Meta", "정밀도 우선", 0, 0, "accent");
const sIio = N("i", "incident.io", "80 대 20", 1, 0);
const sGoo = N("g", "Google SRE", "닫힌 조치", 0, 1);
const sIm = N("w", "아임웹", "사고 15건", 1, 1);
const sOw = N("o", "OWASP", "과도한 권한", 1, 2);

export const AIOPS_SOURCE_SHORT: ShortExplainerSpec = {
  id: "aiops-source",
  tag: "7절 원문",
  question: "원문은 무엇을 확인했을까?",
  scenes: [
    {
      label: "침묵",
      title: "Meta는 범위를 버리고 정밀도를 택했다",
      subtitle: "상위 5건에 정답 42%",
      diagram: { nodes: [sMeta], marks: [{ x: 144, y: 100, text: "약 5,000건으로 학습", tone: "muted", anchor: "middle" }], highlight: ["m"] },
      takeaway: "**Meta**는 확신이 낮으면 추천하지 않는다",
      narration: "Meta는 약 5,000건으로 학습한 모델이 백테스트 상위 5건 안에 42%로 정답을 담았고, 신뢰도가 낮으면 추천하지 않는다.",
      mentions: ["Meta", "약 5,000건으로 학습"],
    },
    {
      label: "신뢰",
      title: "20%의 오답이 신뢰를 깎는다",
      subtitle: "벤더의 실패 기록",
      diagram: { nodes: [sMeta, sIio], marks: [{ x: 144, y: 110, text: "믿고 쓰기까지 2년", tone: "muted", anchor: "middle" }], edges: [go("m", "i", { dir: "none", dashed: true })], highlight: ["i"] },
      takeaway: "**incident.io**는 **80 대 20**의 문제를 적었다",
      narration: "incident.io는 쓸 만한 말이 80%여도 틀린 20%가 신뢰를 깎는다고 적었다. 80 대 20이 그 문제다.",
      mentions: ["incident.io", "80 대 20"],
    },
    {
      label: "조치",
      title: "조치는 닫힌 집합, 실행 직전 사람",
      subtitle: "Google SRE",
      diagram: { nodes: [sMeta, sIio, sGoo, sIm], edges: [go("m", "i", { dir: "none", dashed: true }), go("g", "w", { dir: "none", dashed: true })], highlight: ["g", "w"] },
      takeaway: "**Google SRE**의 **닫힌 조치**와 **아임웹**의 **사고 15건**을 견준다",
      narration: "Google SRE는 완화 조치를 닫힌 조치 집합으로 두고, 실행 전에 사람이 확인 문구를 입력한다. 아임웹은 120일의 사고 15건을 적은 경험담이다.",
      mentions: ["Google SRE", "닫힌 조치", "아임웹", "사고 15건"],
    },
    {
      label: "권한",
      title: "열린 확장이 위험의 뿌리다",
      subtitle: "OWASP의 분류",
      diagram: { nodes: [sMeta, sIio, sGoo, sIm, sOw], edges: [go("m", "i", { dir: "none", dashed: true }), go("g", "w", { dir: "none", dashed: true }), go("w", "o")], highlight: ["o"] },
      takeaway: "**OWASP**는 기능·**과도한 권한**·자율성을 나눈다",
      narration: "OWASP는 과도한 기능, 과도한 권한, 과도한 자율성을 가르고 셸 실행 같은 열린 확장을 피하라고 적는다.",
      mentions: ["OWASP", "과도한 권한"],
    },
  ],
};

/* #operations */
const oEval = N("e", "평가셋", "채택 기준 먼저", 0, 0, "accent");
const oAct = N("a", "조치 권한", "좁은 명령", 1, 0);
const oRule = N("r", "금지 규칙", "다시 넣기", 0, 1);
const oCall = N("c", "LLM 호출", "억제·기록", 1, 1);
const oSrv = N("s", "LLM 서버", "적중률·KV", 0, 2);

export const AIOPS_OPS_SHORT: ShortExplainerSpec = {
  id: "aiops-ops",
  tag: "8절 운영",
  question: "무엇을 계속 돌보나?",
  scenes: [
    {
      label: "평가",
      title: "평가셋은 기준을 실험 전에 적는다",
      subtitle: "274건 골드셋",
      diagram: { nodes: [oEval], marks: [{ x: 144, y: 100, text: "총점 두 번 평균 +5", tone: "muted", anchor: "middle" }], highlight: ["e"] },
      takeaway: "**평가셋**은 채택 기준을 먼저 정해야 점수가 움직이지 않는다",
      narration: "평가셋은 274건으로 만들고, 채택 조건인 총점 두 번 평균 +5를 실험 전에 정했다.",
      mentions: ["평가셋", "총점 두 번 평균 +5"],
    },
    {
      label: "권한",
      title: "조치는 방어 로직이 든 좁은 명령",
      subtitle: "셸은 주지 않는다",
      diagram: { nodes: [oEval, oAct], marks: [{ x: 144, y: 110, text: "작업 전 상태를 강제 확인", tone: "muted", anchor: "middle" }], edges: [go("e", "a", { dir: "none", dashed: true })], highlight: ["a"] },
      takeaway: "**조치 권한**은 **좁은 명령**으로만 내준다",
      narration: "조치 권한은 작업 전 상태를 강제로 확인하는 좁은 명령으로 준다. 지시문만으로는 막지 못한다.",
      mentions: ["조치 권한", "좁은 명령"],
    },
    {
      label: "규칙",
      title: "금지 규칙은 필요한 순간에 다시 넣는다",
      subtitle: "긴 세션",
      diagram: { nodes: [oEval, oAct, oRule, oCall], edges: [go("e", "a", { dir: "none", dashed: true }), go("r", "c", { dir: "none", dashed: true })], highlight: ["r", "c"] },
      takeaway: "**금지 규칙**은 다시 넣고 **LLM 호출**은 억제하고 기록한다",
      narration: "금지 규칙은 파일을 쓴 직후 훅이 다시 넣게 한다. LLM 호출은 같은 에러를 억제하고 기록을 남긴다.",
      mentions: ["금지 규칙", "LLM 호출"],
    },
    {
      label: "서버",
      title: "분석 뒤의 LLM 서버도 본다",
      subtitle: "prefix cache 사례",
      diagram: { nodes: [oEval, oAct, oRule, oCall, oSrv], edges: [go("e", "a", { dir: "none", dashed: true }), go("r", "c", { dir: "none", dashed: true }), go("r", "s")], marks: [{ x: 222, y: 172, text: "적중 0 → 90% 이상", tone: "muted", anchor: "middle" }], highlight: ["s"] },
      takeaway: "**LLM 서버**의 적중률 0이 느린 원인을 가리켰다",
      narration: "LLM 서버는 적중률·KV를 함께 본다. 한 사례에서 적중 0 → 90% 이상이 되며 첫 토큰 시간이 줄었다[발표].",
      mentions: ["LLM 서버", "적중률·KV", "적중 0 → 90% 이상"],
    },
  ],
};

/* #limits */
const lAct = N("a", "조치", "되돌릴 수 있나", 0, 0, "accent");
const lWho = N("w", "책임", "누구의 일", 1, 0);
const lHuman = N("h", "사람의 클릭", "마지막에 남김", 0, 1, "warn");
const lOwn = N("o", "서비스 주인", "원인을 보게", 1, 1);

export const AIOPS_LIMITS_SHORT: ShortExplainerSpec = {
  id: "aiops-limits",
  tag: "9절 범위",
  question: "어디까지 자동화할까?",
  scenes: [
    {
      label: "두 질문",
      title: "할 수 있느냐가 기준이 아니었다",
      subtitle: "되돌림과 책임",
      diagram: { nodes: [lAct, lWho], marks: [{ x: 144, y: 110, text: "되돌림과 책임을 먼저 묻는다", tone: "muted", anchor: "middle" }], highlight: ["a", "w"] },
      takeaway: "**조치**와 **책임** 두 가지를 묻는다",
      narration: "마지막 클릭을 남긴 기준은 되돌릴 수 있는 조치인지, 누구의 책임인지였다(해석).",
      mentions: ["조치", "책임"],
    },
    {
      label: "남김",
      title: "어려운 일은 사람이 누른다",
      subtitle: "주인에게 보낸다",
      diagram: { nodes: [lAct, lWho, lHuman, lOwn], edges: [go("a", "h"), go("w", "o")], highlight: ["h", "o"] },
      takeaway: "**사람의 클릭**과 **서비스 주인**이 남는다",
      narration: "되돌리기 어려운 일에는 사람의 클릭을 두고, 책임은 서비스 주인에게 보낸다.",
      mentions: ["사람의 클릭", "서비스 주인"],
    },
    {
      label: "입력",
      title: "로그 속 문자열도 바깥 입력이다",
      subtitle: "주입과 유출",
      diagram: { nodes: [lAct, lWho, lHuman, lOwn, N("log", "로그 문자열", "바깥에서 옴", 0, 2, "warn"), N("clean", "정화·치환", "양방향 막기", 1, 2)], edges: [go("a", "h"), go("w", "o"), go("log", "clean")], highlight: ["log", "clean"] },
      takeaway: "**로그 문자열**은 **정화·치환**을 거친다",
      narration: "로그 문자열에는 바깥에서 온 지시가 섞일 수 있다. 정화·치환을 둘 다 해야 안팎을 막는다(해석).",
      mentions: ["로그 문자열", "정화·치환"],
    },
    {
      label: "숫자",
      title: "이 사례의 수치를 다른 환경에 적용할 때의 한계",
      subtitle: "가정과 표본",
      diagram: { nodes: [lAct, lWho, lHuman, lOwn, N("log", "로그 문자열", "바깥에서 옴", 0, 2), N("clean", "정화·치환", "양방향 막기", 1, 2), N("num", "적중 80%", "가정", 0, 3, "warn"), N("samp", "26건·20건", "다른 사건", 1, 3, "warn")], edges: [go("a", "h"), go("w", "o"), go("log", "clean")], highlight: ["num", "samp"] },
      takeaway: "**적중 80%**는 가정이고 **26건·20건**은 다른 사건이다",
      narration: "적중 80%, 12건 발언, 11건 적중은 가정이다. 시간 비교의 26건·20건은 다른 사건이고 정확도가 없다.",
      mentions: ["적중 80%", "26건·20건"],
    },
  ],
};

/* #prediction-questions */
const qGate = N("a", "임계를 낮춤", "18건에 말함", 0, 0, "accent");
const qWrong = N("b", "틀린 요약", "3건", 1, 0, "warn");

export const AIOPS_QUIZ_SHORT: ShortExplainerSpec = {
  id: "aiops-quiz",
  tag: "10절 예측",
  question: "바꾸면 어떻게 될까?",
  scenes: [
    {
      label: "임계",
      title: "임계를 낮추면 사람 몫은?",
      subtitle: "질문 1",
      diagram: { nodes: [qGate, qWrong], marks: [{ x: 144, y: 110, text: "20건 가운데 18건 발언", tone: "muted", anchor: "middle" }], edges: [go("a", "b")], highlight: ["a", "b"] },
      takeaway: "**임계를 낮춤**이 **틀린 요약**을 늘린다. 적중률은?",
      narration: "임계를 낮춰 18건에 말하게 했더니 틀린 요약이 3건이 됐다. 적중률과 사람 몫, 담당자의 태도를 예측해 보자.",
      mentions: ["임계를 낮", "18건에 말", "틀린 요약"],
    },
    {
      label: "평가",
      title: "장애 뒤의 글이 평가셋에 섞이면?",
      subtitle: "질문 2",
      diagram: { nodes: [qGate, qWrong, N("c", "포스트모템", "장애 뒤 글", 0, 1, "warn"), N("d", "임계 값", "어느 쪽 오차?", 1, 1)], edges: [go("a", "b"), go("c", "d")], highlight: ["c", "d"] },
      takeaway: "**포스트모템**이 섞이면 **임계 값**이 틀어진다",
      narration: "평가셋의 조사 자료에 포스트모템까지 넣었다면 그 평가로 정한 임계 값은 새벽 알림에서 어느 쪽으로 틀릴까?",
      mentions: ["포스트모템", "임계 값"],
    },
    {
      label: "롤백",
      title: "롤백을 사람 확인 없이 돌리면?",
      subtitle: "질문 3",
      diagram: { nodes: [qGate, qWrong, N("c", "포스트모템", "장애 뒤 글", 0, 1), N("d", "임계 값", "어느 쪽 오차?", 1, 1), N("e", "자동 롤백", "확인 없음", 0, 2, "warn"), N("f", "설정 반영 중", "무엇이 막나", 1, 2)], edges: [go("a", "b"), go("c", "d"), go("e", "f")], highlight: ["e", "f"] },
      takeaway: "**자동 롤백**은 **설정 반영 중**인 날 무엇이 막을까",
      narration: "6절의 롤백을 자동 롤백으로 바꾸면 설정 반영 중인 날 무엇이 막고 무엇은 못 막는지 생각해 보자.",
      mentions: ["자동 롤백", "설정 반영 중"],
    },
  ],
};
