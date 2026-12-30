import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 첫 그림 가운데 기존 Viz가 절 전체를 보이지 못하는 절(overview, black-box, case, need, names, source, comparison, limits)의 작은 흐름 그림이다.
 * 숫자는 해당 절 글에 있는 값만 쓴다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const SAA_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "saa-overview",
  tag: "1절 · 최소 운영",
  question: "왜 화려한 답이 틀렸나?",
  scenes: [
    {
      label: "보기",
      title: "두 지역에 여러 데이터 계층을 붙였다",
      subtitle: "(가정) 고른 보기",
      diagram: { nodes: [N("pick", "두 지역 분산", "장애에 강함", 0, 0, "accent"), N("layer", "데이터 계층", "여러 개", 0, 1)], edges: [{ from: "pick", to: "layer" }], highlight: ["pick"] },
      takeaway: "**두 지역 분산**은 장애에 강해 보였다",
      narration: "고른 보기는 두 지역 분산에 데이터 계층 여러 개를 붙인 구조다.",
      mentions: ["두 지역 분산", "데이터 계층", "여러 개"],
    },
    {
      label: "수식어",
      title: "문제가 요구한 범위는 더 좁았다",
      subtitle: "건물 장애와 최소 운영",
      diagram: {
        nodes: [N("pick", "두 지역 분산", "장애에 강함", 0, 0), N("layer", "데이터 계층", "여러 개", 0, 1), N("ask", "문제의 요구", "건물 장애만", 1, 0, "accent"), N("low", "최소 운영", "인력·비용", 1, 1, "accent")],
        edges: [{ from: "ask", to: "low" }],
        highlight: ["ask", "low"],
      },
      takeaway: "**건물 장애만** 견디며 **최소 운영**을 하라는 문제였다",
      narration: "문제의 요구는 건물 장애만 견디면서 인력·비용을 줄이는 최소 운영이었다.",
      mentions: ["문제의 요구", "건물 장애만", "인력·비용", "최소 운영"],
    },
    {
      label: "판정",
      title: "서비스를 더한 것이 감점이 됐다",
      subtitle: "가능한 구조와 맞는 구조",
      diagram: {
        nodes: [N("pick", "두 지역 분산", "오답", 0, 0, "warn"), N("layer", "데이터 계층", "여러 개", 0, 1), N("ask", "문제의 요구", "건물 장애만", 1, 0), N("low", "최소 운영", "인력·비용", 1, 1), N("fit", "맞는 구조", "조건 모두 충족", 1, 2, "accent")],
        edges: [{ from: "low", to: "fit" }],
        highlight: ["fit"],
      },
      takeaway: "조건을 모두 채운 **맞는 구조**를 고른다",
      narration: "가능한 것과 맞는 구조는 다르다. 조건을 못 채운 두 지역 분산은 오답이 된다.",
      mentions: ["맞는 구조", "두 지역 분산", "오답"],
    },
  ],
};

