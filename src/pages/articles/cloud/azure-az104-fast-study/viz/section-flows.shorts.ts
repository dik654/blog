import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * azure-az104-fast-study의 절 첫 그림. case·picture·comparison 절은 기존 장면형 Viz가 맡고,
 * 나머지 일곱 절은 여기의 작은 흐름 그림이 문단보다 먼저 그 절의 흐름을 보인다.
 * 숫자와 이름은 모두 해당 절(azureData.ts)에 있는 값이다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });
const send = (from: string, to: string) => ({ from, to, kind: "payload" as const });

/* 1절 overview */
const app = (tone: Tone = "base") => N("app", "VM 앱", "running", 0, 0, tone);
const pub = (tone: Tone = "warn") => N("pub", "공개 주소", "timeout", 1, 0, tone);
const wide = (tone: Tone = "warn") => N("wide", "규칙 넓힘", "원인은 그대로", 0, 1, tone);
const priv = (tone: Tone = "store") => N("priv", "사설 연결", "만들어 둠", 1, 1, tone);
const trail = N("trail", "증거 모으기", "첫 불일치", 0, 2, "accent");

export const AZ104_OVERVIEW: ShortExplainerSpec = {
  id: "az104-s1",
  tag: "AZ-104 · 1절",
  question: "초록 상태면 괜찮을까?",
  scenes: [
    {
      label: "증상",
      title: "VM은 running인데 요청은 timeout이다",
      subtitle: "(가정) 사설 연결은 있다",
      diagram: { nodes: [app(), pub(), priv()], edges: [{ from: "app", to: "pub" }], pulses: [send("app", "pub")], highlight: ["pub"] },
      takeaway: "**VM 앱**이 **공개 주소**로 요청을 보냈다",
      narration: "VM 앱은 running이고 저장소의 사설 연결도 만들어 두었지만, 앱은 공개 주소를 해석한 뒤 timeout이 났다.",
      mentions: ["VM 앱", "running", "공개 주소", "timeout", "사설 연결"],
    },
    {
      label: "헛손질",
      title: "순서를 몰라 규칙부터 넓혔다",
      subtitle: "역할·DNS·경로·방화벽",
      diagram: { nodes: [app(), pub(), priv(), wide()], edges: [{ from: "app", to: "pub" }, { from: "app", to: "wide" }], pulses: [ask("app", "wide")], highlight: ["wide"] },
      takeaway: "**규칙 넓힘**은 원인을 찾는 일이 아니다",
      narration: "관리자는 역할·DNS·경로·방화벽 중 무엇부터 볼지 몰라 규칙 넓힘을 택했다. 원인은 그대로 남는다.",
      mentions: ["규칙 넓힘", "원인은 그대로"],
    },
    {
      label: "좁히기",
      title: "증거를 차례로 모아 처음 어긋난 곳을 찾는다",
      subtitle: "AZ-104가 묻는 능력",
      diagram: { nodes: [app(), pub(), priv("muted"), wide("muted"), trail], edges: [{ from: "app", to: "pub" }, { from: "app", to: "wide" }, { from: "wide", to: "trail" }], pulses: [ask("wide", "trail")], highlight: ["trail"] },
      takeaway: "**증거 모으기**로 **첫 불일치**를 찾는다",
      narration: "신원과 범위, 저장 접근, 실행 상태, 가상망 경로, 지표와 복구 순으로 증거 모으기를 하면 첫 불일치가 드러난다.",
      mentions: ["증거 모으기", "첫 불일치"],
    },
  ],
};

/* 2절 black-box */
const scope = (tone: Tone = "base") => N("scope", "범위", "사용자·정책", 0, 0, tone);
const place = (tone: Tone = "base") => N("place", "배치", "저장·실행", 1, 0, tone);
const tree = N("tree", "관리 계층", "그룹·구독", 0, 1, "store");
const net = (tone: Tone = "base") => N("net", "연결", "VNet·NSG·DNS", 1, 1, tone);
const obs = (tone: Tone = "base") => N("obs", "관측·백업", "지표·로그", 1, 2, tone);
const eff = N("eff", "실제 상태", "선언과 다른가", 0, 2, "accent");

