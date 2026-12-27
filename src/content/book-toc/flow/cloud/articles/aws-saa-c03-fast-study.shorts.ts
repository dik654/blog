// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/aws-saa-c03-fast-study. 장 흐름의 "SAA 설계" 칸(C1·R1)을 확대한 그림이다.
 * 주인공은 변경 하나(C0·R0)이고, 옆의 조건 상자와 아래 설계 부품이 같은 자리에 남은 채 절마다 하나씩 바뀐다.
 * 숫자(100 → 1,000 req/s, RPO 15분, RTO 60분, 30·26·24·20%)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_cert-aws_contract.md
 */
const ZOOM = { path: ["자격 확인", "AWS 범위", "SAA 설계"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "변경 하나", role, C[0], R[0], tone);
const COND = (label: string, role: string, tone: Tone = "base") => N("cond", label, role, C[1], R[0], tone);
const FRONT = (label: string, role: string, tone: Tone = "base") => N("front", label, role, C[0], R[1], tone);
const APP = (label: string, role: string, tone: Tone = "base") => N("app", label, role, C[1], R[1], tone);
const ASYNC = (label: string, role: string, tone: Tone = "base") => N("job", label, role, C[0], R[2], tone);
const DB = (label: string, role: string, tone: Tone = "store") => N("db", label, role, C[1], R[2], tone);
const EXTRA = (label: string, role: string, tone: Tone = "base") => N("extra", label, role, C[0], R[3], tone);
const PICK = (role: string, tone: Tone = "accent") => N("pick", "탈락표", role, C[1], R[3], tone);

const PATH: readonly ShortEdge[] = [
  { from: "req", to: "front" },
  { from: "front", to: "app" },
  { from: "app", to: "db" },
  { from: "app", to: "job", dashed: true },
];
const send = (from: string, to: string, delay = 0) => ({ from, to, kind: "payload" as const, delay });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-saa-design",
  tag: "자격 확인 · SAA 설계",
  question: "어떤 구조가 조건에 맞을까?",
  scenes: [
    {
      label: "탈락",
      title: "가장 화려한 구조가 오답이 됐다",
      subtitle: "1절 · 최소 운영",
      diagram: {
        nodes: [REQ("쇼핑몰 설계"), COND("최소 운영", "건물 장애만", "accent"), APP("두 지역 구조", "조건 위반", "warn")],
        edges: [{ from: "req", to: "cond" }],
        zoom: ZOOM,
        highlight: ["app"],
      },
      takeaway: "**두 지역 구조**는 **최소 운영** 조건을 어겨 탈락한다",
      narration: "변경 하나인 쇼핑몰 설계에서 두 지역 구조를 골랐다. 문제는 건물 장애만 견디면서 최소 운영을 하라고 했으니 오답이다.",
      mentions: ["변경 하나", "쇼핑몰 설계", "두 지역 구조", "건물 장애만", "최소 운영"],
    },
    {
      label: "네 축",
      title: "요구를 네 축과 실패 범위로 바꾼다",
      subtitle: "2절 · 부품 나누기",
      diagram: {
        nodes: [REQ("요구 분해"), COND("네 축", "실패 범위", "accent"), FRONT("정적·API", "앞의 두 부품"), DB("주문·비동기", "뒤의 두 부품")],
        edges: [{ from: "req", to: "front" }, { from: "cond", to: "req" }],
        zoom: ZOOM,
        highlight: ["cond"],
      },
      takeaway: "**네 축**을 적고 부품을 **정적·API**와 **주문·비동기**로 나눈다",
      narration: "보안·복원력·성능·비용의 네 축과 실패 범위를 먼저 적는다. 그다음 정적·API와 주문·비동기 부품을 가른다.",
      mentions: ["네 축", "실패 범위", "정적·API", "주문·비동기"],
    },
    {
      label: "숫자",
      title: "피크와 손실 상한을 숫자로 고정한다",
      subtitle: "3절 · (가정) 쇼핑몰",
      diagram: {
        nodes: [REQ("100→1,000"), COND("RPO 15분", "RTO 60분", "accent"), APP("큰 서버 1대", "장애=중단", "warn")],
        edges: [{ from: "req", to: "app" }],
        pulses: [send("req", "app")],
        zoom: ZOOM,
        highlight: ["cond"],
      },
      takeaway: "**큰 서버 1대**는 **RPO 15분**·**RTO 60분** 앞에서 위태롭다",
      narration: "초당 요청이 100→1,000으로 뛰고 RPO 15분, RTO 60분이 조건이다. 큰 서버 1대는 장애=중단이라 답에서 밀린다.",
      mentions: ["100→1,000", "RPO 15분", "RTO 60분", "큰 서버 1대", "장애=중단"],
    },
    {
      label: "경로",
      title: "요청 경로를 나눠 그린다",
      subtitle: "4절 · 실패 경계",
      diagram: {
        nodes: [REQ("100→1,000"), COND("RPO 15분", "RTO 60분"), FRONT("엣지 캐시", "정적 파일"), APP("앱 두 곳", "상태 없음", "accent"), DB("다중 장소 DB", "주문 데이터")],
        edges: [{ from: "req", to: "front" }, { from: "front", to: "app" }, { from: "app", to: "db" }],
        pulses: [send("req", "front"), send("front", "app", 0.4), send("app", "db", 0.8)],
        zoom: ZOOM,
        highlight: ["app", "db"],
      },
      takeaway: "**앱 두 곳**과 **다중 장소 DB**로 장애를 가둔다",
      narration: "정적 파일은 엣지 캐시가 맡고, 동적 요청은 상태 없음의 앱 두 곳을 거쳐 다중 장소 DB에 닿는다.",
      mentions: ["정적 파일", "엣지 캐시", "상태 없음", "앱 두 곳", "다중 장소 DB"],
    },
    {
      label: "대가",
      title: "큐와 캐시는 지연·중복을 만든다",
      subtitle: "5절 · 결합 줄이기",
      diagram: {
        nodes: [REQ("100→1,000"), COND("RPO 15분", "RTO 60분"), FRONT("엣지 캐시", "오래된 값", "warn"), APP("앱 두 곳", "상태 없음"), ASYNC("큐·작업자", "지연·중복", "accent"), DB("다중 장소 DB", "주문 데이터")],
        edges: [...PATH],
        pulses: [send("app", "job")],
        zoom: ZOOM,
        highlight: ["job"],
      },
      takeaway: "**큐·작업자**는 폭증을 받는 대신 **지연·중복**을 남긴다",
      narration: "메일 같은 작업을 큐·작업자로 빼면 앞 요청은 버티지만 지연·중복이 생긴다. 엣지 캐시는 오래된 값을 보일 수 있다.",
      mentions: ["큐·작업자", "지연·중복", "엣지 캐시", "오래된 값"],
    },
    {
      label: "이름",
      title: "역할에 AWS 이름을 붙인다",
      subtitle: "6절 · 서비스 후보",
      diagram: {
        nodes: [REQ("100→1,000"), COND("RPO 15분", "RTO 60분"), FRONT("CloudFront", "S3 정적 파일"), APP("ELB + EC2", "Auto Scaling"), ASYNC("SQS", "작업 큐"), DB("RDS·Aurora", "관계형")],
        edges: [...PATH],
        zoom: ZOOM,
        highlight: ["front", "db"],
      },
      takeaway: "**CloudFront**·**ELB + EC2**·**SQS**·**RDS·Aurora**로 옮긴다",
      narration: "S3 정적 파일은 CloudFront, 앱은 ELB + EC2와 Auto Scaling, 작업 큐는 SQS, 관계형 데이터는 RDS·Aurora가 후보다.",
      mentions: ["S3 정적 파일", "CloudFront", "ELB + EC2", "Auto Scaling", "SQS", "RDS·Aurora"],
    },
    {
      label: "탈락표",
      title: "필수 조건으로 지우고 비용으로 고른다",
      subtitle: "7절 · 풀이 순서",
      diagram: {
        nodes: [REQ("100→1,000"), COND("필수 제약", "두 명·축소", "accent"), FRONT("CloudFront", "S3 정적 파일"), APP("ELB + EC2", "Auto Scaling"), ASYNC("SQS", "작업 큐"), DB("RDS·Aurora", "관계형"), PICK("두 곳 탈락")],
        edges: [...PATH],
        zoom: ZOOM,
        highlight: ["pick", "cond"],
      },
      takeaway: "**필수 제약** 위반을 먼저 지우면 **탈락표**가 남는다",
      narration: "운영 인원 두 명·축소 같은 필수 제약을 어긴 보기부터 지운다. 큰 서버와 두 지역 분산의 두 곳 탈락이 탈락표에 남는다.",
      mentions: ["두 명·축소", "필수 제약", "두 곳 탈락", "탈락표"],
    },
    {
      label: "비중",
      title: "공식 네 영역에 시간을 맞춘다",
      subtitle: "8절 · SAA-C03",
      diagram: {
        nodes: [REQ("100→1,000"), COND("필수 제약", "두 명·축소"), FRONT("CloudFront", "S3 정적 파일"), APP("ELB + EC2", "Auto Scaling"), ASYNC("SQS", "작업 큐"), DB("RDS·Aurora", "관계형"), EXTRA("네 영역", "30·26·24·20", "accent"), PICK("두 곳 탈락", "base")],
        edges: [...PATH],
        zoom: ZOOM,
        highlight: ["extra"],
      },
      takeaway: "**네 영역** 비중은 **30·26·24·20**%다",
      narration: "SAA-C03의 네 영역은 보안, 복원력, 성능, 비용 순서로 30·26·24·20%다.",
      mentions: ["네 영역", "30·26·24·20"],
    },
    {
      label: "비교",
      title: "비슷해 보이는 선택지를 축으로 가른다",
      subtitle: "9절 · 대표 비교",
      diagram: {
        nodes: [REQ("100→1,000"), COND("필수 제약", "두 명·축소"), FRONT("CloudFront", "S3 정적 파일"), APP("ELB + EC2", "요청의 앞문"), ASYNC("SQS·SNS", "가져감·밀어냄", "accent"), DB("다중 AZ", "읽기 복제본", "accent"), EXTRA("네 영역", "30·26·24·20"), PICK("두 곳 탈락", "base")],
        edges: [...PATH],
        zoom: ZOOM,
        highlight: ["job", "db"],
      },
      takeaway: "**다중 AZ**와 **읽기 복제본**은 같은 답이 아니다",
      narration: "다중 AZ는 리전 안 고가용성이고 읽기 복제본은 주로 읽기 확장이다. SQS·SNS도 가져감·밀어냄으로 갈린다.",
      mentions: ["다중 AZ", "읽기 복제본", "SQS·SNS", "가져감·밀어냄"],
    },
    {
      label: "실험",
      title: "앱 하나를 내려 가정을 확인한다",
      subtitle: "10절 · 실패 넣기",
      diagram: {
        nodes: [REQ("100→1,000"), COND("필수 제약", "두 명·축소"), FRONT("CloudFront", "S3 정적 파일"), APP("ELB + EC2", "앱 하나 내림", "warn"), ASYNC("SQS·SNS", "두 번 보내기"), DB("다중 AZ", "읽기 복제본"), EXTRA("상태 검사", "제외 확인", "accent"), PICK("최신 범위", "muted")],
        edges: [...PATH],
        zoom: ZOOM,
        highlight: ["app", "extra"],
      },
      takeaway: "**앱 하나 내림** 뒤 **상태 검사**의 제외를 확인한다",
      narration: "앱 하나 내림 뒤 상태 검사가 제외하는지 보고, 작업은 두 번 보내기로 중복을 시험한다. 시험 전에는 최신 범위를 다시 본다.",
      mentions: ["앱 하나 내림", "상태 검사", "제외", "두 번 보내기", "최신 범위"],
    },
  ],
};
