import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * cloud/cloud-foundations-responsibility-regions의 절 머리 흐름 그림.
 * case·picture·need 절은 절 전체를 보이는 기존 그림이 있어 여기서 만들지 않는다.
 * 구체물은 글 머리 그림과 같은 요청 하나다. 숫자는 해당 절 본문의 값만 쓴다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "요청 하나", role, C[0], R[0], tone);

/* 1절 overview */
const O_RES = N("res", "실행 자원", "화면은 정상", C[1], R[1], "muted");
const O_POL = N("pol", "접근 정책", "고객이 만듦", C[0], R[1], "warn");
const O_DB = N("db", "연결 한도", "데이터베이스", C[0], R[2], "warn");
const O_LAYER = N("layer", "맡는 층", "누가 어디를", C[1], R[2]);
const O_ADD = N("add", "늘릴 자원", "부하가 늘 때", C[1], R[3]);
const O_COPY = N("copy", "남는 복사본", "건물이 사라질 때", C[0], R[3], "store");

export const CF_OVERVIEW: ShortExplainerSpec = {
  id: "cf-overview",
  tag: "1절 멈춘 주문",
  question: "정상인데 왜 실패?",
  scenes: [
    {
      label: "증상",
      title: "자원은 정상인데 결제가 끝나지 않는다",
      subtitle: "공급자 장애 알림도 없다",
      diagram: { nodes: [REQ("결제 실패", "warn"), O_RES], highlight: ["req"] },
      takeaway: "**실행 자원** 화면만으로는 **요청 하나**의 실패를 못 본다",
      narration: "(가정) 점심 주문이 몰린 시각에 실행 자원은 모두 정상이었지만 요청 하나는 결제를 끝내지 못했다.",
      mentions: ["실행 자원", "요청 하나"],
    },
    {
      label: "원인",
      title: "막은 것은 고객 쪽 설정과 한도였다",
      subtitle: "접근 정책과 연결 한도",
      diagram: { nodes: [REQ("막힘", "warn"), O_RES, O_POL, O_DB], edges: [{ from: "req", to: "pol" }], pulses: [{ from: "req", to: "pol", kind: "request" }], highlight: ["pol", "db"] },
      takeaway: "**접근 정책**과 **연결 한도**가 요청을 막았다",
      narration: "들여다보니 고객이 만든 접근 정책과 데이터베이스 연결 한도가 요청을 막고 있었다.",
      mentions: ["접근 정책", "연결 한도"],
    },
    {
      label: "물음",
      title: "누가 맡고 무엇을 늘릴지 갈라 묻는다",
      subtitle: "관리형이라는 말로는 부족하다",
      diagram: { nodes: [REQ("원인 찾기"), O_RES, O_POL, O_DB, O_LAYER, O_ADD], edges: [{ from: "req", to: "pol" }, { from: "pol", to: "db" }], highlight: ["layer", "add"] },
      takeaway: "**맡는 층**과 **늘릴 자원**을 따로 묻는다",
      narration: "물리 시설부터 애플리케이션까지 맡는 층을 가르고, 부하가 늘 때 늘릴 자원을 따로 묻는다.",
      mentions: ["맡는 층", "늘릴 자원"],
    },
    {
      label: "복사본",
      title: "건물 하나가 사라지면 무엇이 남는가",
      subtitle: "세 번째 물음",
      diagram: { nodes: [REQ("원인 찾기"), O_RES, O_POL, O_DB, O_LAYER, O_ADD, O_COPY], edges: [{ from: "req", to: "pol" }, { from: "pol", to: "db" }, { from: "db", to: "copy" }], highlight: ["copy"] },
      takeaway: "**남는 복사본**까지 같은 사건에서 확인한다",
      narration: "건물 하나가 사라졌을 때 남는 복사본까지 물어야 원인을 찾을 채비가 된다.",
      mentions: ["남는 복사본"],
    },
  ],
};