export const SAA_AXES_SHORT: ShortExplainerSpec = {
  id: "saa-axes",
  tag: "2절 · 요구 분해",
  question: "무엇부터 적어야 하나?",
  scenes: [
    {
      label: "질문",
      title: "접근·장애·부하·예산을 먼저 묻는다",
      subtitle: "요구 적기",
      diagram: { nodes: [N("ask", "네 질문", "접근·장애 등", 0, 0, "accent"), N("num", "손실·중단", "따로 표시", 0, 1)], highlight: ["ask"] },
      takeaway: "**네 질문**에 **손실·중단** 시간을 더해 적는다",
      narration: "누가 접근하고 어떤 장애를 견디는지 같은 네 질문을 적고, 손실·중단 시간은 따로 표시한다.",
      mentions: ["네 질문", "손실·중단"],
    },
    {
      label: "부품",
      title: "워크로드를 네 부품으로 나눈다",
      subtitle: "정적·API·주문·비동기",
      diagram: {
        nodes: [N("ask", "네 질문", "접근·장애 등", 0, 0), N("num", "손실·중단", "따로 표시", 0, 1), N("front", "정적·API", "상태 없음", 1, 0, "accent"), N("back", "주문·비동기", "데이터와 작업", 1, 1, "accent")],
        edges: [{ from: "ask", to: "front" }, { from: "ask", to: "back" }],
        highlight: ["front", "back"],
      },
      takeaway: "**정적·API**와 **주문·비동기**를 갈라 본다",
      narration: "정적 콘텐츠와 상태 없는 API는 정적·API로, 주문 데이터와 비동기 작업은 주문·비동기로 나눈다.",
      mentions: ["정적·API", "상태 없", "주문·비동기"],
    },
    {
      label: "연결",
      title: "부품마다 관리형 후보와 경계를 본다",
      subtitle: "권한과 장애 전파",
      diagram: {
        nodes: [N("ask", "네 질문", "접근·장애 등", 0, 0), N("num", "손실·중단", "따로 표시", 0, 1), N("front", "정적·API", "상태 없음", 1, 0), N("back", "주문·비동기", "데이터와 작업", 1, 1), N("edge", "연결 지점", "권한·장애", 0, 2, "accent"), N("man", "관리형 후보", "먼저 검토", 1, 2, "accent")],
        edges: [{ from: "back", to: "edge" }, { from: "back", to: "man" }],
        highlight: ["edge", "man"],
      },
      takeaway: "**연결 지점**과 **관리형 후보**를 함께 본다",
      narration: "부품마다 관리형 후보를 먼저 검토하고, 연결 지점에서는 권한과 장애가 어디로 번지는지 본다.",
      mentions: ["관리형 후보", "연결 지점"],
    },
  ],
};

export const SAA_CASE_SHORT: ShortExplainerSpec = {
  id: "saa-case",
  tag: "3절 · (가정) 쇼핑몰",
  question: "숫자가 무엇을 요구하나?",
  scenes: [
    {
      label: "부하",
      title: "평소 100건이 행사 때 1천 건이 된다",
      subtitle: "정적 파일 500GB",
      diagram: { nodes: [N("load", "초당 요청", "100→1,000", 0, 0, "accent"), N("file", "정적 파일", "500GB", 0, 1)], highlight: ["load"] },
      takeaway: "**초당 요청**은 **100→1,000**으로 10배가 된다",
      narration: "행사 때 초당 요청은 100→1,000으로 뛰고, 정적 파일은 500GB다.",
      mentions: ["초당 요청", "100→1,000", "정적 파일", "500GB"],
    },
    {
      label: "목표",
      title: "손실은 15분, 복구는 60분까지",
      subtitle: "복구 목표 두 개",
      diagram: {
        nodes: [N("load", "초당 요청", "100→1,000", 0, 0), N("file", "정적 파일", "500GB", 0, 1), N("rpo", "RPO 15분", "주문 손실", 1, 0, "accent"), N("rto", "RTO 60분", "중단 시간", 1, 1, "accent")],
        highlight: ["rpo", "rto"],
      },
      takeaway: "**RPO 15분**과 **RTO 60분**이 상한이다",
      narration: "주문 손실은 RPO 15분, 중단 시간은 RTO 60분까지다.",
      mentions: ["주문 손실", "RPO 15분", "중단 시간", "RTO 60분"],
    },
    {
      label: "서버",
      title: "큰 서버 한 대는 함께 멈춘다",
      subtitle: "남는 비용과 운영",
      diagram: {
        nodes: [N("load", "초당 요청", "100→1,000", 0, 0), N("file", "정적 파일", "500GB", 0, 1), N("rpo", "RPO 15분", "주문 손실", 1, 0), N("rto", "RTO 60분", "중단 시간", 1, 1), N("team", "운영 인원", "두 명", 0, 2), N("big", "큰 서버 1대", "장애=전체 중단", 1, 2, "warn")],
        edges: [{ from: "team", to: "big", dashed: true }],
        highlight: ["big"],
      },
      takeaway: "**큰 서버 1대**의 장애는 곧 **전체 중단**이다",
      narration: "큰 서버 1대의 장애는 곧 전체 중단이다. 행사 뒤에도 비용이 남고 운영 인원 두 명이 패치와 백업을 맡는다.",
      mentions: ["큰 서버 1대", "전체 중단", "운영 인원", "두 명"],
    },
  ],
};

