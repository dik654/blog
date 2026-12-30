import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 절 머리 그림. 각 spec은 같은 절 문단 앞에서 그 절의 흐름을 먼저 보인다.
 * 숫자와 조건은 모두 그 절(과 글의 다른 절)에 있는 값이다. #case·#need는 기존 Viz가 절 머리를 맡는다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const go = (from: string, to: string, extra: Partial<ShortEdge> = {}): ShortEdge => ({ from, to, ...extra });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

/* #overview */
const ovReq = N("req", "요청 하나", "0.2초면 끝", 0, 0, "accent");
const ovCheap = N("cheap", "사용량 기반", "싸 보임", 0, 1);

export const CSEL_SYMPTOM_SHORT: ShortExplainerSpec = {
  id: "csel-symptom",
  tag: "1절 증상",
  question: "싼 방식이 왜 무너졌나?",
  scenes: [
    {
      label: "평소",
      title: "평소에는 사용량 기반 실행이 가장 싸 보였다",
      subtitle: "초당 1건(가정)",
      diagram: { nodes: [ovReq, N("avg", "평균", "초당 1건", 1, 0), ovCheap], edges: [go("req", "avg"), go("req", "cheap")], highlight: ["avg", "cheap"] },
      takeaway: "**평균**만 보면 **요청 하나**는 가벼운 일이다",
      narration: "(가정) 하루 평균 초당 1건이고 요청 하나는 0.2초면 끝난다. 평균만 보면 사용량 기반 실행이 싸다.",
      mentions: ["평균", "요청 하나", "사용량 기반"],
    },
    {
      label: "피크",
      title: "점심 1분 동안 응답 목표를 놓쳤다",
      subtitle: "초당 100건(가정)",
      diagram: {
        nodes: [ovReq, N("avg", "점심 1분", "초당 100건", 1, 0, "warn"), ovCheap, N("late", "새 실행 단위", "늦게 뜬다", 0, 2, "warn"), N("conn", "연결 수", "먼저 찬다", 1, 2, "warn")],
        edges: [go("req", "avg"), go("req", "cheap"), go("late", "conn", { dir: "none", dashed: true })],
        pulses: [ask("req", "avg")],
        highlight: ["avg", "late"],
      },
      takeaway: "**새 실행 단위**와 **연결 수**가 피크에서 먼저 막혔다",
      narration: "점심 1분 동안 초당 100건이 몰리자 새 실행 단위가 늦게 뜨고 연결 수가 먼저 차서 응답 목표를 놓쳤다.",
      mentions: ["점심 1분", "새 실행 단위", "연결 수"],
    },
    {
      label: "질문",
      title: "실행할 수 있다는 것은 선택 기준이 아니다",
      subtitle: "먼저 정할 것",
      diagram: {
        nodes: [N("req", "같은 코드", "어디서나 실행", 0, 0), N("cheap", "수명·상태", "얼마나, 어디에", 0, 1, "accent"), N("avg", "필요한 제어", "어디까지", 1, 1), N("late", "맡을 사람", "패치·확장·복구", 1, 2, "accent")],
        edges: [go("req", "cheap"), go("cheap", "avg"), go("avg", "late")],
        highlight: ["cheap", "late"],
      },
      takeaway: "**같은 코드**보다 **수명·상태**와 **맡을 사람**을 먼저 정한다",
      narration: "같은 코드는 가상 서버, 컨테이너, 관리형 웹 플랫폼, 함수에서 모두 돈다. 수명·상태, 필요한 제어, 맡을 사람부터 정해야 한다.",
      mentions: ["같은 코드", "수명·상태", "필요한 제어", "맡을 사람"],
    },
  ],
};

/* #black-box */
const bbShort = N("a", "짧은 요청", "필요할 때만", 0, 0);
const bbLong = N("b", "긴 작업", "몇 시간", 0, 1);
const bbAlways = N("c", "상시 프로세스", "항상 연결", 0, 2);
const bbNow = N("d", "즉시 실행", "쓸 때만", 1, 0);

