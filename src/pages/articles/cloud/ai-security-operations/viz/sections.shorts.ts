import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 절 머리 그림(overview, black-box, names, source, operations, limits, prediction-questions).
 * small-case·why-two·trace는 기존 Viz가 절 머리를 맡는다. 숫자와 조건은 모두 그 글에 있는 값이다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const go = (from: string, to: string, extra: Partial<ShortEdge> = {}): ShortEdge => ({ from, to, ...extra });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

/* #overview */
const ovAlert = N("alert", "보안 알림", "공격이었다", 0, 0, "accent");
const ovFind = (tone: Tone = "base") => N("find", "로그 검색", "결과 0건", 1, 0, tone);
const ovModel = N("model", "언어 모델", "주변 활동 확인", 0, 1);

export const SECOPS_EMPTY_SHORT: ShortExplainerSpec = {
  id: "secops-empty",
  tag: "1절 빈 결과",
  question: "0건이면 닫아도 될까?",
  scenes: [
    {
      label: "검색",
      title: "모델이 로그를 찾았는데 0건이었다",
      subtitle: "주변 활동 검색",
      diagram: { nodes: [ovAlert, ovFind(), ovModel], edges: [go("alert", "find"), go("model", "find")], pulses: [ask("alert", "find")], highlight: ["find"] },
      takeaway: "**보안 알림**의 **로그 검색** 결과는 비어 있었다",
      narration: "보안 알림 하나가 들어오고 언어 모델이 주변 활동을 로그 검색으로 찾았지만 결과는 0건이었다.",
      mentions: ["보안 알림", "로그 검색", "0건"],
    },
    {
      label: "종결",
      title: "흔적이 없다며 닫았지만 공격이었다",
      subtitle: "빈 결과의 함정",
      diagram: {
        nodes: [ovAlert, ovFind("warn"), ovModel, N("close", "알림 종결", "흔적 없음", 1, 1, "warn")],
        edges: [go("alert", "find"), go("model", "find"), go("find", "close")],
        highlight: ["close"],
      },
      takeaway: "**알림 종결**의 근거가 **0건** 하나였다",
      narration: "모델은 수상한 흔적이 없다며 알림 종결을 택했다. 근거는 0건 하나였고 알림은 실제 공격이었다.",
      mentions: ["알림 종결", "0건", "공격"],
    },
    {
      label: "보류",
      title: "모르겠다도 정식 결과로 둔다",
      subtitle: "발표의 운영 규칙",
      diagram: {
        nodes: [ovAlert, ovFind(), ovModel, N("close", "알림 종결", "흔적 없음", 1, 1, "muted"), N("hold", "모르겠다", "사람에게", 0, 2, "accent")],
        edges: [go("alert", "find"), go("find", "close", { dashed: true }), go("model", "hold")],
        highlight: ["hold"],
      },
      takeaway: "확인 못 한 알림은 **모르겠다**로 남겨 사람에게 보낸다",
      narration: "애매한 알림을 조용히 닫지 않고 모르겠다라는 정식 결과로 남기면 사람에게 간다.",
      mentions: ["모르겠다", "사람에게"],
    },
  ],
};

/* #black-box */
const s1 = (tone: Tone = "base") => N("in1", "알림 판정", "장비의 알림", 0, 0, tone);
const o1 = N("out1", "판정", "의견", 1, 0);
const s2 = (tone: Tone = "base") => N("in2", "패키지 검사", "새 버전", 0, 1, tone);
const o2 = N("out2", "허용·차단", "반입 여부", 1, 1);
const s3 = (tone: Tone = "base") => N("in3", "도구 호출", "사람의 요청", 0, 2, tone);
const o3 = N("out3", "조회·변경", "실제 실행", 1, 2);