/* 2절 black-box */
const B_LOC = N("loc", "위치", "지연·법", C[0], R[1]);
const B_CAP = N("cap", "용량", "피크 대응", C[1], R[1]);
const B_RESP = N("resp", "책임", "맡길 범위", C[0], R[2]);
const B_COST = N("cost", "비용·관리", "복제의 값", C[1], R[2], "warn");
const B_LOCK = N("lock", "이전 제약", "방식이 묶임", C[0], R[3], "warn");

export const CF_CONTRACT: ShortExplainerSpec = {
  id: "cf-three",
  tag: "2절 세 선택",
  question: "무엇을 정해야 하나?",
  scenes: [
    {
      label: "위치",
      title: "가까운 위치는 지연을 줄인다",
      subtitle: "법과 데이터 요구는 다르다",
      diagram: { nodes: [REQ("주문"), B_LOC], edges: [{ from: "req", to: "loc" }], pulses: [{ from: "req", to: "loc", kind: "request" }], highlight: ["loc"] },
      takeaway: "**위치**는 지연과 법 요구를 함께 본다",
      narration: "사용자와 가까운 위치를 고르면 지연은 줄지만, 나라마다 법과 데이터 요구가 같지는 않다.",
      mentions: ["위치", "지연"],
    },
    {
      label: "용량",
      title: "자동 확장은 피크를 넘기지만 지표를 탄다",
      subtitle: "잘못 늘리면 비용만 커진다",
      diagram: { nodes: [REQ("주문"), B_LOC, B_CAP, B_COST], edges: [{ from: "req", to: "loc" }, { from: "cap", to: "cost" }], highlight: ["cap", "cost"] },
      takeaway: "**용량**을 늘리면 **비용·관리**도 따라온다",
      narration: "여러 독립 장소에 복제하면 건물 하나의 장애를 견디는 대신 비용·관리 부담이 늘고, 용량은 지표를 잘못 잡으면 비용만 커진다.",
      mentions: ["용량", "비용·관리"],
    },
    {
      label: "책임",
      title: "맡길수록 일은 줄고 제약이 생긴다",
      subtitle: "세 선택은 묶여 있다",
      diagram: { nodes: [REQ("주문"), B_LOC, B_CAP, B_COST, B_RESP, B_LOCK], edges: [{ from: "req", to: "loc" }, { from: "loc", to: "resp", dir: "none" }, { from: "cap", to: "cost" }, { from: "resp", to: "lock" }], pulses: [{ from: "resp", to: "lock", kind: "request" }], highlight: ["resp", "lock"] },
      takeaway: "**책임**을 넘기면 **이전 제약**이 생긴다",
      narration: "관리 범위를 공급자에게 넘기면 책임의 일부인 운영 일은 줄 수 있지만, 실행 방식이 묶이는 이전 제약이 생긴다.",
      mentions: ["책임", "이전 제약"],
    },
  ],
};

/* 6절 names */
const M_REG = N("reg", "리전", "큰 지리 단위", C[1], R[0]);
const M_AZ = N("az", "가용 영역", "장애를 분리", C[1], R[1]);
const M_EL = N("el", "탄력성", "늘리고 줄임", C[0], R[1]);
const M_SVC = N("svc", "IaaS·PaaS", "SaaS까지", C[0], R[2]);
const M_SHARE = N("share", "공유 책임", "보호를 나눔", C[1], R[2], "accent");