export const SAA_NEED_SHORT: ShortExplainerSpec = {
  id: "saa-need",
  tag: "5절 · 대가",
  question: "결합을 줄이면 공짜일까?",
  scenes: [
    {
      label: "큐",
      title: "큐가 요청을 임시로 보관한다",
      subtitle: "처리할 시간 벌기",
      diagram: {
        nodes: [N("burst", "트래픽 폭증", "짧은 순간", 0, 0), N("q", "큐", "쌓아 둠", 1, 0, "accent"), N("work", "작업자", "차례로 처리", 1, 1)],
        edges: [{ from: "burst", to: "q" }, { from: "q", to: "work" }],
        pulses: [{ from: "burst", to: "q", kind: "payload" }, { from: "q", to: "work", kind: "payload", delay: 0.5 }],
        highlight: ["q"],
      },
      takeaway: "**큐**가 **트래픽 폭증**을 쌓아 둔다",
      narration: "트래픽 폭증을 큐에 쌓아 두면 작업자가 차례로 처리할 시간을 번다.",
      mentions: ["트래픽 폭증", "큐", "작업자", "차례로 처리"],
    },
    {
      label: "중복",
      title: "메시지는 늦거나 두 번 올 수 있다",
      subtitle: "같은 입력에 견디기",
      diagram: {
        nodes: [N("burst", "트래픽 폭증", "짧은 순간", 0, 0), N("q", "큐", "늦음·중복", 1, 0, "warn"), N("work", "작업자", "같은 결과", 1, 1, "accent")],
        edges: [{ from: "burst", to: "q" }, { from: "q", to: "work" }],
        pulses: [{ from: "q", to: "work", kind: "payload" }, { from: "q", to: "work", kind: "payload", delay: 0.7 }],
        highlight: ["work"],
      },
      takeaway: "**늦음·중복**에도 **같은 결과**가 나와야 한다",
      narration: "큐는 늦음·중복을 만들 수 있다. 작업자는 같은 입력을 다시 받아도 같은 결과를 내야 한다.",
      mentions: ["큐", "늦음·중복", "작업자", "같은 결과"],
    },
    {
      label: "캐시",
      title: "캐시는 오래된 값을 보일 수 있다",
      subtitle: "만료와 무효화",
      diagram: {
        nodes: [N("burst", "트래픽 폭증", "짧은 순간", 0, 0), N("q", "큐", "늦음·중복", 1, 0), N("work", "작업자", "같은 결과", 1, 1), N("cache", "캐시", "오래된 값", 0, 2, "accent"), N("exp", "만료·무효화", "변경 빈도로", 1, 2)],
        edges: [{ from: "burst", to: "q" }, { from: "q", to: "work" }, { from: "cache", to: "exp" }],
        highlight: ["cache"],
      },
      takeaway: "**캐시**의 **만료·무효화**를 정해야 한다",
      narration: "캐시는 원본 부하를 줄이지만 오래된 값을 줄 수 있어 만료·무효화를 정한다.",
      mentions: ["캐시", "오래된 값", "만료·무효화"],
    },
  ],
};

