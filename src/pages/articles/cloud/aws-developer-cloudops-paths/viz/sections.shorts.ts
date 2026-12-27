import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 절 머리 그림. 각 spec은 같은 절 문단 앞에서 그 절의 흐름을 먼저 보인다.
 * 숫자와 조건은 모두 그 절(과 글의 다른 절)에 있는 값이다. #case·#need·#mechanism은 기존 Viz가 절 머리를 맡는다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const go = (from: string, to: string, extra: Partial<ShortEdge> = {}): ShortEdge => ({ from, to, ...extra });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

/* #overview */
const ovCode = { ...N("code", "새 코드", "빌드·배포 통과", 0, 0, "accent"), w: 284 };
const ovErr = { ...N("err", "오류율", "배포 뒤 상승", 0, 1, "warn"), w: 284 };
const ovDev = N("dev", "개발 팀", "경보를 모름", 0, 2);
const ovOps = N("ops", "운영 팀", "API를 모름", 1, 2);

export const CDO_SYMPTOM_SHORT: ShortExplainerSpec = {
  id: "cdo-symptom",
  tag: "1절 빈칸",
  question: "왜 되돌리지 못했나?",
  scenes: [
    {
      label: "통과",
      title: "빌드와 배포는 통과했는데 오류율이 올랐다",
      subtitle: "(가정)",
      diagram: { nodes: [ovCode, ovErr], edges: [go("code", "err")], highlight: ["err"] },
      takeaway: "**새 코드**가 통과해도 **오류율**은 오를 수 있다",
      narration: "(가정) 새 코드가 빌드와 배포를 통과했지만 그 뒤에 오류율이 올랐다.",
      mentions: ["새 코드", "오류율"],
    },
    {
      label: "빈칸",
      title: "두 팀이 서로의 것을 몰랐다",
      subtitle: "복구 지연",
      diagram: { nodes: [ovCode, ovErr, ovDev, ovOps], edges: [go("code", "err"), go("err", "dev")], highlight: ["dev", "ops"] },
      takeaway: "**개발 팀**과 **운영 팀**의 빈칸이 복구를 늦췄다",
      narration: "개발 팀은 경보와 rollback 권한을 몰랐고, 운영 팀은 바뀐 API 호출과 필요한 권한을 알지 못했다.",
      mentions: ["개발 팀", "운영 팀", "경보", "API"],
    },
    {
      label: "한 길",
      title: "보는 시스템은 같고 맡는 결정이 다르다",
      subtitle: "한 변경의 경로",
      diagram: { nodes: [ovCode, ovErr, ovDev, ovOps, { ...N("same", "같은 경로", "맡는 결정이 다름", 0, 3, "accent"), w: 284 }], edges: [go("code", "err"), go("err", "dev"), go("dev", "same")], highlight: ["same"] },
      takeaway: "**같은 경로**에서 직접 맡는 결정이 갈린다",
      narration: "코드는 배포되어 지표와 로그를 남기고, 실패하면 이전 상태로 돌아간다. 두 역할은 이 같은 경로에서 직접 맡는 결정이 다르다.",
      mentions: ["같은 경로"],
    },
  ],
};

/* #black-box */
const bbCode = N("code", "코드", "SDK·권한", 0, 0);
const bbBuild = N("build", "빌드", "결과물", 1, 0);
const bbObserve = N("obs", "관측", "지표·로그", 0, 1);
const bbDeploy = N("dep", "배포", "환경에 올림", 1, 1);
const bbRestore = N("back", "복구", "이전 상태", 0, 2);
const bbChain = [go("code", "build"), go("build", "dep"), go("dep", "obs")];