export const AZ104_BLACKBOX: ShortExplainerSpec = {
  id: "az104-s2",
  tag: "AZ-104 · 2절",
  question: "관리자는 무엇을 맞추나?",
  scenes: [
    {
      label: "범위",
      title: "범위에 사용자를 붙이고 자원을 배치한다",
      subtitle: "관리 그룹·구독·리소스 그룹",
      diagram: { nodes: [scope("accent"), place("accent"), tree], edges: [{ from: "tree", to: "scope" }, { from: "scope", to: "place" }], pulses: [ask("scope", "place")], highlight: ["scope", "place"] },
      takeaway: "**범위**가 정해진 곳에 **배치**한다",
      narration: "그룹·구독으로 짠 관리 계층에서 범위를 잡아 사용자·정책을 붙이고, 저장·실행 자원을 배치한다.",
      mentions: ["범위", "배치", "사용자·정책", "저장·실행", "관리 계층"],
    },
    {
      label: "연결",
      title: "요청이 지날 길을 낸다",
      subtitle: "서브넷·부하 분산까지",
      diagram: { nodes: [scope(), place(), tree, net("accent")], edges: [{ from: "tree", to: "scope" }, { from: "scope", to: "place" }, { from: "place", to: "net" }], pulses: [send("place", "net")], highlight: ["net"] },
      takeaway: "**연결**은 VNet·NSG·DNS로 만든다",
      narration: "자원 사이 연결은 VNet·NSG·DNS와 서브넷, 부하 분산으로 만든다.",
      mentions: ["연결", "VNet·NSG·DNS"],
    },
    {
      label: "관측",
      title: "배포 뒤에는 지켜볼 장치를 건다",
      subtitle: "경보와 백업",
      diagram: { nodes: [scope(), place(), tree, net(), obs("accent")], edges: [{ from: "tree", to: "scope" }, { from: "scope", to: "place" }, { from: "place", to: "net" }, { from: "net", to: "obs" }], pulses: [send("net", "obs")], highlight: ["obs"] },
      takeaway: "**관측·백업**이 배포의 뒷부분이다",
      narration: "배포 뒤에는 관측·백업을 위해 지표·로그·경보와 백업을 구성한다.",
      mentions: ["관측·백업", "지표·로그"],
    },
    {
      label: "실제",
      title: "문제가 생기면 적용된 결과를 본다",
      subtitle: "원하는 설정만으론 모자라다",
      diagram: { nodes: [scope(), place(), tree, net(), obs(), eff], edges: [{ from: "tree", to: "scope" }, { from: "scope", to: "place" }, { from: "place", to: "net" }, { from: "net", to: "obs" }, { from: "obs", to: "eff" }], pulses: [ask("obs", "eff")], highlight: ["eff"] },
      takeaway: "**실제 상태**가 **선언과 다른가**를 먼저 묻는다",
      narration: "적용된 역할, 유효 보안 규칙과 경로, 상태 검사와 최근 제어 작업을 보며 실제 상태가 선언과 다른가를 따진다.",
      mentions: ["실제 상태", "선언과 다른가"],
    },
  ],
};

/* 5절 need */
const res = N("res", "같은 자원", "속성과 경로", 0, 1, "store");
const portal = (tone: Tone = "base") => N("portal", "포털", "상태·선택지", 0, 0, tone);
const cli = (tone: Tone = "base") => N("cli", "명령 도구", "CLI·PowerShell", 1, 0, tone);
const bicep = (tone: Tone = "base") => N("bicep", "Bicep·ARM", "선언·재배포", 1, 1, tone);