export const SAA_NAMES_SHORT: ShortExplainerSpec = {
  id: "saa-names",
  tag: "6절 · AWS 이름",
  question: "역할마다 이름은?",
  scenes: [
    {
      label: "앞단",
      title: "이름 해석과 엣지 전달",
      subtitle: "정적 객체까지",
      diagram: {
        nodes: [N("dns", "Route 53", "이름 해석", 0, 0, "accent"), N("cdn", "CloudFront", "S3 엣지 전달", 0, 1, "accent")],
        edges: [{ from: "dns", to: "cdn" }],
        highlight: ["dns", "cdn"],
      },
      takeaway: "**Route 53**과 **CloudFront**가 맨 앞에 선다",
      narration: "이름 해석은 Route 53, 엣지 전달은 CloudFront가 맡고 정적 객체는 S3에 둔다.",
      mentions: ["Route 53", "CloudFront", "S3"],
    },
    {
      label: "실행",
      title: "분산, 확장, 컨테이너, 함수",
      subtitle: "실행 후보",
      diagram: {
        nodes: [N("dns", "Route 53", "이름 해석", 0, 0), N("cdn", "CloudFront", "S3 엣지 전달", 0, 1), N("lb", "ELB·EC2", "분산·자동 확장", 1, 0, "accent"), N("run", "ECS·EKS", "+ Lambda", 1, 1, "accent")],
        edges: [{ from: "dns", to: "cdn" }, { from: "dns", to: "lb" }],
        highlight: ["lb", "run"],
      },
      takeaway: "**ELB·EC2**와 **ECS·EKS**가 실행을 맡는다",
      narration: "부하 분산은 ELB, 가상 서버 확장은 EC2 Auto Scaling이며 ELB·EC2 칸에 묶었다. 컨테이너는 ECS·EKS, 함수는 Lambda다.",
      mentions: ["ELB·EC2", "ECS·EKS", "Lambda"],
    },
    {
      label: "데이터",
      title: "관계형, 키값, 캐시",
      subtitle: "저장 후보",
      diagram: {
        nodes: [N("dns", "Route 53", "이름 해석", 0, 0), N("cdn", "CloudFront", "S3 엣지 전달", 0, 1), N("lb", "ELB·EC2", "분산·자동 확장", 1, 0), N("run", "ECS·EKS", "+ Lambda", 1, 1), N("db", "RDS·Aurora", "관계형", 0, 2, "accent"), N("kv", "DynamoDB", "+ ElastiCache", 1, 2, "accent")],
        edges: [{ from: "dns", to: "cdn" }, { from: "dns", to: "lb" }],
        highlight: ["db", "kv"],
      },
      takeaway: "**RDS·Aurora**, **DynamoDB**, **ElastiCache**를 비교한다",
      narration: "관계형 데이터는 RDS·Aurora, 키값은 DynamoDB, 캐시는 ElastiCache가 후보다.",
      mentions: ["RDS·Aurora", "DynamoDB", "ElastiCache"],
    },
    {
      label: "큐·권한",
      title: "큐와 알림, 키와 접근",
      subtitle: "메시지와 권한",
      diagram: {
        nodes: [N("dns", "Route 53", "이름 해석", 0, 0), N("cdn", "CloudFront", "S3 엣지 전달", 0, 1), N("lb", "ELB·EC2", "분산·자동 확장", 1, 0), N("run", "ECS·EKS", "+ Lambda", 1, 1), N("db", "RDS·Aurora", "관계형", 0, 2), N("kv", "DynamoDB", "+ ElastiCache", 1, 2), N("q", "SQS·SNS", "큐·알림", 0, 3, "accent"), N("sec", "IAM·KMS", "+Secrets Mgr", 1, 3, "accent")],
        edges: [{ from: "dns", to: "cdn" }, { from: "dns", to: "lb" }],
        highlight: ["q", "sec"],
      },
      takeaway: "**SQS·SNS**는 메시지, **IAM·KMS**는 권한과 키다",
      narration: "큐는 SQS, 알림 배포는 SNS다. KMS는 키 관리, Secrets Mgr는 비밀 수명 관리, IAM은 접근 정책을 맡는다.",
      mentions: ["SQS", "SNS", "KMS", "Secrets Mgr", "IAM"],
    },
  ],
};