export const CF_NAMES: ShortExplainerSpec = {
  id: "cf-names",
  tag: "6절 공식 이름",
  question: "이름은 무엇을 가리키나?",
  scenes: [
    {
      label: "장소",
      title: "리전 안에 가용 영역이 있다",
      subtitle: "구성은 공급자마다 다르다",
      diagram: { nodes: [REQ("어디로 가나"), M_REG, M_AZ], edges: [{ from: "req", to: "reg" }, { from: "reg", to: "az" }], pulses: [{ from: "req", to: "reg", kind: "request" }], highlight: ["reg", "az"] },
      takeaway: "**가용 영역**은 **리전** 안에서 장애를 분리한다",
      narration: "지리적으로 떨어진 큰 배치 단위가 리전이고, 그 안에서 전력·냉각·망 장애를 분리한 장소가 가용 영역이다.",
      mentions: ["리전", "가용 영역"],
    },
    {
      label: "탄력성",
      title: "수요에 맞춰 늘리고 줄인다",
      subtitle: "용량을 부르는 이름",
      diagram: { nodes: [REQ("수요 변화"), M_REG, M_AZ, M_EL], edges: [{ from: "req", to: "reg" }, { from: "reg", to: "az" }, { from: "req", to: "el" }], highlight: ["el"] },
      takeaway: "**탄력성**은 수요를 따라 자원을 늘리고 줄인다",
      narration: "수요에 맞춰 자원을 늘리고 줄이는 능력을 탄력성이라고 한다.",
      mentions: ["탄력성"],
    },
    {
      label: "책임선",
      title: "관리 범위와 보호 책임에도 이름이 있다",
      subtitle: "무엇을 누가 보호하나",
      diagram: { nodes: [REQ("누가 맡나"), M_REG, M_AZ, M_EL, M_SVC, M_SHARE], edges: [{ from: "req", to: "reg" }, { from: "reg", to: "az" }, { from: "req", to: "el" }, { from: "svc", to: "share" }], highlight: ["svc", "share"] },
      takeaway: "**IaaS·PaaS**와 SaaS는 범위, **공유 책임**은 원칙이다",
      narration: "관리 범위는 IaaS·PaaS와 SaaS로 나누고, 누가 무엇을 보호하는지 갈라 둔 원칙은 공유 책임 모델이라고 부른다.",
      mentions: ["IaaS·PaaS", "공유 책임", "SaaS"],
    },
  ],
};

/* 7절 mechanism */
const P_STACK = N("stack", "층 적기", "데이터~물리", C[0], R[1]);
const P_DOC = N("doc", "공식 문서", "공급자 몫", C[1], R[1], "muted");
const P_OWNER = N("owner", "담당자", "점검 주기", C[1], R[2], "accent");
const P_FAIL = N("fail", "장애 가정", "장소·지역", C[0], R[2]);
const P_CAP = N("cap", "수와 상한", "확장·비용", C[0], R[3]);