export const AZ104_TOOLS: ShortExplainerSpec = {
  id: "az104-s5",
  tag: "AZ-104 · 5절",
  question: "도구를 왜 나눠 쓰나?",
  scenes: [
    {
      label: "포털",
      title: "포털로 지금 상태를 살핀다",
      subtitle: "선택지를 보기 쉽다",
      diagram: { nodes: [portal("accent"), res], edges: [{ from: "portal", to: "res" }], pulses: [ask("portal", "res")], highlight: ["portal"] },
      takeaway: "**포털**은 **상태·선택지**를 보여 준다",
      narration: "포털에서는 같은 자원의 현재 상태·선택지를 살피기 쉽다.",
      mentions: ["포털", "상태·선택지", "같은 자원"],
    },
    {
      label: "자동화",
      title: "반복 작업과 조회는 명령이 맡는다",
      subtitle: "CLI·PowerShell",
      diagram: { nodes: [portal(), res, cli("accent")], edges: [{ from: "portal", to: "res" }, { from: "cli", to: "res" }], pulses: [ask("cli", "res")], highlight: ["cli"] },
      takeaway: "**CLI·PowerShell**은 반복 작업을 자동화한다",
      narration: "명령 도구인 CLI·PowerShell은 반복 작업과 조회를 자동화하고, 실제 속성과 유효 경로를 확인할 때 쓴다.",
      mentions: ["명령 도구", "CLI·PowerShell"],
    },
    {
      label: "선언",
      title: "원하는 상태를 적고 검토해 다시 배포한다",
      subtitle: "Bicep·ARM 템플릿",
      diagram: { nodes: [portal(), res, cli(), bicep("accent")], edges: [{ from: "portal", to: "res" }, { from: "cli", to: "res" }, { from: "bicep", to: "res" }], pulses: [send("bicep", "res")], highlight: ["bicep"] },
      takeaway: "**Bicep·ARM**은 **선언·재배포**를 맡는다",
      narration: "Bicep·ARM으로는 원하는 자원 상태를 선언·재배포한다. 포털에서 만든 자원을 내보내 읽고 고쳐 보는 연습으로 셋을 잇는다.",
      mentions: ["Bicep·ARM", "선언·재배포", "포털"],
    },
  ],
};

/* 6절 names */
const idg = (tone: Tone = "base") => N("idg", "신원·거버넌스", "20~25%", 0, 0, tone);
const comp = (tone: Tone = "base") => N("comp", "컴퓨팅 자원", "20~25%", 1, 1, tone);
const sto = (tone: Tone = "base") => N("sto", "저장소", "15~20%", 1, 0, tone);
const vnet = (tone: Tone = "base") => N("vnet", "가상 네트워크", "15~20%", 0, 1, tone);
const mon = N("mon", "관측·유지", "10~15%", 0, 2, "accent");

export const AZ104_AREAS: ShortExplainerSpec = {
  id: "az104-s6",
  tag: "AZ-104 · 6절",
  question: "어느 영역이 클까?",
  scenes: [
    {
      label: "최대",
      title: "신원과 컴퓨팅의 비중이 가장 크다",
      subtitle: "각각 20~25%",
      diagram: { nodes: [idg("accent"), comp("accent")], highlight: ["idg", "comp"] },
      takeaway: "**신원·거버넌스**와 **컴퓨팅 자원**이 20~25%다",
      narration: "신원·거버넌스와 컴퓨팅 자원은 각각 20~25%로 가장 크다.",
      mentions: ["신원·거버넌스", "컴퓨팅 자원", "20~25%"],
    },
    {
      label: "길",
      title: "저장과 네트워크가 환경을 잇는다",
      subtitle: "각각 15~20%",
      diagram: { nodes: [idg(), comp(), sto("accent"), vnet("accent")], edges: [{ from: "idg", to: "sto" }, { from: "comp", to: "vnet", dir: "both" }], pulses: [send("comp", "vnet")], highlight: ["sto", "vnet"] },
      takeaway: "**저장소**와 **가상 네트워크**를 빼면 이어지지 않는다",
      narration: "저장소와 가상 네트워크는 15~20%씩이며, 이 둘을 빼면 실제 환경이 이어지지 않는다.",
      mentions: ["저장소", "가상 네트워크", "15~20%"],
    },
    {
      label: "유지",
      title: "관측과 유지 관리가 마지막 영역이다",
      subtitle: "10~15%",
      diagram: { nodes: [idg(), comp(), sto(), vnet(), mon], edges: [{ from: "idg", to: "sto" }, { from: "comp", to: "vnet", dir: "both" }, { from: "vnet", to: "mon" }], pulses: [send("vnet", "mon")], highlight: ["mon"] },
      takeaway: "**관측·유지**는 10~15%다",
      narration: "관측·유지는 10~15%다. Monitor와 Network Watcher, Backup, Site Recovery가 여기에 든다.",
      mentions: ["관측·유지", "10~15%"],
    },
  ],
};