export const CSEL_SHAPES_SHORT: ShortExplainerSpec = {
  id: "csel-shapes",
  tag: "2절 작업 모양",
  question: "어떤 모양의 일인가?",
  scenes: [
    {
      label: "세 모양",
      title: "일의 모양은 셋으로 갈린다",
      subtitle: "수명이 다르다",
      diagram: { nodes: [bbShort, bbLong, bbAlways, bbNow], edges: [go("a", "d")], highlight: ["a", "b", "c"] },
      takeaway: "**짧은 요청**, **긴 작업**, **상시 프로세스**는 따로 본다",
      narration: "짧고 독립된 요청, 몇 시간 걸리는 영상 변환, 항상 연결을 유지하는 서버는 서로 다른 일이다.",
      mentions: ["짧은 요청", "긴 작업", "상시 프로세스"],
    },
    {
      label: "요구",
      title: "모양마다 챙길 것이 다르다",
      subtitle: "하나씩 붙이기",
      diagram: {
        nodes: [bbShort, bbLong, bbAlways, bbNow, N("e", "중간 상태", "재시도", 1, 1, "accent"), N("f", "예측 용량", "긴 수명", 1, 2, "accent")],
        edges: [go("a", "d"), go("b", "e"), go("c", "f")],
        highlight: ["e", "f"],
      },
      takeaway: "긴 작업은 **중간 상태**, 상시 서버는 **예측 용량**이 중요하다",
      narration: "짧은 요청은 쓸 때만 실행하기 쉽고, 긴 작업은 중간 상태와 재시도가, 상시 서버는 예측 용량과 긴 수명이 필요하다.",
      mentions: ["중간 상태", "재시도", "예측 용량"],
    },
    {
      label: "컨테이너",
      title: "컨테이너는 포장 형식이다",
      subtitle: "운영 방식과 별개",
      diagram: {
        nodes: [N("a", "컨테이너", "포장 형식", 0, 0, "accent"), N("b", "관리형 서비스", "하나만 올림", 0, 1), N("c", "오케스트레이터", "수백 개 운영", 1, 1)],
        edges: [go("a", "b"), go("a", "c")],
        highlight: ["a"],
      },
      takeaway: "**컨테이너**라고 운영 방식까지 정해지는 것은 아니다",
      narration: "컨테이너 하나를 관리형 서비스에 올릴 수도 있고, 수백 개를 오케스트레이터로 운영할 수도 있다.",
      mentions: ["컨테이너", "관리형 서비스", "오케스트레이터"],
    },
  ],
};

/* #picture */
const pcVm = N("vm", "가상 서버", "OS까지 바꿈", 0, 0);
const pcVmDuty = N("vmd", "직접 맡음", "패치·용량·교체", 1, 0, "warn");
const pcDeep = N("deep", "세밀한 변경", "에이전트·망", 0, 1);
const pcPaas = N("paas", "웹 플랫폼", "런타임 틀", 0, 2);
const pcFn = N("fn", "함수 실행", "이벤트마다", 1, 2);

export const CSEL_CONTROL_SHORT: ShortExplainerSpec = {
  id: "csel-control",
  tag: "4절 제어와 책임",
  question: "제어를 얻으면 뭘 맡나?",
  scenes: [
    {
      label: "가상 서버",
      title: "가상 서버는 넓게 바꾸는 만큼 직접 맡는다",
      subtitle: "제어가 가장 넓다",
      diagram: { nodes: [pcVm, pcVmDuty, pcDeep], edges: [go("vm", "vmd"), go("vm", "deep")], highlight: ["vm", "vmd"] },
      takeaway: "**가상 서버**의 제어권에는 **직접 맡음**이 따라온다",
      narration: "가상 서버는 운영체제, 에이전트, 특수 네트워크, 긴 프로세스를 바꿀 수 있다. 대신 이미지 패치, 용량, 장애 교체를 직접 맡는다.",
      mentions: ["가상 서버", "직접 맡음", "패치"],
    },
    {
      label: "플랫폼",
      title: "웹 플랫폼과 함수는 덜 바꾸고 덜 맡는다",
      subtitle: "틀을 따른다",
      diagram: { nodes: [pcVm, pcVmDuty, pcDeep, pcPaas, pcFn], edges: [go("vm", "vmd"), go("vm", "deep")], highlight: ["paas", "fn"] },
      takeaway: "**웹 플랫폼**은 편한 만큼 **런타임 틀**을 따른다",
      narration: "관리형 웹 플랫폼은 배포와 확장이 단순하지만 런타임 틀이 정해져 있다. 함수 실행은 이벤트마다 짧게 켜고 끌 수 있어 드문 작업에 맞다.",
      mentions: ["웹 플랫폼", "런타임 틀", "함수 실행"],
    },
    {
      label: "컨테이너",
      title: "이미지로 옮기기 쉽지만 맡을 곳은 따로 정한다",
      subtitle: "이미지 밖의 일",
      diagram: {
        nodes: [pcVm, pcVmDuty, pcDeep, pcPaas, pcFn, N("ct", "컨테이너", "같은 이미지", 0, 3, "accent"), N("who", "누가 맡나", "배치·망·관측", 1, 3, "accent")],
        edges: [go("vm", "vmd"), go("vm", "deep"), go("ct", "who")],
        highlight: ["ct", "who"],
      },
      takeaway: "**컨테이너**를 골라도 **누가 맡나**는 남는다",
      narration: "컨테이너는 코드와 의존성을 같은 이미지로 옮기기 쉽다. 스케줄링, 네트워크, 관측을 누가 맡나는 따로 정해야 한다.",
      mentions: ["컨테이너", "누가 맡나", "관측"],
    },
  ],
};