export const CF_MECHANISM: ShortExplainerSpec = {
  id: "cf-table",
  tag: "7절 책임표",
  question: "모자란 용량은 어떻게 채울까?",
  scenes: [
    {
      label: "층",
      title: "데이터부터 물리 장비까지 층으로 적는다",
      subtitle: "빠뜨리지 않게 펼친다",
      diagram: { nodes: [REQ("새 서비스"), P_STACK], edges: [{ from: "req", to: "stack" }], pulses: [{ from: "req", to: "stack", kind: "payload" }], highlight: ["stack"] },
      takeaway: "**층 적기**가 먼저다",
      narration: "데이터, 계정, 애플리케이션, 운영체제, 가상화, 물리 장비를 층 적기로 펼친다.",
      mentions: ["층 적기"],
    },
    {
      label: "담당",
      title: "공급자 몫은 문서로, 나머지는 사람에게",
      subtitle: "추정하지 않는다",
      diagram: { nodes: [REQ("새 서비스"), P_STACK, P_DOC, P_OWNER], edges: [{ from: "req", to: "stack" }, { from: "stack", to: "doc" }, { from: "doc", to: "owner" }], pulses: [{ from: "stack", to: "doc", kind: "request" }], highlight: ["doc", "owner"] },
      takeaway: "**공식 문서**에 없는 몫에는 **담당자**를 붙인다",
      narration: "공급자가 관리하는 층은 공식 문서에서 확인하고, 고객에게 남은 층마다 담당자와 점검 주기를 붙인다.",
      mentions: ["공식 문서", "담당자", "점검 주기"],
    },
    {
      label: "장애",
      title: "장소 장애와 지역 장애를 따로 가정한다",
      subtitle: "복제와 복구 경로 확인",
      diagram: { nodes: [REQ("복구되나"), P_STACK, P_DOC, P_OWNER, P_FAIL], edges: [{ from: "req", to: "stack" }, { from: "stack", to: "doc" }, { from: "doc", to: "owner" }, { from: "owner", to: "fail" }], highlight: ["fail"] },
      takeaway: "**장애 가정**마다 복구 경로를 확인한다",
      narration: "장애 가정은 장소 하나와 지역 하나를 따로 세우고 각각 복제와 복구 경로를 확인한다.",
      mentions: ["장애 가정"],
    },
    {
      label: "상한",
      title: "평소와 피크를 넣어 상한까지 본다",
      subtitle: "확장과 비용을 동시에",
      diagram: { nodes: [REQ("80→260건"), P_STACK, P_DOC, P_OWNER, P_FAIL, P_CAP], edges: [{ from: "req", to: "stack" }, { from: "stack", to: "doc" }, { from: "doc", to: "owner" }, { from: "owner", to: "fail" }, { from: "fail", to: "cap" }], pulses: [{ from: "fail", to: "cap", kind: "request" }], highlight: ["cap"] },
      takeaway: "**수와 상한**이 함께 맞아야 한다",
      narration: "평소 초당 80건과 피크 260건에 필요한 수와 상한을 넣어 자동 확장과 비용이 동시에 맞는지 본다.",
      mentions: ["수와 상한"],
    },
  ],
};

/* 8절 source */
const S_SELF = N("self", "클라우드 자체", "시설·망·장비", C[1], R[0], "store");
const S_IN = N("in", "클라우드 안", "고객의 결정", C[1], R[1], "accent");
const S_VM = N("vm", "가상 서버", "OS 패치 고객", C[0], R[1]);
const S_OBJ = N("obj", "객체 저장소", "OS를 안 본다", C[0], R[2]);
const S_KEEP = N("keep", "남는 결정", "공개·암호·권한", C[1], R[2], "accent");

export const CF_SOURCE: ShortExplainerSpec = {
  id: "cf-aws",
  tag: "8절 AWS의 선",
  question: "AWS는 어디서 긋나?",
  scenes: [
    {
      label: "두 쪽",
      title: "클라우드 자체와 클라우드 안을 나눈다",
      subtitle: "Security OF the Cloud",
      diagram: { nodes: [REQ("AWS 위의 요청"), S_SELF, S_IN], edges: [{ from: "req", to: "self" }, { from: "self", to: "in", label: "선", dashed: true, dir: "none" }], highlight: ["self", "in"] },
      takeaway: "**클라우드 자체**는 AWS, **클라우드 안**은 고객 몫이다",
      narration: "데이터센터·물리 망·하드웨어와 기반 소프트웨어는 클라우드 자체이고, 클라우드 안의 것은 서비스에 따라 고객이 맡는다.",
      mentions: ["클라우드 자체", "클라우드 안", "AWS"],
    },
    {
      label: "서비스",
      title: "서비스에 따라 운영체제 몫이 다르다",
      subtitle: "가상 서버와 객체 저장소",
      diagram: { nodes: [REQ("AWS 위의 요청"), S_SELF, S_IN, S_VM, S_OBJ], edges: [{ from: "req", to: "self" }, { from: "self", to: "in", label: "선", dashed: true, dir: "none" }, { from: "req", to: "vm" }, { from: "vm", to: "obj", dir: "none" }], highlight: ["vm", "obj"] },
      takeaway: "**가상 서버**는 패치까지, **객체 저장소**는 OS를 보지 않는다",
      narration: "가상 서버에서는 고객이 운영체제 패치를 맡지만 객체 저장소에서는 운영체제를 볼 일이 없다.",
      mentions: ["가상 서버", "객체 저장소"],
    },
    {
      label: "남는 것",
      title: "공개 범위·암호화·권한은 고객이 정한다",
      subtitle: "어느 서비스든 남는다",
      diagram: { nodes: [REQ("AWS 위의 요청"), S_SELF, S_IN, S_VM, S_OBJ, S_KEEP], edges: [{ from: "req", to: "self" }, { from: "self", to: "in", label: "선", dashed: true, dir: "none" }, { from: "req", to: "vm" }, { from: "vm", to: "obj", dir: "none" }, { from: "in", to: "keep" }], pulses: [{ from: "in", to: "keep", kind: "payload" }], highlight: ["keep"] },
      takeaway: "**남는 결정**은 자료의 공개, 암호화, 계정 권한이다",
      narration: "저장한 자료를 어디까지 공개할지, 암호화를 어떻게 할지, 계정에 무슨 권한을 줄지가 남는 결정이다.",
      mentions: ["남는 결정"],
    },
  ],
};