/* 7절 mechanism */
const fail = N("fail", "접속 실패", "앱→저장소", 0, 0, "warn");
const mid = (tone: Tone = "base") => N("mid", "관리 ID", "앱의 신원", 1, 0, tone);
const rbac = (tone: Tone = "base") => N("rbac", "역할 할당", "역할 범위", 1, 1, tone);
const ep = (tone: Tone = "base") => N("ep", "방화벽·끝점", "DNS도 같은 길", 1, 2, tone);
const route = (tone: Tone = "base") => N("route", "NSG·경로", "저장소 로그", 1, 3, tone);
const fix = (tone: Tone = "base") => N("fix", "최소 수정", "전체 공개 금지", 0, 3, tone);
const again = N("again", "재검증·기록", "Bicep에 반영", 0, 2, "accent");
const TO_ID = [{ from: "fail", to: "mid" }, { from: "mid", to: "rbac" }];

export const AZ104_DIAGNOSE: ShortExplainerSpec = {
  id: "az104-s7",
  tag: "AZ-104 · 7절",
  question: "첫 관문은 어디일까?",
  scenes: [
    {
      label: "신원",
      title: "앱이 쓰는 신원과 역할 범위부터 본다",
      subtitle: "첫 번째 확인",
      diagram: { nodes: [fail, mid("accent"), rbac("accent")], edges: [...TO_ID], pulses: [ask("fail", "mid")], highlight: ["mid", "rbac"] },
      takeaway: "**관리 ID**와 **역할 범위**가 출발점이다",
      narration: "접속 실패를 받으면 먼저 앱이 쓰는 관리 ID와 역할 범위를 확인한다.",
      mentions: ["관리 ID", "역할 범위", "접속 실패"],
    },
    {
      label: "끝점",
      title: "방화벽·끝점·DNS가 같은 곳을 가리키나",
      subtitle: "저장소 쪽 접점",
      diagram: { nodes: [fail, mid(), rbac(), ep("accent")], edges: [...TO_ID, { from: "rbac", to: "ep" }], pulses: [ask("rbac", "ep")], highlight: ["ep"] },
      takeaway: "**방화벽·끝점**과 DNS도 같은 길이어야 한다",
      narration: "저장소의 방화벽·끝점을 보고, DNS도 같은 길을 가리키는지 맞춰 본다.",
      mentions: ["방화벽·끝점", "DNS도 같은 길"],
    },
    {
      label: "경로",
      title: "유효 상태의 NSG·경로와 로그를 본다",
      subtitle: "실제로 적용된 결과",
      diagram: { nodes: [fail, mid(), rbac(), ep(), route("accent")], edges: [...TO_ID, { from: "rbac", to: "ep" }, { from: "ep", to: "route" }], pulses: [ask("ep", "route")], highlight: ["route"] },
      takeaway: "**NSG·경로**와 **저장소 로그**를 확인한다",
      narration: "그다음 NSG·경로의 유효 상태와 저장소 로그를 확인한다.",
      mentions: ["NSG·경로", "저장소 로그"],
    },
    {
      label: "수정",
      title: "첫 실패 관문만 고치고 다시 보낸다",
      subtitle: "네트워크는 열지 않는다",
      diagram: { nodes: [fail, mid(), rbac(), ep(), route(), fix("accent"), again], edges: [...TO_ID, { from: "rbac", to: "ep" }, { from: "ep", to: "route" }, { from: "route", to: "fix" }, { from: "fix", to: "again" }], pulses: [send("fix", "again")], highlight: ["fix", "again"] },
      takeaway: "**최소 수정** 뒤 **재검증·기록**까지 한다",
      narration: "실패한 첫 관문의 최소 수정만 하고 같은 요청으로 재검증·기록한다. 전체 공개는 하지 않으며 변경은 Bicep에 반영한다.",
      mentions: ["최소 수정", "재검증·기록", "전체 공개", "Bicep에 반영"],
    },
  ],
};