/* #names */
const nm = (id: string, label: string, role: string, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ ...N(id, label, role, 0, row, tone), w: 284 });

export const CSEL_NAMES_SHORT: ShortExplainerSpec = {
  id: "csel-names",
  tag: "6절 이름",
  question: "역할에 어떤 이름이 붙나?",
  scenes: [
    {
      label: "역할",
      title: "역할 네 가지에 이름이 붙는다",
      subtitle: "실행 단위의 이름",
      diagram: { nodes: [nm("vm", "가상 머신", "운영체제 단위", 0), nm("ct", "컨테이너", "이미지 단위", 1), nm("paas", "PaaS", "실행 틀을 맡김", 2), nm("fn", "서버리스 함수", "이벤트마다, 사용량 과금", 3)], highlight: ["vm", "fn"] },
      takeaway: "**가상 머신**에서 **서버리스 함수**까지가 한 축이다",
      narration: "운영체제 단위는 가상 머신, 앱과 의존성을 묶은 이미지는 컨테이너, 실행 틀을 맡기면 PaaS, 이벤트로 돌고 사용량으로 내는 대표 방식은 서버리스 함수다.",
      mentions: ["가상 머신", "컨테이너", "PaaS", "서버리스 함수"],
    },
    {
      label: "AWS",
      title: "AWS 이름을 같은 축에 놓는다",
      subtitle: "AWS 대응",
      diagram: { nodes: [nm("vm", "가상 머신", "EC2, Auto Scaling", 0, "accent"), nm("ct", "컨테이너", "ECS·EKS", 1, "accent"), nm("paas", "PaaS", "App Runner", 2, "accent"), nm("fn", "서버리스 함수", "Lambda", 3, "accent")] },
      takeaway: "**EC2**부터 **Lambda**까지 맡기는 층이 늘어난다",
      narration: "AWS에서는 EC2와 Auto Scaling, ECS·EKS, App Runner, Lambda가 이 축에 놓인다.",
      mentions: ["EC2", "ECS·EKS", "App Runner", "Lambda"],
    },
    {
      label: "Azure",
      title: "Azure 서비스도 같은 기준으로 고른다",
      subtitle: "Azure 대응",
      diagram: { nodes: [nm("vm", "가상 머신", "Virtual Machines, VM Scale Sets", 0, "accent"), nm("ct", "컨테이너", "Container Apps, AKS", 1, "accent"), nm("paas", "PaaS", "App Service", 2, "accent"), nm("fn", "서버리스 함수", "Functions", 3, "accent")] },
      takeaway: "이름보다 **맡기는 운영 층**을 먼저 기억한다",
      narration: "Azure에서는 Virtual Machines와 VM Scale Sets, Container Apps와 AKS, App Service, Functions가 대응한다.",
      mentions: ["VM Scale Sets", "Container Apps", "App Service", "Functions"],
      textOnly: ["맡기는 운영 층"],
    },
  ],
};

/* #mechanism */
const mcLife = N("s1", "① 실행 수명", "상시 프로세스?", 0, 0);
const mcCtl = N("s2", "② 직접 제어", "OS·장치·망", 0, 1);
const mcPeak = N("s3", "③ 피크·상태", "지연·비용", 0, 2);
const mcTeam = N("s4", "④ 팀 운영", "배포·관측·복구", 0, 3);

