import type { ShortEdge, ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * cloud/expiry-certs-secrets-backup의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다.
 * (small-case는 CertCycleViz, trace는 ServedCertViz를 절 머리로 올렸다.) 숫자는 모두 해당 절 본문의 값이다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const E = (from: string, to: string): ShortEdge => ({ from, to });
/** 앞 장면 상자를 이어받고 이번에 더한 상자를 강조한다. */
const scene = (
  meta: Omit<ShortScene, "diagram">,
  nodes: ShortNode[],
  highlight: string[],
  edges: ShortEdge[] = [],
): ShortScene => ({ ...meta, diagram: { nodes, edges, highlight } });

/* 1절 overview */
const LOGIN = N("login", "로그인", "멈춤", C[0], R[0], "warn");
const CERT = N("cert", "인증서 하나", "만료됨", C[1], R[0], "accent");
const DEPLOY = N("deploy", "배포·설정", "원인이 아님", C[0], R[1], "muted");
const FIX = N("fix", "새 인증서", "거의 3시간", C[1], R[1]);
const AXIS = N("axis", "날짜라는 축", "따로 지킨다", C[0], R[2], "accent");
export const EX_OVERVIEW: ShortExplainerSpec = {
  id: "ex-overview",
  tag: "1절 월요일 장애",
  question: "무엇이 멈췄을까?",
  scenes: [
    scene({
      label: "장애",
      title: "월요일 아침 로그인이 멈춘다",
      subtitle: "2020년 2월 3일, Teams",
      takeaway: "**로그인**이 막혔는데 바꾼 것은 없었다",
      narration: "2020년 2월 3일 아침 Microsoft Teams의 로그인이 멈췄다. 그날 배포한 코드도 바꾼 설정도 원인이 아니었다.",
      mentions: ["로그인"],
    }, [LOGIN, DEPLOY], ["login", "deploy"]),
    scene({
      label: "원인",
      title: "인증에 쓰는 인증서 하나가 만료됐다",
      subtitle: "회사 장애 공지의 한 줄",
      takeaway: "원인은 **인증서 하나**의 만료였다",
      narration: "장애 공지에 따르면 인증에 쓰는 인증서 하나가 만료됐다. 만료일은 발급하던 날 이미 정해져 있었다.",
      mentions: ["인증서 하나"],
    }, [LOGIN, DEPLOY, CERT], ["cert"], [E("cert", "login")]),
    scene({
      label: "복구",
      title: "새것을 걸기까지 거의 3시간",
      subtitle: "11시 20분 배포 시작, 정오쯤 회복",
      takeaway: "**새 인증서**를 찾아 퍼뜨리는 데 **거의 3시간**",
      narration: "고친 일은 새 인증서를 거는 것이었지만, 무엇이 만료됐는지 찾고 퍼뜨리는 데 거의 3시간이 걸렸다.",
      mentions: ["새 인증서", "거의 3시간"],
    }, [LOGIN, DEPLOY, CERT, FIX], ["fix"], [E("cert", "login"), E("cert", "fix")]),
    scene({
      label: "축",
      title: "지표와 코드 리뷰에는 안 보인다",
      subtitle: "원인과 폭발의 날이 다르다",
      takeaway: "**날짜라는 축**으로 따로 지켜야 한다",
      narration: "원인이 생긴 날과 터진 날이 다르므로 배포 직후의 지표나 코드 리뷰로는 잡히지 않는다. 날짜라는 축이 따로 필요하다.",
      mentions: ["날짜라는 축"],
    }, [LOGIN, DEPLOY, CERT, FIX, AXIS], ["axis"], [E("cert", "login"), E("cert", "fix")]),
  ],
};

/* 2절 black-box */
const P_CERT = N("p1", "인증서", "상대 보증", C[0], R[0]);
const P_KEY = N("p2", "열쇠 문자열", "다른 서비스", C[0], R[1]);
const P_NAME = N("p3", "이름", "사용 기간", C[1], R[0]);
const P_CLOCK = N("p4", "시계", "서버마다", C[1], R[1]);
const P_COPY = N("p5", "사본", "되살리기용", C[0], R[2]);
const P_NUM = N("p6", "번호 칸", "행마다 증가", C[1], R[2]);
const P_EOL = N("p7", "보안 수정", "지원 기간", C[0], R[3]);
const P_TWO = N("p8", "두 장치", "바꾸고 잰다", C[1], R[3], "accent");
export const EX_PARTS: ShortExplainerSpec = {
  id: "ex-parts",
  tag: "2절 일곱 부품",
  question: "무엇에 날짜가 있나?",
  scenes: [
    scene({
      label: "접속",
      title: "상대를 확인하고 들어가는 데 둘이 쓰인다",
      subtitle: "인증서와 열쇠",
      takeaway: "**인증서**와 **열쇠 문자열**은 날이 지나면 멈춘다",
      narration: "연결 상대를 보증하는 인증서와, 다른 서비스에 들어갈 때 쓰는 열쇠 문자열에는 정해진 날이 있다.",
      mentions: ["인증서", "열쇠 문자열"],
    }, [P_CERT, P_KEY], ["p1", "p2"]),
    scene({
      label: "이름·시계",
      title: "주소창의 이름과 서버의 시계",
      subtitle: "눈에 덜 띄는 두 부품",
      takeaway: "**이름**과 **시계**도 날짜에 묶여 있다",
      narration: "사용자가 주소창에 치는 이름에는 사용 기간이 있고, 서버마다 들고 있는 시계도 날짜의 영향을 받는다.",
      mentions: ["이름", "시계"],
    }, [P_CERT, P_KEY, P_NAME, P_CLOCK], ["p3", "p4"]),
    scene({
      label: "데이터",
      title: "되살릴 사본과 늘어나는 번호 칸",
      subtitle: "만들 때 한계가 정해진다",
      takeaway: "**사본**과 **번호 칸**은 처음 설정에서 갈린다",
      narration: "지운 데이터를 되살리려 떠 둔 사본과, 행마다 하나씩 늘려 주는 번호 칸은 처음 만들 때 한계가 정해진다.",
      mentions: ["사본", "번호 칸"],
    }, [P_CERT, P_KEY, P_NAME, P_CLOCK, P_COPY, P_NUM], ["p5", "p6"]),
    scene({
      label: "두 장치",
      title: "일곱째는 보안 수정 기간이다",
      subtitle: "부품마다 장치 둘",
      takeaway: "**보안 수정**까지 일곱, 각각 **두 장치**가 붙는다",
      narration: "운영체제와 실행 환경의 보안 수정 기간까지 일곱 개다. 부품마다 두 장치, 곧 바꾸는 장치와 일했는지 재는 장치를 둔다.",
      mentions: ["보안 수정", "두 장치"],
    }, [P_CERT, P_KEY, P_NAME, P_CLOCK, P_COPY, P_NUM, P_EOL, P_TWO], ["p7", "p8"]),
  ],
};

/* 4절 why-two */
const G1 = N("g1", "갱신 안 함", "Teams 2020", C[0], R[0], "warn");
const G2 = N("g2", "안 읽음", "옛것을 서빙", C[0], R[1], "warn");
const G3 = N("g3", "낡은 묶음", "중간 인증서", C[1], R[0], "warn");
const G4 = N("g4", "낡은 신뢰", "부르는 쪽", C[1], R[1], "warn");
const DOM = N("dom", "도메인 만료", "카드와 함께", C[0], R[2], "warn");
const TTL = N("ttl", "캐시", "TTL 약 이틀", C[1], R[2]);
const PROBE = N("probe", "바깥 측정", "결과를 잰다", C[0], R[3], "accent");
export const EX_GAPS: ShortExplainerSpec = {
  id: "ex-gaps",
  tag: "4절 두 장치",
  question: "왜 장치가 둘일까?",
  scenes: [
    scene({
      label: "파일",
      title: "갱신을 안 했거나 했는데 안 읽었다",
      subtitle: "인증서 장애의 앞 두 갈래",
      takeaway: "**갱신 안 함**과 **안 읽음**은 다른 고장이다",
      narration: "갱신 안 함은 Teams 2020 같은 경우다. 안 읽음은 파일은 새것인데 프로세스가 옛 인증서를 계속 내보내는 경우다.",
      mentions: ["갱신 안 함", "안 읽음"],
    }, [G1, G2], ["g1", "g2"]),
    scene({
      label: "체인",
      title: "서버 인증서가 멀쩡해도 끊긴다",
      subtitle: "AddTrust 2020, DST 루트 2021",
      takeaway: "**낡은 묶음**과 **낡은 신뢰**가 남은 두 갈래다",
      narration: "함께 보내는 중간 인증서 묶음이 낡거나, 나를 부르는 쪽의 신뢰 목록이 낡으면 서버 인증서가 새것이어도 실패한다. 낡은 묶음과 낡은 신뢰다.",
      mentions: ["낡은 묶음", "낡은 신뢰"],
    }, [G1, G2, G3, G4], ["g3", "g4"]),
    scene({
      label: "도메인",
      title: "이름을 되찾아도 캐시가 남는다",
      subtitle: "Marketo 2017",
      takeaway: "**도메인 만료**의 시간은 **캐시**가 빠질 때까지다",
      narration: "도메인 만료도 같은 식으로 난다. Marketo는 이름을 되살린 뒤에도 TTL이 거의 이틀인 캐시 때문에 일부가 옛 답을 받았다.",
      mentions: ["도메인 만료", "캐시"],
    }, [G1, G2, G3, G4, DOM, TTL], ["dom", "ttl"], [E("dom", "ttl")]),
    scene({
      label: "측정",
      title: "바꾸는 장치 옆에 재는 장치를 둔다",
      subtitle: "실패는 마지막 한 칸에서 난다",
      takeaway: "**바깥 측정**만이 서비스에 닿았는지 안다",
      narration: "바꾸는 장치는 언젠가 조용히 실패하고, 그 실패는 결과가 서비스에 닿는 마지막 칸에서 난다. 그래서 바깥 측정을 따로 둔다.",
      mentions: ["바깥 측정"],
    }, [G1, G2, G3, G4, DOM, TTL, PROBE], ["probe"], [E("dom", "ttl")]),
  ],
};

/* 5절 names */
const ACME = N("acme", "ACME", "갱신 요청", C[0], R[0], "accent");
const ARI = N("ari", "ARI", "언제 갱신", C[0], R[1]);
const DCV = N("dcv", "DCV", "도메인 증명", C[1], R[0]);
const CHAIN = N("chain", "전체 체인", "중간 인증서", C[1], R[1]);
const HOOK = N("hook", "배포 훅", "다시 읽기", C[0], R[2]);
const STORE = N("store", "신뢰 저장소", "믿는 루트", C[1], R[2]);
const EXP = N("exp", "probe", "서빙을 잰다", C[0], R[3]);
const REG = N("reg", "ERRP·TTL", "도메인 쪽", C[1], R[3]);
export const EX_NAMES: ShortExplainerSpec = {
  id: "ex-names",
  tag: "5절 실무 이름",
  question: "각 칸의 이름은?",
  scenes: [
    scene({
      label: "갱신",
      title: "갱신하는 프로그램과 때를 알려 주는 확장",
      subtitle: "Certbot, acme.sh, cert-manager",
      takeaway: "**ACME** 클라이언트가 청하고 **ARI**가 때를 알린다",
      narration: "ACME 클라이언트는 인증서를 자동으로 요청하고 갱신한다. ARI는 언제 갱신할지를 인증기관이 알려 주는 확장이다.",
      mentions: ["ACME", "ARI"],
    }, [ACME, ARI], ["acme", "ari"], [E("ari", "acme")]),
    scene({
      label: "증명",
      title: "이름을 쥔 증명과 함께 보내는 묶음",
      subtitle: "DCV와 fullchain",
      takeaway: "**DCV**를 통과하고 **전체 체인**을 보낸다",
      narration: "DCV는 요청한 쪽이 도메인을 쥐고 있는지 증명하는 절차다. 전체 체인은 서버 인증서와 중간 인증서를 함께 보내는 묶음이다.",
      mentions: ["DCV", "전체 체인"],
    }, [ACME, ARI, DCV, CHAIN], ["dcv", "chain"], [E("ari", "acme"), E("acme", "dcv")]),
    scene({
      label: "반영",
      title: "서버가 새 파일을 읽고 상대가 믿는다",
      subtitle: "배포 훅과 trust store",
      takeaway: "**배포 훅**이 반영하고 **신뢰 저장소**가 판정한다",
      narration: "배포 훅은 갱신 직후 웹 서버가 새 파일을 읽게 신호를 보낸다. 신뢰 저장소는 클라이언트가 믿는 루트 목록이다.",
      mentions: ["배포 훅", "신뢰 저장소"],
    }, [ACME, ARI, DCV, CHAIN, HOOK, STORE], ["hook", "store"], [E("ari", "acme"), E("acme", "dcv")]),
    scene({
      label: "측정",
      title: "바깥에서 재는 값과 도메인의 이름",
      subtitle: "probe, ERRP, TTL",
      takeaway: "**probe**로 서빙 값을, **ERRP·TTL**로 도메인을 본다",
      narration: "probe는 엔드포인트에 TLS로 붙어 가장 이른 만료 시각을 얻는다. ERRP·TTL은 만료 뒤의 도메인 정책과 캐시 시간이다.",
      mentions: ["probe", "ERRP·TTL"],
    }, [ACME, ARI, DCV, CHAIN, HOOK, STORE, EXP, REG], ["exp", "reg"], [E("ari", "acme"), E("acme", "dcv")]),
  ],
};

/* 7절 source */
const CABF = N("cabf", "CA/B 투표", "47일·10일", C[0], R[0], "accent");
const LE = N("le", "인증기관", "45일·7시간", C[0], R[1]);
const POST = N("post", "사후 분석", "묶음 교체", C[1], R[0]);
const TE = N("te", "DNS 측정", "긴 TTL", C[1], R[1]);
const CISA = N("cisa", "CISA 목표", "분리·연 1회", C[0], R[2]);
const OPS = N("ops", "운영자 몫", "경고선·빈도", C[1], R[2], "accent");
export const EX_SOURCE: ShortExplainerSpec = {
  id: "ex-source",
  tag: "7절 원문",
  question: "누가 숫자를 정하나?",
  scenes: [
    scene({
      label: "일정",
      title: "공개 인증서의 수명은 표준이 정한다",
      subtitle: "업계 상한과 한 기관의 일정",
      takeaway: "**CA/B 투표**와 **인증기관** 일정은 주어진 값이다",
      narration: "CA/B 투표는 2029-03-15에 수명 47일, 재사용 10일을 정했다. Let's Encrypt라는 인증기관은 2028년 2월에 45일·7시간으로 먼저 간다.",
      mentions: ["CA/B 투표", "인증기관", "45일·7시간"],
    }, [CABF, LE], ["cabf", "le"]),
    scene({
      label: "사례",
      title: "바꾸고 다시 읽고, 캐시까지 본다",
      subtitle: "Helme와 ThousandEyes",
      takeaway: "**사후 분석**과 **DNS 측정**은 운영의 빈틈을 짚는다",
      narration: "사후 분석은 새 서버 인증서를 받을 때마다 묶음 전체를 바꾸라고 적었다. DNS 측정 글은 긴 TTL이 복구를 늦춘다고 적었다.",
      mentions: ["사후 분석", "DNS 측정"],
    }, [CABF, LE, POST, TE], ["post", "te"]),
    scene({
      label: "백업",
      title: "원문에 있는 것은 분리 저장과 주기다",
      subtitle: "RTO 문구는 확인되지 않았다",
      takeaway: "**CISA 목표**는 분리 저장과 **연 1회** 시험이다",
      narration: "CISA 목표는 백업을 원본과 분리해 두고 최소 연 1회 시험하라는 것이다. 바닥선일 뿐 충분한 주기라는 뜻은 아니다.",
      mentions: ["CISA 목표", "연 1회"],
    }, [CABF, LE, POST, TE, CISA], ["cisa"]),
    scene({
      label: "몫",
      title: "나머지 숫자는 운영자가 정한다",
      subtitle: "바깥 측정과 복원 시험으로 지킨다",
      takeaway: "**운영자 몫**은 갱신 시점·**경고선·빈도**다",
      narration: "갱신 시점, 경고선, 백업 시험의 빈도는 운영자 몫이다. 그림의 경고선·빈도는 바깥 측정과 복원 시험으로만 지켜진다.",
      mentions: ["운영자 몫", "경고선·빈도"],
    }, [CABF, LE, POST, TE, CISA, OPS], ["ops"]),
  ],
};

/* 8절 operations */
const PAIR = N("pair", "서빙 감시", "14일·7일", C[0], R[0], "accent");
const FILE = N("file", "파일 값", "나란히 비교", C[0], R[1]);
const LEAK = N("leak", "새는 키", "폐기 먼저", C[1], R[0], "warn");
const OFF = N("off", "비활성화", "되돌릴 수 있게", C[1], R[1]);
const BAK = N("bak", "복원 시험", "걸린 시간", C[0], R[2]);
const SEP = N("sep", "다른 계정", "권한을 분리", C[1], R[2]);
const LIST = N("list", "날짜 목록", "소유 팀까지", C[0], R[3], "accent");
export const EX_OPERATIONS: ShortExplainerSpec = {
  id: "ex-operations",
  tag: "8절 현장",
  question: "무엇을 해 봐야 아나?",
  scenes: [
    scene({
      label: "감시",
      title: "서빙 값과 파일 값을 나란히 놓는다",
      subtitle: "33일째 45일 대 14일",
      takeaway: "**서빙 감시**와 **파일 값**의 차이가 고장을 말한다",
      narration: "서빙 감시의 14일·7일 선은 경고와 긴급이다. 파일 값이 45일인데 서빙이 14일이면 다시 읽기가 빠진 것이다.",
      mentions: ["서빙 감시", "파일 값", "14일·7일"],
    }, [PAIR, FILE], ["pair", "file"], [E("file", "pair")]),
    scene({
      label: "키",
      title: "새어 나간 키는 먼저 죽인다",
      subtitle: "히스토리 정리는 두 번째",
      takeaway: "**새는 키**는 지우기 전에 **비활성화**한다",
      narration: "새는 키는 커밋을 지워도 살아 있으므로 폐기가 먼저다. 어디서 쓰는지 모를 때는 비활성화로 확인하고 나중에 삭제한다.",
      mentions: ["새는 키", "비활성화"],
    }, [PAIR, FILE, LEAK, OFF], ["leak", "off"], [E("file", "pair"), E("leak", "off")]),
    scene({
      label: "백업",
      title: "복원해 보고 권한을 떼어 놓는다",
      subtitle: "GitLab 2017, Code Spaces 2014",
      takeaway: "**복원 시험**과 **다른 계정** 보관이 백업이다",
      narration: "복원 시험으로 걸린 시간을 재고, 백업은 운영 계정의 관리자가 지울 수 없는 다른 계정에 둔다.",
      mentions: ["복원 시험", "다른 계정"],
    }, [PAIR, FILE, LEAK, OFF, BAK, SEP], ["bak", "sep"], [E("file", "pair"), E("leak", "off"), E("bak", "sep")]),
    scene({
      label: "목록",
      title: "부품을 한 목록에 모은다",
      subtitle: "만료일·바꾸는 것·재는 것",
      takeaway: "**날짜 목록**에 만료일과 **소유 팀**을 함께 적는다",
      narration: "날짜 목록의 항목마다 만료일, 바꾸는 장치, 바깥에서 재는 장치, 소유 팀을 함께 적는다.",
      mentions: ["날짜 목록", "소유 팀"],
    }, [PAIR, FILE, LEAK, OFF, BAK, SEP, LIST], ["list"], [E("file", "pair"), E("leak", "off"), E("bak", "sep")]),
  ],
};

/* 9절 limits */
const CLK = N("clk", "시계", "단조 시계로", C[0], R[0], "accent");
const LEAP = N("leap", "윤초", "2027년 종료", C[0], R[1], "muted");
const IDS = N("ids", "번호 칸", "50~70% 경고", C[1], R[0]);
const EOL = N("eol", "지원 종료일", "1년·6개월 전", C[1], R[1]);
const BOUND = N("bound", "숫자의 경계", "가정과 측정", C[0], R[2], "warn");
export const EX_LIMITS: ShortExplainerSpec = {
  id: "ex-limits",
  tag: "9절 더 긴 시한",
  question: "더 숨은 것은 무엇?",
  scenes: [
    scene({
      label: "시계",
      title: "윤초가 끝나도 벽시계는 뒤로 간다",
      subtitle: "2027-05-20 연속 UTC",
      takeaway: "**시계**는 경과 시간을 **단조 시계**로 잰다",
      narration: "시계 장애는 윤초 때 났다. NTP 보정이나 수동 변경으로도 벽시계는 뒤로 가므로 경과 시간은 단조 시계로 잰다.",
      mentions: ["시계", "단조 시계"],
    }, [CLK, LEAP], ["clk", "leap"], [E("leap", "clk")]),
    scene({
      label: "번호",
      title: "32비트 ID가 끝에 닿으면 읽기 전용",
      subtitle: "Basecamp 3, 2018",
      takeaway: "**번호 칸**은 **50~70% 경고**로 먼저 안다",
      narration: "번호 칸의 타입 변경은 몇 시간짜리 재작성이다. 최댓값 대비 비율을 재서 50~70% 경고를 건다.",
      mentions: ["번호 칸", "50~70% 경고"],
    }, [CLK, LEAP, IDS], ["ids"], [E("leap", "clk")]),
    scene({
      label: "지원",
      title: "지원이 끝나는 날에는 아무것도 안 멈춘다",
      subtitle: "다음 취약점 공개일이 폭발일",
      takeaway: "**지원 종료일**도 **1년·6개월 전**에 경고한다",
      narration: "지원 종료일 뒤에는 보안 수정이 끊긴다. 인증서와 같은 목록에 넣고 1년·6개월 전에 알린다.",
      mentions: ["지원 종료일", "1년·6개월 전"],
    }, [CLK, LEAP, IDS, EOL], ["eol"], [E("leap", "clk")]),
    scene({
      label: "경계",
      title: "어떤 숫자가 가정인지 가려 둔다",
      subtitle: "우리 환경에서는 다시 센다",
      takeaway: "**숫자의 경계**를 지키고 환경마다 다시 센다",
      narration: "47일·10일·2/3는 공개 일정과 권고의 값이고 60일 주기와 14일·7일은 가정이다. 숫자의 경계를 알고 써야 한다.",
      mentions: ["숫자의 경계"],
    }, [CLK, LEAP, IDS, EOL, BOUND], ["bound"], [E("leap", "clk")]),
  ],
};

/* 10절 prediction-questions */
const Q1 = N("q1", "갱신 조건", "30일 이내면", C[0], R[0], "accent");
const A1 = N("a1", "3·5절", "답의 근거", C[0], R[1]);
const Q2 = N("q2", "체인 조건", "옛 중간 고정", C[1], R[0], "accent");
const A2 = N("a2", "4·5절", "답의 근거", C[1], R[1]);
const Q3 = N("q3", "권한 조건", "관리자 탈취", C[0], R[2], "warn");
const A3 = N("a3", "8절", "답의 근거", C[0], R[3]);
export const EX_REVIEW: ShortExplainerSpec = {
  id: "ex-review",
  tag: "10절 예측",
  question: "조건을 바꾸면?",
  scenes: [
    scene({
      label: "갱신",
      title: "남은 30일 이내에 갱신한다면",
      subtitle: "하루 두 번 깨어나는 클라이언트",
      takeaway: "**갱신 조건**을 바꿔 **3·5절**의 셈을 다시 한다",
      narration: "갱신 조건을 남은 기간 30일 이내로 바꾸면 47일 인증서는 언제 갱신되고 14일 경고는 무엇을 뜻할까? 3·5절로 따져 본다.",
      mentions: ["갱신 조건", "3·5절"],
    }, [Q1, A1], ["q1", "a1"], [E("q1", "a1")]),
    scene({
      label: "체인",
      title: "옛 중간 인증서가 설정에 박혀 있다면",
      subtitle: "배포 훅은 정상",
      takeaway: "**체인 조건**이면 probe는 무엇을 보일까",
      narration: "체인 조건은 배포 훅이 돌았는데 옛 중간 인증서 파일이 따로 박힌 경우다. 답의 실마리는 4·5절에 있다.",
      mentions: ["체인 조건", "4·5절"],
    }, [Q1, A1, Q2, A2], ["q2", "a2"], [E("q1", "a1"), E("q2", "a2")]),
    scene({
      label: "권한",
      title: "같은 계정의 백업과 관리자 탈취",
      subtitle: "Governance 모드 버킷",
      takeaway: "**권한 조건**에서는 무엇이 남을까",
      narration: "권한 조건은 같은 계정의 다른 리전에 둔 Governance 버킷을 관리자 계정이 털린 뒤 보는 것이다. 8절을 다시 읽어 판단한다.",
      mentions: ["권한 조건", "8절"],
    }, [Q1, A1, Q2, A2, Q3, A3], ["q3", "a3"], [E("q1", "a1"), E("q2", "a2"), E("q3", "a3")]),
  ],
};