export const SAA_DOMAIN_SHORT: ShortExplainerSpec = {
  id: "saa-domain",
  tag: "8절 · SAA-C03",
  question: "시간을 어디에 쓸까?",
  scenes: [
    {
      label: "보안",
      title: "가장 큰 두 몫은 보안과 복원력",
      subtitle: "30%와 26%",
      diagram: { nodes: [N("sec", "보안", "30%", 0, 0, "accent"), N("res", "복원력", "26%", 0, 1, "accent")], highlight: ["sec", "res"] },
      takeaway: "**보안** **30%**, **복원력** **26%**다",
      narration: "안전한 구조를 묻는 보안이 30%, 복원력이 26%다.",
      mentions: ["보안", "30%", "복원력", "26%"],
    },
    {
      label: "네 영역",
      title: "성능과 비용이 뒤를 잇는다",
      subtitle: "합계 100%",
      diagram: {
        nodes: [N("sec", "보안", "30%", 0, 0), N("res", "복원력", "26%", 0, 1), N("perf", "고성능", "24%", 1, 0, "accent"), N("cost", "비용 최적화", "20%", 1, 1, "accent")],
        highlight: ["perf", "cost"],
      },
      takeaway: "**24%**와 **20%**를 더하면 100%다",
      narration: "고성능 24%, 비용 최적화 20%까지 합치면 100%다.",
      mentions: ["고성능", "24%", "비용 최적화", "20%"],
    },
    {
      label: "경험",
      title: "표만 읽지 말고 직접 만든다",
      subtitle: "1년 정도의 설계 경험",
      diagram: {
        nodes: [N("sec", "보안", "30%", 0, 0), N("res", "복원력", "26%", 0, 1), N("perf", "고성능", "24%", 1, 0), N("cost", "비용 최적화", "20%", 1, 1), N("exp", "목표 후보", "설계 1년 정도", 0, 2), N("lab", "콘솔·IaC", "경로·전환", 1, 2, "accent")],
        edges: [{ from: "exp", to: "lab" }],
        highlight: ["lab"],
      },
      takeaway: "경험이 적으면 **콘솔·IaC**로 **경로·전환**을 만든다",
      narration: "목표 후보는 설계 1년 정도의 경험이다. 적다면 콘솔·IaC로 경로·전환을 직접 만든다.",
      mentions: ["목표 후보", "설계 1년 정도", "콘솔·IaC", "경로·전환"],
    },
  ],
};

export const SAA_COMPARE_SHORT: ShortExplainerSpec = {
  id: "saa-compare",
  tag: "9절 · 비교축",
  question: "비슷한 둘을 어떻게 가르나?",
  scenes: [
    {
      label: "가용성",
      title: "다중 AZ와 읽기 복제본",
      subtitle: "고가용성과 읽기 확장",
      diagram: {
        nodes: [N("az", "다중 AZ", "고가용성", 0, 0, "accent"), N("rr", "읽기 복제본", "읽기 확장", 0, 1, "accent")],
        highlight: ["az", "rr"],
      },
      takeaway: "**다중 AZ**는 고가용성, **읽기 복제본**은 읽기용이다",
      narration: "다중 AZ는 리전 안의 고가용성이고, 읽기 복제본은 주로 읽기 확장에 쓰며 복구 선택지도 된다.",
      mentions: ["다중 AZ", "고가용성", "읽기 복제본", "읽기 확장"],
    },
    {
      label: "복구",
      title: "백업과 복제는 목적이 다르다",
      subtitle: "과거와 현재",
      diagram: {
        nodes: [N("az", "다중 AZ", "고가용성", 0, 0), N("rr", "읽기 복제본", "읽기 확장", 0, 1), N("bk", "백업", "과거 시점", 1, 0, "accent"), N("rep", "복제", "현재 상태", 1, 1, "accent")],
        highlight: ["bk", "rep"],
      },
      takeaway: "**백업**은 과거 시점, **복제**는 현재 상태다",
      narration: "백업은 과거 시점 복구, 복제는 현재 상태를 다른 곳에 유지하는 목적이 크다.",
      mentions: ["백업", "과거 시점", "복제", "현재 상태"],
    },
    {
      label: "망",
      title: "NAT와 로드 밸런서는 방향이 다르다",
      subtitle: "출구와 앞문",
      diagram: {
        nodes: [N("az", "다중 AZ", "고가용성", 0, 0), N("rr", "읽기 복제본", "읽기 확장", 0, 1), N("bk", "백업", "과거 시점", 1, 0), N("rep", "복제", "현재 상태", 1, 1), N("nat", "NAT Gateway", "나가는 출구", 0, 2, "accent"), N("lb", "Load Balancer", "들어오는 앞문", 1, 2, "accent")],
        highlight: ["nat", "lb"],
      },
      takeaway: "**NAT Gateway**는 출구, **Load Balancer**는 앞문이다",
      narration: "NAT Gateway는 사설 자원의 나가는 출구이고 Load Balancer는 들어오는 앞문이다.",
      mentions: ["NAT Gateway", "나가는 출구", "Load Balancer", "들어오는 앞문"],
    },
    {
      label: "메시징",
      title: "SQS, SNS, Kinesis는 데이터를 어디로 보낼까?",
      subtitle: "가져감·밀어냄·순서",
      diagram: {
        nodes: [N("az", "다중 AZ", "고가용성", 0, 0), N("rr", "읽기 복제본", "읽기 확장", 0, 1), N("bk", "백업", "과거 시점", 1, 0), N("rep", "복제", "현재 상태", 1, 1), N("nat", "NAT Gateway", "나가는 출구", 0, 2), N("lb", "Load Balancer", "들어오는 앞문", 1, 2), N("sqs", "SQS·SNS", "가져감·밀어냄", 0, 3, "accent"), N("kin", "Kinesis", "순서 스트림", 1, 3, "accent")],
        highlight: ["sqs", "kin"],
      },
      takeaway: "**SQS·SNS**와 **Kinesis**는 쓰임이 다르다",
      narration: "SQS는 소비자가 가져가고 SNS는 여러 구독자에게 밀어내며 Kinesis는 순서 스트림이다. 메시징이라고 같은 문제는 아니다.",
      mentions: ["SQS", "SNS", "Kinesis", "순서 스트림"],
    },
  ],
};