export const SECOPS_SEATS_SHORT: ShortExplainerSpec = {
  id: "secops-seats",
  tag: "2절 세 자리",
  question: "AI는 어디에 들어오나?",
  scenes: [
    {
      label: "알림",
      title: "첫 자리는 알림을 읽고 의견을 낸다",
      subtitle: "들어오는 것은 알림",
      diagram: { nodes: [s1("accent"), o1, s2("muted"), s3("muted")], edges: [go("in1", "out1")], highlight: ["in1"] },
      takeaway: "**알림 판정**을 잘못 닫으면 공격이 지나간다",
      narration: "알림 판정 자리에는 보안 장비의 알림이 들어오고 판정 의견이 나간다. 잘못 닫으면 공격이 조용히 지나간다.",
      mentions: ["알림 판정", "판정", "의견"],
    },
    {
      label: "패키지",
      title: "둘째 자리는 새 꾸러미를 검사한다",
      subtitle: "들어오는 것은 새 버전",
      diagram: { nodes: [s1(), o1, s2("accent"), o2, s3("muted")], edges: [go("in1", "out1"), go("in2", "out2")], highlight: ["in2"] },
      takeaway: "**패키지 검사**가 틀리면 악성 코드가 깔린다",
      narration: "패키지 검사 자리에는 새 버전이 들어오고 허용·차단이 나간다. 잘못 들이면 악성 코드가 회사 안에 깔린다.",
      mentions: ["패키지 검사", "새 버전", "허용·차단"],
    },
    {
      label: "도구",
      title: "셋째 자리는 업무 시스템을 부른다",
      subtitle: "들어오는 것은 요청",
      diagram: { nodes: [s1(), o1, s2(), o2, s3("accent"), o3], edges: [go("in1", "out1"), go("in2", "out2"), go("in3", "out3")], highlight: ["in3"] },
      takeaway: "**도구 호출**이 틀리면 없던 권한이 쓰인다",
      narration: "도구 호출 자리에는 사람의 요청이 들어오고 실제 조회·변경이 나간다. 잘못 부르면 요청한 사람에게 없던 권한이 쓰인다.",
      mentions: ["도구 호출", "조회·변경", "사람의 요청"],
    },
  ],
};

/* #names */
const nmAlert = N("alert", "보안 알림", "SOC가 본다", 0, 0, "accent");
const nmTri = (tone: Tone = "base") => N("tri", "트리아지", "1차 분류", 1, 0, tone);
const nmSiem = (tone: Tone = "base") => N("siem", "SIEM", "로그 검색", 0, 1, tone);
const nmOut = N("out", "세 결과", "지금·나중·닫음", 1, 1);
const nmCheck = (tone: Tone = "base") => N("check", "근거 대조", "코드로 확인", 0, 2, tone);
const nmWall = N("wall", "패키지 방화벽", "쿨다운", 0, 3, "accent");
const nmGate = N("gate", "MCP Gateway", "인증·기록", 1, 3, "accent");

export const SECOPS_NAMES_SHORT: ShortExplainerSpec = {
  id: "secops-names",
  tag: "5절 업계 이름",
  question: "하는 일의 이름은?",
  scenes: [
    {
      label: "분류",
      title: "알림을 가르는 일은 트리아지",
      subtitle: "SOC의 1차 분류",
      diagram: { nodes: [nmAlert, nmTri("accent"), nmOut], edges: [go("alert", "tri"), go("tri", "out")], highlight: ["tri"] },
      takeaway: "**보안 알림**의 1차 분류가 **트리아지**다",
      narration: "SOC는 보안 알림을 보고, 지금 볼 것과 나중에 볼 것과 닫을 것으로 나누는 1차 분류를 트리아지라 부른다.",
      mentions: ["SOC", "보안 알림", "트리아지", "1차 분류"],
    },
    {
      label: "근거",
      title: "0건은 SIEM 질의의 결과였다",
      subtitle: "로그 검색과 대조",
      diagram: { nodes: [nmAlert, nmTri(), nmOut, nmSiem("accent"), nmCheck("accent")], edges: [go("alert", "tri"), go("tri", "out"), go("alert", "siem"), go("siem", "check")], highlight: ["siem", "check"] },
      takeaway: "**SIEM** 결과는 **근거 대조**를 거쳐야 근거가 된다",
      narration: "SIEM은 로그를 모아 검색하는 시스템이고, 근거 대조는 판정이 인용한 근거가 실제로 있는지 코드로 확인하는 일이다.",
      mentions: ["SIEM", "근거 대조"],
    },
    {
      label: "반입·권한",
      title: "꾸러미와 도구 호출에도 이름이 있다",
      subtitle: "방화벽과 Gateway",
      diagram: { nodes: [nmAlert, nmTri(), nmOut, nmSiem(), nmCheck(), nmWall, nmGate], edges: [go("alert", "tri"), go("tri", "out"), go("alert", "siem"), go("siem", "check")], highlight: ["wall", "gate"] },
      takeaway: "**패키지 방화벽**과 **MCP Gateway**가 나머지 두 자리다",
      narration: "패키지 방화벽은 받아 오는 꾸러미를 검사하고 쿨다운을 걸며, MCP Gateway는 도구 호출을 한곳에서 받아 인증하고 기록한다.",
      mentions: ["패키지 방화벽", "MCP Gateway", "쿨다운"],
    },
  ],
};