export const CDO_PATH_SHORT: ShortExplainerSpec = {
  id: "cdo-path",
  tag: "2절 변경 경로",
  question: "변경은 어디를 지나나?",
  scenes: [
    {
      label: "만들기",
      title: "코드가 빌드를 거쳐 환경에 배포된다",
      subtitle: "출발",
      diagram: { nodes: [bbCode, bbBuild, bbDeploy], edges: [go("code", "build"), go("build", "dep")], highlight: ["code", "build"] },
      takeaway: "**코드**는 **빌드**를 거쳐 **배포**된다",
      narration: "코드에 SDK 호출과 권한, 오류 처리를 넣고 빌드해 결과물을 만든 뒤 환경에 배포한다.",
      mentions: ["코드", "빌드", "배포", "SDK"],
    },
    {
      label: "내보내기",
      title: "배포한 뒤에는 관측한다",
      subtitle: "실행 중",
      diagram: { nodes: [bbCode, bbBuild, bbDeploy, bbObserve], edges: bbChain, pulses: [ask("dep", "obs")], highlight: ["dep", "obs"] },
      takeaway: "**배포** 뒤에는 **관측**이 따라온다",
      narration: "배포한 뒤에는 지표와 로그로 관측한다.",
      mentions: ["배포", "관측", "지표"],
    },
    {
      label: "되돌리기",
      title: "실패하면 이전 상태로 돌아간다",
      subtitle: "복구",
      diagram: { nodes: [bbCode, bbBuild, bbDeploy, bbObserve, bbRestore], edges: [...bbChain, go("obs", "back")], highlight: ["back"] },
      takeaway: "**복구**까지가 한 변경의 끝이다",
      narration: "관측에서 실패가 보이면 복구해 이전 상태로 돌아간다.",
      mentions: ["복구", "관측", "이전 상태"],
    },
    {
      label: "두 역할",
      title: "개발자와 운영자가 나눠 맡는다",
      subtitle: "권한은 공통",
      diagram: {
        nodes: [bbCode, bbBuild, bbDeploy, bbObserve, bbRestore, N("dv", "개발자", "코드 안의 일", 1, 2, "accent"), N("op", "운영자", "설정·경보·백업", 0, 3, "accent")],
        edges: [...bbChain, go("obs", "back"), go("back", "op")],
        highlight: ["dv", "op"],
      },
      takeaway: "**개발자**와 **운영자** 모두 최소 권한을 알아야 한다",
      narration: "개발자는 SDK 호출, 이벤트, 비밀을 코드에 넣고 운영자는 자원 배치, 설정, 경보와 백업을 맡는다. 최소 권한과 재현 가능한 변경은 공통이다.",
      mentions: ["개발자", "운영자", "경보", "백업"],
    },
  ],
};

/* #picture */
const pcDev = N("dev", "개발 경로", "SDK·코드 디버깅", 0, 0, "accent");
const pcOps = N("ops", "운영 경로", "망·백업·복구", 1, 0, "accent");
const pcVerb = N("verb", "업무 동사", "자주 하는 일", 0, 1);
const pcMeet = N("meet", "배포 지점", "두 경로가 만남", 1, 1);
const pcEdges = [go("dev", "verb"), go("ops", "meet")];

export const CDO_MEET_SHORT: ShortExplainerSpec = {
  id: "cdo-meet",
  tag: "4절 두 경로",
  question: "어느 쪽이 내 일인가?",
  scenes: [
    {
      label: "동사",
      title: "하는 일의 동사로 두 경로를 가른다",
      subtitle: "개발과 운영",
      diagram: { nodes: [pcDev, pcOps, pcVerb], edges: [go("dev", "verb")], highlight: ["dev", "ops"] },
      takeaway: "**개발 경로**와 **운영 경로**는 자주 하는 일이 다르다",
      narration: "객체와 메시지를 SDK로 다루고 코드 오류를 고치면 개발 경로, 계정·망·용량·백업을 구성하고 복구하면 운영 경로가 가깝다.",
      mentions: ["개발 경로", "운영 경로", "SDK", "백업"],
    },
    {
      label: "만남",
      title: "두 경로는 배포에서 만난다",
      subtitle: "같은 변경",
      diagram: { nodes: [pcDev, pcOps, pcVerb, pcMeet], edges: pcEdges, pulses: [ask("ops", "meet")], highlight: ["meet"] },
      takeaway: "**배포 지점**은 두 경로가 함께 보는 자리다",
      narration: "코드 경로와 운영 경로는 배포 지점에서 만난다.",
      mentions: ["배포 지점", "운영 경로"],
    },
    {
      label: "둘 다",
      title: "둘 다 맡는 작은 팀은 하나부터",
      subtitle: "겹칠 때",
      diagram: {
        nodes: [pcDev, pcOps, pcVerb, pcMeet, N("team", "작은 팀", "둘 다 맡음", 0, 2), N("job", "채용 공고", "잦은 쪽 먼저", 1, 2, "accent")],
        edges: [...pcEdges, go("team", "job")],
        highlight: ["team", "job"],
      },
      takeaway: "**작은 팀**은 **채용 공고**에 잦은 시험부터 본다",
      narration: "작은 팀은 채용 공고에서 더 자주 요구하는 시험을 먼저 고르고, 다른 경로의 공통 영역은 실습으로 메운다.",
      mentions: ["작은 팀", "채용 공고"],
    },
  ],
};