export const SAA_LAB_SHORT: ShortExplainerSpec = {
  id: "saa-lab",
  tag: "10절 · 실패 넣기",
  question: "그림을 어떻게 확인하나?",
  scenes: [
    {
      label: "구성",
      title: "두 영역 앱과 경보를 코드로 만든다",
      subtitle: "실습 구성",
      diagram: {
        nodes: [N("apps", "앱 2개 영역", "코드로 생성", 0, 0, "accent"), N("data", "사설 데이터", "최소 권한", 1, 0), N("alarm", "경보", "같이 생성", 0, 1)],
        highlight: ["apps"],
      },
      takeaway: "**앱 2개 영역**과 **사설 데이터**를 코드로 만든다",
      narration: "앱 2개 영역, 사설 데이터, 최소 권한과 경보를 코드로 생성한다.",
      mentions: ["앱 2개 영역", "사설 데이터", "최소 권한", "경보"],
    },
    {
      label: "실패",
      title: "앱 하나를 내려 상태 검사를 본다",
      subtitle: "제외와 중복",
      diagram: {
        nodes: [N("apps", "앱 2개 영역", "하나 내림", 0, 0, "warn"), N("data", "사설 데이터", "최소 권한", 1, 0), N("alarm", "경보", "같이 생성", 0, 1), N("hc", "상태 검사", "제외 확인", 1, 1, "accent"), N("twice", "큐 두 번", "중복 없음", 0, 2, "accent")],
        edges: [{ from: "apps", to: "hc", dashed: true }],
        highlight: ["hc", "twice"],
      },
      takeaway: "**상태 검사** 제외와 **큐 두 번**의 중복을 확인한다",
      narration: "앱을 하나 내리고 상태 검사가 그 앱을 제외하는지 확인한다. 큐에 두 번 보내도 중복이 생기지 않게 만든다.",
      mentions: ["하나 내", "상태 검사", "두 번", "중복"],
    },
    {
      label: "범위",
      title: "시험 전 최신 범위를 다시 본다",
      subtitle: "순서 연습",
      diagram: {
        nodes: [N("apps", "앱 2개 영역", "하나 내림", 0, 0), N("data", "사설 데이터", "최소 권한", 1, 0), N("alarm", "경보", "같이 생성", 0, 1), N("hc", "상태 검사", "제외 확인", 1, 1), N("twice", "큐 두 번", "중복 없음", 0, 2), N("order", "요구→역할", "제약→선택", 1, 2, "accent")],
        highlight: ["order"],
      },
      takeaway: "**요구→역할**, **제약→선택** 순서를 연습한다",
      narration: "바뀌는 기능보다 요구→역할, 제약→선택의 순서를 연습하고 최신 범위는 시험 전에 확인한다.",
      mentions: ["요구→역할", "제약→선택"],
    },
  ],
};