/* #source */
const scExp = (tone: Tone = "base") => N("exp", "공개 실험", "0건·재검토", 0, 0, tone);
const scDoc = (tone: Tone = "base") => N("doc", "공식 문서", "토큰·권한", 0, 1, tone);
const scLaw = (tone: Tone = "base") => N("law", "국내 규제", "사람이 책임", 0, 2, tone);
const scRule = N("rule", "운영 원칙", "지킬 경계", 1, 1, "store");

export const SECOPS_SOURCE_SHORT: ShortExplainerSpec = {
  id: "secops-source",
  tag: "7절 근거",
  question: "판단은 무엇에 기대나?",
  scenes: [
    {
      label: "실험",
      title: "0건을 닫지 말라는 것은 실험이 말한다",
      subtitle: "프리프린트·무작위 실험",
      diagram: { nodes: [scExp("accent"), scRule], edges: [go("exp", "rule")], highlight: ["exp"] },
      takeaway: "**공개 실험**은 방향을 보이는 숫자다",
      narration: "공개 실험은 0건을 닫는 패턴과 자기 재검토의 한계를 보여 주며 운영 원칙의 한 축이 된다.",
      mentions: ["공개 실험", "0건", "운영 원칙"],
    },
    {
      label: "문서",
      title: "토큰을 그대로 넘기지 말라고 정한다",
      subtitle: "MCP·OWASP 문서",
      diagram: { nodes: [scExp(), scRule, scDoc("accent")], edges: [go("exp", "rule"), go("doc", "rule")], highlight: ["doc"] },
      takeaway: "**공식 문서**는 **토큰·권한**의 경계를 정한다",
      narration: "공식 문서는 받은 토큰을 하위 API에 넘기지 말고 허용 여부는 하위 시스템에서 인가하라고 한다. 토큰·권한의 경계다.",
      mentions: ["공식 문서", "토큰·권한"],
    },
    {
      label: "규제",
      title: "최종 결정과 책임은 임직원에게 있다",
      subtitle: "금융위원회 가이드라인",
      diagram: { nodes: [scExp(), scRule, scDoc(), scLaw("accent")], edges: [go("exp", "rule"), go("doc", "rule"), go("law", "rule")], highlight: ["law"] },
      takeaway: "**국내 규제**도 사람의 최종 책임을 요구한다",
      narration: "국내 규제는 최종 의사결정과 책임이 임직원에게 있다고 적는다. 보류 비율과 쿨다운 기간은 운영자가 정한다.",
      mentions: ["국내 규제", "책임"],
    },
  ],
};

/* #operations */
const opBot = (role: string, tone: Tone = "base") => N("bot", "판정 봇", role, 0, 0, tone);
const opPerson = N("person", "사람 판정", "비교 기준", 1, 0);
const opRec = N("rec", "비교 기록", "일치 확인", 1, 1);
const opWatch = (tone: Tone = "base") => N("watch", "멈춤 감시", "답글 누락", 0, 1, tone);
const opPkg = (tone: Tone = "base") => N("pkg", "새 버전", "3일 대기", 0, 2, tone);
const opAuth = (tone: Tone = "base") => N("auth", "도구 실행", "서비스 인가", 1, 2, tone);
const opBase = [go("bot", "person", { dir: "both" })];

