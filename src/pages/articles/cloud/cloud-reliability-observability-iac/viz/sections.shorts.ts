import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 절 머리 그림. 각 spec은 같은 이름의 절(#overview 등) 문단 앞에서 그 절의 흐름을 먼저 보인다.
 * 숫자와 조건은 모두 그 절(과 글의 다른 절)에 있는 값이다. #case·#picture·#need는 기존 Viz가 절 머리를 맡는다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const go = (from: string, to: string, extra: Partial<ShortEdge> = {}): ShortEdge => ({ from, to, ...extra });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

/* #overview */
const ovReq = (role: string, tone: Tone = "accent") => N("req", "요청 하나", role, 0, 0, tone);
const ovCpu = N("cpu", "CPU·메모리", "경보 정상", 1, 1, "store");
const ovBak = N("bak", "매일 백업", "복구 연습 없음", 0, 1, "warn");
const ovFix = N("fix", "수동 수정", "배포에 덮임", 1, 0, "warn");
const ovGoal = N("goal", "허용치", "중단·손실", 0, 2, "accent");
const ovSig = N("sig", "사용자 신호", "실패를 본다", 1, 2);
const ovHist = N("hist", "변경 이력", "무엇이 바뀜", 1, 3);
const ovCopy = N("copy", "사본·전환", "실제로 확인", 0, 3);

export const CREL_SYMPTOM_SHORT: ShortExplainerSpec = {
  id: "crel-symptom",
  tag: "1절 증상",
  question: "경보는 왜 조용했나?",
  scenes: [
    {
      label: "초록",
      title: "CPU와 메모리 경보는 정상 범위였다",
      subtitle: "화면은 초록색(가정)",
      diagram: { nodes: [ovReq("주문 확정"), ovCpu], edges: [go("req", "cpu", { dir: "none", dashed: true })], highlight: ["cpu"] },
      takeaway: "**CPU·메모리** 경보만 보면 문제가 없어 보인다",
      narration: "(가정) 결제를 마친 요청 하나가 주문 확정을 기다리는데, CPU·메모리 경보는 모두 정상 범위다.",
      mentions: ["CPU·메모리", "요청 하나", "주문 확정"],
    },
    {
      label: "실패",
      title: "주문 확정은 47분 동안 실패했다",
      subtitle: "드러나지 않은 빈틈",
      diagram: { nodes: [ovReq("47분 실패", "warn"), ovCpu, ovBak, ovFix], edges: [go("req", "cpu", { dir: "none", dashed: true })], highlight: ["bak", "fix"] },
      takeaway: "**매일 백업**과 **수동 수정**이 있어도 47분을 막지 못했다",
      narration: "백업은 매일 만들어졌지만 마지막 복구 연습이 없었고, 급한 수동 수정은 다음 배포에서 다시 덮였다.",
      mentions: ["수동 수정", "47분"],
    },
    {
      label: "숫자",
      title: "허용할 중단과 손실을 먼저 숫자로 정한다",
      subtitle: "개수는 완료 조건이 아니다",
      diagram: { nodes: [ovReq("47분 실패", "warn"), ovCpu, ovBak, ovFix, ovGoal, ovSig], edges: [go("goal", "sig")], pulses: [ask("goal", "sig")], highlight: ["goal", "sig"] },
      takeaway: "**허용치**를 정한 다음 **사용자 신호**를 본다",
      narration: "복제본이나 대시보드 수가 아니라 중단과 손실의 허용치를 먼저 정하고, 사용자의 실패를 보는 사용자 신호를 둔다.",
      mentions: ["허용치", "사용자 신호"],
    },
    {
      label: "시간축",
      title: "신호에서 전환까지 같은 시간축에 잇는다",
      subtitle: "끊긴 곳 메우기",
      diagram: { nodes: [ovReq("47분 실패", "warn"), ovCpu, ovBak, ovFix, ovGoal, ovSig, ovHist, ovCopy], edges: [go("goal", "sig"), go("sig", "hist"), go("hist", "copy")], pulses: [ask("sig", "hist")], highlight: ["hist", "copy"] },
      takeaway: "**변경 이력**과 **사본·전환**까지 이어야 고리가 된다",
      narration: "사용자 신호에서 변경 이력으로, 다시 복구 사본과 실제 전환으로 같은 시간축에서 이어야 한다. 사본·전환은 실제로 확인한다.",
      mentions: ["변경 이력", "사본·전환", "사용자 신호"],
    },
  ],
};

/* #black-box */
const bbGoal = N("goal", "허용치", "중단·손실", 0, 0, "accent");
const bbCopy = N("copy", "복제·백업", "주기가 정해짐", 1, 1);
const bbObs = N("obs", "관측 자료", "지표·로그·추적", 1, 2);
const bbDep = N("dep", "반복 배포", "수정·되돌리기", 0, 2);
const bbCheck = N("check", "목표 확인", "복구 뒤", 0, 3, "accent");
const bbCost = N("cost", "예산·태그", "비용도 함께", 1, 3);

export const CREL_LOOP_SHORT: ShortExplainerSpec = {
  id: "crel-loop",
  tag: "2절 운영 고리",
  question: "고리는 어떻게 닫히나?",
  scenes: [
    {
      label: "목표",
      title: "허용치를 정하면 백업 주기가 따라온다",
      subtitle: "출발점",
      diagram: { nodes: [bbGoal, bbCopy], edges: [go("goal", "copy")], pulses: [ask("goal", "copy")], highlight: ["goal"] },
      takeaway: "**허용치**가 **복제·백업** 주기를 정한다",
      narration: "사업이 허용하는 중단 시간과 데이터 손실, 곧 허용치를 정하면 복제·백업 주기가 결정된다.",
      mentions: ["허용치", "복제·백업"],
    },
    {
      label: "탐지",
      title: "자료가 알리고 배포가 빠르게 고친다",
      subtitle: "이상에서 수정까지",
      diagram: { nodes: [bbGoal, bbCopy, bbObs, bbDep], edges: [go("goal", "copy"), go("copy", "obs"), go("obs", "dep")], pulses: [ask("obs", "dep")], highlight: ["obs", "dep"] },
      takeaway: "**관측 자료**가 알려 주면 **반복 배포**로 고친다",
      narration: "지표·로그·추적 같은 관측 자료가 이상을 알려 주고, 같은 코드의 반복 배포가 수정과 되돌리기를 빠르게 한다.",
      mentions: ["관측 자료", "반복 배포"],
    },
    {
      label: "확인",
      title: "복구 뒤에 실제 목표를 지켰는지 본다",
      subtitle: "고리를 닫는다",
      diagram: { nodes: [bbGoal, bbCopy, bbObs, bbDep, bbCheck], edges: [go("goal", "copy"), go("copy", "obs"), go("obs", "dep"), go("dep", "check")], pulses: [ask("dep", "check")], highlight: ["check"] },
      takeaway: "**목표 확인**이 있어야 고리가 닫힌다",
      narration: "복구가 끝나면 목표 확인으로 실제 결과가 처음 정한 숫자 안에 들었는지 본다.",
      mentions: ["목표 확인"],
    },
    {
      label: "비용",
      title: "비용은 마지막 보고서가 아니다",
      subtitle: "보관·복제·전송",
      diagram: { nodes: [bbGoal, bbCopy, bbObs, bbDep, bbCheck, bbCost], edges: [go("goal", "copy"), go("copy", "obs"), go("obs", "dep"), go("dep", "check"), go("check", "cost", { dir: "none", dashed: true })], highlight: ["cost"] },
      takeaway: "**예산·태그**도 같은 운영 고리에 넣는다",
      narration: "로그 보관, 유휴 복제본, 지역 간 전송도 복구 설계의 일부이므로 예산·태그를 같은 고리에 넣는다.",
      mentions: ["예산·태그"],
    },
  ],
};

/* #names */
const nmRpo = N("rpo", "RPO", "손실 구간", 0, 0, "accent");
const nmRto = N("rto", "RTO", "되살릴 시간", 1, 1, "accent");
const nmObs = N("obs", "관측 가능성", "내부 상태 추론", 0, 1);
const nmIac = N("iac", "IaC", "선언 파일·코드", 1, 0);
const nmWatch = N("watch", "CloudWatch", "Monitor", 0, 2);
const nmTrail = N("trail", "CloudTrail", "Activity Log", 1, 2);
const nmConfig = N("config", "Config", "Policy", 0, 3);
const nmForm: ShortNode = { ...N("form", "CloudFormation", "Bicep", 1, 3), x: 142, w: 144 };

export const CREL_NAMES_SHORT: ShortExplainerSpec = {
  id: "crel-names",
  tag: "6절 이름",
  question: "네 이름은 무엇일까?",
  scenes: [
    {
      label: "숫자",
      title: "손실 구간은 RPO, 되살릴 시간은 RTO",
      subtitle: "두 목표",
      diagram: { nodes: [nmRpo, nmRto], highlight: ["rpo", "rto"] },
      takeaway: "**RPO**는 잃을 구간, **RTO**는 되살릴 시간이다",
      narration: "허용할 최대 데이터 손실 구간이 RPO이고, 장애 뒤 서비스를 되살릴 최대 시간이 RTO다.",
      mentions: ["RPO", "RTO"],
    },
    {
      label: "자료·코드",
      title: "내부를 추론하는 성질과 코드로 관리하는 방식",
      subtitle: "두 이름 더",
      diagram: { nodes: [nmRpo, nmRto, nmObs, nmIac], highlight: ["obs", "iac"] },
      takeaway: "**관측 가능성**은 성질, **IaC**는 관리 방식이다",
      narration: "출력 자료로 내부 상태를 추론할 수 있게 하는 성질이 관측 가능성이고, 선언 파일과 코드로 자원을 관리하는 방식이 IaC다.",
      mentions: ["관측 가능성", "IaC"],
    },
    {
      label: "관측·감사",
      title: "위는 AWS, 아래 글씨는 Azure 이름이다",
      subtitle: "관측과 감사",
      diagram: { nodes: [nmRpo, nmRto, nmObs, nmIac, nmWatch, nmTrail], highlight: ["watch", "trail"] },
      takeaway: "관측은 **CloudWatch**, 감사는 **CloudTrail**이 맡는다",
      narration: "AWS의 CloudWatch와 CloudTrail에 견줄 Azure의 이름은 Monitor와 Activity Log다. 관측과 감사는 서로 다른 역할이다.",
      mentions: ["CloudWatch", "CloudTrail", "Monitor", "Activity Log"],
    },
    {
      label: "구성·배포",
      title: "구성 규칙과 배포도 따로 맡는다",
      subtitle: "구성과 배포",
      diagram: { nodes: [nmRpo, nmRto, nmObs, nmIac, nmWatch, nmTrail, nmConfig, nmForm], highlight: ["config", "form"] },
      takeaway: "구성은 **Config**, 배포는 **CloudFormation**이다",
      narration: "AWS의 Config와 CloudFormation 자리에는 Azure의 Policy와 Bicep이 온다. 각각 구성과 배포를 맡는다.",
      mentions: ["Config", "CloudFormation", "Policy", "Bicep"],
    },
  ],
};

/* #mechanism */
const tcRate = N("rate", "5분 오류율", "기준 초과", 0, 0, "warn");
const tcWho = N("who", "담당자", "경보를 받음", 1, 1);
const tcCmp = N("cmp", "최근 배포", "의존 지표 비교", 0, 1);
const tcTrace = N("trace", "요청 추적", "느린 구간", 0, 2);
const tcAct = N("act", "되돌리기", "또는 전환", 1, 2, "accent");
const tcRe = N("re", "다시 확인", "사용자 오류율", 1, 3);
const tcFix = N("fix", "설계 수정", "60분·15분 초과", 0, 3, "warn");
const TC = [go("rate", "who"), go("who", "cmp"), go("cmp", "trace"), go("trace", "act"), go("act", "re"), go("re", "fix")];

export const CREL_TRACE_SHORT: ShortExplainerSpec = {
  id: "crel-trace",
  tag: "7절 처리",
  question: "경보 뒤에 무엇을 할까?",
  scenes: [
    {
      label: "경보",
      title: "5분 오류율이 기준을 넘는다",
      subtitle: "탐지",
      diagram: { nodes: [tcRate, tcWho], edges: TC.slice(0, 1), pulses: [ask("rate", "who")], highlight: ["rate", "who"] },
      takeaway: "**5분 오류율**이 넘으면 **담당자**가 받는다",
      narration: "5분 오류율이 기준을 넘으면 경보가 담당자에게 간다.",
      mentions: ["5분 오류율", "담당자"],
    },
    {
      label: "좁히기",
      title: "배포와 지표를 견주고 구간을 찾는다",
      subtitle: "진단",
      diagram: { nodes: [tcRate, tcWho, tcCmp, tcTrace], edges: TC.slice(0, 3), pulses: [ask("cmp", "trace")], highlight: ["cmp", "trace"] },
      takeaway: "**최근 배포**를 견준 뒤 **요청 추적**으로 좁힌다",
      narration: "최근 배포와 의존 서비스 지표를 비교하고, 요청 추적으로 느린 구간을 찾는다.",
      mentions: ["최근 배포", "요청 추적"],
    },
    {
      label: "조치",
      title: "되돌리거나 전환한 뒤 다시 본다",
      subtitle: "복구",
      diagram: { nodes: [tcRate, tcWho, tcCmp, tcTrace, tcAct, tcRe], edges: TC.slice(0, 5), pulses: [ask("act", "re")], highlight: ["act", "re"] },
      takeaway: "**되돌리기** 뒤에는 사용자 오류율을 **다시 확인**한다",
      narration: "되돌리기나 대체 위치 전환 뒤에는 사용자가 보는 오류율을 다시 확인한다.",
      mentions: ["되돌리기", "다시 확인"],
    },
    {
      label: "학습",
      title: "60분을 넘거나 15분치보다 많이 잃으면 고친다",
      subtitle: "후속",
      diagram: { nodes: [tcRate, tcWho, tcCmp, tcTrace, tcAct, tcRe, tcFix], edges: TC, pulses: [ask("re", "fix")], highlight: ["fix"] },
      takeaway: "60분·15분을 넘기면 **설계 수정**까지 해야 끝난다",
      narration: "복구가 60분을 넘었거나 15분보다 많은 주문을 잃었다면, 원인을 기록하고 설계 수정을 한다.",
      mentions: ["설계 수정", "60분", "15분"],
    },
  ],
};

/* #source */
const awOps = N("ops", "운영 우수성", "AWS 기둥", 0, 0);
const awSec = N("sec", "보안", "AWS 기둥", 1, 1);
const awRel = N("rel", "안정성", "AWS 기둥", 1, 0);
const awPerf = N("perf", "성능 효율", "AWS 기둥", 0, 1);
const awCost = N("cost", "비용 최적화", "AWS 기둥", 0, 2);
const awSus = N("sus", "지속 가능성", "AWS 기둥", 1, 2);
const awCopy = N("copy", "지역 복제본", "상시 운영", 0, 3, "accent");
const awNeed = N("need", "RPO·RTO", "비용을 정당화?", 1, 3, "accent");

export const CREL_AWS_SHORT: ShortExplainerSpec = {
  id: "crel-aws",
  tag: "8절 AWS 검토",
  question: "무엇을 맞바꾸나?",
  scenes: [
    {
      label: "운영·보안",
      title: "설계를 여섯 기둥으로 검토한다",
      subtitle: "첫 두 기둥",
      diagram: { nodes: [awOps, awSec], highlight: ["ops", "sec"] },
      takeaway: "**운영 우수성**과 **보안**부터 본다",
      narration: "AWS Well-Architected Framework의 여섯 기둥 가운데 운영 우수성과 보안이다.",
      mentions: ["운영 우수성", "보안"],
    },
    {
      label: "안정·성능",
      title: "안정성과 성능 효율을 더한다",
      subtitle: "네 기둥",
      diagram: { nodes: [awOps, awSec, awRel, awPerf], highlight: ["rel", "perf"] },
      takeaway: "**안정성**과 **성능 효율**도 따로 본다",
      narration: "안정성과 성능 효율이 각각 하나의 기둥이다.",
      mentions: ["안정성", "성능 효율"],
    },
    {
      label: "비용·지속",
      title: "비용 최적화와 지속 가능성까지 여섯이다",
      subtitle: "여섯 기둥",
      diagram: { nodes: [awOps, awSec, awRel, awPerf, awCost, awSus], highlight: ["cost", "sus"] },
      takeaway: "**비용 최적화**와 **지속 가능성**이 나머지다",
      narration: "비용 최적화와 지속 가능성을 더해 여섯 기둥이 된다. 한 기둥을 높이면 다른 기둥의 비용이 늘 수 있다.",
      mentions: ["비용 최적화", "지속 가능성"],
    },
    {
      label: "교환",
      title: "지역 복제본은 시간을 줄이고 비용을 늘린다",
      subtitle: "예",
      diagram: { nodes: [awOps, awSec, awRel, awPerf, awCost, awSus, awCopy, awNeed], edges: [go("copy", "need")], pulses: [ask("copy", "need")], highlight: ["copy", "need"] },
      takeaway: "**지역 복제본**의 비용을 **RPO·RTO**가 정당화해야 한다",
      narration: "지역 복제본을 상시 두면 복구 시간은 줄 수 있지만 비용, 데이터 이동, 운영 복잡도가 늘어난다. 요구된 RPO·RTO를 기준으로 따진다.",
      mentions: ["지역 복제본", "RPO·RTO"],
    },
  ],
};

/* #comparison */
const azRel = N("rel", "안정성", "Azure 기둥", 0, 0);
const azSec = N("sec", "보안", "Azure 기둥", 1, 1);
const azCost = N("cost", "비용 최적화", "Azure 기둥", 1, 0);
const azOps = N("ops", "운영 우수성", "Azure 기둥", 0, 1);
const azPerf = N("perf", "성능 효율", "Azure 기둥", 0, 2);
const azRule = N("rule", "Policy·Bicep", "평가·선언", 1, 2, "accent");
const azMon = N("mon", "Monitor", "지표·로그", 0, 3, "accent");
const azAct = N("act", "Activity Log", "제어 작업 기록", 1, 3, "accent");

export const CREL_AZURE_SHORT: ShortExplainerSpec = {
  id: "crel-azure",
  tag: "9절 Azure 검토",
  question: "Azure는 무엇이 다를까?",
  scenes: [
    {
      label: "안정·보안",
      title: "Azure는 다섯 기둥으로 검토한다",
      subtitle: "첫 두 기둥",
      diagram: { nodes: [azRel, azSec], highlight: ["rel", "sec"] },
      takeaway: "**안정성**과 **보안**부터 본다",
      narration: "Azure Well-Architected Framework의 기둥 가운데 안정성과 보안이다.",
      mentions: ["안정성", "보안"],
    },
    {
      label: "비용·운영",
      title: "비용 최적화와 운영 우수성을 더한다",
      subtitle: "네 기둥",
      diagram: { nodes: [azRel, azSec, azCost, azOps], highlight: ["cost", "ops"] },
      takeaway: "**비용 최적화**와 **운영 우수성**도 기둥이다",
      narration: "비용 최적화와 운영 우수성이 각각 하나의 기둥이다.",
      mentions: ["비용 최적화", "운영 우수성"],
    },
    {
      label: "다섯",
      title: "성능 효율까지 다섯, 규칙은 Policy와 Bicep",
      subtitle: "이름 수는 달라도",
      diagram: { nodes: [azRel, azSec, azCost, azOps, azPerf, azRule], highlight: ["perf", "rule"] },
      takeaway: "**성능 효율**까지 다섯이고 목적은 같다",
      narration: "성능 효율까지 다섯 기둥이다. Policy·Bicep은 원하는 규칙의 준수를 평가하고 자원 상태를 선언하는 쪽이다.",
      mentions: ["성능 효율", "Policy·Bicep"],
    },
    {
      label: "기록",
      title: "지표·로그와 제어 작업 기록을 구분한다",
      subtitle: "원인 잇기",
      diagram: { nodes: [azRel, azSec, azCost, azOps, azPerf, azRule, azMon, azAct], edges: [go("mon", "act", { dir: "none", dashed: true })], highlight: ["mon", "act"] },
      takeaway: "**Monitor**와 **Activity Log**를 가려 읽는다",
      narration: "Monitor의 지표·로그와 Activity Log의 제어 작업 기록을 구분해야 장애와 변경 원인을 이을 수 있다.",
      mentions: ["Monitor", "Activity Log"],
    },
  ],
};

/* #limits */
const lmBak = N("bak", "백업 성공", "작업 기록", 0, 0);
const lmRestore = N("restore", "복원 실패", "키가 없음", 1, 1, "warn");
const lmAlert = N("alert", "경보 발생", "알림은 감", 0, 1);
const lmNobody = N("nobody", "담당자 없음", "RTO 초과", 1, 0, "warn");
const lmDrill = N("drill", "정기 실행", "복원·전환·연락", 0, 2, "accent");
const lmAuto = N("auto", "자동화", "실수도 빨리", 1, 2, "warn");
const lmStop = N("stop", "자동 중단", "승인·실패 기준", 1, 3, "accent");
const lmCost = N("cost", "비용 절감", "목표·통제 유지", 0, 3);

export const CREL_LIMITS_SHORT: ShortExplainerSpec = {
  id: "crel-limits",
  tag: "10절 남는 판단",
  question: "성공이라 믿어도 될까?",
  scenes: [
    {
      label: "백업",
      title: "백업이 성공해도 복원은 실패할 수 있다",
      subtitle: "첫 함정",
      diagram: { nodes: [lmBak, lmRestore], highlight: ["restore"] },
      takeaway: "**백업 성공**은 **복원 실패**를 막지 못한다",
      narration: "백업 성공 뒤에도 복원 실패가 날 수 있고, 필요한 키가 없으면 백업을 쓸 수 없다.",
      mentions: ["백업 성공", "복원 실패"],
    },
    {
      label: "경보",
      title: "경보가 울려도 RTO를 넘을 수 있다",
      subtitle: "둘째 함정",
      diagram: { nodes: [lmBak, lmRestore, lmAlert, lmNobody], highlight: ["alert", "nobody"] },
      takeaway: "**담당자 없음**이면 **경보 발생**도 소용없다",
      narration: "경보 발생이 있어도 담당자 없음 상태이거나 절차가 낡았으면 RTO를 넘는다.",
      mentions: ["경보 발생", "담당자 없음"],
    },
    {
      label: "연습",
      title: "복원·전환·연락 경로를 정기적으로 돌린다",
      subtitle: "확인하는 방법",
      diagram: { nodes: [lmBak, lmRestore, lmAlert, lmNobody, lmDrill], edges: [go("alert", "drill")], pulses: [ask("alert", "drill")], highlight: ["drill"] },
      takeaway: "**정기 실행**으로 경로가 살아 있는지 본다",
      narration: "복원·전환·연락 경로의 정기 실행으로 실제로 동작하는지 확인한다.",
      mentions: ["정기 실행"],
    },
    {
      label: "자동화",
      title: "자동화는 잘못된 변경도 빨리 퍼뜨린다",
      subtitle: "멈출 장치",
      diagram: { nodes: [lmBak, lmRestore, lmAlert, lmNobody, lmDrill, lmAuto, lmStop], edges: [go("alert", "drill"), go("auto", "stop")], pulses: [ask("auto", "stop")], highlight: ["auto", "stop"] },
      takeaway: "**자동화**에는 **자동 중단**과 승인이 함께 있어야 한다",
      narration: "자동화에는 승인, 나눠 배포하기, 실패 기준, 자동 중단을 둔다.",
      mentions: ["자동화", "자동 중단"],
    },
    {
      label: "비용",
      title: "비용은 목표와 통제를 지키며 줄인다",
      subtitle: "한계선",
      diagram: { nodes: [lmBak, lmRestore, lmAlert, lmNobody, lmDrill, lmAuto, lmStop, lmCost], edges: [go("alert", "drill"), go("auto", "stop")], highlight: ["cost"] },
      takeaway: "**비용 절감**이 복구 목표를 깨면 안 된다",
      narration: "비용 절감은 복구 목표와 보안 통제를 깨지 않는 범위에서만 한다.",
      mentions: ["비용 절감"],
    },
  ],
};