export const CSEL_FILTER_SHORT: ShortExplainerSpec = {
  id: "csel-filter",
  tag: "7절 선택 절차",
  question: "후보를 어떻게 지우나?",
  scenes: [
    {
      label: "제약",
      title: "수명과 제어 요구부터 확인한다",
      subtitle: "먼저 거르기",
      diagram: { nodes: [mcLife, mcCtl, N("keep", "관리형 후보", "요구 없으면", 1, 1, "accent")], edges: [go("s1", "s2"), go("s2", "keep")], pulses: [ask("s1", "s2")], highlight: ["s1", "s2"] },
      takeaway: "직접 바꿀 것이 없으면 **관리형 후보**를 남긴다",
      narration: "최대 실행 시간과 항상 켜 둘 프로세스를 먼저 보고, 운영체제·특수 장치·네트워크를 직접 바꿔야 하는지 확인한다. 그런 요구가 없으면 관리형 후보를 남긴다.",
      mentions: ["관리형 후보"],
    },
    {
      label: "비교",
      title: "남은 후보에 피크와 상태를 넣는다",
      subtitle: "숫자로 비교",
      diagram: {
        nodes: [mcLife, mcCtl, mcPeak, N("keep", "관리형 후보", "요구 없으면", 1, 1), N("cmp", "후보 비교", "지연·상태·비용", 1, 2, "accent")],
        edges: [go("s1", "s2"), go("s2", "keep"), go("s2", "s3"), go("s3", "cmp")],
        pulses: [ask("s3", "cmp")],
        highlight: ["s3", "cmp"],
      },
      takeaway: "**피크·상태**를 넣어 **후보 비교**를 한다",
      narration: "피크 동시성, 시작 지연, 상태 위치, 예상 비용을 넣어 남은 후보를 견준다. 이 후보 비교의 기준이 피크·상태다.",
      mentions: ["후보 비교", "피크·상태"],
    },
    {
      label: "운영",
      title: "마지막은 팀이 운영할 수 있는가다",
      subtitle: "도구 확인",
      diagram: {
        nodes: [mcLife, mcCtl, mcPeak, mcTeam, N("keep", "관리형 후보", "요구 없으면", 1, 1), N("cmp", "후보 비교", "지연·상태·비용", 1, 2), N("out", "선택 결과", "탈락 이유까지", 1, 3, "accent")],
        edges: [go("s1", "s2"), go("s2", "keep"), go("s2", "s3"), go("s3", "cmp"), go("s3", "s4"), go("s4", "out")],
        pulses: [ask("s4", "out")],
        highlight: ["s4", "out"],
      },
      takeaway: "**선택 결과**에는 탈락 이유와 이전 조건을 남긴다",
      narration: "배포, 관측, 복구 도구를 팀이 실제로 다룰 수 있는지 확인한다. 선택 결과에는 고른 방식, 탈락 이유, 이전 조건을 함께 남긴다.",
      mentions: ["선택 결과", "탈락 이유", "관측"],
    },
  ],
};

/* #source */
const awNeed1 = N("n1", "OS 제어", "긴 프로세스", 0, 0);
const awNeed2 = N("n2", "이미지 있음", "클러스터 제어?", 0, 1);
const awNeed3 = N("n3", "짧은 이벤트", "들쭉날쭉", 0, 2);