export const SECOPS_OPS_SHORT: ShortExplainerSpec = {
  id: "secops-ops",
  tag: "8절 켜는 순서",
  question: "무엇부터 켜야 할까?",
  scenes: [
    {
      label: "답글",
      title: "처음에는 판정 답글만 단다",
      subtitle: "사람 판정과 비교",
      diagram: { nodes: [opBot("답글만", "accent"), opPerson, opRec], edges: [...opBase, go("person", "rec")], highlight: ["bot"] },
      takeaway: "**판정 봇**은 **답글만** 달며 **사람 판정**과 비교한다",
      narration: "판정 봇은 처음에 알림 스레드에 답글만 달고 사람 판정과 비교한다.",
      mentions: ["판정 봇", "답글만", "사람 판정"],
    },
    {
      label: "자동 종결",
      title: "일치를 확인한 오탐만 자동 종결",
      subtitle: "범위를 좁게 시작",
      diagram: { nodes: [opBot("오탐 종결", "accent"), opPerson, opRec, opWatch("accent")], edges: [...opBase, go("person", "rec"), go("watch", "bot")], highlight: ["bot", "watch"] },
      takeaway: "**오탐 종결**을 켜면 **멈춤 감시**도 함께 둔다",
      narration: "일치를 확인한 뒤 오탐 종결만 넘긴다. 봇이 조용히 멈출 수 있어 답글 누락을 보는 멈춤 감시를 따로 둔다.",
      mentions: ["오탐 종결", "멈춤 감시", "답글 누락"],
    },
    {
      label: "반입",
      title: "새 버전은 3일이 지나야 들인다",
      subtitle: "패키지 쿨다운",
      diagram: { nodes: [opBot("오탐 종결"), opPerson, opRec, opWatch(), opPkg("accent")], edges: [...opBase, go("person", "rec"), go("watch", "bot")], highlight: ["pkg"] },
      takeaway: "**새 버전**은 **3일 대기** 뒤에 들인다",
      narration: "발표 팀의 패키지 방화벽은 공개 3일이 안 된 새 버전을 목록에서 빼는 3일 대기를 둔다. 보안 패치에는 예외 목록이 필요하다.",
      mentions: ["새 버전", "3일 대기"],
    },
    {
      label: "권한",
      title: "도구 실행마다 서비스가 다시 인가한다",
      subtitle: "인증과 인가 분리",
      diagram: { nodes: [opBot("오탐 종결"), opPerson, opRec, opWatch(), opPkg(), opAuth("accent")], edges: [...opBase, go("person", "rec"), go("watch", "bot")], highlight: ["auth"] },
      takeaway: "**도구 실행**의 **서비스 인가**는 호출마다 한다",
      narration: "MCP 도구 실행은 Gateway의 인증으로 끝나지 않고, 일을 하는 쪽의 서비스 인가를 호출마다 거친다.",
      mentions: ["도구 실행", "서비스 인가"],
    },
  ],
};

/* #limits */
const lmSame = N("same", "같은 알림", "다시 입력", 0, 0, "accent");
const lmModel = (tone: Tone = "warn") => N("model", "모델 판정", "답이 흔들림", 1, 0, tone);
const lmSample = N("sample", "표본 평가", "여러 번 실행", 0, 1);
const lmGuard = (tone: Tone = "warn") => N("guard", "가드레일", "74% 통과", 1, 1, tone);
const lmFixed = N("fixed", "코드와 사람", "마지막 대조", 1, 2, "accent");

