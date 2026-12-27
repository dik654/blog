// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need,
// 장면 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/azure-az104-fast-study. 장 흐름의 "AZ-104 운영" 칸(C1·R1)을 확대한 그림이다.
 * 주인공은 장 흐름과 같은 변경 하나(C0·R0)이고, 오른쪽 칸의 VM → 저장소 → DNS 길이 같은 자리에 남은 채 절마다 바뀐다.
 * 숫자(web 8·data 4, 30분, 영역 비중, 10.20.1.7, 1~4주)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_cert-azure_contract.md
 */
const ZOOM = { path: ["자격 확인", "Azure 범위", "AZ-104 운영"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "변경 하나", role, C[0], R[0], tone);
const APP = (label: string, role: string, tone: Tone = "base") => N("app", label, role, C[1], R[0], tone);
const STORE = (label: string, role: string, tone: Tone = "store") => N("store", label, role, C[1], R[1], tone);
const DNS = (label: string, role: string, tone: Tone = "base") => N("dns", label, role, C[1], R[2], tone);
const REC = (label: string, role: string, tone: Tone = "base") => N("rec", label, role, C[1], R[3], tone);
const SCOPE = (label: string, role: string, tone: Tone = "base") => N("scope", label, role, C[0], R[1], tone);
const STATE = (label: string, role: string, tone: Tone = "base") => N("state", label, role, C[0], R[2], tone);
const SIDE = (label: string, role: string, tone: Tone = "muted") => N("side", label, role, C[0], R[3], tone);

const PATH: readonly ShortEdge[] = [
  { from: "app", to: "store" },
  { from: "dns", to: "store" },
];
const ask = (from: string, to: string, delay = 0) => ({ from, to, kind: "request" as const, delay });
const send = (from: string, to: string, delay = 0) => ({ from, to, kind: "payload" as const, delay });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-az104-ops",
  tag: "Azure 범위 · AZ-104",
  question: "어디서 처음 막혔을까?",
  scenes: [
    {
      label: "사고",
      title: "VM은 도는데 저장소 요청은 timeout이다",
      subtitle: "1절 · 초록 상태의 함정",
      diagram: {
        nodes: [REQ("접속 실패", "warn"), APP("VM 앱", "running"), STORE("저장소", "공개 주소", "warn")],
        edges: [{ from: "app", to: "store", label: "timeout" }],
        pulses: [send("app", "store")],
        zoom: ZOOM,
        highlight: ["store"],
      },
      takeaway: "**VM 앱**이 running이어도 **저장소**에 닿지 못할 수 있다",
      narration: "VM 앱은 running인데 저장소 요청은 timeout이 난다. 앱이 공개 주소를 해석했기 때문이며, 이 접속 실패를 좁혀 가는 것이 이 글의 일이다.",
      mentions: ["VM 앱", "running", "저장소", "timeout", "공개 주소", "접속 실패"],
    },
    {
      label: "네 가지",
      title: "범위·배치·연결·상태를 함께 본다",
      subtitle: "2절 · 선언과 실행",
      diagram: {
        nodes: [REQ("접속 실패"), APP("VM 앱", "실행 자원"), STORE("저장소", "배치한 자원"), SCOPE("범위·배치", "신원·정책", "accent"), STATE("실제 상태", "규칙·로그", "accent")],
        edges: [{ from: "app", to: "store", label: "연결" }, { from: "scope", to: "store" }],
        pulses: [send("app", "store")],
        zoom: ZOOM,
        highlight: ["scope", "state"],
      },
      takeaway: "원하는 설정이 아니라 **실제 상태**까지 봐야 한다",
      narration: "관리자는 범위·배치에 신원·정책을 붙이고 자원을 놓아 연결한다. 문제가 생기면 실제 상태의 규칙·로그를 보는데, 선언과 다른 경우가 잦다.",
      mentions: ["범위·배치", "신원·정책", "연결", "실제 상태", "규칙·로그"],
    },
    {
      label: "규모",
      title: "자원 12개를 나누고 30분 안에 되살린다",
      subtitle: "3절 · 가정 사례",
      diagram: {
        nodes: [REQ("접속 실패"), APP("VM 앱", "두 영역"), STORE("저장소", "data 쪽"), SCOPE("권한 범위", "web 8·data 4", "accent"), STATE("실제 상태", "규칙·로그"), REC("VM 복원", "30분 목표", "accent")],
        edges: [{ from: "app", to: "store" }, { from: "scope", to: "store" }],
        pulses: [ask("scope", "store")],
        zoom: ZOOM,
        highlight: ["scope", "rec"],
      },
      takeaway: "**권한 범위**는 web 8개 변경, data 4개 읽기다",
      narration: "가정 사례의 권한 범위는 web 8·data 4, 모두 12개다. 개발자는 web만 바꾸고 data는 읽으며, VM 복원은 30분 목표로 연습한다.",
      mentions: ["권한 범위", "web 8·data 4", "VM 복원", "30분 목표"],
    },
    {
      label: "순서",
      title: "접속이 안 되면 DNS부터 짚는다",
      subtitle: "4절 · 첫 실패 찾기",
      diagram: {
        nodes: [REQ("접속 실패"), APP("VM 앱", "이름 조회"), STORE("저장소", "공개 IP", "warn"), SCOPE("권한 범위", "web 8·data 4"), STATE("NSG·경로", "다음 관문"), REC("VM 복원", "30분 목표"), DNS("DNS", "첫 관문", "accent")],
        edges: [...PATH],
        pulses: [ask("dns", "store")],
        zoom: ZOOM,
        highlight: ["dns"],
      },
      takeaway: "**DNS**가 첫 관문이고 NSG·경로는 그다음이다",
      narration: "진단은 DNS에서 시작해 유효 경로, 유효 NSG, 대상 상태, 앱 설정과 로그로 간다. 저장소 이름이 공개 IP로 풀리면 NSG·경로를 손대기 전에 여기서 멈춘다.",
      mentions: ["DNS", "첫 관문", "NSG·경로", "저장소", "공개 IP"],
    },
    {
      label: "도구",
      title: "같은 자원을 선언하고 조회한다",
      subtitle: "5절 · 포털·CLI·Bicep",
      diagram: {
        nodes: [REQ("접속 실패"), APP("VM 앱", "이름 조회"), STORE("저장소", "배치한 자원"), SCOPE("권한 범위", "web 8·data 4"), STATE("실제 속성", "유효 경로", "accent"), REC("VM 복원", "30분 목표"), DNS("DNS", "첫 관문"), SIDE("Bicep·CLI", "선언·조회", "accent")],
        edges: [...PATH, { from: "side", to: "state" }],
        pulses: [ask("side", "state")],
        zoom: ZOOM,
        highlight: ["side"],
      },
      takeaway: "**Bicep·CLI**로 선언하고 **실제 속성**을 확인한다",
      narration: "포털은 살피고, Bicep·CLI는 선언·조회를 맡는다. Bicep으로 원하는 상태를 적어 배포하고 CLI로 실제 속성과 유효 경로를 확인한다.",
      mentions: ["Bicep·CLI", "선언·조회", "실제 속성", "유효 경로"],
    },
    {
      label: "영역",
      title: "같은 자리에 공식 영역 다섯 이름을 붙인다",
      subtitle: "6절 · 비중",
      diagram: {
        nodes: [REQ("학습 순서"), APP("컴퓨팅", "20~25%", "accent"), STORE("저장소", "15~20%"), SCOPE("신원·거버넌스", "20~25%", "accent"), DNS("가상 네트워크", "15~20%"), REC("관측·유지", "10~15%")],
        edges: [...PATH, { from: "scope", to: "store" }],
        pulses: [send("app", "store")],
        zoom: ZOOM,
        highlight: ["app", "scope"],
      },
      takeaway: "**신원·거버넌스**와 **컴퓨팅**의 비중이 가장 크다",
      narration: "신원·거버넌스와 컴퓨팅은 각각 20~25%, 저장소와 가상 네트워크는 15~20%, 관측·유지는 10~15%다. 네트워크와 저장소를 빼면 환경이 이어지지 않는다.",
      mentions: ["신원·거버넌스", "컴퓨팅", "20~25%", "저장소", "가상 네트워크", "15~20%", "관측·유지", "10~15%"],
    },
    {
      label: "진단",
      title: "신원에서 로그까지 좁혀 최소만 고친다",
      subtitle: "7절 · 한 장애",
      diagram: {
        nodes: [REQ("같은 요청"), APP("관리 ID", "앱의 신원", "accent"), STORE("사설 끝점", "방화벽"), SCOPE("Storage 역할", "할당 범위"), STATE("NSG·경로", "유효 상태"), DNS("DNS", "10.20.1.7"), REC("최소 수정", "재검증", "accent")],
        edges: [...PATH, { from: "scope", to: "store" }, { from: "state", to: "dns" }, { from: "dns", to: "rec" }],
        pulses: [send("app", "store"), ask("state", "dns", 0.5)],
        zoom: ZOOM,
        highlight: ["app", "rec"],
      },
      takeaway: "**최소 수정** 뒤 **같은 요청**으로 다시 검증한다",
      narration: "관리 ID와 Storage 역할의 할당 범위, 사설 끝점의 방화벽과 DNS, NSG·경로와 로그를 차례로 본다. 첫 관문의 최소 수정만 하고 같은 요청으로 재검증한다.",
      mentions: ["관리 ID", "Storage 역할", "할당 범위", "사설 끝점", "방화벽", "DNS", "NSG·경로", "최소 수정", "같은 요청", "재검증"],
    },
    {
      label: "가이드",
      title: "공식 과제는 해석과 문제 해결까지 묻는다",
      subtitle: "8절 · 원문 과제",
      diagram: {
        nodes: [REQ("같은 요청"), APP("관리 ID", "앱의 신원"), STORE("사설 끝점", "방화벽"), SCOPE("Storage 역할", "해석 과제"), STATE("NSG·경로", "연결 해결"), DNS("DNS", "10.20.1.7"), REC("최소 수정", "Bicep 배포"), SIDE("공식 가이드", "과제 목록", "accent")],
        edges: [...PATH, { from: "scope", to: "store" }, { from: "state", to: "dns" }, { from: "side", to: "rec" }],
        pulses: [ask("side", "rec")],
        zoom: ZOOM,
        highlight: ["side"],
      },
      takeaway: "**공식 가이드**는 생성 버튼보다 해석·해결을 묻는다",
      narration: "공식 가이드의 과제 목록에는 역할 할당을 읽는 해석 과제, ARM·Bicep 배포, 연결 해결, 지표·로그 해석, 백업과 장애 조치가 들어 있다.",
      mentions: ["공식 가이드", "과제 목록", "해석 과제", "연결 해결", "Bicep 배포"],
    },
    {
      label: "설정 쌍",
      title: "헷갈리는 쌍은 만들어지는 결과로 가른다",
      subtitle: "9절 · 비교",
      diagram: {
        nodes: [REQ("오답 비교"), APP("Set·Zone", "VM 분산"), STORE("SAS·액세스 키", "저장 접근"), SCOPE("Service 끝점", "공개 끝점", "accent"), DNS("Private 끝점", "VNet 사설 IP", "accent"), STATE("Backup", "복원 사본"), REC("Site Recovery", "장애 조치")],
        edges: [{ from: "app", to: "store", dir: "none" }, { from: "store", to: "dns", dir: "none" }],
        zoom: ZOOM,
        highlight: ["scope", "dns"],
      },
      takeaway: "**Private 끝점**만 VNet 안에 사설 IP를 만든다",
      narration: "Service 끝점은 공개 끝점을 쓰고 Private 끝점은 VNet 사설 IP를 만든다. SAS·액세스 키, Set·Zone, Backup과 Site Recovery도 범위와 결과로 비교한다.",
      mentions: ["Service 끝점", "공개 끝점", "Private 끝점", "VNet 사설 IP", "SAS·액세스 키", "Set·Zone", "Backup", "Site Recovery"],
    },
    {
      label: "4주",
      title: "4주 동안 만들고 끊고 복구한다",
      subtitle: "10절 · 압축 실습",
      diagram: {
        nodes: [REQ("매주 끊기"), APP("1주", "신원·저장소"), STORE("2주", "VM·Bicep"), DNS("3주", "VNet·DNS"), REC("4주", "관측·복구", "accent"), SIDE("갱신 평가", "매년 만료", "warn")],
        edges: [{ from: "app", to: "store" }, { from: "store", to: "dns" }, { from: "dns", to: "rec" }],
        pulses: [ask("app", "store"), ask("store", "dns", 0.5), ask("dns", "rec", 1)],
        zoom: ZOOM,
        highlight: ["rec", "side"],
      },
      takeaway: "자격은 **매년 만료**되니 **갱신 평가**까지 일정에 넣는다",
      narration: "1주는 신원·저장소, 2주는 VM·Bicep, 3주는 VNet·DNS, 4주는 관측·복구를 다루며 매주 끊기를 한다. 자격은 매년 만료라 무료 갱신 평가를 거친다.",
      mentions: ["신원·저장소", "VM·Bicep", "VNet·DNS", "관측·복구", "매주 끊기", "매년 만료", "갱신 평가"],
    },
  ],
};