/* #names */
const nmDva = N("dva", "DVA-C03", "새로 준비할 때", 0, 0, "accent");
const nmSoa = N("soa", "SOA-C03", "CloudOps 시험", 1, 0, "accent");
const nmDvaArea = N("dvaa", "개발·보안", "배포·문제 해결", 0, 1);
const nmOld = N("old", "DVA-C02", "11월 30일까지", 0, 2, "muted");

export const CDO_NAMES_SHORT: ShortExplainerSpec = {
  id: "cdo-names",
  tag: "6절 시험 이름",
  question: "두 시험은 무엇을 다루나?",
  scenes: [
    {
      label: "이름",
      title: "역할에 두 시험 코드가 붙는다",
      subtitle: "Associate",
      diagram: { nodes: [nmDva, nmSoa, nmDvaArea], edges: [go("dva", "dvaa")], highlight: ["dva", "soa"] },
      takeaway: "**DVA-C03**과 **SOA-C03**이 두 역할의 이름이다",
      narration: "새로 준비한다면 DVA-C03을 기준으로 본다. SOA-C03의 현행 명칭은 CloudOps Engineer – Associate다.",
      mentions: ["DVA-C03", "SOA-C03", "CloudOps"],
    },
    {
      label: "개발",
      title: "DVA는 AWS 서비스를 쓰는 개발을 묻는다",
      subtitle: "AI 도구 포함",
      diagram: { nodes: [nmDva, nmSoa, nmDvaArea, nmOld], edges: [go("dva", "dvaa")], highlight: ["dvaa", "old"] },
      takeaway: "**개발·보안**에서 문제 해결까지가 DVA의 범위다",
      narration: "개발·보안, 시험과 배포, 문제 해결과 최적화를 다루고 AI 보조 개발 도구 사용도 포함한다. DVA-C02는 11월 30일까지 응시할 사람만 따로 확인한다.",
      mentions: ["개발·보안", "DVA-C02", "11월 30일까지"],
    },
    {
      label: "운영",
      title: "SOA는 같은 AWS를 운영자 눈으로 본다",
      subtitle: "관측에서 전달까지",
      diagram: { nodes: [nmDva, nmSoa, nmDvaArea, nmOld, N("soaa", "운영 관점", "관측·망 등", 1, 1, "accent")], edges: [go("dva", "dvaa"), go("soa", "soaa")], highlight: ["soaa"] },
      takeaway: "**운영 관점**에서 관측과 네트워크까지 다룬다",
      narration: "관측·개선, 신뢰성과 연속성, 배포와 자동화, 보안·규정, 네트워크와 콘텐츠 전달을 운영 관점에서 다룬다.",
      mentions: ["운영 관점", "관측"],
      textOnly: ["네트워크"],
    },
  ],
};

/* #source */
const srDev = N("dev", "개발", "30%", 0, 0, "accent");
const srSec = N("sec", "보안", "26%", 1, 0, "accent");
const srHalf = { ...N("half", "절반 넘음", "개발과 보안", 0, 1, "store"), w: 284 };
const srTest = N("test", "시험·배포", "22%", 0, 2);
const srFix = N("fix", "문제 해결", "22%, 최적화", 1, 2);