export const CSEL_AWS_SHORT: ShortExplainerSpec = {
  id: "csel-aws",
  tag: "8절 AWS",
  question: "AWS에서는 무엇이 후보?",
  scenes: [
    {
      label: "EC2",
      title: "OS 제어와 긴 프로세스면 EC2",
      subtitle: "첫 조건",
      diagram: { nodes: [awNeed1, N("ec2", "EC2", "가상 머신", 1, 0, "accent"), awNeed2, awNeed3], edges: [go("n1", "ec2")], highlight: ["ec2"] },
      takeaway: "**OS 제어**가 필요하면 **EC2**가 후보다",
      narration: "운영체제 제어와 긴 프로세스가 필요하면 EC2가 후보다.",
      mentions: ["OS 제어", "EC2", "긴 프로세스"],
    },
    {
      label: "컨테이너",
      title: "컨테이너는 제어 필요에 따라 갈린다",
      subtitle: "둘째 조건",
      diagram: {
        nodes: [awNeed1, N("ec2", "EC2", "가상 머신", 1, 0), awNeed2, N("ecs", "ECS·EKS", "클러스터", 1, 1, "accent"), awNeed3, N("lam", "Lambda", "함수", 1, 2, "accent")],
        edges: [go("n1", "ec2"), go("n2", "ecs"), go("n3", "lam")],
        highlight: ["ecs", "lam"],
      },
      takeaway: "**ECS·EKS**와 **Lambda**는 요구가 다를 때 나온다",
      narration: "이미지가 있고 클러스터 제어가 필요하면 ECS나 EKS, 단순 웹 컨테이너면 더 관리된 서비스를 비교한다. 짧은 이벤트와 들쭉날쭉한 수요에는 Lambda가 후보다.",
      mentions: ["ECS·EKS", "Lambda", "짧은 이벤트"],
    },
    {
      label: "대가",
      title: "후보마다 따로 확인할 비용이 있다",
      subtitle: "고른 뒤",
      diagram: {
        nodes: [N("n1", "Lambda", "함수", 0, 0, "accent"), N("ec2", "확인할 것", "시간·동시성", 1, 0), N("n2", "시작 지연", "연결 재사용", 1, 1), N("n3", "EKS", "이식성·제어", 0, 2, "accent"), N("ecs", "운영 부담", "클러스터·애드온", 1, 2, "warn")],
        edges: [go("n1", "ec2"), go("ec2", "n2", { dir: "none" }), go("n3", "ecs")],
        highlight: ["ec2", "ecs"],
      },
      takeaway: "**EKS**의 제어에는 **운영 부담**이 붙는다",
      narration: "Lambda는 실행 시간, 동시성, 시작 지연, 연결 재사용을 본다. EKS는 이식성과 제어를 주지만 클러스터와 애드온 운영 부담이 생긴다.",
      mentions: ["Lambda", "EKS", "운영 부담", "시작 지연"],
    },
  ],
};

/* #comparison */
const azNeed1 = N("n1", "OS 제어", "직접 관리", 0, 0);
const azNeed2 = N("n2", "웹 런타임", "배포 슬롯", 0, 1);
const azNeed3 = N("n3", "이벤트 확장", "컨테이너 단위", 0, 2);
const azNeed4 = N("n4", "함수 단위", "이벤트 처리", 0, 3);

export const CSEL_AZURE_SHORT: ShortExplainerSpec = {
  id: "csel-azure",
  tag: "9절 Azure",
  question: "Azure에서는 어떤 서비스가 후보일까?",
  scenes: [
    {
      label: "VM·웹",
      title: "운영체제를 직접 관리하려면 VM, 웹 실행 환경이 필요하면 App Service",
      subtitle: "같은 축",
      diagram: { nodes: [azNeed1, azNeed2, azNeed3, azNeed4, N("vm", "Azure VM", "가상 머신", 1, 0, "accent"), N("app", "App Service", "관리형 웹", 1, 1, "accent")], edges: [go("n1", "vm"), go("n2", "app")], highlight: ["vm", "app"] },
      takeaway: "**Azure VM**과 **App Service**는 맡길 층이 다르다",
      narration: "운영체제 제어가 필요하면 Azure VM, 웹 런타임과 배포 슬롯이 중요하면 App Service가 후보다.",
      mentions: ["Azure VM", "App Service", "배포 슬롯"],
    },
    {
      label: "컨테이너",
      title: "이벤트 확장은 Container Apps, 함수는 Functions",
      subtitle: "남은 두 조건",
      diagram: {
        nodes: [azNeed1, azNeed2, azNeed3, azNeed4, N("vm", "Azure VM", "가상 머신", 1, 0), N("app", "App Service", "관리형 웹", 1, 1), N("ca", "Container Apps", "자동 확장", 1, 2, "accent"), N("fn", "Functions", "함수", 1, 3, "accent")],
        edges: [go("n1", "vm"), go("n2", "app"), go("n3", "ca"), go("n4", "fn")],
        highlight: ["ca", "fn"],
      },
      takeaway: "**Container Apps**와 **Functions**는 실행 단위가 다르다",
      narration: "컨테이너 단위 자동 확장과 이벤트 기반 실행에는 Container Apps, 함수 단위 이벤트 처리에는 Functions를 비교한다.",
      mentions: ["Container Apps", "Functions", "자동 확장"],
    },
    {
      label: "AKS",
      title: "AKS는 Kubernetes가 꼭 필요할 때만",
      subtitle: "요구보다 크지 않게",
      diagram: {
        nodes: [N("n1", "API 필요", "Kubernetes", 0, 0), N("vm", "AKS", "클러스터", 1, 0, "accent"), N("n2", "서비스 몇 개", "먼저 고르면", 0, 1, "warn"), N("app", "운영 복잡도", "요구보다 큼", 1, 1, "warn")],
        edges: [go("n1", "vm"), go("n2", "app")],
        highlight: ["vm", "app"],
      },
      takeaway: "**AKS**를 먼저 고르면 **운영 복잡도**가 커질 수 있다",
      narration: "AKS는 Kubernetes API와 생태계가 꼭 필요할 때 선택한다. 서비스 몇 개에 클러스터부터 고르면 운영 복잡도가 요구보다 커질 수 있다.",
      mentions: ["AKS", "운영 복잡도", "Kubernetes"],
    },
  ],
};