export const SECOPS_LIMITS_SHORT: ShortExplainerSpec = {
  id: "secops-limits",
  tag: "9절 한계",
  question: "무엇이 남는가?",
  scenes: [
    {
      label: "흔들림",
      title: "같은 알림에도 답이 달라질 수 있다",
      subtitle: "부하와 배치의 영향",
      diagram: { nodes: [lmSame, lmModel(), lmSample], edges: [go("same", "model"), go("same", "sample")], pulses: [ask("same", "model")], highlight: ["model"] },
      takeaway: "**같은 알림**의 한 번 재실행은 재현 증거가 아니다",
      narration: "같은 알림을 다시 넣어도 모델 판정은 흔들릴 수 있어 평가는 여러 번 돌린 표본 평가로 한다.",
      mentions: ["같은 알림", "모델 판정", "표본 평가"],
    },
    {
      label: "방어",
      title: "방어 장치도 확률적으로 뚫린다",
      subtitle: "발표자의 측정",
      diagram: { nodes: [lmSame, lmModel(), lmSample, lmGuard()], edges: [go("same", "model"), go("same", "sample")], highlight: ["guard"] },
      takeaway: "**가드레일**은 공격 시도의 약 **74%**를 통과시켰다",
      narration: "회사 안 AI 봇의 가드레일은 세션마다 결과가 갈렸고 공격 시도의 약 74%가 통과했다고 발표자는 말했다.",
      mentions: ["가드레일", "74%"],
    },
    {
      label: "맡김",
      title: "마지막은 흔들리지 않는 쪽에 둔다",
      subtitle: "결정론적 근거",
      diagram: { nodes: [lmSame, lmModel("muted"), lmSample, lmGuard("muted"), lmFixed], edges: [go("same", "model"), go("same", "sample"), go("guard", "fixed")], highlight: ["fixed"] },
      takeaway: "**코드와 사람**이 **마지막 대조**를 맡는다",
      narration: "도구 권한과 데이터 흐름 같은 결정론적 근거로 위험을 보고, 마지막 대조는 코드와 사람에게 맡긴다.",
      mentions: ["코드와 사람", "마지막 대조"],
    },
  ],
};

/* #prediction-questions */
const rvTime = (tone: Tone = "base") => N("time", "담당자 시간", "하루 100분", 0, 0, tone);
const rvHold = N("hold", "보류 40건", "그대로 둘까?", 1, 0);
const rvAuto = N("auto", "자동 확인", "돌린다면?", 1, 1);
const rvCheck = (tone: Tone = "base") => N("check", "대조 코드", "빼면?", 0, 2, tone);
const rvSelf = N("self", "자기 재검토", "같은 맥락", 1, 2);
const rvCool = N("cool", "쿨다운", "3일→14일", 0, 3, "accent");

export const SECOPS_REVIEW_SHORT: ShortExplainerSpec = {
  id: "secops-review",
  tag: "10절 예측",
  question: "조건을 바꾸면?",
  scenes: [
    {
      label: "시간",
      title: "담당자 시간이 하루 100분으로 줄면",
      subtitle: "보류의 처리량",
      diagram: { nodes: [rvTime("accent"), rvHold, rvAuto], edges: [go("time", "hold"), go("hold", "auto")], highlight: ["time"] },
      takeaway: "**보류 40건**과 **담당자 시간**을 견줘 보자",
      narration: "담당자 시간이 하루 100분뿐이라면 보류 40건은 어떻게 될까? 자동 확인으로 돌리면 공격 알림은 어디로 갈까?",
      mentions: ["담당자 시간", "보류 40건", "100분", "자동 확인"],
    },
    {
      label: "검증",
      title: "대조 코드를 빼고 자기 재검토를 두면",
      subtitle: "검증 장치 교체",
      diagram: { nodes: [rvTime(), rvHold, rvAuto, rvCheck("warn"), rvSelf], edges: [go("time", "hold"), go("hold", "auto"), go("check", "self")], highlight: ["check", "self"] },
      takeaway: "**자기 재검토**가 **대조 코드**를 대신할 수 있을까?",
      narration: "대조 코드를 빼고 같은 맥락의 자기 재검토만 두면, 공격 알림이 보류로 갈 가능성은 어떻게 달라질까?",
      mentions: ["대조 코드", "자기 재검토"],
    },
    {
      label: "기간",
      title: "쿨다운을 3일에서 14일로 늘리면",
      subtitle: "공격 창과 부담",
      diagram: { nodes: [rvTime(), rvHold, rvAuto, rvCheck(), rvSelf, rvCool], edges: [go("time", "hold"), go("hold", "auto"), go("check", "self")], highlight: ["cool"] },
      takeaway: "**쿨다운**을 늘리면 막는 창과 부담이 함께 커질까?",
      narration: "쿨다운을 3일→14일로 늘리면 막을 수 있는 공격 창과 새로 생기는 운영 부담은 각각 무엇일까?",
      mentions: ["쿨다운", "3일→14일"],
    },
  ],
};