export const CDO_DVA_SHORT: ShortExplainerSpec = {
  id: "cdo-dva",
  tag: "8절 DVA-C03",
  question: "DVA는 어디가 무겁나?",
  scenes: [
    {
      label: "절반",
      title: "개발과 보안이 절반을 넘는다",
      subtitle: "공식 비중",
      diagram: { nodes: [srDev, srSec, srHalf], highlight: ["dev", "sec"] },
      takeaway: "**개발** 30%와 **보안** 26%가 먼저다",
      narration: "DVA-C03의 개발은 30%, 보안은 26%로 둘이 절반을 넘는다.",
      mentions: ["개발", "보안", "30%", "26%", "절반"],
    },
    {
      label: "나머지",
      title: "시험·배포와 문제 해결이 22%씩",
      subtitle: "네 영역",
      diagram: { nodes: [srDev, srSec, srHalf, srTest, srFix], highlight: ["test", "fix"] },
      takeaway: "**시험·배포**와 **문제 해결**도 빠뜨릴 수 없다",
      narration: "시험·배포가 22%, 문제 해결과 최적화가 22%다. 코드 작성만 준비하면 큰 빈칸이 남는다.",
      mentions: ["시험·배포", "문제 해결", "22%"],
    },
    {
      label: "실습",
      title: "함수 하나가 아니라 한 경로를 연습한다",
      subtitle: "일부러 오류",
      diagram: {
        nodes: [srDev, srSec, srHalf, srTest, srFix, N("lab", "한 경로 실습", "이벤트→로그", 0, 3, "accent"), N("bad", "일부러 오류", "예외와 로그", 1, 3, "warn")],
        edges: [go("lab", "bad")],
        highlight: ["lab", "bad"],
      },
      takeaway: "**한 경로 실습**에서 **일부러 오류**를 내 본다",
      narration: "한 경로 실습은 이벤트 입력, 데이터 쓰기, 최소 권한, 재시도, 로그와 배포를 잇는다. 일부러 오류를 내고 SDK 예외와 서비스 로그를 본다.",
      mentions: ["한 경로 실습", "일부러 오류", "로그"],
    },
  ],
};

/* #comparison */
const cpObs = N("obs", "관측·개선", "22%", 0, 0, "accent");
const cpRel = N("rel", "신뢰성", "22%, 연속성", 1, 0, "accent");
const cpAuto = N("auto", "자동화", "22%, 배포", 0, 1, "accent");
const cpSec = N("sec", "보안·규정", "16%", 1, 1);
const cpNet = N("net", "네트워크", "18%, 전달", 0, 2);

export const CDO_SOA_SHORT: ShortExplainerSpec = {
  id: "cdo-soa",
  tag: "9절 SOA-C03",
  question: "SOA는 어디가 무겁나?",
  scenes: [
    {
      label: "관측",
      title: "관측·신뢰성·자동화가 각각 22%다",
      subtitle: "공식 비중",
      diagram: { nodes: [cpObs, cpRel, cpAuto], highlight: ["obs", "rel", "auto"] },
      takeaway: "**관측·개선**, **신뢰성**, **자동화**가 22%씩이다",
      narration: "관측·로깅·분석을 묶은 관측·개선, 비즈니스 연속성을 묶은 신뢰성, 배포·프로비저닝을 묶은 자동화가 각각 22%다.",
      mentions: ["관측·개선", "신뢰성", "자동화", "22%"],
    },
    {
      label: "자동화",
      title: "여기에 보안·규정 16%가 붙는다",
      subtitle: "다섯 중 넷",
      diagram: { nodes: [cpObs, cpRel, cpAuto, cpSec], highlight: ["sec"] },
      takeaway: "**보안·규정**은 16%다",
      narration: "네 번째 영역인 보안·규정은 16%다.",
      mentions: ["보안·규정", "16%"],
    },
    {
      label: "실습",
      title: "네트워크 18%까지 보고 복구를 연습한다",
      subtitle: "대시보드 너머",
      diagram: {
        nodes: [cpObs, cpRel, cpAuto, cpSec, cpNet, N("lab", "운영 실습", "경보→검증", 1, 2, "accent")],
        edges: [go("net", "lab", { dashed: true, dir: "none" })],
        highlight: ["net", "lab"],
      },
      takeaway: "**운영 실습**은 경보에서 검증까지 잇는다",
      narration: "네트워크와 콘텐츠 전달은 18%다. 운영 실습은 경보, 진단, 조치, 검증에 백업 복원과 드리프트 확인을 더한다.",
      mentions: ["네트워크", "운영 실습", "경보", "18%"],
    },
  ],
};