/* #limits */
const lmPrice = N("price", "실행 단가", "가격표", 0, 0);
const lmMiss = N("miss", "빠지는 비용", "전송·로그·인력", 1, 0, "warn");
const lmIdle = N("idle", "유휴 인스턴스", "최소 대기분", 1, 1, "warn");

export const CSEL_LIMITS_SHORT: ShortExplainerSpec = {
  id: "csel-limits",
  tag: "10절 남는 판단",
  question: "고르면 끝인가?",
  scenes: [
    {
      label: "가격표",
      title: "실행 단가만 보면 놓치는 비용이 있다",
      subtitle: "가격표 밖",
      diagram: { nodes: [lmPrice, lmMiss, lmIdle], edges: [go("price", "miss", { dashed: true, dir: "none" })], highlight: ["miss"] },
      takeaway: "**실행 단가**에는 **빠지는 비용**이 있다",
      narration: "실행 단가만 비교하면 데이터 전송, 로그, 유휴 최소 인스턴스, 운영 인건비를 놓친다.",
      mentions: ["실행 단가", "빠지는 비용", "로그"],
    },
    {
      label: "재현",
      title: "대표 요청과 피크를 재현해 함께 잰다",
      subtitle: "실제 측정",
      diagram: {
        nodes: [lmPrice, lmMiss, lmIdle, N("load", "부하 재현", "대표 요청·피크", 0, 2, "accent"), N("meas", "함께 잼", "지연·오류·비용", 1, 2, "accent")],
        edges: [go("price", "miss", { dashed: true, dir: "none" }), go("load", "meas")],
        pulses: [ask("load", "meas")],
        highlight: ["load", "meas"],
      },
      takeaway: "**부하 재현**에서 **함께 잼**까지가 선택의 확인이다",
      narration: "부하 재현으로 시작 지연, 오류율, 처리량, 전체 비용을 함께 잰다.",
      mentions: ["부하 재현", "함께 잼", "오류"],
    },
    {
      label: "이전",
      title: "이전 조건은 적어 두고 먼저 짓지는 않는다",
      subtitle: "나중을 위한 기록",
      diagram: {
        nodes: [N("price", "지금", "관리형이 빠름", 0, 0, "accent"), N("load", "이전 조건", "미리 적기", 0, 1), N("miss", "요구가 커짐", "다른 방식", 1, 1), N("meas", "복잡한 플랫폼", "미리 운영 않기", 1, 2, "warn")],
        edges: [go("price", "load"), go("load", "miss"), go("miss", "meas", { dashed: true, dir: "none" })],
        highlight: ["load", "meas"],
      },
      takeaway: "**이전 조건**을 적되 **복잡한 플랫폼**부터 운영하지 않는다",
      narration: "초기에는 관리형 서비스가 빠르고 요구가 커지면 다른 방식이 나을 수 있다. 이전 조건은 미리 적되 아직 생기지 않은 규모를 위해 복잡한 플랫폼부터 운영하지 않는다.",
      mentions: ["이전 조건", "복잡한 플랫폼", "관리형"],
    },
  ],
};