/* 9절 comparison */
const Z_IAAS = N("iaas", "IaaS", "OS는 고객", C[0], R[1]);
const Z_PAAS = N("paas", "PaaS", "OS는 Microsoft", C[1], R[1]);
const Z_KEEP = N("keep", "데이터·계정", "고객에게 남음", C[1], R[2], "accent");
const Z_MAP = N("map", "층으로 비교", "이름보다 층", C[0], R[2]);

export const CF_COMPARE: ShortExplainerSpec = {
  id: "cf-azure",
  tag: "9절 Azure",
  question: "책임선은 어디로 가나?",
  scenes: [
    {
      label: "IaaS",
      title: "IaaS에서는 고객이 OS와 앱을 관리한다",
      subtitle: "Microsoft 책임표",
      diagram: { nodes: [REQ("Azure 요청"), Z_IAAS], edges: [{ from: "req", to: "iaas" }], pulses: [{ from: "req", to: "iaas", kind: "request" }], highlight: ["iaas"] },
      takeaway: "**IaaS**의 운영체제는 고객 몫이다",
      narration: "IaaS라면 운영체제와 애플리케이션을 고객이 관리한다.",
      mentions: ["IaaS"],
    },
    {
      label: "PaaS",
      title: "PaaS가 되면 OS는 Microsoft가 맡는다",
      subtitle: "선이 옮겨 간다",
      diagram: { nodes: [REQ("Azure 요청"), Z_IAAS, Z_PAAS], edges: [{ from: "req", to: "iaas" }, { from: "iaas", to: "paas" }], highlight: ["paas"] },
      takeaway: "**PaaS**에서는 운영체제가 Microsoft로 넘어간다",
      narration: "PaaS가 되면 운영체제를 Microsoft가 맡는다.",
      mentions: ["PaaS", "Microsoft"],
    },
    {
      label: "남는 것",
      title: "데이터와 계정은 유형과 상관없이 남는다",
      subtitle: "접근 관리도 고객",
      diagram: { nodes: [REQ("Azure 요청"), Z_IAAS, Z_PAAS, Z_KEEP], edges: [{ from: "req", to: "iaas" }, { from: "iaas", to: "paas" }, { from: "paas", to: "keep", dir: "none" }], highlight: ["keep"] },
      takeaway: "**데이터·계정**은 어느 유형에서도 고객 몫이다",
      narration: "데이터·계정과 접근 관리는 서비스 유형이 무엇이든 고객에게 남는다.",
      mentions: ["데이터·계정"],
    },
    {
      label: "비교",
      title: "서비스 이름보다 넘긴 층을 견준다",
      subtitle: "처음 보는 서비스도 분류",
      diagram: { nodes: [REQ("Azure 요청"), Z_IAAS, Z_PAAS, Z_KEEP, Z_MAP], edges: [{ from: "req", to: "iaas" }, { from: "iaas", to: "paas" }, { from: "paas", to: "keep", dir: "none" }, { from: "keep", to: "map" }], pulses: [{ from: "keep", to: "map", kind: "payload" }], highlight: ["map"] },
      takeaway: "**층으로 비교**하면 낯선 서비스도 분류된다",
      narration: "AWS와 Azure를 비교할 때는 어느 층을 넘겼고 무엇이 남는지를 층으로 비교한다.",
      mentions: ["층으로 비교"],
    },
  ],
};