/* #limits */
const lmApi = N("api", "이벤트 API", "코드로 배포", 0, 0, "accent");
const lmRole = N("role", "워크로드 역할", "데이터 접근", 1, 0);
const lmDup = N("dup", "중복 메시지", "안전하게 처리", 0, 1);
const lmStop = N("stop", "오류율 올림", "자동 중단", 1, 1, "warn");
const lmRec = N("rec", "남긴 기록", "이전 버전 복귀", 0, 2, "store");

export const CDO_LAB_SHORT: ShortExplainerSpec = {
  id: "cdo-lab",
  tag: "10절 공동 실습",
  question: "무엇을 남길까?",
  scenes: [
    {
      label: "배포",
      title: "작은 이벤트 API를 코드로 배포한다",
      subtitle: "출발",
      diagram: { nodes: [lmApi, lmRole, lmDup], edges: [go("api", "role"), go("api", "dup")], highlight: ["api", "role"] },
      takeaway: "**이벤트 API**는 **워크로드 역할**로 데이터에 닿는다",
      narration: "작은 이벤트 API를 코드로 배포하고 워크로드 역할로 데이터에 접근하며 중복 메시지를 안전하게 처리한다.",
      mentions: ["이벤트 API", "워크로드 역할", "중복 메시지"],
    },
    {
      label: "실패",
      title: "오류율 상승을 일부러 겪는다",
      subtitle: "일부러 실패",
      diagram: { nodes: [lmApi, lmRole, lmDup, lmStop], edges: [go("api", "role"), go("api", "dup")], highlight: ["stop"] },
      takeaway: "**오류율 올림**으로 **자동 중단**을 확인한다",
      narration: "배포 중에 오류율을 올려 자동 중단시킨다.",
      mentions: ["오류율 올림", "자동 중단"],
    },
    {
      label: "기록",
      title: "돌아온 기록이 설명거리다",
      subtitle: "남기기",
      diagram: { nodes: [lmApi, lmRole, lmDup, lmStop, lmRec], edges: [go("api", "role"), go("api", "dup"), go("dup", "rec")], highlight: ["rec"] },
      takeaway: "**남긴 기록**에는 이전 버전 복귀가 들어간다",
      narration: "자동 중단 뒤 이전 버전으로 돌아오는 과정을 기록으로 남긴다.",
      mentions: ["남긴 기록", "이전 버전"],
    },
    {
      label: "두 시험",
      title: "같은 실습을 두 쪽에서 설명한다",
      subtitle: "합격 뒤에도",
      diagram: {
        nodes: [lmApi, lmRole, lmDup, lmStop, lmRec, N("dva", "DVA 설명", "코드·보안·배포", 1, 2, "accent"), N("soa", "SOA 설명", "경보·복구", 1, 3, "accent")],
        edges: [go("api", "role"), go("api", "dup"), go("dup", "rec"), go("rec", "dva")],
        highlight: ["dva", "soa"],
      },
      takeaway: "**DVA 설명**과 **SOA 설명**이 한 실습에서 나온다",
      narration: "DVA 설명은 코드·SDK·보안·배포를, SOA 설명은 지표·경보·자동화·복구를 다룬다. 합격 뒤에도 지원 직무에 가까운 쪽을 더 판다.",
      mentions: ["DVA 설명", "SOA 설명", "경보"],
    },
  ],
};