/* 8절 source */
const guide = N("guide", "공식 가이드", "과제 목록", 0, 0, "store");
const read = (tone: Tone = "base") => N("read", "역할 할당", "해석", 1, 0, tone);
const dep = (tone: Tone = "base") => N("dep", "ARM·Bicep", "수정·배포", 1, 1, tone);
const solve = (tone: Tone = "base") => N("solve", "연결·지표·로그", "해결·해석", 1, 2, tone);
const bk = (tone: Tone = "base") => N("bk", "백업·장애 조치", "복구", 1, 3, tone);
const who = N("who", "응시자 전제", "OS·망·가상화", 0, 2, "muted");

export const AZ104_GUIDE: ShortExplainerSpec = {
  id: "az104-s8",
  tag: "AZ-104 · 8절",
  question: "버튼만 외우면 될까?",
  scenes: [
    {
      label: "구성",
      title: "역할을 읽고 템플릿을 고쳐 배포한다",
      subtitle: "공식 과제의 앞부분",
      diagram: { nodes: [guide, read("accent"), dep("accent")], edges: [{ from: "guide", to: "read" }, { from: "read", to: "dep" }], pulses: [ask("guide", "read")], highlight: ["read", "dep"] },
      takeaway: "**역할 할당** 해석과 **ARM·Bicep** 배포가 든다",
      narration: "공식 가이드의 과제 목록에는 역할 할당 해석과 ARM·Bicep 수정·배포가 있다.",
      mentions: ["공식 가이드", "과제 목록", "역할 할당", "ARM·Bicep", "해석", "수정·배포"],
    },
    {
      label: "해결",
      title: "망가진 연결을 풀고 복구까지 한다",
      subtitle: "생성 버튼 위치로는 부족하다",
      diagram: { nodes: [guide, read(), dep(), solve("accent"), bk("accent")], edges: [{ from: "guide", to: "read" }, { from: "read", to: "dep" }, { from: "dep", to: "solve" }, { from: "solve", to: "bk" }], pulses: [send("dep", "solve")], highlight: ["solve", "bk"] },
      takeaway: "**연결·지표·로그** 해석과 **백업·장애 조치**도 든다",
      narration: "연결·지표·로그를 다루는 해결·해석 과제와 백업·장애 조치의 복구까지 포함한다.",
      mentions: ["연결·지표·로그", "해결·해석", "백업·장애 조치", "복구"],
    },
    {
      label: "전제",
      title: "바탕 경험이 있다고 보고 묻는다",
      subtitle: "모자라면 실습으로 채운다",
      diagram: { nodes: [guide, read(), dep(), solve(), bk(), who], edges: [{ from: "guide", to: "read" }, { from: "read", to: "dep" }, { from: "dep", to: "solve" }, { from: "solve", to: "bk" }, { from: "guide", to: "who", dashed: true }], pulses: [ask("guide", "who")], highlight: ["who"] },
      takeaway: "**응시자 전제**는 OS·망·가상화 경험이다",
      narration: "응시자 전제는 OS·망·가상화와 PowerShell·CLI·포털·Bicep·Entra ID 경험이다. 부족하면 네트워크와 운영체제 실습을 한다.",
      mentions: ["응시자 전제", "OS·망·가상화"],
    },
  ],
};