/* 10절 limits */
const L_ONE = N("one", "한 대", "고장에 멈춤", C[0], R[1], "warn");
const L_DISK = N("disk", "로컬 디스크", "상태가 갇힘", C[1], R[1], "warn");
const L_DB = N("db", "DB 한계", "요청을 못 받음", C[1], R[2], "warn");
const L_TEST = N("test", "설계와 시험", "고가용성", C[0], R[2], "store");
const L_BILL = N("bill", "요금 누적", "늘 싸진 않다", C[0], R[3], "warn");

export const CF_LIMITS: ShortExplainerSpec = {
  id: "cf-limits",
  tag: "10절 한계",
  question: "저절로 버티나?",
  scenes: [
    {
      label: "한 대",
      title: "한 곳에 한 대면 한 번의 고장으로 멈춘다",
      subtitle: "클라우드에서도 같다",
      diagram: { nodes: [REQ("실패", "warn"), L_ONE], edges: [{ from: "req", to: "one" }], pulses: [{ from: "req", to: "one", kind: "request" }], highlight: ["one"] },
      takeaway: "**한 대**뿐이면 클라우드에서도 멈춘다",
      narration: "자원을 한 곳에 한 대만 만들면 고장 한 번에 멈춘다.",
      mentions: ["한 대"],
    },
    {
      label: "확장",
      title: "자동 확장을 켜도 막히는 곳이 있다",
      subtitle: "상태와 데이터베이스",
      diagram: { nodes: [REQ("실패", "warn"), L_ONE, L_DISK, L_DB], edges: [{ from: "req", to: "one" }, { from: "disk", to: "db", dir: "none" }], highlight: ["disk", "db"] },
      takeaway: "**로컬 디스크**와 **DB 한계**는 확장으로 안 풀린다",
      narration: "상태를 로컬 디스크에만 두었거나 DB 한계를 넘으면 자동 확장이 있어도 요청을 받지 못한다.",
      mentions: ["로컬 디스크", "DB 한계"],
    },
    {
      label: "시험",
      title: "고가용성은 설계와 시험이 있어야 얻는다",
      subtitle: "켜기만 해서는 안 된다",
      diagram: { nodes: [REQ("버티는가"), L_ONE, L_DISK, L_DB, L_TEST], edges: [{ from: "req", to: "one" }, { from: "disk", to: "db", dir: "none" }, { from: "one", to: "test" }], pulses: [{ from: "one", to: "test", kind: "request" }], highlight: ["test"] },
      takeaway: "**설계와 시험**이 있어야 고가용성이 된다",
      narration: "고가용성은 설계와 시험으로 확인해야 얻는다.",
      mentions: ["설계와 시험", "고가용성"],
    },
    {
      label: "비용",
      title: "사용량 과금이 늘 싼 것은 아니다",
      subtitle: "용량·책임·복구·비용",
      diagram: { nodes: [REQ("버티는가"), L_ONE, L_DISK, L_DB, L_TEST, L_BILL], edges: [{ from: "req", to: "one" }, { from: "disk", to: "db", dir: "none" }, { from: "one", to: "test" }, { from: "test", to: "bill", dir: "none" }], highlight: ["bill"] },
      takeaway: "**요금 누적**까지 요구 조건으로 본다",
      narration: "계속 켜 둔 큰 자원, 지역 사이 전송, 로그 보관, 관리형 서비스에서 요금 누적이 생길 수 있다.",
      mentions: ["요금 누적"],
    },
  ],
};