/* 10절 limits */
const w1 = (tone: Tone = "base") => N("w1", "1주", "신원·저장소", 0, 0, tone);
const w2 = (tone: Tone = "base") => N("w2", "2주", "VM·Bicep", 1, 0, tone);
const env = N("env", "실습 환경", "만들고 끊기", 0, 1, "store");
const w3 = (tone: Tone = "base") => N("w3", "3주", "VNet·DNS", 1, 1, tone);
const w4 = (tone: Tone = "base") => N("w4", "4주", "관측·모의", 1, 2, tone);
const brk = N("brk", "매주 끊기", "설정 일부", 0, 2, "warn");
const renew = N("renew", "갱신 평가", "매년 만료", 0, 3, "accent");
const WEEKS = [{ from: "w1", to: "w2" }, { from: "w2", to: "w3" }, { from: "w3", to: "w4" }];

export const AZ104_WEEKS: ShortExplainerSpec = {
  id: "az104-s10",
  tag: "AZ-104 · 10절",
  question: "4주를 어떻게 돌릴까?",
  scenes: [
    {
      label: "앞 2주",
      title: "신원과 저장, 그다음 실행 자원",
      subtitle: "1·2주",
      diagram: { nodes: [w1("accent"), w2("accent"), env], edges: [WEEKS[0]], pulses: [send("w1", "w2")], highlight: ["w1", "w2"] },
      takeaway: "**1주**는 신원·저장소, **2주**는 VM·Bicep이다",
      narration: "실습 환경에서 1주에는 신원·저장소와 구독·Policy를, 2주에는 VM·Bicep과 App Service를 다룬다.",
      mentions: ["1주", "2주", "신원·저장소", "VM·Bicep", "실습 환경"],
    },
    {
      label: "뒤 2주",
      title: "네트워크를 만들고 관측으로 닫는다",
      subtitle: "3·4주",
      diagram: { nodes: [w1(), w2(), env, w3("accent"), w4("accent")], edges: [...WEEKS], pulses: [send("w3", "w4")], highlight: ["w3", "w4"] },
      takeaway: "**3주**는 VNet·DNS, **4주**는 관측·모의다",
      narration: "3주에는 VNet·DNS와 NSG·사설 끝점을 다루고, 4주는 관측·모의 주간이라 Monitor·Backup·Site Recovery와 모의 문제를 돌린다.",
      mentions: ["3주", "4주", "VNet·DNS", "관측·모의"],
    },
    {
      label: "파괴",
      title: "매주 일부를 끊고 복구한다",
      subtitle: "만든 것만으론 모자라다",
      diagram: { nodes: [w1(), w2(), env, w3(), w4(), brk], edges: [...WEEKS, { from: "w4", to: "brk" }], pulses: [ask("w4", "brk")], highlight: ["brk"] },
      takeaway: "**매주 끊기**로 복구까지 손에 익힌다",
      narration: "매주 끊기는 설정 일부를 망가뜨린 뒤 복구해 보는 연습이다.",
      mentions: ["매주 끊기", "설정 일부"],
    },
    {
      label: "갱신",
      title: "자격을 딴 뒤에도 해마다 갱신한다",
      subtitle: "무료 온라인 평가",
      diagram: { nodes: [w1(), w2(), env, w3(), w4(), brk, renew], edges: [...WEEKS, { from: "w4", to: "brk" }, { from: "brk", to: "renew" }], pulses: [ask("brk", "renew")], highlight: ["renew"] },
      takeaway: "자격은 **매년 만료**되고 **갱신 평가**로 잇는다",
      narration: "Microsoft의 역할 기반 자격은 매년 만료되며 무료 온라인 갱신 평가를 볼 수 있다. 바뀐 가이드와 실제 관리 작업도 계속 따라간다.",
      mentions: ["매년 만료", "갱신 평가"],
    },
  ],
};
